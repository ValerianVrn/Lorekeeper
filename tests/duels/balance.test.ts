// The build fails when a duel leaves the limits of spec.md, section 3.7.
import { describe, expect, test } from 'vitest';
import { DIFFICULTIES, STATS } from '../../src/rules/constants.ts';
import {
  heroStats,
  opponentStats,
  type Points,
  recommendedLevel,
  type StatItem,
} from '../../src/rules/stats.ts';
import { attackOnly, careful, distracted, playMany } from './players.ts';

const LIMITS = {
  easy: { careful: [95, 100], distracted: [60, 95], attackOnly: [0, 80] },
  medium: { careful: [80, 97], distracted: [25, 65], attackOnly: [0, 35] },
  hard: { careful: [55, 85], distracted: [5, 50], attackOnly: [0, 10] },
} as const;
const PLAYERS = { careful, distracted, attackOnly };

const MINOTAUR = {
  easy: { health: 1.6, strength: 0.7 },
  medium: { health: 1.4, strength: 1.1 },
  hard: { health: 1.4, strength: 1.4 },
};
const common: StatItem = { stat: 'speed', rarity: 'common' };
const rare: StatItem = { stat: 'divine', rarity: 'rare' };
const EXPECTED_ITEMS = { easy: [], medium: [common], hard: [common, rare] };

/** One point in each stat in turn, starting with the most obvious */
function spreadPoints(level: number): Points {
  const order = ['strength', 'defense', ...STATS.filter((s) => !/strength|defense/.test(s))];
  const points: Record<string, number> = {};
  for (let index = 0; index < level; index++) {
    const stat = order[index % order.length] as string;
    points[stat] = (points[stat] ?? 0) + 1;
  }
  return points;
}

describe.each(DIFFICULTIES)('the Minotaur, %s', (difficulty) => {
  const level = recommendedLevel(1, difficulty);
  const setup = {
    stats: heroStats('balanced', level, spreadPoints(level), EXPECTED_ITEMS[difficulty]),
    ability: 'juste-retour',
    opponent: opponentStats('heavy', level, MINOTAUR[difficulty]),
    hard: difficulty === 'hard',
  } as const;

  test.each(['careful', 'distracted', 'attackOnly'] as const)('%s player', (name) => {
    const { wins, turns } = playMany(setup, PLAYERS[name]);
    const [least, most] = LIMITS[difficulty][name];
    expect(wins).toBeGreaterThanOrEqual(least);
    expect(wins).toBeLessThanOrEqual(most);
    if (name === 'careful') {
      expect(turns).toBeGreaterThanOrEqual(6);
      expect(turns).toBeLessThanOrEqual(16);
    }
  });
});
