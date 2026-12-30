import { expect, test } from 'vitest';
import { createDuel } from '../../src/rules/duel.ts';
import { heroStats, opponentStats } from '../../src/rules/stats.ts';
import { nextLesson } from '../../src/ui/duel/lessons.ts';

const duel = (ability: 'juste-retour' | 'winged-sandals') =>
  createDuel({
    stats: heroStats('balanced', 4),
    ability,
    opponent: opponentStats({ style: 'swift', nature: 'monster' }, 4, { health: 1, strength: 1 }),
    hard: false,
    seed: 1,
  });

test('a new hero’s ability is introduced, even to someone who knows every action', () => {
  const known = ['attack', 'trick', 'protect', 'ability'] as const;
  expect(nextLesson(duel('winged-sandals'), known)).toBe('winged-sandals');
  expect(nextLesson(duel('winged-sandals'), [...known, 'winged-sandals'])).toBeUndefined();
  expect(nextLesson(duel('juste-retour'), known)).toBeUndefined();
  expect(nextLesson(duel('winged-sandals'), [])).toBe('attack');
});
