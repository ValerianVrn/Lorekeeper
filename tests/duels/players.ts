// The automated players of spec.md, section 3.7. They only use what a player can see.
import {
  abilityDamage,
  advance,
  attackDamage,
  breaksCharge,
  canAct,
  createDuel,
  type DuelSetup,
  type DuelState,
  type HeroAction,
  heroAct,
  nextTurn,
  opponentAct,
  secondsLeft,
  trickMultiplier,
} from '../../src/rules/duel.ts';
import { draw } from '../../src/rules/random.ts';

export type Player = (state: DuelState, chance: () => number) => HeroAction;

/** Will the opponent act before the hero's next turn? Both energy bars are visible */
const opponentComesFirst = (state: DuelState) => {
  const afterThis = { ...state, hero: { ...state.hero, energy: 0 } };
  const { hero, opponent } = secondsLeft(afterThis);
  return opponent < hero - 1e-9;
};

const aid = (state: DuelState, effect: string) => {
  const found = state.hero.aids.find((carried) => carried.effect === effect);
  return found && canAct(state, { use: found.id }) ? { use: found.id } : undefined;
};

export const attackOnly: Player = () => 'attack';

export const careful: Player = (state) => {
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
  // A guard would waste the trick: he keeps it, under his own guard, until the other is lowered
  const waits = opponent.protected && hero.trick > 0;
  if (hero.trick === 1 && !waits) return (!comesFirst && aid(state, 'strengthen')) || 'attack';
  if (ability > attack) return 'ability';
  if (waits) return canAct(state, 'protect') ? 'protect' : 'attack';
  if (hero.trick > 0) return 'attack';
  // A trick pays when no blow is about to spoil it, or when a guard would soften an attack anyway
  const safe =
    !comesFirst || hero.dodging || hero.swiftGuard || hero.itemEffects.includes('steady-trick');
  const worthIt = safe || opponent.protected || trickMultiplier(state) > 2.3;
  return worthIt ? 'trick' : 'attack';
};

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
