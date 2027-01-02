// The automated players of spec.md, section 3.7. They only use what a player can see.
import { LUCK, type TechniqueId } from '../../src/rules/constants.ts';
import {
  abilityDamage,
  advance,
  attackDamage,
  attackSigns,
  breaksCharge,
  canAct,
  createDuel,
  type DuelSetup,
  type DuelState,
  fails,
  goesThrough,
  type HeroAction,
  heroAct,
  nextTurn,
  opponentAct,
  opponentComesFirst,
  techniqueDamage,
  trickMultiplier,
} from '../../src/rules/duel.ts';
import { draw } from '../../src/rules/random.ts';

export type Player = (state: DuelState, chance: () => number) => HeroAction;

const aid = (state: DuelState, effect: string) => {
  const found = state.hero.aids.find((carried) => carried.effect === effect);
  return found && canAct(state, { use: found.id }) ? { use: found.id } : undefined;
};

export const attackOnly: Player = () => 'attack';

/**
 * When a good player uses a technique instead of what he would do without it. He knows what fails
 * against this opponent
 */
function technique(state: DuelState, usual: HeroAction): HeroAction | undefined {
  const { hero, opponent } = state;
  if (hero.techniques.length === 0) return undefined;
  const ready = (id: TechniqueId) => canAct(state, { technique: id }) && !fails(state, id);
  const comesFirst = opponentComesFirst(state);
  const threat = opponent.preparing && comesFirst && !hero.swiftGuard && !hero.dodging;
  // A dodge that is ready costs nothing more, and gives energy back
  if (threat && ready('song') && usual !== 'attack' && usual !== 'ability')
    return { technique: 'song' };
  const last = hero.techniques.find(
    (id) => id !== 'song' && techniqueDamage(state, id) * (1 - LUCK) >= opponent.health,
  );
  if (last) return { technique: last };
  if (usual === 'protect' && threat) {
    // The time that a guard would have cost, when the hero acts again before the opponent
    const saves = (['kick', 'hammer', 'gaze'] as const).find(
      (id) => ready(id) && nextTurn(heroAct(state, { technique: id })[0]).who === 'hero',
    );
    return saves && { technique: saves };
  }
  // Slowed early in their bar, they lose the most. A trick that is ready waits only if no blow can spoil it
  const keeps = hero.trick === 0 || !comesFirst;
  if (ready('hammer') && !threat && usual === 'attack' && keeps && opponent.energy < 0.5)
    return { technique: 'hammer' };
  // Better than an ordinary attack, but not than a trick
  const plain = usual === 'attack' && hero.trick === 0;
  if (ready('hold') && (opponent.protected || plain)) return { technique: 'hold' };
  // Open, he would pay for a blow that comes before his next turn
  if (ready('charge') && !opponent.protected && !comesFirst && (plain || usual === 'trick'))
    return { technique: 'charge' };
  return undefined;
}

/** Reads hints, and uses every action */
export const careful: Player = (state) => {
  const usual = withoutTechniques(state);
  return technique(state, usual) ?? usual;
};

function withoutTechniques(state: DuelState): HeroAction {
  const { hero, opponent } = state;
  const attack = attackDamage(state);
  const ability = canAct(state, 'ability') ? abilityDamage(state) : 0;
  if (attack >= opponent.health) return 'attack';
  if (ability >= opponent.health) return 'ability';

  const comesFirst = opponentComesFirst(state);
  const dodges = state.setup.ability === 'winged-sandals' && canAct(state, 'ability');
  if (opponent.preparing && comesFirst && !hero.swiftGuard && !hero.dodging) {
    if (breaksCharge(state)) return 'attack';
    // He keeps the dodge for the big blows
    return dodges ? 'ability' : (aid(state, 'cancel') ?? 'protect');
  }

  if (hero.health <= hero.most / 2) {
    if (hero.lastLoss >= hero.most / 4) {
      const recover = aid(state, 'recover');
      if (recover) return recover;
    }
    const heal = aid(state, 'heal');
    if (heal) return heal;
  }
  const signs = attackSigns(state);
  // A guard would waste the trick: he keeps it, under his own guard, until the other is lowered
  const keeps = signs.includes('finesse') || signs.includes('hook');
  const waits = opponent.protected && hero.trick > 0 && !keeps;
  if (hero.trick === 1 && !waits) return (!comesFirst && aid(state, 'strengthen')) || 'attack';
  if (ability > attack) return 'ability';
  if (waits) return canAct(state, 'protect') ? 'protect' : 'attack';
  if (hero.trick > 0) return 'attack';
  // A trick pays when no blow is about to spoil it, or when a guard would soften an attack anyway
  const safe =
    !comesFirst || hero.dodging || hero.swiftGuard || hero.itemEffects.includes('steady-trick');
  // A weapon that goes through guards strikes at once those who take theirs by chance, and would waste a
  // trick. Who reads tricks takes it instead of a blow: a trick costs nothing there
  const { attack: strikes, prepare, habit } = state.setup.opponent;
  if (goesThrough(state) && strikes + prepare < 1 && habit !== 'reads-tricks')
    return !comesFirst && !opponent.protected ? 'trick' : 'attack';
  const worthIt = safe || opponent.protected || trickMultiplier(state) > 2.3;
  return worthIt ? 'trick' : 'attack';
}

/** Misses four hints out of ten, and tricks one turn out of ten */
export const distracted: Player = (state, chance) => {
  const { hero, opponent } = state;
  // Told plainly, he misses one in ten, and answers most of the others well
  if (opponent.preparing && opponent.plain && chance() > 0.3) return careful(state, chance);
  if (opponent.preparing && !hero.swiftGuard && !hero.dodging && chance() > 0.4) return 'protect';
  if (canAct(state, 'ability') && chance() < 0.5) return 'ability';
  if (state.hero.trick === 0 && chance() < 0.1) return 'trick';
  return 'attack';
};

export interface Outcome {
  won: boolean;
  turns: number;
}

export function play(setup: DuelSetup, player: Player): Outcome {
  let state = createDuel(setup);
  let seed = setup.seed ^ 0x5bd1e995;
  const chance = () => {
    const [value, next] = draw(seed);
    seed = next;
    return value;
  };
  for (let step = 0; step < 1000 && !state.winner; step++) {
    const { who, seconds } = nextTurn(state);
    state = advance(state, seconds);
    [state] = who === 'hero' ? heroAct(state, player(state, chance)) : opponentAct(state);
  }
  return { won: state.winner === 'hero', turns: state.turns };
}

export interface Result {
  /** Share of duels won, in percent */
  wins: number;
  /** Average number of hero turns */
  turns: number;
}

export function playMany(setup: Omit<DuelSetup, 'seed'>, player: Player, duels = 1000): Result {
  let wins = 0;
  let turns = 0;
  for (let index = 0; index < duels; index++) {
    const outcome = play({ ...setup, seed: 7919 * (index + 1) }, player);
    if (outcome.won) wins++;
    turns += outcome.turns;
  }
  return { wins: (100 * wins) / duels, turns: turns / duels };
}
