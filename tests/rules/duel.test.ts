import { describe, expect, test } from 'vitest';
import { WEAPON_EFFECTS, type WeaponEffect, type WeaponTrait } from '../../src/rules/constants.ts';
import {
  abilityDamage,
  abilityMoment,
  advance,
  attackDamage,
  attackSigns,
  blowTaken,
  canAct,
  createDuel,
  type DuelSetup,
  type DuelState,
  type HeroAction,
  heroAct,
  isComposed,
  nextTurn,
  opponentAct,
  techniqueDamage,
} from '../../src/rules/duel.ts';
import { type OpponentKind, opponentStats } from '../../src/rules/stats.ts';

/** The Minotaur's kind, at level 4: 134.5 + 19.45 × 4, then × 1.5 for a monster */
const heavy = { style: 'heavy', nature: 'monster' } as const;
const REF = 212.3;
const DEFENSE = REF * 1.5;

/** A hero of level 4, with more Force and Défense than most */
const STATS = {
  ...{ health: 195, strength: 245, defense: 220 },
  ...{ cunning: 265, divine: 125, speed: 150 },
};

const setup = (more: Partial<DuelSetup> = {}): DuelSetup => ({
  stats: STATS,
  ability: 'juste-retour',
  opponent: opponentStats(heavy, 4, { health: 1.4, strength: 1.1 }),
  difficulty: 'easy',
  seed: 1,
  ...more,
});

const act = (state: DuelState, ...actions: HeroAction[]) =>
  actions.reduce((current, action) => heroAct(current, action)[0], state);

/** Plays the opponent's turn with the first seed that leads to the wanted event */
function opponentDoes(state: DuelState, wanted: 'blow' | 'prepare' | 'protect' | 'dodge') {
  for (let seed = 1; seed < 500; seed++) {
    const step = opponentAct({ ...state, seed });
    if (step[1][0]?.type === wanted) return step;
  }
  throw new Error(`The opponent never does this: ${wanted}`);
}

/** Damage of the first blow, over many seeds */
const manyBlows = (step: (seed: number) => ReturnType<typeof heroAct>) =>
  Array.from({ length: 6000 }, (_, index) => {
    const blow = step(index * 7919)[1].find((event) => event.type === 'blow');
    return blow?.type === 'blow' ? blow.damage : 0;
  });
const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

test('an attack follows the formula, and takes that much health', () => {
  const duel = createDuel(setup());
  expect(attackDamage(duel)).toBeCloseTo(((REF / 4) * 245) / DEFENSE);
  const [after, events] = heroAct(duel, 'attack');
  const damage = 198 - after.opponent.health;
  expect(events).toEqual([{ type: 'blow', from: 'hero', kind: 'attack', damage, softened: false }]);
});

test('luck changes each blow by 15% at most, on both sides, and evens out', () => {
  const duel = createDuel(setup());
  const preparing = { ...duel, opponent: { ...duel.opponent, preparing: true } };
  const cases = [
    { expected: attackDamage(duel), step: (seed: number) => heroAct({ ...duel, seed }, 'attack') },
    { expected: blowTaken(duel, 2.6), step: (seed: number) => opponentAct({ ...preparing, seed }) },
  ];
  for (const { expected, step } of cases) {
    const blows = manyBlows(step);
    expect(Math.min(...blows)).toBe(Math.round(expected * 0.85));
    expect(Math.max(...blows)).toBe(Math.round(expected * 1.15));
    expect(Math.abs(average(blows) / expected - 1)).toBeLessThan(0.01);
  }
});

test('Coup pour coup has no luck of its own', () => {
  const [hit] = opponentDoes(createDuel(setup()), 'blow');
  const blows = manyBlows((seed) => heroAct({ ...hit, seed }, 'ability'));
  expect(new Set(blows)).toEqual(new Set([abilityDamage(hit)]));
});

test('bars fill in 3 seconds at 150 of speed, and the hero goes first when both are full', () => {
  const duel = createDuel(setup());
  expect(nextTurn(duel)).toEqual({ who: 'hero', seconds: 3 });
  const ready = advance(duel, 3);
  expect(ready.hero.energy).toBe(1);
  expect(ready.opponent.energy).toBeCloseTo(115 / 150);
  const both = createDuel(
    setup({
      effects: [
        { kind: 'full-bar', who: 'hero' },
        { kind: 'full-bar', who: 'opponent' },
      ],
    }),
  );
  expect(nextTurn(both)).toEqual({ who: 'hero', seconds: 0 });
});

