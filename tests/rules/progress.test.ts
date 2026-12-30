import { expect, test } from 'vitest';
import {
  addXp,
  battleXp,
  bestWin,
  isOpen,
  nextDifficulty,
  noticedXp,
} from '../../src/rules/progress.ts';

const first = { earlierWins: 0, levelsAbove: 0, noticed: 0 };

test('winning a first tale in Easy, then Medium, leads to level 6', () => {
  const easy = addXp({ level: 1, xp: 0 }, battleXp('easy', first));
  expect(easy).toEqual({ level: 4, xp: 0 });
  expect(addXp(easy, battleXp('medium', first))).toEqual({ level: 6, xp: 0 });
});

test('replays give half, then a quarter', () => {
  const xp = [0, 1, 2, 9].map((earlierWins) => battleXp('medium', { ...first, earlierWins }));
  expect(xp).toEqual([900, 450, 225, 225]);
});

test('a stronger player wins less, but never under a quarter of the first win', () => {
  const xp = [0, 1, 3, 8].map((levelsAbove) => battleXp('easy', { ...first, levelsAbove }));
  expect(xp).toEqual([600, 480, 240, 150]);
  expect(battleXp('easy', { earlierWins: 5, levelsAbove: 8, noticed: 0 })).toBe(150);
  expect(battleXp('hard', { ...first, levelsAbove: -3 })).toBe(1200);
});

test('looking closer adds a tenth of the first win', () => {
  expect(battleXp('easy', { ...first, noticed: 1 })).toBe(660);
  expect([noticedXp('easy'), noticedXp('medium'), noticedXp('hard')]).toEqual([60, 90, 120]);
});

test('each difficulty opens the next', () => {
  expect(isOpen({}, 'easy')).toBe(true);
  expect(isOpen({}, 'medium')).toBe(false);
  expect(isOpen({ easy: 1 }, 'medium')).toBe(true);
  expect(isOpen({ easy: 1 }, 'hard')).toBe(false);
  expect(nextDifficulty('hard')).toBeUndefined();
  expect(bestWin({ easy: 3, medium: 1 })).toBe('medium');
  expect(bestWin({})).toBeUndefined();
});
