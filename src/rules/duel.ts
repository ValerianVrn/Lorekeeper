// A duel as pure functions: a state in, a state and what happened out. No clock, no display.
import {
  ABILITIES,
  type AbilityId,
  ENRAGED,
  FILL_SECONDS,
  FILL_SPEED,
  GUARDED_DAMAGE,
  HARD_ANSWER,
  HARD_SECOND_BLOW,
  HARD_SECOND_CHARGE,
  HEAL_SHARE,
  HURT_TRICK_SHARE,
  type ItemEffect,
  LAST_STROKE,
  LESS_DEFENSE,
  LESS_HEALTH,
  LUCK,
  MORE_HEALTH,
  PROTECTED_DAMAGE,
  STYLES,
  type Stats,
  WINE,
} from './constants.ts';
import { draw } from './random.ts';
import { type OpponentStats, reference } from './stats.ts';

export type Side = 'hero' | 'opponent';

/** What an earlier choice changes in the duel */
export type DuelEffect =
  | { kind: 'full-bar'; who: Side }
  | { kind: 'less-energy'; who: Side }
  | { kind: 'more-health'; who: Side }
  | { kind: 'less-health'; who: Side }
  | { kind: 'less-defense'; who: 'opponent' }
  /** Each big blow is announced plainly, instead of being hinted at */
  | { kind: 'plain-hints' }
  | { kind: 'enraged' };

/** What a carried object does. Each one is used once and takes the turn */
export type AidEffect = 'heal' | 'strengthen' | 'cancel' | 'recover';
export interface Aid {
  id: string;
  effect: AidEffect;
}

export type HeroAction = 'attack' | 'trick' | 'protect' | 'ability' | { use: string };

export interface DuelSetup {
  stats: Stats;
  ability: AbilityId;
  opponent: OpponentStats;
  /** Adds what the opponent's style only does in Hard */
  hard: boolean;
  seed: number;
  effects?: readonly DuelEffect[];
  aids?: readonly Aid[];
  /** What the items worn do, once in the duel each */
  itemEffects?: readonly ItemEffect[];
  /** Extra health after defeats, in Easy: 0.1 for +10% */
  bonusHealth?: number;
}

export interface DuelState {
  setup: DuelSetup;
  seed: number;
  /** Turns the hero has taken */
  turns: number;
  hero: {
    health: number;
    most: number;
    energy: number;
    protected: boolean;
    /** Share of the trick's bonus still there: 0, a half or 1 */
    trick: number;
    wine: boolean;
    /** Last blow received, until the ability sends it back */
    lastBlow: number;
    /** Health the last blow cost, until it is recovered */
    lastLoss: number;
    recharge: number;
    aids: readonly Aid[];
    /** Effects of items still to come */
    itemEffects: readonly ItemEffect[];
    /** A trick that a blow cannot weaken */
    steady: boolean;
    /** A blow that comes before the hero's next turn will miss */
    dodging: boolean;
    /** The trick serves one more attack after this one */
    doubled: boolean;
    /** The guard that took no time covers the action that follows it too */
    swiftGuard: boolean;
  };
  opponent: {
    health: number;
    most: number;
    strength: number;
    defense: number;
    energy: number;
    protected: boolean;
    /** A big blow comes at their next turn */
    preparing: boolean;
    /** The blow being prepared follows another one */
    secondCharge: boolean;
    /** The player is told plainly when a big blow comes */
    plain: boolean;
  };
  winner?: Side;
}

export type BlowKind = 'attack' | 'tricked' | 'ability' | 'big' | 'second' | 'answer';
export type DuelEvent =
  /** `broke`: it stopped the big blow being prepared */
  | {
      type: 'blow';
      from: Side;
      kind: BlowKind;
      damage: number;
      softened: boolean;
      broke?: true;
    }
  | { type: 'trick' }
  /** The hero is ready to dodge, then has dodged a blow of that kind */
  | { type: 'poise' }
  | { type: 'dodge'; kind: BlowKind }
  /** `swift`: the turn is not used up */
  | { type: 'protect'; who: Side; swift?: true }
  | { type: 'prepare' }
  | { type: 'aid'; id: string; effect: AidEffect; healed: number; swift?: true }
  | { type: 'end'; winner: Side };

