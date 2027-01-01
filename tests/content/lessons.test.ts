import { expect, test } from 'vitest';
import { createDuel } from '../../src/rules/duel.ts';
import { heroStats, opponentStats } from '../../src/rules/stats.ts';
import { nextLesson, powerIsNew } from '../../src/ui/duel/lessons.ts';

const duel = (ability: 'juste-retour' | 'winged-sandals') =>
  createDuel({
    stats: heroStats('balanced', 4),
    ability,
    opponent: opponentStats({ style: 'swift', nature: 'monster' }, 4, { health: 1, strength: 1 }),
    difficulty: 'easy',
    seed: 1,
  });

test('the power has its own page the first time it can be used, even for someone who knows every action', () => {
  const known = ['attack', 'trick', 'protect', 'ability'] as const;
  expect(powerIsNew(duel('winged-sandals'), known)).toBe(true);
  expect(powerIsNew(duel('winged-sandals'), [...known, 'winged-sandals'])).toBe(false);
  // Whatever else is still to learn
  expect(powerIsNew(duel('winged-sandals'), [])).toBe(true);
  // No blow to send back yet, then one
  const { hero, ...rest } = duel('juste-retour');
  expect(powerIsNew({ ...rest, hero }, [])).toBe(false);
  expect(powerIsNew({ ...rest, hero: { ...hero, lastBlow: 40 } }, [])).toBe(true);
  // Learnt in an older save
  expect(powerIsNew({ ...rest, hero: { ...hero, lastBlow: 40 } }, known)).toBe(false);
});

test('the lessons of a duel are about the other actions', () => {
  const known = ['attack', 'trick', 'protect'] as const;
  expect(nextLesson(duel('winged-sandals'), known)).toBeUndefined();
  expect(nextLesson(duel('juste-retour'), known)).toBeUndefined();
  expect(nextLesson(duel('winged-sandals'), [])).toBe('attack');
});