test('a trick makes the next attack stronger, once', () => {
  const tricked = act(createDuel(setup()), 'trick');
  expect(attackDamage(tricked)).toBeCloseTo(((REF / 4) * 245 * (1 + 265 / REF)) / DEFENSE);
  expect(attackDamage(act(tricked, 'attack'))).toBe(attackDamage(createDuel(setup())));
});

test('a trick waits until the last one is spent or spoiled', () => {
  const tricked = act(createDuel(setup()), 'trick');
  expect(canAct(tricked, 'trick')).toBe(false);
  expect(canAct(opponentDoes(tricked, 'blow')[0], 'trick')).toBe(true);
  expect(canAct(act(tricked, 'attack'), 'trick')).toBe(true);
});

test('a hit halves the bonus of a trick, once, unless the hero was protected', () => {
  const tricked = act(createDuel(setup()), 'trick');
  const [hit] = opponentDoes(tricked, 'blow');
  expect(hit.hero.trick).toBe(0.5);
  expect(opponentDoes(hit, 'blow')[0].hero.trick).toBe(0.5);
  expect(opponentDoes(act(tricked, 'protect'), 'blow')[0].hero.trick).toBe(1);
});

test('protection lasts until the next turn of the hero', () => {
  const duel = createDuel(setup());
  const guarded = act(duel, 'protect');
  expect(blowTaken(guarded, 1)).toBeCloseTo(blowTaken(duel, 1) * 0.22);
  expect(guarded.hero.protected).toBe(true);
  expect(act(guarded, 'attack').hero.protected).toBe(false);
});

test('a big blow is always prepared a turn before', () => {
  const [preparing] = opponentDoes(createDuel(setup()), 'prepare');
  expect(preparing.opponent.preparing).toBe(true);
  const [after, events] = opponentAct(preparing);
  expect(events[0]).toMatchObject({ type: 'blow', kind: 'big' });
  expect(after.opponent.preparing).toBe(false);
});

test('Coup pour coup sends back the last blow, uses it up, and is ready four turns later', () => {
  const duel = createDuel(setup());
  expect(canAct(duel, 'ability')).toBe(false);
  const [hit] = opponentDoes(duel, 'blow');
  const damage = abilityDamage(hit);
  expect(damage).toBe(Math.round((hit.hero.lastBlow * 1.5 * 125) / REF / 1.5));
  let state = act(hit, 'ability');
  expect(state.opponent.health).toBe(198 - damage);
  expect(state.hero.lastBlow).toBe(0);
  for (const left of [3, 2, 1]) {
    expect(state.hero.recharge).toBe(left);
    [state] = opponentDoes(act(state, 'protect'), 'blow');
  }
  expect(canAct(state, 'ability')).toBe(true);
});

test('the consumables and the thread take the turn, and work once', () => {
  const aids = [
    { id: 'ambrosia', effect: 'heal' },
    { id: 'wine', effect: 'strengthen' },
    { id: 'moly', effect: 'cancel' },
    { id: 'thread', effect: 'recover' },
  ] as const;
  const duel = createDuel(setup({ aids }));
  const use = (id: string) => ({ use: id });
  expect(aids.map(({ id }) => canAct(duel, use(id)))).toEqual([false, true, false, false]);

  const wine = act(duel, use('wine'));
  expect(attackDamage(wine)).toBeCloseTo(((REF / 4) * 245 * 1.8) / DEFENSE);
  expect(blowTaken(wine, 1)).toBeCloseTo(blowTaken(duel, 1) * 1.3);

  const [preparing] = opponentDoes(duel, 'prepare');
  expect(act(preparing, use('moly')).opponent.preparing).toBe(false);

  const [charged] = opponentAct(preparing);
  expect(act(charged, use('thread')).hero.health).toBe(195);
  expect(act(charged, use('ambrosia')).hero.health).toBe(charged.hero.health + 39);
  expect(canAct(act(charged, use('ambrosia')), use('ambrosia'))).toBe(false);
});