type Step = [state: DuelState, events: DuelEvent[]];

const fillSeconds = (speed: number) => (FILL_SECONDS * FILL_SPEED) / speed;
const isAid = (action: HeroAction): action is { use: string } => typeof action === 'object';

export function createDuel(setup: DuelSetup): DuelState {
  const effects = setup.effects ?? [];
  const has = (kind: DuelEffect['kind'], who: Side) =>
    effects.some((effect) => effect.kind === kind && (!('who' in effect) || effect.who === who));
  const enraged = effects.some((effect) => effect.kind === 'enraged');

  const side = (who: Side, health: number) => {
    const most = Math.round(health * (has('more-health', who) ? 1 + MORE_HEALTH : 1));
    return {
      most,
      health: Math.round(most * (has('less-health', who) ? 1 - LESS_HEALTH : 1)),
      energy: has('full-bar', who) ? 1 : has('less-energy', who) ? -0.5 : 0,
      protected: false,
    };
  };

  return {
    setup,
    seed: setup.seed,
    turns: 0,
    hero: {
      ...side('hero', setup.stats.health * (1 + (setup.bonusHealth ?? 0))),
      trick: 0,
      wine: false,
      lastBlow: 0,
      lastLoss: 0,
      recharge: 0,
      aids: setup.aids ?? [],
      itemEffects: setup.itemEffects ?? [],
      steady: false,
      dodging: false,
      doubled: false,
      swiftGuard: false,
    },
    opponent: {
      ...side('opponent', setup.opponent.health),
      strength: setup.opponent.strength * (enraged ? ENRAGED.strength : 1),
      defense:
        setup.opponent.defense *
        (enraged ? ENRAGED.defense : 1) *
        (has('less-defense', 'opponent') ? LESS_DEFENSE : 1),
      preparing: false,
      secondCharge: false,
      plain: effects.some((effect) => effect.kind === 'plain-hints'),
    },
  };
}

/** Seconds before each side's bar is full */
export function secondsLeft(state: DuelState): Record<Side, number> {
  return {
    hero: (1 - state.hero.energy) * fillSeconds(state.setup.stats.speed),
    opponent: (1 - state.opponent.energy) * fillSeconds(state.setup.opponent.speed),
  };
}

/** Who acts next, and in how long. The hero goes first when both bars are full together */
export function nextTurn(state: DuelState): { who: Side; seconds: number } {
  const { hero, opponent } = secondsLeft(state);
  return hero <= opponent + 1e-9
    ? { who: 'hero', seconds: Math.max(0, hero) }
    : { who: 'opponent', seconds: Math.max(0, opponent) };
}

export function advance(state: DuelState, seconds: number): DuelState {
  const fill = (energy: number, speed: number) =>
    Math.min(1, energy + seconds / fillSeconds(speed));
  return {
    ...state,
    hero: { ...state.hero, energy: fill(state.hero.energy, state.setup.stats.speed) },
    opponent: {
      ...state.opponent,
      energy: fill(state.opponent.energy, state.setup.opponent.speed),
    },
  };
}

const scale = (state: DuelState) => reference(state.setup.opponent.level);
/** Before luck and rounding */
const blow = (state: DuelState, strength: number, defense: number, multiplier: number) =>
  (scale(state) / 4) * (strength / defense) * multiplier;

/** Each blow varies a little, on both sides. Uses up one draw of the duel */
function lucky(state: DuelState, damage: number): [damage: number, state: DuelState] {
  const [value, seed] = draw(state.seed);
  const luck = 1 - LUCK + 2 * LUCK * value;
  return [Math.max(1, Math.round(damage * luck)), { ...state, seed }];
}

export const trickMultiplier = (state: DuelState, share = 1) =>
  1 + (share * state.setup.stats.cunning) / scale(state);

