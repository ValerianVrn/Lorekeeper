// spec.md, section 3.10: no weapon is the best one. The other limits are played with the first weapon
import { describe, expect, test } from 'vitest';
import { duelSetup } from '../../src/battle.ts';
import { greece } from '../../src/content.ts';
import { recommendedLevel, taleLevel } from '../../src/rules/stats.ts';
import { expectedItems, LATE, pathsTo, statsOf, WEAPON_SPREAD } from './limits.ts';
import { careful, playMany } from './players.ts';

const weapons = Object.keys(greece.weapons);

/** Average of the careful player in Hard, after every path, where the duel is met and later */
const results = greece.episodes.flatMap((episode) => {
  if (episode.kind !== 'battle') return [];
  const profile = greece.heroes[episode.hero]?.profile ?? 'balanced';
  return episode.duels.map((duel) => {
    const played = pathsTo(episode, duel).flatMap(({ effects }) =>
      [taleLevel(episode.episodesBefore), LATE].map((tale) => {
        const level = recommendedLevel(tale, 'hard');
        const who = { tale: episode.id, before: episode.episodesBefore, taleLevel: tale };
        const stats = statsOf(greece, { profile, level, difficulty: 'hard', ...who });
        const items = expectedItems(episode).hard;
        const worn = { level, difficulty: 'hard' as const, stats, items };
        return weapons.map((weapon) => {
          const preparation = { ...worn, abilities: [], consumables: [] };
          const extra = { seed: 1, recommended: level, effects, weapon };
          return playMany(duelSetup(greece, episode, duel, preparation, extra), careful).wins;
        });
      }),
    );
    const wins = weapons.map(
      (_, index) => played.reduce((sum, each) => sum + (each[index] ?? 0), 0) / played.length,
    );
    return { duel: duel.id, wins };
  });
});

describe('the weapons without improvement, for the careful player in Hard', () => {
  test.each(results)('are close to each other: $duel', ({ wins }) => {
    expect(Math.max(...wins) - Math.min(...wins)).toBeLessThanOrEqual(WEAPON_SPREAD);
  });

  test.each(weapons)('%s is the best one against at least one opponent', (weapon) => {
    const index = weapons.indexOf(weapon);
    const best = results.filter(({ wins }) =>
      wins.every((win, other) => other === index || win < (wins[index] ?? 0)),
    );
    expect(best.length).toBeGreaterThan(0);
  });
});