test('choices change the start of the duel', () => {
  const start = (...effects: NonNullable<DuelSetup['effects']>) => createDuel(setup({ effects }));
  expect(start({ kind: 'full-bar', who: 'hero' }).hero.energy).toBe(1);
  expect(nextTurn(start({ kind: 'full-bar', who: 'opponent' })).who).toBe('opponent');
  expect(start({ kind: 'less-energy', who: 'opponent' }).opponent.energy).toBe(-0.5);
  expect(start({ kind: 'less-health', who: 'opponent' }).opponent.health).toBe(149);
  expect(start({ kind: 'more-health', who: 'hero' }).hero.health).toBe(205);
  const enraged = start({ kind: 'enraged' });
  expect(attackDamage(enraged)).toBeCloseTo(((REF / 4) * 245) / (DEFENSE * 0.9));
  expect(createDuel(setup({ bonusHealth: 0.1 })).hero.most).toBe(215);
});

const captain = { style: 'guarded', nature: 'human' } as const;

test('a guard softens normal attacks only, and answers them with the right habit', () => {
  const opponent = opponentStats({ ...captain, habit: 'thorny-guard' }, 6, {
    health: 1.8,
    strength: 1.15,
  });
  const [guarded] = opponentDoes(createDuel(setup({ opponent, difficulty: 'hard' })), 'protect');
  const [, events] = heroAct(guarded, 'attack');
  expect(events.map((event) => event.type === 'blow' && event.kind)).toEqual(['attack', 'answer']);
  expect(events[0]).toMatchObject({ softened: true });
  const [, tricked] = heroAct(act(guarded, 'trick'), 'attack');
  expect(tricked).toHaveLength(1);
  expect(tricked[0]).toMatchObject({ kind: 'attack', softened: false });
  // Without the habit, the guard only softens
  const plain = opponentStats(captain, 6, { health: 1.8, strength: 1.15 });
  const [calm] = opponentDoes(
    createDuel(setup({ opponent: plain, difficulty: 'hard' })),
    'protect',
  );
  expect(heroAct(calm, 'attack')[1]).toHaveLength(1);
});

test('a guard cancels the bonus of a trick, whole or weakened, and only while it is up', () => {
  const opponent = opponentStats(captain, 4, { health: 1.8, strength: 1 });
  const duel = createDuel(setup({ opponent }));
  const facing = (guarded: boolean, trick: number) => ({
    ...duel,
    hero: { ...duel.hero, trick },
    opponent: { ...duel.opponent, protected: guarded },
  });
  const plain = attackDamage(facing(false, 0));
  expect(attackDamage(facing(true, 0))).toBeCloseTo(plain * 0.5);
  expect(attackDamage(facing(true, 0.5))).toBeCloseTo(plain);
  expect(attackDamage(facing(true, 1))).toBeCloseTo(plain);
  expect(attackDamage(facing(false, 1))).toBeCloseTo(plain * (1 + 265 / REF));
  // Used up all the same
  expect(act(facing(true, 1), 'attack').hero.trick).toBe(0);
  // Kept while the hero does something else, until the guard is lowered
  const waited = opponentDoes(act(facing(true, 1), 'protect'), 'prepare')[0];
  expect(waited.opponent.protected).toBe(false);
  expect(waited.hero.trick).toBe(1);
});

test('the ability ignores the guard, but not the resistance', () => {
  const send = (kind: OpponentKind) => {
    const opponent = opponentStats(kind, 4, { health: 1.4, strength: 1.1 });
    const duel = createDuel(setup({ opponent }));
    return abilityDamage({ ...duel, hero: { ...duel.hero, lastBlow: 100 } });
  };
  expect(send(heavy)).toBe(Math.round((150 * 125) / REF / 1.5));
  expect(send(captain)).toBe(Math.round((150 * 125) / REF / 1.8));
});

test('an opponent who charges again does it twice at most, always announced', () => {
  let longest = 0;
  const opponent = opponentStats({ ...heavy, habit: 'charges-again' }, 4, {
    health: 1.4,
    strength: 1.1,
  });
  for (let seed = 1; seed < 400; seed++) {
    let state: DuelState = createDuel(
      setup({
        opponent,
        difficulty: 'hard',
        seed,
        stats: { ...STATS, health: 1e6 },
      }),
    );
    let charges = 0;
    for (let turn = 0; turn < 20; turn++) {
      const announced = state.opponent.preparing;
      const [next, events] = opponentAct(state);
      const big = events.some((event) => event.type === 'blow' && event.kind === 'big');
      expect(big).toBe(announced);
      charges = big ? charges + 1 : 0;
      longest = Math.max(longest, charges);
      state = next;
    }
  }
  expect(longest).toBe(2);
});

