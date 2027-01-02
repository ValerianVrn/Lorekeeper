// A duel as pure functions: a state in, a state and what happened out. No clock, no display.
import {
  ABILITIES,
  type AbilityId,
  type Difficulty,
  ENRAGED,
  FILL_SECONDS,
  FILL_SPEED,
  GUARDED_DAMAGE,
  HABITS,
  type HabitId,
  HEAL_SHARE,
  HURT_TRICK_SHARE,
  type ItemEffect,
  LESS_DEFENSE,
  LESS_HEALTH,
  LUCK,
  MORE_HEALTH,
  PROTECTED_DAMAGE,
  STYLES,
  type Stats,
  TECHNIQUES,
  type TechniqueId,
  WEAPON_EFFECTS,
  WEAPON_TRAITS,
  type WeaponEffect,
  type WeaponTrait,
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

export interface AidAction {
  use: string;
}
export interface TechniqueAction {
  technique: TechniqueId;
}
export type HeroAction = 'attack' | 'trick' | 'protect' | 'ability' | AidAction | TechniqueAction;

export interface DuelSetup {
  stats: Stats;
  ability: AbilityId;
  opponent: OpponentStats;
  /** How strong the habit of the opponent is */
  difficulty: Difficulty;
  seed: number;
  effects?: readonly DuelEffect[];
  aids?: readonly Aid[];
  /** Two at most, each used once */
  techniques?: readonly TechniqueId[];
  /** What the items worn do, once in the duel each */
  itemEffects?: readonly ItemEffect[];
  /** What the hero strikes with. Left out, an attack is an ordinary blow */
  weapon?: { traits: readonly WeaponTrait[]; effects?: readonly WeaponEffect[] };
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
    /** Techniques not used yet */
    techniques: readonly TechniqueId[];
    /** After « Charge », blows hurt more until the hero's next turn */
    open: boolean;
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
    /** Attacks made since the start of the duel */
    attacks: number;
    /** His guard has taken a blow since his last attack */
    warded: boolean;
    /** Attacks that make the next use of the power stronger */
    surges: number;
    /** The weapon has already gone through its one guard */
    hooked: boolean;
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
    /** Turns they still take slowly */
    slowed: number;
    /** Their energy does not move until the hero's next turn */
    stopped: boolean;
    /** How many times a weapon has lowered their defense */
    breached: number;
  };
  winner?: Side;
}

export type BlowKind = 'attack' | 'tricked' | 'ability' | 'technique' | 'big' | 'second' | 'answer';
export type DuelEvent =
  /**
   * `broke`: it stopped the big blow being prepared. `pushed`: health it gave back to the opponent.
   * `failed`: the technique did nothing more than its blow. `signs`: what the weapon did in it
   */
  | {
      type: 'blow';
      from: Side;
      kind: BlowKind;
      damage: number;
      softened: boolean;
      broke?: true;
      pushed?: number;
      technique?: TechniqueId;
      failed?: true;
      signs?: WeaponSign[];
    }
  /** The one technique without a blow, and without using the turn */
  | { type: 'song'; failed?: true }
  | { type: 'trick' }
  /** The hero is ready to dodge, then has dodged a blow of that kind */
  | { type: 'poise' }
  | { type: 'dodge'; kind: BlowKind }
  /** `swift`: the turn is not used up */
  | { type: 'protect'; who: Side; swift?: true }
  | { type: 'prepare' }
  | { type: 'aid'; id: string; effect: AidEffect; healed: number; swift?: true }
  | { type: 'end'; winner: Side };

/** What a weapon does in a blow, told by its icon and its name */
export type WeaponSign = WeaponTrait | WeaponEffect;

type Step = [state: DuelState, events: DuelEvent[]];

const fillSeconds = (speed: number) => (FILL_SECONDS * FILL_SPEED) / speed;
export const isAid = (action: unknown): action is AidAction =>
  typeof action === 'object' && action !== null && 'use' in action;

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
      techniques: setup.techniques ?? [],
      open: false,
      itemEffects: setup.itemEffects ?? [],
      steady: false,
      dodging: false,
      doubled: false,
      swiftGuard: false,
      attacks: 0,
      warded: false,
      surges: 0,
      hooked: false,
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
      slowed: 0,
      stopped: false,
      breached: 0,
    },
  };
}

