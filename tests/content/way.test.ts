import { expect, test } from 'vitest';
import { FIGURES } from '../../src/art/registry.tsx';
import { greece } from '../../src/content.ts';
import { createDuel, heroAct, opponentAct } from '../../src/rules/duel.ts';
import { heroStats, opponentStats } from '../../src/rules/stats.ts';
import { nextLesson } from '../../src/ui/duel/lessons.ts';
import { nearness, stepsLeft, WAY } from '../../src/ui/duel/steps.ts';

const duels = greece.episodes.flatMap((episode) =>
  episode.duels.map((duel) => ({ id: duel.id, episode, duel })),
);

test.each(duels)('$id: a goal comes with what it needs', ({ episode, duel }) => {
  const { habit, far } = greece.opponents[duel.opponent] ?? {};
  const reached = duel.goal === 'reach';
  expect(habit === 'pushes-back').toBe(reached);
  expect(Boolean(far)).toBe(reached);
  expect(episode.text.has(`${duel.id}.goal`)).toBe(reached);
  if (far) expect(FIGURES).toHaveProperty(far.seat);
});

const medusaAt = (level: number) =>
  createDuel({
    stats: heroStats('balanced', level),
    ability: 'winged-sandals',
    opponent: opponentStats(
      { style: 'swift', nature: 'monster', habit: 'pushes-back', fails: 'gaze' },
      level,
      { health: 2, strength: 0.5 },
    ),
    difficulty: 'easy',
    seed: 3,
  });

test('the way has the same number of steps at every level, and ends with the duel', () => {
  for (const level of [1, 12, 38]) {
    let state = medusaAt(level);
    expect(stepsLeft(state.opponent)).toBe(WAY);
    expect(nearness(state.opponent)).toBe(0);
    for (let turn = 0; turn < 200 && !state.winner; turn++) {
      expect(stepsLeft(state.opponent)).toBeGreaterThan(0);
      const before = state.opponent.health;
      [state] = heroAct(state, 'attack');
      expect(state.opponent.health).toBeLessThan(before);
      if (!state.winner && turn % 3 === 0) [state] = opponentAct(state);
      state = { ...state, hero: { ...state.hero, health: state.hero.most } };
    }
    expect(state.winner).toBe('hero');
    expect(stepsLeft(state.opponent)).toBe(0);
    expect(nearness(state.opponent)).toBe(1);
  }
});

test('the goal is the first thing its duel explains, instead of the attack', () => {
  const duel = medusaAt(4);
  const preparing = { ...duel, opponent: { ...duel.opponent, preparing: true } };
  expect(nextLesson(duel, [], 'reach')).toBe('reach');
  // Even when a big blow comes first, and for someone who knows every other action
  expect(nextLesson(preparing, ['attack', 'trick', 'protect'], 'reach')).toBe('reach');
  expect(nextLesson(duel, ['reach'], 'reach')).toBe('trick');
  expect(nextLesson(duel, ['reach', 'trick', 'protect'], 'reach')).toBeUndefined();
});