test('a duel ends at zero health, and nothing more can happen', () => {
  const opponent = { ...opponentStats(heavy, 4, { health: 1, strength: 1 }), health: 10 };
  const [over, events] = heroAct(createDuel(setup({ opponent })), 'attack');
  expect(over.winner).toBe('hero');
  expect(events.at(-1)).toEqual({ type: 'end', winner: 'hero' });
  expect(canAct(over, 'attack')).toBe(false);
});

test('the same seed plays the same duel', () => {
  const run = () => {
    let state = createDuel(setup({ seed: 42 }));
    const log: string[] = [];
    while (!state.winner) {
      const { who, seconds } = nextTurn(state);
      state = advance(state, seconds);
      const [next, events] = who === 'hero' ? heroAct(state, 'attack') : opponentAct(state);
      state = next;
      log.push(JSON.stringify(events));
    }
    return log;
  };
  expect(run()).toEqual(run());
});

test('with the crown, a blow does not weaken the first trick, but weakens the second', () => {
  const tricked = act(createDuel(setup({ itemEffects: ['steady-trick'] })), 'trick');
  const [struck] = opponentDoes(tricked, 'blow');
  expect(struck.hero.trick).toBe(1);
  const again = act({ ...struck, winner: undefined } as unknown as DuelState, 'attack', 'trick');
  expect(opponentDoes(again, 'blow')[0].hero.trick).toBe(0.5);
});

test('with the horn, the first guard takes no time, and covers the next action too', () => {
  const ready = advance(createDuel(setup({ itemEffects: ['swift-guard'] })), 3);
  const [guarded, events] = heroAct(ready, 'protect');
  expect(events).toEqual([{ type: 'protect', who: 'hero', swift: true }]);
  expect(nextTurn(guarded)).toEqual({ who: 'hero', seconds: 0 });
  expect(guarded.turns).toBe(ready.turns);
  expect(canAct(guarded, 'protect')).toBe(false);

  const attacked = act(guarded, 'attack');
  expect(attacked.hero.protected).toBe(true);
  const after = act(attacked, 'attack');
  expect(after.hero.protected).toBe(false);
  // The next guard is an ordinary one
  expect(nextTurn(act(after, 'protect')).seconds).toBeGreaterThan(0);
});

test('with the lyre, the first object used takes no time, and the second one does', () => {
  const aids = [
    { id: 'moly', effect: 'cancel' as const },
    { id: 'maron-wine', effect: 'strengthen' as const },
    { id: 'ambrosia', effect: 'heal' as const },
  ];
  const ready = advance(createDuel(setup({ itemEffects: ['swift-aid'], aids })), 3);
  const guarded = { ...ready, hero: { ...ready.hero, protected: true, recharge: 2 } };
  const warned = { ...guarded, opponent: { ...guarded.opponent, preparing: true } };
  const [used, events] = heroAct(warned, { use: 'moly' });
  expect(events).toEqual([{ type: 'aid', id: 'moly', effect: 'cancel', healed: 0, swift: true }]);
  expect(used.opponent.preparing).toBe(false);
  // Nothing else has moved: his guard is still up, and he acts now
  expect(used.hero).toMatchObject({ protected: true, recharge: 2, itemEffects: [] });
  expect(used.turns).toBe(warned.turns);
  expect(nextTurn(used)).toEqual({ who: 'hero', seconds: 0 });
  const [again] = heroAct(used, { use: 'maron-wine' });
  expect(again.turns).toBe(used.turns + 1);
  expect(nextTurn(again).seconds).toBeGreaterThan(0);
});

test('an answer can lower the defense of the opponent, or make their big blows plain', () => {
  const plain = createDuel(setup());
  const duel = createDuel(
    setup({ effects: [{ kind: 'less-defense', who: 'opponent' }, { kind: 'plain-hints' }] }),
  );
  expect(attackDamage(duel) / attackDamage(plain)).toBeCloseTo(1 / 0.84);
  expect(blowTaken(duel, 1)).toBe(blowTaken(plain, 1));
  expect([plain.opponent.plain, duel.opponent.plain]).toEqual([false, true]);
});