const hasTrait = ({ setup }: DuelState, trait: WeaponTrait) =>
  Boolean(setup.weapon?.traits.includes(trait));

const hasEffect = ({ setup }: DuelState, effect: WeaponEffect) =>
  Boolean(setup.weapon?.effects?.includes(effect));

/** The one guard that the weapon can pull away */
const hooks = (state: DuelState) =>
  state.opponent.protected && !state.hero.hooked && hasEffect(state, 'hook');
/** The weapon goes through the guard of the opponent, who does not soften the attack */
export const goesThrough = (state: DuelState) => hasTrait(state, 'through-guard') || hooks(state);

const under = ({ health, most }: { health: number; most: number }, share: number) =>
  health <= most * share;

const isFinishing = (state: DuelState) =>
  hasTrait(state, 'finish') && under(state.opponent, WEAPON_TRAITS.finish.under);

/** When each effect of the next attack is there, the one that changes the blow the most first */
const WHEN: [WeaponEffect, (state: DuelState) => boolean][] = [
  ['opening', ({ hero }) => hero.attacks === 0],
  ['pounding', ({ hero }) => (hero.attacks + 1) % WEAPON_EFFECTS.pounding.every === 0],
  ['riposte', ({ hero }) => hero.warded],
  ['thrust', ({ opponent }) => under(opponent, WEAPON_EFFECTS.thrust.under)],
  ['hook', hooks],
  ['finesse', (state) => state.hero.trick > 0 && state.opponent.protected && !hooks(state)],
  ['breach', ({ opponent }) => opponent.breached < WEAPON_EFFECTS.breach.times],
  ['jolt', () => true],
  ['surge', ({ hero }) => hero.surges < WEAPON_EFFECTS.surge.times],
];
const isThere = (state: DuelState, effect: WeaponEffect) =>
  hasEffect(state, effect) && Boolean(WHEN.find(([id]) => id === effect)?.[1](state));

/** What the weapon will do in the hero's next attack, the most useful first */
export const attackSigns = (state: DuelState): WeaponSign[] => [
  ...(isFinishing(state) ? (['finish'] as const) : []),
  ...WHEN.map(([effect]) => effect).filter((effect) => isThere(state, effect)),
  ...(state.opponent.protected && hasTrait(state, 'through-guard')
    ? (['through-guard'] as const)
    : []),
];

/** What a weapon adds to the blow of an attack: a trick or the wine is already in `blow` */
function strengthened(state: DuelState, blow: number): number {
  const { riposte, thrust, pounding, opening } = WEAPON_EFFECTS;
  const times = (effect: WeaponEffect, by: number) => (isThere(state, effect) ? by : 1);
  const usual =
    blow *
    times('riposte', riposte.blow) *
    times('thrust', thrust.blow) *
    times('pounding', pounding.blow);
  if (!isThere(state, 'opening')) return usual;
  return Math.max(usual, Math.min(opening.most, usual * opening.blow));
}

/** With little health left, and the right weapon */
export const isComposed = (state: DuelState) =>
  hasEffect(state, 'composure') && under(state.hero, WEAPON_EFFECTS.composure.under);

/** What fills the hero's bar: his Vitesse, and the weight of his weapon */
export function heroSpeed(state: DuelState): number {
  const left = hasEffect(state, 'balance') ? WEAPON_EFFECTS.balance.slow : 1;
  const weight = hasTrait(state, 'slow') ? 1 - (1 - WEAPON_TRAITS.slow.speed) * left : 1;
  const calm = isComposed(state) ? WEAPON_EFFECTS.composure.speed : 1;
  return state.setup.stats.speed * weight * calm;
}

const hasHabit = ({ setup }: DuelState, habit: HabitId) => setup.opponent.habit === habit;

/** Past the middle of the duel, with the right habit */
export const isFaster = (state: DuelState) =>
  hasHabit(state, 'second-wind') &&
  state.opponent.health <= state.opponent.most * HABITS['second-wind'].under;

/** 0 while their energy is stopped */
export function opponentSpeed(state: DuelState): number {
  const { opponent, setup } = state;
  if (opponent.stopped) return 0;
  const slow = opponent.slowed > 0 ? TECHNIQUES.hammer.speed : 1;
  const fast = isFaster(state) ? HABITS['second-wind'].speed[setup.difficulty] : 1;
  return setup.opponent.speed * slow * fast;
}