/** What the hero's next attack takes from the opponent, before luck */
export function attackDamage(state: DuelState): number {
  const { hero, opponent, setup } = state;
  // A trick gets through a guard, but its bonus is lost
  const guarded = hero.trick > 0 ? 1 : GUARDED_DAMAGE;
  const wine = hero.wine ? WINE.attack : 1;
  const multiplier = (opponent.protected ? guarded : trickMultiplier(state, hero.trick)) * wine;
  const usual = blow(state, setup.stats.strength, opponent.defense, multiplier);
  const last =
    hero.itemEffects.includes('last-stroke') && opponent.health <= opponent.most * LAST_STROKE;
  // Enough whatever the luck
  return last ? Math.max(usual, (opponent.health + 1) / (1 - LUCK)) : usual;
}

/** What the ability does, by its Divin: the share of the last blow sent back, or of the energy given back by a dodge */
export function abilityShare(state: DuelState): number {
  const { share, most } = ABILITIES[state.setup.ability];
  return Math.min(most, (share * state.setup.stats.divine) / scale(state));
}

/** What the ability would take from the opponent now, 0 when it takes nothing */
export const abilityDamage = (state: DuelState) =>
  state.setup.ability === 'juste-retour'
    ? Math.round((state.hero.lastBlow * abilityShare(state)) / state.setup.opponent.resistance)
    : 0;

/** Will the opponent act before the hero's next turn, if the hero acts now? Both energy bars are visible */
export function opponentComesFirst(state: DuelState): boolean {
  const { hero, opponent } = secondsLeft({ ...state, hero: { ...state.hero, energy: 0 } });
  return opponent < hero - 1e-9;
}

/** On the hero's turn: the ability can do nothing, it can be used, or no moment is better for it */
export function abilityMoment(state: DuelState): 'rest' | 'ready' | 'best' {
  if (!canAct(state, 'ability')) return 'rest';
  const best =
    state.setup.ability === 'winged-sandals'
      ? state.opponent.preparing && opponentComesFirst(state)
      : Math.min(state.opponent.health, abilityDamage(state)) > attackDamage(state);
  return best ? 'best' : 'ready';
}

/** What a blow of the opponent takes from the hero now, before luck */
export function blowTaken(state: DuelState, multiplier: number): number {
  const { hero, opponent, setup } = state;
  const shield = hero.protected ? PROTECTED_DAMAGE : 1;
  const wine = hero.wine ? WINE.damageTaken : 1;
  return blow(state, opponent.strength, setup.stats.defense, multiplier * shield * wine);
}

const healing = (state: DuelState, effect: AidEffect) => {
  const { health, most, lastLoss } = state.hero;
  const wanted = effect === 'heal' ? Math.round(most * HEAL_SHARE) : lastLoss;
  return effect === 'heal' || effect === 'recover' ? Math.min(most - health, wanted) : 0;
};

export function canAct(state: DuelState, action: HeroAction): boolean {
  if (state.winner) return false;
  if (action === 'ability') {
    const { hero, setup } = state;
    const useful = setup.ability === 'winged-sandals' ? !hero.dodging : abilityDamage(state) > 0;
    return hero.recharge === 0 && useful;
  }
  // A trick that is still whole gains nothing from another
  if (action === 'trick') return state.hero.trick < 1;
  // Already behind a guard that took no time
  if (action === 'protect') return !state.hero.swiftGuard;
  if (!isAid(action)) return true;
  const aid = state.hero.aids.find(({ id }) => id === action.use);
  if (!aid) return false;
  if (aid.effect === 'cancel') return state.opponent.preparing;
  if (aid.effect === 'strengthen') return !state.hero.wine;
  return healing(state, aid.effect) > 0;
}

function hitOpponent(
  state: DuelState,
  kind: BlowKind,
  damage: number,
  { softened = false, broke = false } = {},
): Step {
  const health = Math.max(0, state.opponent.health - damage);
  const events: DuelEvent[] = [
    { type: 'blow', from: 'hero', kind, damage, softened, ...(broke && { broke }) },
  ];
  const next: DuelState = { ...state, opponent: { ...state.opponent, health } };
  if (health > 0) return [next, events];
  return [{ ...next, winner: 'hero' }, [...events, { type: 'end', winner: 'hero' }]];
}