test('with the basin, the ability is ready again after its first use, then recharges', () => {
  const [struck] = opponentDoes(createDuel(setup({ itemEffects: ['ready-ability'] })), 'blow');
  const [again] = opponentDoes(act(struck, 'ability'), 'blow');
  expect(canAct(again, 'ability')).toBe(true);
  const [last] = opponentDoes(act(again, 'ability'), 'blow');
  expect(last.hero.recharge).toBe(3);
  expect(canAct(last, 'ability')).toBe(false);
});

test('with the pine, the first attack on a big blow being prepared stops it', () => {
  const armed = createDuel(setup({ itemEffects: ['charge-breaker'] }));
  // Kept as long as nothing is being prepared
  const [ready] = opponentDoes(act(armed, 'attack'), 'prepare');
  const [after, [blow]] = heroAct(ready, 'attack');
  expect(blow).toMatchObject({ type: 'blow', broke: true });
  expect(after.opponent.preparing).toBe(false);
  const [twice] = opponentDoes(after, 'prepare');
  const [next, [ordinary]] = heroAct(twice, 'attack');
  expect(ordinary).not.toHaveProperty('broke');
  expect(next.opponent.preparing).toBe(true);
});

const winged = (more: Partial<DuelSetup> = {}) =>
  createDuel(setup({ ability: 'winged-sandals', ...more }));

test('the winged sandals dodge a blow that comes before the next turn', () => {
  const [ready, events] = heroAct(act(winged(), 'trick'), 'ability');
  expect(events).toEqual([{ type: 'poise' }]);
  const [missed, [dodge]] = opponentDoes(ready, 'dodge');
  expect(dodge).toEqual({ type: 'dodge', kind: 'attack' });
  // The trick stays whole, and nothing was received
  expect(missed.hero).toMatchObject({ trick: 1, dodging: false, lastBlow: 0 });
  expect(missed.hero.health).toBe(missed.hero.most);
  // Only one blow, and only until he acts again
  expect(opponentDoes(missed, 'blow')[0].hero.health).toBeLessThan(missed.hero.most);
  expect(act(ready, 'attack').hero.dodging).toBe(false);
  expect(canAct(act(ready, 'attack'), 'ability')).toBe(false);
});

test('a dodge gives energy back, more with Divin', () => {
  const regained = (divine: number) => {
    const stats = { ...STATS, strength: 195, defense: 195, divine: 125 + 8 * divine };
    const [after] = opponentDoes(act(winged({ stats }), 'ability'), 'dodge');
    return after.hero.energy;
  };
  expect(regained(0)).toBeGreaterThan(0);
  expect(regained(10)).toBeGreaterThan(regained(0));
  expect(regained(10)).toBeLessThanOrEqual(1);
});

test('with the cap, the first trick serves two attacks, the next ones only one', () => {
  const duel = act(createDuel(setup({ itemEffects: ['double-trick'] })), 'trick');
  const [once, [first]] = heroAct(duel, 'attack');
  expect(first).toMatchObject({ kind: 'tricked' });
  const [twice, [second]] = heroAct(once, 'attack');
  expect(second).toMatchObject({ kind: 'tricked' });
  expect(twice.hero.trick).toBe(0);
  expect(act(twice, 'trick', 'attack').hero.trick).toBe(0);
});

const armed = (...traits: WeaponTrait[]) => createDuel(setup({ weapon: { traits } }));
const guarding = (duel: DuelState) => ({
  ...duel,
  opponent: { ...duel.opponent, protected: true },
});

test('with « Achève », one attack is enough once the opponent is almost beaten', () => {
  const duel = armed('finish');
  const left = (share: number) => ({
    ...duel,
    opponent: { ...duel.opponent, health: Math.floor(duel.opponent.most * share) },
  });
  for (let seed = 0; seed < 50; seed++) {
    const [after, [blow]] = heroAct({ ...left(0.2), seed }, 'attack');
    expect(after.winner).toBe('hero');
    expect(blow).toMatchObject({ signs: ['finish'] });
  }
  expect(attackDamage(left(0.25))).toBe(attackDamage(duel));
  expect(attackSigns(left(0.25))).toEqual([]);
});

