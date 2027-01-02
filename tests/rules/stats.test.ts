import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { PROFILES, STATS } from '../../src/rules/constants.ts';
import { starPoints, starStats, starsAt } from '../../src/rules/stars.ts';
import {
  fullGauge,
  heroStats,
  itemSlots,
  opponentLevel,
  opponentStats,
  power,
  recommendedLevel,
  recommendedPower,
  reference,
  statParts,
  taleLevel,
  wear,
} from '../../src/rules/stats.ts';
import { lightEvenly, lightFirst } from '../duels/stars.ts';

const sandals = { stat: 'speed', rarity: 'common' } as const;
const PROFILE_IDS = Object.keys(PROFILES) as (keyof typeof PROFILES)[];
/** Every star that a level gives, lit evenly on a map open everywhere */
const allLit = (level: number) => lightEvenly(greece.constellations, starsAt(level));

test('a level 4 Thésée, alone, then with stars and sandals', () => {
  const alone = { health: 215, strength: 210, defense: 210, cunning: 260, divine: 125, speed: 153 };
  expect(heroStats('bold', 4)).toEqual(alone);
  const stars = starStats(greece.constellations, { kneeler: [0, 1, 2] });
  const lit = { ...alone, strength: 220, speed: 155 };
  expect(heroStats('bold', 4, stars)).toEqual(lit);
  expect(wear(lit, 4, [sandals])).toEqual({ ...lit, speed: 165 });
  // The sum of the six stats, sandals included, and 5 for each of the three points of these stars
  expect(power('bold', 4, 3, [sandals])).toBe(1198);
});

test('every profile adds up to 5, and every hero has the same power at every level', () => {
  for (const { speed: _, ...shares } of Object.values(PROFILES))
    expect(Object.values(shares).reduce((sum, value) => sum + value, 0)).toBeCloseTo(5);
  for (let level = 1; level <= 40; level++) {
    const powers = PROFILE_IDS.map((profile) => power(profile, level));
    // Each stat is rounded to 5
    expect(Math.max(...powers) - Math.min(...powers)).toBeLessThanOrEqual(15);
  }
});

test('Thésée and Persée are 5 to 10% away from each other, each in his own way', () => {
  for (const level of [1, 10, 30]) {
    const [bold, winged] = [heroStats('bold', level), heroStats('winged', level)];
    for (const [stat, least] of [
      ['health', 1.05],
      ['strength', 1.04],
    ] as const)
      expect(bold[stat] / winged[stat]).toBeGreaterThan(least);
    for (const stat of ['speed', 'divine'] as const)
      expect(winged[stat] / bold[stat]).toBeGreaterThan(1.05);
  }
});

test('a hero who has lit every star keeps the recommended power: about 100 for each level', () => {
  for (let level = 1; level <= 40; level++) {
    const lit = allLit(level);
    const points = greece.constellations.reduce(
      (sum, each) =>
        sum + (lit[each.id] ?? []).reduce((all, place) => all + starPoints(each, place), 0),
      0,
    );
    const share = power('balanced', level, points) / recommendedPower(level);
    expect(Math.abs(share - 1)).toBeLessThan(0.03);
  }
});

test('and the stats that a duel is measured by', () => {
  for (let level = 1; level <= 40; level++) {
    const stats = heroStats('balanced', level, starStats(greece.constellations, allLit(level)));
    for (const stat of ['health', 'strength', 'defense'] as const) {
      const share = stats[stat] / reference(level);
      expect(share).toBeGreaterThan(0.93);
      expect(share).toBeLessThan(1.07);
    }
  }
});

test('items give a share of the level, and a second one on the same stat counts half', () => {
  const bonus = (level: number, ...items: Parameters<typeof wear>[2]) =>
    wear(heroStats('balanced', level), level, items).strength -
    heroStats('balanced', level).strength;
  const unique = { stat: 'strength', rarity: 'unique' } as const;
  const common = { stat: 'strength', rarity: 'common' } as const;
  expect(bonus(4, common)).toBe(20);
  expect(bonus(4, unique)).toBe(60);
  expect(bonus(4, common, unique)).toBe(70);
});

