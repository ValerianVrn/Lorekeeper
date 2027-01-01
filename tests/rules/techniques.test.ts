// The habits of opponents, the goal of a duel and the techniques (spec.md, section 3.8)
import { describe, expect, test } from 'vitest';
import {
  DIFFICULTIES,
  type Difficulty,
  HABITS,
  type HabitId,
  TECHNIQUE_IDS,
  TECHNIQUES,
  type TechniqueId,
} from '../../src/rules/constants.ts';
import {
  advance,
  attackDamage,
  blowTaken,
  canAct,
  createDuel,
  type DuelSetup,
  type DuelState,
  type HeroAction,
  heroAct,
  isFaster,
  nextTurn,
  opponentAct,
  opponentSpeed,
  secondsLeft,
  techniqueDamage,
} from '../../src/rules/duel.ts';
import { type OpponentKind, opponentStats } from '../../src/rules/stats.ts';

const start = (kind: Partial<OpponentKind> = {}, more: Partial<DuelSetup> = {}): DuelState =>
  createDuel({
    stats: {
      ...{ health: 195, strength: 195, defense: 195 },
      ...{ cunning: 265, divine: 125, speed: 150 },
    },
    ability: 'juste-retour',
    opponent: opponentStats({ style: 'guarded', nature: 'human', ...kind }, 4, {
      health: 2,
      strength: 1,
    }),
    difficulty: 'medium',
    seed: 1,
    techniques: TECHNIQUE_IDS,
    ...more,
  });
const opponentWith = (state: DuelState, more: Partial<DuelState['opponent']>): DuelState => ({
  ...state,
  opponent: { ...state.opponent, ...more },
});
const heroWith = (state: DuelState, more: Partial<DuelState['hero']>): DuelState => ({
  ...state,
  hero: { ...state.hero, ...more },
});
const use = (state: DuelState, technique: TechniqueId) => heroAct(state, { technique });
/** The blow of one step, without luck: the average over many seeds */
const mean = (state: DuelState, action: HeroAction) => {
  let sum = 0;
  for (let seed = 0; seed < 3000; seed++) {
    const [blow] = heroAct({ ...state, seed: seed * 7919 }, action)[1];
    sum += blow?.type === 'blow' ? blow.damage : 0;
  }
  return sum / 3000;
};
/** Share of opponent turns, over many seeds, where something happens */
const often = (state: DuelState, happens: (after: ReturnType<typeof opponentAct>) => boolean) => {
  let count = 0;
  for (let seed = 0; seed < 4000; seed++)
    if (happens(opponentAct({ ...state, seed: seed * 7919 }))) count++;
  return count / 4000;
};

describe('techniques', () => {
  test('each one works once, and uses the turn, except the song', () => {
    const ready = opponentWith(advance(start(), 1), { preparing: true });
    for (const technique of TECHNIQUE_IDS) {
      const [after] = use(ready, technique);
      expect(canAct(after, { technique }), technique).toBe(false);
      expect(after.turns, technique).toBe(technique === 'song' ? 0 : 1);
      expect(after.hero.energy > 0, technique).toBe(technique === 'song');
      // The others are still there
      expect(after.hero.techniques).toHaveLength(TECHNIQUE_IDS.length - 1);
    }
    expect(canAct(start({}, { techniques: [] }), { technique: 'kick' })).toBe(false);
  });

  test('their blows follow the attack, and luck', () => {
    const duel = start();
    const plain = attackDamage(duel);
    for (const technique of ['kick', 'hold', 'charge'] as const) {
      const share = TECHNIQUES[technique].blow;
      expect(techniqueDamage(duel, technique)).toBeCloseTo(plain * share);
      expect(mean(duel, { technique }) / (plain * share)).toBeCloseTo(1, 1);
    }
  });

  test('a trick that is ready stays, and adds nothing. The wine neither', () => {
    const duel = start();
    const tricked = heroWith(duel, { trick: 1, wine: true });
    for (const technique of TECHNIQUE_IDS.filter((id) => id !== 'song')) {
      expect(techniqueDamage(tricked, technique)).toBe(techniqueDamage(duel, technique));
      expect(use(tricked, technique)[0].hero).toMatchObject({ trick: 1, wine: true });
    }
  });

  test('the kick empties the bar, and a big blow stays prepared', () => {
    const duel = opponentWith(start(), { energy: 0.8, preparing: true });
    expect(use(duel, 'kick')[0].opponent).toMatchObject({ energy: 0, preparing: true });
  });

  test('the hold goes through a guard and removes it; the others are softened', () => {
    const guarded = opponentWith(start(), { protected: true });
    const [held, [blow]] = use(guarded, 'hold');
    expect(held.opponent.protected).toBe(false);
    expect(blow).toMatchObject({ kind: 'technique', technique: 'hold', softened: false });
    expect(techniqueDamage(guarded, 'hold')).toBe(techniqueDamage(start(), 'hold'));
    const [kicked, [soft]] = use(guarded, 'kick');
    expect(kicked.opponent.protected).toBe(true);
    expect(soft).toMatchObject({ softened: true });
    expect(techniqueDamage(guarded, 'kick')).toBeCloseTo(techniqueDamage(start(), 'kick') * 0.5);
  });

  test('the hammer halves the speed of the opponent until the end of their next turn', () => {
    const duel = start();
    let [state] = use(duel, 'hammer');
    for (const share of [0.5, 1, 1]) {
      expect(opponentSpeed(state) / opponentSpeed(duel)).toBe(share);
      [state] = opponentAct(state);
    }
  });

  test('after a charge, blows hurt more until the next turn of the hero', () => {
    const duel = start();
    const [open] = use(duel, 'charge');
    expect(blowTaken(open, 1)).toBeCloseTo(blowTaken(duel, 1) * 1.5);
    expect(heroAct(open, 'trick')[0].hero.open).toBe(false);
  });

  test('the gaze stops the bar of the opponent until the next turn of the hero', () => {
    for (const energy of [0.7, 1]) {
      const [stopped] = use(opponentWith(start(), { energy }), 'gaze');
      const next = nextTurn(stopped);
      expect(next).toEqual({ who: 'hero', seconds: 3 });
      const waited = advance(stopped, next.seconds);
      expect(waited.opponent.energy).toBe(energy);
      expect(nextTurn(waited).who).toBe('hero');
      const [free] = heroAct(waited, 'trick');
      expect(secondsLeft(free).opponent).toBeLessThan(5);
    }
  });

  test('the song cancels the big blow being prepared, at that moment only, and he plays again', () => {
    const duel = advance(start(), 3);
    expect(canAct(duel, { technique: 'song' })).toBe(false);
    const guarded = heroWith(opponentWith(duel, { preparing: true, secondCharge: true }), {
      protected: true,
      recharge: 2,
    });
    const [after, events] = use(guarded, 'song');
    expect(events).toEqual([{ type: 'song' }]);
    expect(after.opponent).toMatchObject({ preparing: false, secondCharge: false });
    expect(after.hero).toMatchObject({ protected: true, recharge: 2 });
    expect(nextTurn(after)).toEqual({ who: 'hero', seconds: 0 });
  });

  test('one that fails still lands its blow, is used up, and does nothing else', () => {
    const facing = (fails: TechniqueId) =>
      opponentWith(advance(start({ fails }), 1), {
        preparing: true,
        protected: fails === 'hold',
      });
    for (const technique of TECHNIQUE_IDS) {
      const before = facing(technique);
      const [after, [event]] = use(before, technique);
      expect(event).toMatchObject({ failed: true });
      expect(canAct(after, { technique })).toBe(false);
      const { health, ...rest } = after.opponent;
      const { health: whole, ...same } = before.opponent;
      expect(rest).toEqual(same);
      expect(health < whole, technique).toBe(technique !== 'song');
    }
    // The charge of someone who is not moved is only an attack, and he is open all the same
    const firm = opponentWith(facing('charge'), { protected: false });
    expect(techniqueDamage(firm, 'charge')).toBeCloseTo(attackDamage(firm));
    expect(use(firm, 'charge')[0].hero.open).toBe(true);
  });
});