test('with « Traverse la garde », a guard softens nothing and gives nothing back, but still wastes a trick', () => {
  const plain = createDuel(setup());
  const duel = guarding(armed('through-guard'));
  expect(attackDamage(duel)).toBe(attackDamage(plain));
  expect(attackDamage(guarding(plain))).toBe(attackDamage(plain) / 2);
  const [after, [blow]] = heroAct(duel, 'attack');
  expect(blow).toMatchObject({ kind: 'attack', softened: false, signs: ['through-guard'] });
  // The guard stays: it is not the one of the wrestler
  expect(after.opponent.protected).toBe(true);
  const tricked = guarding(act(armed('through-guard'), 'trick'));
  expect(attackDamage(tricked)).toBe(attackDamage(plain));
  expect(act(tricked, 'attack').hero.trick).toBe(0);
  // Procuste
  const thorny = { ...duel.setup.opponent, habit: 'thorny-guard' as const };
  const facing = (traits: WeaponTrait[]) =>
    guarding(createDuel(setup({ opponent: thorny, weapon: { traits } })));
  expect(heroAct(facing([]), 'attack')[1]).toHaveLength(2);
  expect(heroAct(facing(['through-guard']), 'attack')[1]).toHaveLength(1);
});

test('« Lente » fills the bar more slowly, « Coups légers » takes a little from an attack', () => {
  expect(nextTurn(armed('slow')).seconds).toBeCloseTo(3 / 0.97);
  expect(advance(armed('slow'), 3).hero.energy).toBeCloseTo(0.97);
  expect(attackDamage(armed('light'))).toBeCloseTo(0.92 * attackDamage(createDuel(setup())));
});

test('a weapon changes « Attaquer » only: neither the power, a technique nor an object', () => {
  for (const traits of [
    ['through-guard', 'slow'],
    ['finish', 'light'],
  ] as WeaponTrait[][]) {
    const more = { techniques: ['charge'] as const, aids: [{ id: 'a', effect: 'heal' as const }] };
    const [plain, duel] = [setup(more), setup({ ...more, weapon: { traits } })].map((each) => {
      const [hit] = opponentDoes(createDuel(each), 'blow');
      return guarding({ ...hit, seed: 3 });
    }) as [DuelState, DuelState];
    expect(techniqueDamage(duel, 'charge')).toBe(techniqueDamage(plain, 'charge'));
    expect(abilityDamage(duel)).toBe(abilityDamage(plain));
    for (const action of ['ability', { technique: 'charge' }, { use: 'a' }] as HeroAction[])
      expect(heroAct(duel, action)[1]).toEqual(heroAct(plain, action)[1]);
  }
});

const E = WEAPON_EFFECTS;
const forged = (...effects: WeaponEffect[]) =>
  createDuel(setup({ weapon: { traits: [], effects } }));
const usual = attackDamage(createDuel(setup()));