test('Vitesse grows with the level, for opponents and items alike, up to level 43', () => {
  const swift = (level: number) =>
    opponentStats({ style: 'swift', nature: 'human' }, level, { health: 1, strength: 1 }).speed;
  expect(swift(8)).toBe(150);
  expect(swift(43)).toBeCloseTo(203.57);
  expect(swift(50)).toBe(swift(43));
  // Lit evenly, the stars of a balanced hero keep him a little faster than a swift opponent
  for (let level = 1; level <= 43; level++) {
    const stars = starStats(greece.constellations, allLit(level));
    const lead = heroStats('balanced', level, stars).speed / swift(level);
    expect(lead).toBeGreaterThan(1.05);
    expect(lead).toBeLessThan(1.12);
  }
  const worn = (level: number) =>
    wear(heroStats('balanced', level), level, [sandals]).speed - heroStats('balanced', level).speed;
  expect([1, 8, 30, 43].map(worn)).toEqual([9, 10, 12, 14]);
});

test('levels, slots and recommended power', () => {
  expect([0, 1, 2, 3, 4, 9, 24].map(taleLevel)).toEqual([1, 3, 4, 5, 6, 9, 14]);
  expect([1, 2, 3, 9, 10].map((level) => itemSlots(level))).toEqual([1, 1, 2, 2, 3]);
  // « Rocher de Trézène » adds one at every level
  expect([1, 9, 10].map((level) => itemSlots(level, ['extra-item']))).toEqual([2, 3, 4]);
  const levels = (['easy', 'medium', 'hard'] as const).map((d) => recommendedLevel(1, d));
  expect(levels.map(recommendedPower)).toEqual([925, 1225, 1725]);
  expect(opponentLevel(4, 2)).toBe(4);
  expect(opponentLevel(4, 8)).toBe(7);
});

test('a monster of level 4 has more health than a human, who takes less from each blow', () => {
  const tuning = { health: 1.4, strength: 1.1 };
  const monster = opponentStats({ style: 'heavy', nature: 'monster' }, 4, tuning);
  expect(monster).toMatchObject({ health: 198, defense: 212.3 * 1.5 });
  // The same duel, seen with less health and smaller blows
  const human = opponentStats({ style: 'heavy', nature: 'human' }, 4, tuning);
  expect(human).toMatchObject({ health: 165, defense: 212.3 * 1.8, strength: monster.strength });
});

test('the hero, the stars and the items add up to the number shown, for every hero', () => {
  const everything = Object.values(greece.items);
  for (const { profile } of Object.values(greece.heroes))
    for (let level = 1; level <= 40; level++)
      for (const lit of [{}, { kneeler: [0, 1, 2] }, allLit(level)])
        for (const items of [[], everything.slice(0, 1), everything]) {
          const stars = starStats(greece.constellations, lit);
          const stats = heroStats(profile, level, stars);
          const alone = heroStats(profile, level);
          for (const stat of STATS) {
            const parts = statParts(profile, level, stats, items, stat);
            expect(parts.hero + parts.stars + parts.items).toBe(parts.total);
            expect(parts.total).toBe(Math.round(wear(stats, level, items)[stat]));
            expect([parts.hero, parts.stars]).toEqual([alone[stat], stars[stat]]);
            if (items.length === 0) expect(parts.items).toBe(0);
            for (const part of Object.values(parts)) expect(Number.isInteger(part)).toBe(true);
          }
        }
  // A second item on the same stat counts half: 15 and 7.5
  const two = [
    { stat: 'strength', rarity: 'common' },
    { stat: 'strength', rarity: 'common' },
  ] as const;
  const hero = heroStats('bold', 1);
  expect(statParts('bold', 1, hero, two, 'strength')).toMatchObject({ stars: 0, items: 23 });
});

test('no gauge of the setup is full before level 29, with the best items and every star in one stat', () => {
  expect(fullGauge(9)).toBeCloseTo(594.3);
  // Only these can be lit: the others wait for their tales
  const open = greece.constellations.filter(({ ability }) => ability);
  for (const [hero, { profile }] of Object.entries(greece.heroes)) {
    if (!profile) continue;
    for (let level = 1; level < 29; level++)
      for (const stat of STATS) {
        const stars = starStats(greece.constellations, lightFirst(open, starsAt(level), stat));
        const items = Object.values(greece.items)
          .filter((item) => item.stat === stat && (item.heroes?.includes(hero) ?? true))
          .slice(0, itemSlots(level, ['extra-item']));
        const most = wear(heroStats(profile, level, stars), level, items)[stat];
        expect(most, `${hero} ${level} ${stat}`).toBeLessThan(fullGauge(level));
      }
  }
});
