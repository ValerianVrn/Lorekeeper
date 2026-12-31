import { expect, test } from 'vitest';
import type { Preparation } from '../../src/battle.ts';
import { greece } from '../../src/content.ts';
import type { Stat } from '../../src/rules/constants.ts';
import { statGains } from '../../src/ui/setup/gains.ts';

const episode = greece.episodes.find(({ id }) => id === 'theseus-minotaur');
const [duel] = episode?.duels ?? [];
if (episode?.kind !== 'battle' || !duel) throw new Error('No duel');

const gains = (stat: Stat, change: Partial<Preparation> = {}) =>
  statGains(
    episode,
    duel,
    { level: 4, difficulty: 'medium', points: {}, items: [], consumables: [], ...change },
    stat,
  );

test('points and items each say what they change, in percent', () => {
  expect(gains('strength')).toEqual({ points: 0, items: 0 });
  expect(gains('strength', { points: { strength: 8 } })).toEqual({ points: 21, items: 0 });
  expect(gains('defense', { points: { defense: 10 } }).points).toBe(-20);
  expect(gains('cunning', { points: { cunning: 10 } }).points).toBe(38);
  const items = ['aegeus-sandals'];
  expect(gains('speed', { items, points: { speed: 5 } })).toEqual({ points: -6, items: -6 });
});

test('the opponent never changes these numbers', () => {
  const points = { strength: 8, defense: 4, divine: 8 };
  for (const stat of ['strength', 'defense', 'divine'] as const)
    expect(gains(stat, { points, difficulty: 'hard' })).toEqual(gains(stat, { points }));
});
