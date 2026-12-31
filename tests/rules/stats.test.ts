import { expect, test } from 'vitest';
import { PROFILES } from '../../src/rules/constants.ts';
import {
  canAddPoint,
  heroStats,
  itemSlots,
  mostPoints,
  opponentLevel,
  opponentStats,
  pointsAt,
  power,
  reachablePoints,
  recommendedLevel,
  recommendedPower,
  taleLevel,
} from '../../src/rules/stats.ts';
import { spreadPoints } from '../duels/limits.ts';

const sandals = { stat: 'speed', rarity: 'common' } as const;

test('a level 4 Thésée has the stats of the approved drawing, rounded to 5', () => {
  const stats = heroStats('balanced', 4, { strength: 10, defense: 5 }, [sandals]);
  expect(stats).toEqual({
    health: 195,
    strength: 245,
    defense: 220,
    cunning: 265,
    divine: 125,
    speed: 160,
  });
  expect(power('balanced', 4, { strength: 10, defense: 5 }, [sandals])).toBe(1210);
});

test('every profile adds up to 5', () => {
  for (const profile of Object.values(PROFILES)) {
    expect(Object.values(profile).reduce((sum, value) => sum + value, 0)).toBeCloseTo(5);
  }
});

test('moving a point never changes the power', () => {
  const one = power('balanced', 6, { cunning: 15, speed: 5 });
  expect(power('balanced', 6, { health: 10, divine: 10 })).toBe(one);
});

test('points are limited by the level, by stat and in speed', () => {
  expect([1, 4, 9].map(pointsAt)).toEqual([5, 20, 45]);
  expect([1, 4, 6].map((level) => mostPoints(level, 'health'))).toEqual([10, 15, 20]);
  expect(mostPoints(40, 'speed')).toBe(25);
  expect(reachablePoints(4, {}, 'health')).toBe(15);
  expect(reachablePoints(4, { health: 15, defense: 2 }, 'defense')).toBe(5);
  expect(canAddPoint(4, { health: 15 }, 'health')).toBe(false);
  expect(canAddPoint(4, { health: 15 }, 'defense')).toBe(true);
  expect(canAddPoint(4, { health: 15, defense: 5 }, 'defense')).toBe(false);
});

test('items give a share of the level, and a second one on the same stat counts half', () => {
  const bonus = (level: number, ...items: Parameters<typeof heroStats>[3] & {}) =>
    heroStats('balanced', level, {}, items).strength - heroStats('balanced', level).strength;
  const unique = { stat: 'strength', rarity: 'unique' } as const;
  const common = { stat: 'strength', rarity: 'common' } as const;
  expect(bonus(4, common)).toBe(20);
  expect(bonus(4, unique)).toBe(60);
  expect(bonus(4, common, unique)).toBe(70);
});

test('Vitesse grows with the level, for opponents and items alike, up to level 30', () => {
  const swift = (level: number) =>
    opponentStats({ style: 'swift', nature: 'human' }, level, { health: 1, strength: 1 }).speed;
  expect(swift(8)).toBe(150);
  expect(swift(30)).toBeCloseTo(183.67);
  expect(swift(38)).toBe(swift(30));
  // The points of a balanced hero keep him a little faster than a swift opponent
  for (let level = 1; level <= 38; level++) {
    const lead = heroStats('balanced', level, spreadPoints(pointsAt(level))).speed / swift(level);
    expect(lead).toBeGreaterThan(1.06);
    expect(lead).toBeLessThan(1.1);
  }
  const worn = (level: number) => heroStats('balanced', level, {}, [sandals]).speed - 150;
  expect([1, 8, 30, 38].map(worn)).toEqual([9, 10, 12, 12]);
});

test('levels, slots and recommended power', () => {
  expect([0, 1, 2, 3, 4, 9, 24].map(taleLevel)).toEqual([1, 3, 4, 5, 6, 9, 14]);
  expect([1, 2, 3, 9, 10].map(itemSlots)).toEqual([1, 1, 2, 2, 3]);
  const levels = (['easy', 'medium', 'hard'] as const).map((d) => recommendedLevel(1, d));
  expect(levels.map(recommendedPower)).toEqual([925, 1225, 1725]);
  expect(opponentLevel(4, 2)).toBe(4);
  expect(opponentLevel(4, 8)).toBe(7);
});

test('a monster of level 4 has more health than a human, who takes less from each blow', () => {
  const tuning = { health: 1.4, strength: 1.1 };
  const monster = opponentStats({ style: 'heavy', nature: 'monster' }, 4, tuning);
  expect(monster).toMatchObject({ health: 198, defense: 212.6 * 1.5 });
  // The same duel, seen with less health and smaller blows
  const human = opponentStats({ style: 'heavy', nature: 'human' }, 4, tuning);
  expect(human).toMatchObject({ health: 165, defense: 212.6 * 1.8, strength: monster.strength });
});