function hitHero(before: DuelState, kind: BlowKind, multiplier: number): Step {
  if (before.hero.dodging) {
    const energy = Math.min(1, before.hero.energy + abilityShare(before));
    return [
      { ...before, hero: { ...before.hero, dodging: false, energy } },
      [{ type: 'dodge', kind }],
    ];
  }
  const [damage, state] = lucky(before, blowTaken(before, multiplier));
  const { hero } = state;
  const health = Math.max(0, hero.health - damage);
  const events: DuelEvent[] = [
    { type: 'blow', from: 'opponent', kind, damage, softened: hero.protected },
  ];
  const next: DuelState = {
    ...state,
    hero: {
      ...hero,
      health,
      trick: hero.trick === 1 && !hero.protected && !hero.steady ? HURT_TRICK_SHARE : hero.trick,
      lastBlow: damage,
      lastLoss: hero.health - health,
    },
  };
  if (health > 0) return [next, events];
  return [{ ...next, winner: 'opponent' }, [...events, { type: 'end', winner: 'opponent' }]];
}

function then([state, events]: Step, step: (state: DuelState) => Step): Step {
  if (state.winner) return [state, events];
  const [next, more] = step(state);
  return [next, [...events, ...more]];
}

/** The first attack on an opponent who prepares a big blow, with the right item: it stops them */
export const breaksCharge = ({ hero, opponent }: DuelState) =>
  opponent.preparing && hero.itemEffects.includes('charge-breaker');

/** The first guard of a duel, with the right item: it takes no time, and lasts one action longer */
function guardAtOnce(state: DuelState): Step {
  const { hero } = state;
  const itemEffects = hero.itemEffects.filter((effect) => effect !== 'swift-guard');
  return [
    { ...state, hero: { ...hero, protected: true, swiftGuard: true, itemEffects } },
    [{ type: 'protect', who: 'hero', swift: true }],
  ];
}

export function heroAct(before: DuelState, action: HeroAction): Step {
  if (!canAct(before, action)) throw new Error(`Not possible now: ${JSON.stringify(action)}`);
  if (action === 'protect' && before.hero.itemEffects.includes('swift-guard'))
    return guardAtOnce(before);
  // The first object, with the right item: the opponent stops to listen, and the turn is not used up
  if (isAid(action) && before.hero.itemEffects.includes('swift-aid'))
    return useAid(before, action.use, true);
  const hero = {
    ...before.hero,
    energy: 0,
    protected: before.hero.swiftGuard,
    dodging: false,
    swiftGuard: false,
    recharge: Math.max(0, before.hero.recharge - 1),
  };
  const state: DuelState = { ...before, turns: before.turns + 1, hero };

  if (action === 'attack') {
    const { trick } = hero;
    const guarded = state.opponent.protected && trick === 0;
    const [damage, drawn] = lucky(state, attackDamage(before));
    const breaks = breaksCharge(before);
    const itemEffects = hero.itemEffects.filter((effect) => !breaks || effect !== 'charge-breaker');
    const after: DuelState = {
      ...drawn,
      // A trick seen by no one is still there for a second attack
      hero: {
        ...hero,
        trick: hero.doubled ? trick : 0,
        doubled: false,
        steady: false,
        wine: false,
        itemEffects,
      },
      opponent: breaks
        ? { ...drawn.opponent, preparing: false, secondCharge: false }
        : drawn.opponent,
    };
    const kind = trick > 0 && !state.opponent.protected ? 'tricked' : 'attack';
    return then(hitOpponent(after, kind, damage, { softened: guarded, broke: breaks }), (next) =>
      guarded && state.setup.hard && state.setup.opponent.style === 'guarded'
        ? hitHero(next, 'answer', HARD_ANSWER.multiplier)
        : [next, []],
    );
  }
  if (action === 'trick') {
    const steady = hero.itemEffects.includes('steady-trick');
    const doubled = hero.itemEffects.includes('double-trick');
    const itemEffects = hero.itemEffects.filter(
      (effect) => effect !== 'steady-trick' && effect !== 'double-trick',
    );
    const tricked = { ...hero, trick: 1, steady, doubled, itemEffects };
    return [{ ...state, hero: tricked }, [{ type: 'trick' }]];
  }
  if (action === 'protect')
    return [{ ...state, hero: { ...hero, protected: true } }, [{ type: 'protect', who: 'hero' }]];
  if (action === 'ability') {
    // Ready again on the hero's 4th turn after this one, or at once the first time with the right item
    const atOnce = hero.itemEffects.includes('ready-ability');
    const recharge = atOnce ? 0 : ABILITIES[state.setup.ability].recharge - 1;
    const itemEffects = hero.itemEffects.filter((effect) => effect !== 'ready-ability');
    if (state.setup.ability === 'winged-sandals')
      return [
        { ...state, hero: { ...hero, dodging: true, recharge, itemEffects } },
        [{ type: 'poise' }],
      ];
    const after: DuelState = { ...state, hero: { ...hero, lastBlow: 0, recharge, itemEffects } };
    return hitOpponent(after, 'ability', abilityDamage(before));
  }

  return useAid(state, action.use);
}