describe('habits', () => {
  const rising = (values: number[]) => values.every((value, i) => value >= (values[i - 1] ?? 0));
  const facing = (habit: HabitId | undefined, difficulty: Difficulty, more = {}) =>
    start({ habit, ...more }, { difficulty });

  test('striking twice, more often when it is harder', () => {
    const twice = ([, events]: ReturnType<typeof opponentAct>) =>
      events.some((event) => event.type === 'blow' && event.kind === 'second');
    const shares = DIFFICULTIES.map((difficulty) =>
      often(facing('strikes-twice', difficulty, { style: 'swift' }), twice),
    );
    expect(shares[0]).toBeGreaterThan(0.1);
    expect(rising(shares)).toBe(true);
    expect(often(facing(undefined, 'hard', { style: 'swift' }), twice)).toBe(0);
  });

  test('faster once under half of the health', () => {
    for (const difficulty of DIFFICULTIES) {
      const duel = facing('second-wind', difficulty);
      const under = opponentWith(duel, { health: Math.floor(duel.opponent.most / 2) });
      expect([isFaster(duel), isFaster(under)]).toEqual([false, true]);
      const { speed } = HABITS['second-wind'];
      expect(opponentSpeed(under) / opponentSpeed(duel)).toBeCloseTo(speed[difficulty]);
      expect(secondsLeft(under).opponent).toBeLessThan(secondsLeft(duel).opponent);
    }
  });

  test('taking a guard when a trick is ready', () => {
    const guards = ([after]: ReturnType<typeof opponentAct>) => after.opponent.protected;
    for (const difficulty of DIFFICULTIES) {
      const duel = facing('reads-tricks', difficulty);
      const usual = often(duel, guards);
      expect(often(heroWith(duel, { trick: 1 }), guards)).toBeGreaterThan(usual + 0.15);
      // A big blow already prepared still comes
      const preparing = heroWith(opponentWith(duel, { preparing: true }), { trick: 1 });
      expect(often(preparing, guards)).toBe(0);
    }
  });

  test('pushing back: a part of the way, more for a big blow, nothing behind a guard', () => {
    const duel = opponentWith(facing('pushes-back', 'hard', { style: 'swift' }), { health: 50 });
    const pushed = (state: DuelState) => {
      const [after, [event]] = opponentAct(state);
      const back = event?.type === 'blow' ? (event.pushed ?? 0) : 0;
      expect(after.opponent.health - state.opponent.health).toBe(back);
      return back;
    };
    const ready = opponentWith(duel, { preparing: true });
    const { attack, big } = HABITS['pushes-back'];
    expect(pushed(ready)).toBe(Math.round(duel.opponent.most * big.hard));
    expect(big.hard).toBeGreaterThan(attack.hard);
    expect(pushed(heroWith(ready, { protected: true }))).toBe(0);
    expect(pushed(heroWith(ready, { dodging: true }))).toBe(0);
    // Never further than the start
    expect(pushed(opponentWith(ready, { health: duel.opponent.most - 3 }))).toBe(3);
    expect(pushed(opponentWith(ready, { health: duel.opponent.most }))).toBe(0);
  });
});