describe('the effects of the forge', () => {
  test('« Riposte »: the first attack after a guard that took a blow', () => {
    const ready = act(forged('riposte'), 'protect');
    expect(attackSigns(ready)).toEqual([]);
    const [struck] = opponentDoes(ready, 'blow');
    expect(attackSigns(struck)).toEqual(['riposte']);
    expect(attackDamage(struck)).toBeCloseTo(usual * E.riposte.blow);
    expect(attackSigns(act(struck, 'attack'))).toEqual([]);
    // Not after a blow that no guard took
    expect(attackSigns(opponentDoes(forged('riposte'), 'blow')[0])).toEqual([]);
  });

  test('« Ouverture »: the first attack of the duel, never more than ×3 in all', () => {
    const duel = forged('opening');
    expect(attackDamage(duel)).toBeCloseTo(usual * E.opening.blow);
    expect(attackSigns(act(duel, 'attack'))).toEqual([]);
    const ready = (from: DuelState, wine = false) => ({
      ...from,
      hero: { ...from.hero, trick: 1, wine },
    });
    const plain = createDuel(setup());
    const most = Math.max(usual * E.opening.most, attackDamage(ready(plain)));
    expect(attackDamage(ready(duel))).toBeCloseTo(
      Math.min(most, attackDamage(ready(plain)) * E.opening.blow),
    );
    // Above already: it adds nothing, and takes nothing away
    expect(attackDamage(ready(plain, true))).toBeGreaterThan(usual * E.opening.most);
    expect(attackDamage(ready(duel, true))).toBe(attackDamage(ready(plain, true)));
  });

  test('« Élan »: the next use of the power is stronger for each attack, then usual again', () => {
    const struck = (duel: DuelState) => ({ ...duel, hero: { ...duel.hero, lastBlow: 60 } });
    const plain = abilityDamage(struck(createDuel(setup())));
    let duel = forged('surge');
    for (let blow = 1; blow <= E.surge.times + 1; blow++) {
      duel = act(duel, 'attack');
      const steps = Math.min(blow, E.surge.times);
      expect(abilityDamage(struck(duel)) / plain).toBeCloseTo(1 + E.surge.power * steps, 1);
    }
    expect(attackSigns(duel)).toEqual([]);
    expect(act(struck(duel), 'ability').hero.surges).toBe(0);
  });

  test('« Finesse »: a guard stops a trick, which stays ready', () => {
    const duel = guarding(act(forged('finesse'), 'trick'));
    expect(attackSigns(duel)).toEqual(['finesse']);
    const [after, [blow]] = heroAct(duel, 'attack');
    expect(after.hero.trick).toBe(1);
    expect(blow).toMatchObject({ kind: 'attack', signs: ['finesse'] });
    const open = { ...after, opponent: { ...after.opponent, protected: false } };
    expect(heroAct(open, 'attack')[1][0]).toMatchObject({ kind: 'tricked' });
  });

  test('« Estocade » and « Sang-froid »: with little health left, theirs or his', () => {
    const low = (duel: DuelState, side: 'hero' | 'opponent', share: number) => ({
      ...duel,
      [side]: { ...duel[side], health: Math.floor(duel[side].most * share) },
    });
    const thrust = forged('thrust');
    expect(attackDamage(low(thrust, 'opponent', E.thrust.under))).toBeCloseTo(
      usual * E.thrust.blow,
    );
    expect(attackSigns(low(thrust, 'opponent', E.thrust.under + 0.05))).toEqual([]);
    const calm = forged('composure');
    expect(isComposed(low(calm, 'hero', E.composure.under + 0.05))).toBe(false);
    const hurt = low(calm, 'hero', E.composure.under);
    expect(isComposed(hurt)).toBe(true);
    expect(nextTurn(hurt).seconds).toBeCloseTo(nextTurn(calm).seconds / E.composure.speed);
  });

  test('« Secousse »: each attack takes a little of their bar, which never goes below nothing', () => {
    const duel = forged('jolt');
    const at = (energy: number) =>
      act({ ...duel, opponent: { ...duel.opponent, energy } }, 'attack').opponent.energy;
    expect(at(0.5)).toBeCloseTo(0.5 - E.jolt.energy);
    expect(at(E.jolt.energy / 2)).toBe(0);
  });

  test('« Équilibre »: half of « Lente » is left', () => {
    const slow = (...effects: WeaponEffect[]) =>
      createDuel(setup({ weapon: { traits: ['slow'], effects } }));
    expect(advance(slow('balance'), 3).hero.energy).toBeCloseTo(1 - 0.03 * E.balance.slow);
    expect(advance(slow(), 3).hero.energy).toBeCloseTo(0.97);
  });

  test('« Martèlement »: one attack out of three', () => {
    const whole = (state: DuelState) => ({
      ...state,
      opponent: { ...state.opponent, health: state.opponent.most },
    });
    let duel = forged('pounding');
    for (let blow = 1; blow <= 6; blow++) {
      expect(attackSigns(duel)).toEqual(blow % E.pounding.every === 0 ? ['pounding'] : []);
      // Someone who never falls
      duel = act(whole(duel), 'attack');
    }
    expect(attackDamage(act(forged('pounding'), 'attack', 'attack'))).toBeCloseTo(
      usual * E.pounding.blow,
    );
  });

  test('« Ébranlement »: their defense goes down with the first attacks, until the end', () => {
    const states = [forged('breach')];
    for (let blow = 0; blow < E.breach.times + 2; blow++)
      states.push(act(states.at(-1) as DuelState, 'attack'));
    const first = states[0] as DuelState;
    const left = states.map(({ opponent }) => opponent.defense / first.opponent.defense);
    for (const [blows, share] of left.entries())
      expect(share).toBeCloseTo(1 - E.breach.defense * Math.min(blows, E.breach.times));
  });

  test('« Crochet »: the first guard is gone through and removed, with the trick, once', () => {
    const duel = act(forged('hook'), 'trick');
    const facing = guarding({ ...duel, opponent: { ...duel.opponent, energy: 0.8 } });
    expect(attackSigns(facing)).toEqual(['hook']);
    const [after, [blow]] = heroAct(facing, 'attack');
    expect(blow).toMatchObject({ kind: 'tricked', softened: false, signs: ['hook'] });
    expect(after.opponent.protected).toBe(false);
    expect(after.opponent.energy).toBeCloseTo(0.8 * E.hook.left);
    expect(attackSigns(guarding(after))).toEqual([]);
    expect(attackDamage(guarding(after))).toBeCloseTo(usual / 2);
  });

  test('an effect changes « Attaquer » only, except « Élan » and « Sang-froid », which say so', () => {
    const more = { techniques: ['charge'] as const };
    const effects = Object.keys(E).filter((id) => id !== 'surge') as WeaponEffect[];
    for (const effect of effects) {
      const plain = createDuel(setup(more));
      const duel = createDuel(setup({ ...more, weapon: { traits: [], effects: [effect] } }));
      expect(techniqueDamage(duel, 'charge'), effect).toBe(techniqueDamage(plain, 'charge'));
      expect(abilityDamage(duel), effect).toBe(abilityDamage(plain));
      for (const action of ['protect', 'trick', { technique: 'charge' }] as HeroAction[])
        expect(heroAct(duel, action)[1], effect).toEqual(heroAct(plain, action)[1]);
    }
  });
});