/** An object leaves the hero's hands. `swift`: it takes no time, and the hero acts right after */
function useAid(state: DuelState, id: string, swift = false): Step {
  const { hero, opponent } = state;
  const aid = hero.aids.find((carried) => carried.id === id) as Aid;
  const healed = healing(state, aid.effect);
  const used = hero.aids.indexOf(aid);
  return [
    {
      ...state,
      hero: {
        ...hero,
        health: hero.health + healed,
        lastLoss: aid.effect === 'recover' ? 0 : hero.lastLoss,
        wine: hero.wine || aid.effect === 'strengthen',
        aids: hero.aids.filter((_, index) => index !== used),
        itemEffects: hero.itemEffects.filter((effect) => !swift || effect !== 'swift-aid'),
      },
      opponent:
        aid.effect === 'cancel' ? { ...opponent, preparing: false, secondCharge: false } : opponent,
    },
    [{ type: 'aid', id: aid.id, effect: aid.effect, healed, ...(swift && { swift }) }],
  ];
}

export function opponentAct(before: DuelState): Step {
  const { setup } = before;
  const style = STYLES[setup.opponent.style];
  const [move, afterMove] = draw(before.seed);
  const [extra, seed] = draw(afterMove);
  const { preparing, secondCharge } = before.opponent;
  const state: DuelState = {
    ...before,
    seed,
    opponent: {
      ...before.opponent,
      energy: 0,
      protected: false,
      preparing: false,
      secondCharge: false,
    },
  };

  if (preparing) {
    const again =
      setup.hard &&
      setup.opponent.style === 'heavy' &&
      !secondCharge &&
      extra < HARD_SECOND_CHARGE.chance;
    return then(hitHero(state, 'big', style.bigBlow), (next) =>
      again
        ? [
            { ...next, opponent: { ...next.opponent, preparing: true, secondCharge: true } },
            [{ type: 'prepare' }],
          ]
        : [next, []],
    );
  }
  if (move < setup.opponent.attack) {
    const second =
      setup.hard && setup.opponent.style === 'swift' && extra < HARD_SECOND_BLOW.chance;
    return then(hitHero(state, 'attack', 1), (next) =>
      second ? hitHero(next, 'second', HARD_SECOND_BLOW.multiplier) : [next, []],
    );
  }
  if (move < setup.opponent.attack + setup.opponent.prepare)
    return [{ ...state, opponent: { ...state.opponent, preparing: true } }, [{ type: 'prepare' }]];
  return [
    { ...state, opponent: { ...state.opponent, protected: true } },
    [{ type: 'protect', who: 'opponent' }],
  ];
}