/** Seconds before each side's bar is full */
export function secondsLeft(state: DuelState): Record<Side, number> {
  const speed = opponentSpeed(state);
  return {
    hero: (1 - state.hero.energy) * fillSeconds(heroSpeed(state)),
    opponent:
      speed > 0 ? (1 - state.opponent.energy) * fillSeconds(speed) : Number.POSITIVE_INFINITY,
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
    speed > 0 ? Math.min(1, energy + seconds / fillSeconds(speed)) : energy;
  return {
    ...state,
    hero: { ...state.hero, energy: fill(state.hero.energy, heroSpeed(state)) },
    opponent: {
      ...state.opponent,
      energy: fill(state.opponent.energy, opponentSpeed(state)),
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
  const guarded = hero.trick > 0 || goesThrough(state) ? 1 : GUARDED_DAMAGE;
  const wine = hero.wine ? WINE.attack : 1;
  const light = hasTrait(state, 'light') ? WEAPON_TRAITS.light.blow : 1;
  // Unless the weapon pulls the guard away first
  const stopped = opponent.protected && !hooks(state);
  const trick = stopped ? guarded : trickMultiplier(state, hero.trick);
  const multiplier = strengthened(state, trick * wine) * light;
  const usual = blow(state, setup.stats.strength, opponent.defense, multiplier);
  // Enough whatever the luck
  return isFinishing(state) ? Math.max(usual, (opponent.health + 1) / (1 - LUCK)) : usual;
}

/** What the ability does, by its Divin: the share of the last blow sent back, or of the energy given back by a dodge */
export function abilityShare(state: DuelState): number {
  const { share, most } = ABILITIES[state.setup.ability];
  const surged = 1 + WEAPON_EFFECTS.surge.power * state.hero.surges;
  return Math.min(most, (share * state.setup.stats.divine) / scale(state)) * surged;
}

/** What the ability would take from the opponent now, 0 when it takes nothing */
export const abilityDamage = (state: DuelState) =>
  state.setup.ability === 'juste-retour'
    ? Math.round((state.hero.lastBlow * abilityShare(state)) / state.setup.opponent.resistance)
    : 0;

/** Will the opponent act before the hero's next turn, if the hero acts now? Both energy bars are visible */
export function opponentComesFirst(state: DuelState): boolean {
  const { hero, opponent } = secondsLeft({
    ...state,
    hero: { ...state.hero, energy: 0 },
    opponent: { ...state.opponent, stopped: false },
  });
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

export const fails = ({ setup }: DuelState, technique: TechniqueId) =>
  setup.opponent.fails === technique;

/** What a technique takes from the opponent, before luck. Neither a trick nor the wine changes it */
export function techniqueDamage(state: DuelState, technique: TechniqueId): number {
  const { opponent, setup } = state;
  const { charge } = TECHNIQUES;
  const firm = technique === 'charge' && fails(state, technique);
  const multiplier = firm ? charge.failed : TECHNIQUES[technique].blow;
  const held = opponent.protected && (technique !== 'hold' || fails(state, technique));
  const guard = held ? GUARDED_DAMAGE : 1;
  return blow(state, setup.stats.strength, opponent.defense, multiplier * guard);
}

/** What a blow of the opponent takes from the hero now, before luck */
export function blowTaken(state: DuelState, multiplier: number): number {
  const { hero, opponent, setup } = state;
  const shield = hero.protected ? PROTECTED_DAMAGE : 1;
  const wine = hero.wine ? WINE.damageTaken : 1;
  const open = hero.open ? TECHNIQUES.charge.damageTaken : 1;
  return blow(state, opponent.strength, setup.stats.defense, multiplier * shield * wine * open);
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
  if (action === 'attack') return true;
  if (!isAid(action)) {
    const { technique } = action;
    const useful = technique !== 'song' || state.opponent.preparing;
    return useful && state.hero.techniques.includes(technique);
  }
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
  more: { technique?: TechniqueId; failed?: true; signs?: WeaponSign[] } = {},
): Step {
  const health = Math.max(0, state.opponent.health - damage);
  const events: DuelEvent[] = [
    { type: 'blow', from: 'hero', kind, damage, softened, ...(broke && { broke }), ...more },
  ];
  const next: DuelState = { ...state, opponent: { ...state.opponent, health } };
  if (health > 0) return [next, events];
  return [{ ...next, winner: 'hero' }, [...events, { type: 'end', winner: 'hero' }]];
}

function hitHero(before: DuelState, kind: BlowKind, multiplier: number): Step {
  if (before.hero.dodging) {
    const energy = Math.min(1, before.hero.energy + abilityShare(before));
    return [
      { ...before, hero: { ...before.hero, dodging: false, energy, surges: 0 } },
      [{ type: 'dodge', kind }],
    ];
  }
  const [damage, state] = lucky(before, blowTaken(before, multiplier));
  const { hero } = state;
  const health = Math.max(0, hero.health - damage);
  const pushed = pushedBack(state, kind);
  const answers = kind === 'big' && hero.protected && hero.itemEffects.includes('mirror-guard');
  const events: DuelEvent[] = [
    {
      type: 'blow',
      from: 'opponent',
      kind,
      damage,
      softened: hero.protected,
      ...(pushed > 0 && { pushed }),
    },
  ];
  const next: DuelState = {
    ...state,
    opponent: { ...state.opponent, health: state.opponent.health + pushed },
    hero: {
      ...hero,
      health,
      trick: hero.trick === 1 && !hero.protected && !hero.steady ? HURT_TRICK_SHARE : hero.trick,
      lastBlow: damage,
      lastLoss: hero.health - health,
      warded: hero.warded || hero.protected,
      // The first big blow under a guard, with the right item: the hero answers at once
      ...(answers && {
        energy: 1,
        itemEffects: hero.itemEffects.filter((effect) => effect !== 'mirror-guard'),
      }),
    },
  };
  if (health > 0) return [next, events];
  return [{ ...next, winner: 'opponent' }, [...events, { type: 'end', winner: 'opponent' }]];
}

/** What a blow gives back to an opponent to reach: nothing behind a guard, never more than the start */
function pushedBack(state: DuelState, kind: BlowKind): number {
  if (!hasHabit(state, 'pushes-back') || state.hero.protected) return 0;
  const { health, most } = state.opponent;
  const share = HABITS['pushes-back'][kind === 'big' ? 'big' : 'attack'][state.setup.difficulty];
  return Math.min(most - health, Math.round(most * share));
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
  if (typeof action === 'object' && 'technique' in action && action.technique === 'song')
    return sing(before);
  const hero = {
    ...before.hero,
    energy: 0,
    open: false,
    protected: before.hero.swiftGuard,
    dodging: false,
    // A dodge that no blow came to has used them
    surges: before.hero.dodging ? 0 : before.hero.surges,
    swiftGuard: false,
    recharge: Math.max(0, before.hero.recharge - 1),
  };
  const state: DuelState = {
    ...before,
    turns: before.turns + 1,
    hero,
    opponent: { ...before.opponent, stopped: false },
  };

  if (action === 'attack') {
    const { trick } = hero;
    const guarded = state.opponent.protected && trick === 0 && !goesThrough(before);
    const signs = attackSigns(before);
    const [damage, drawn] = lucky(state, attackDamage(before));
    const breaks = breaksCharge(before);
    const itemEffects = hero.itemEffects.filter((effect) => !breaks || effect !== 'charge-breaker');
    const after: DuelState = {
      ...drawn,
      // A trick seen by no one is still there for a second attack
      hero: {
        ...hero,
        // Nor one that a guard has stopped, with the right weapon
        ...(isThere(before, 'finesse')
          ? {}
          : { trick: hero.doubled ? trick : 0, doubled: false, steady: false }),
        wine: false,
        itemEffects,
        attacks: hero.attacks + 1,
        warded: false,
        hooked: hero.hooked || isThere(before, 'hook'),
        surges: hero.surges + (isThere(before, 'surge') ? 1 : 0),
      },
      opponent: {
        ...drawn.opponent,
        ...(breaks && { preparing: false, secondCharge: false }),
        ...shaken(before),
      },
    };
    const stopped = state.opponent.protected && !hooks(before);
    const kind = trick > 0 && !stopped ? 'tricked' : 'attack';
    const hit = hitOpponent(
      after,
      kind,
      damage,
      { softened: guarded, broke: breaks },
      { ...(signs.length > 0 && { signs }) },
    );
    return then(hit, (next) =>
      guarded && hasHabit(state, 'thorny-guard')
        ? hitHero(next, 'answer', HABITS['thorny-guard'].multiplier[state.setup.difficulty])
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
    const after: DuelState = {
      ...state,
      hero: { ...hero, lastBlow: 0, recharge, itemEffects, surges: 0 },
    };
    return hitOpponent(after, 'ability', abilityDamage(before));
  }

  return isAid(action) ? useAid(state, action.use) : useTechnique(state, action.technique);
}

/** What the weapon leaves on the opponent after an attack */
function shaken(state: DuelState): Partial<DuelState['opponent']> {
  const { energy, defense, breached } = state.opponent;
  const { jolt, breach } = WEAPON_EFFECTS;
  return {
    ...(isThere(state, 'hook') && { protected: false, energy: energy * WEAPON_EFFECTS.hook.left }),
    // A bar that starts late keeps its delay
    ...(hasEffect(state, 'jolt') && {
      energy: Math.min(energy, Math.max(0, energy - jolt.energy)),
    }),
    ...(isThere(state, 'breach') && {
      // Each time the same share of what it was
      defense: (defense * (1 - breach.defense * (breached + 1))) / (1 - breach.defense * breached),
      breached: breached + 1,
    }),
  };
}

const without = (techniques: readonly TechniqueId[], used: TechniqueId) =>
  techniques.filter((technique) => technique !== used);

/** The opponent stops to listen, unless they are deaf to it, and the hero acts right after */
function sing(state: DuelState): Step {
  const { hero, opponent } = state;
  const failed = fails(state, 'song');
  return [
    {
      ...state,
      hero: { ...hero, techniques: without(hero.techniques, 'song') },
      opponent: failed ? opponent : { ...opponent, preparing: false, secondCharge: false },
    },
    [{ type: 'song', ...(failed && { failed }) }],
  ];
}

/** The blow always lands. A trick that is ready stays, and adds nothing */
function useTechnique(before: DuelState, technique: TechniqueId): Step {
  const failed = fails(before, technique);
  const [damage, state] = lucky(before, techniqueDamage(before, technique));
  const { hero, opponent } = state;
  const after: DuelState = {
    ...state,
    hero: {
      ...hero,
      techniques: without(hero.techniques, technique),
      open: technique === 'charge',
    },
    opponent: failed ? opponent : { ...opponent, ...changed(technique) },
  };
  const softened = opponent.protected && (technique !== 'hold' || failed);
  return hitOpponent(
    after,
    'technique',
    damage,
    { softened },
    { technique, ...(failed && { failed }) },
  );
}

/** What a technique does to the opponent, beside its blow */
function changed(technique: TechniqueId): Partial<DuelState['opponent']> {
  if (technique === 'kick') return { energy: 0 };
  if (technique === 'hold') return { protected: false };
  if (technique === 'hammer') return { slowed: TECHNIQUES.hammer.turns };
  return technique === 'gaze' ? { stopped: true } : {};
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
  const { preparing, secondCharge, slowed } = before.opponent;
  const often = (habit: 'strikes-twice' | 'charges-again' | 'reads-tricks') =>
    hasHabit(before, habit) && extra < HABITS[habit].chance[setup.difficulty];
  const state: DuelState = {
    ...before,
    seed,
    opponent: {
      ...before.opponent,
      energy: 0,
      protected: false,
      preparing: false,
      secondCharge: false,
      slowed: Math.max(0, slowed - 1),
    },
  };
  const guard: Step = [
    { ...state, opponent: { ...state.opponent, protected: true } },
    [{ type: 'protect', who: 'opponent' }],
  ];

  if (preparing) {
    const again = !secondCharge && often('charges-again');
    return then(hitHero(state, 'big', style.bigBlow), (next) =>
      again
        ? [
            { ...next, opponent: { ...next.opponent, preparing: true, secondCharge: true } },
            [{ type: 'prepare' }],
          ]
        : [next, []],
    );
  }
  if (before.hero.trick > 0 && often('reads-tricks')) return guard;
  if (move < setup.opponent.attack) {
    const second = often('strikes-twice');
    return then(hitHero(state, 'attack', 1), (next) =>
      second ? hitHero(next, 'second', HABITS['strikes-twice'].multiplier) : [next, []],
    );
  }
  if (move < setup.opponent.attack + setup.opponent.prepare)
    return [{ ...state, opponent: { ...state.opponent, preparing: true } }, [{ type: 'prepare' }]];
  return guard;
}