test('with the shield, the first big blow under a guard fills the energy, once', () => {
  const duel = act(createDuel(setup({ itemEffects: ['mirror-guard'] })), 'protect');
  const big = { ...duel, opponent: { ...duel.opponent, preparing: true } };
  const [after] = opponentAct(big);
  expect(after.hero.energy).toBe(1);
  expect(after.hero.itemEffects).toEqual([]);
  expect(nextTurn(after)).toEqual({ who: 'hero', seconds: 0 });
  // Not for an ordinary blow, nor without a guard
  expect(opponentDoes(duel, 'blow')[0].hero.itemEffects).toEqual(['mirror-guard']);
  const open = { ...big, hero: { ...big.hero, protected: false } };
  expect(opponentAct(open)[0].hero).toMatchObject({ energy: 0, itemEffects: ['mirror-guard'] });
});

test('the best moment of Coup pour coup is when it takes more than an attack', () => {
  const duel = createDuel(setup());
  const struck = (lastBlow: number) => ({ ...duel, hero: { ...duel.hero, lastBlow } });
  expect(abilityMoment(duel)).toBe('rest');
  expect(abilityMoment(struck(10))).toBe('ready');
  expect(abilityMoment(struck(200))).toBe('best');
  // Behind a guard, an attack takes less
  const between = Math.ceil((attackDamage(duel) * 0.6) / abilityDamage(struck(1000))) * 1000;
  const guarded = struck(between);
  expect(abilityMoment({ ...guarded, opponent: { ...guarded.opponent, protected: true } })).toBe(
    'best',
  );
  expect(abilityMoment({ ...struck(200), hero: { ...struck(200).hero, recharge: 2 } })).toBe(
    'rest',
  );
  // An attack that ends the duel is as good
  const last = struck(200);
  expect(abilityMoment({ ...last, opponent: { ...last.opponent, health: 5 } })).toBe('ready');
});

test('the best moment of the winged sandals is a big blow that comes before the next turn', () => {
  const duel = createDuel(setup({ ability: 'winged-sandals' }));
  const facing = (energy: number, preparing: boolean) => ({
    ...duel,
    opponent: { ...duel.opponent, energy, preparing },
  });
  expect(abilityMoment(facing(0.9, false))).toBe('ready');
  expect(abilityMoment(facing(0.9, true))).toBe('best');
  // Slower than the hero: he plays again first
  expect(abilityMoment(facing(0, true))).toBe('ready');
  const { hero } = duel;
  expect(abilityMoment({ ...facing(0.9, true), hero: { ...hero, dodging: true } })).toBe('rest');
});
