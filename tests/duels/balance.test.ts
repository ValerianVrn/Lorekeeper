// The build fails when a duel leaves the limits of spec.md, section 3.7. Every duel in `content/` is covered.
import { describe, expect, test } from 'vitest';
import type { Duel } from '../../content/schema.ts';
import { duelSetup, type Preparation } from '../../src/battle.ts';
import { greece, type LoadedBattle } from '../../src/content.ts';
import { suits } from '../../src/game.ts';
import { DIFFICULTIES, type Difficulty, STATS, STYLES } from '../../src/rules/constants.ts';
import type { DuelEffect } from '../../src/rules/duel.ts';
import { pointsAt, recommendedLevel, taleLevel } from '../../src/rules/stats.ts';
import { expectedItems, LIMITS, oneStat, PLAYERS, pathsTo, spreadPoints } from './limits.ts';
import { careful, distracted, type Player, playMany } from './players.ts';

const duels = greece.episodes.flatMap((episode) =>
  episode.kind === 'battle'
    ? episode.duels.map((duel) => ({ name: `${episode.id}, ${duel.id}`, episode, duel }))
    : [],
);

describe.each(duels)('$name', ({ episode, duel }) => {
  const paths = pathsTo(episode, duel);
  const levelFor = (difficulty: Difficulty) =>
    recommendedLevel(taleLevel(episode.episodesBefore), difficulty);
  const playDuel = duelPlayer(episode, duel, levelFor);

  test('has a path to it', () => expect(paths.length).toBeGreaterThan(0));

  describe.each(paths)('after $name', ({ effects }) => {
    describe.each(DIFFICULTIES)('%s', (difficulty) => {
      test.each(['careful', 'distracted', 'attackOnly'] as const)('%s player', (name) => {
        const { wins, turns } = playDuel(difficulty, PLAYERS[name], { effects });
        const [least, most] = LIMITS[difficulty][name];
        expect(wins).toBeGreaterThanOrEqual(least);
        expect(wins).toBeLessThanOrEqual(most);
        if (name === 'careful') {
          expect(turns).toBeGreaterThanOrEqual(6);
          expect(turns).toBeLessThanOrEqual(16);
        }
      });
    });

    test.each(STATS)('points in %s win at least 30% in Medium', (stat) => {
      const points = oneStat(levelFor('medium'), stat);
      expect(playDuel('medium', careful, { effects, points }).wins).toBeGreaterThanOrEqual(30);
    });

    test.each(['ambrosia', 'maron-wine', 'moly'])('%s wins at most 95%% in Hard', (id) => {
      const { wins } = playDuel('hard', careful, { effects, consumables: [id] });
      expect(wins).toBeLessThanOrEqual(95);
    });

    const worn = Object.keys(greece.items).filter((id) => suits(greece, id, episode.hero));
    test.each(worn)('%s wins at most 95%% in Hard', (id) => {
      expect(playDuel('hard', careful, { effects, items: [id] }).wins).toBeLessThanOrEqual(95);
    });

    // Winning Easy, then Medium, of a first tale leads to level 6 (spec.md, section 3.5)
    test.runIf(episode.episodesBefore === 0)('in Hard, a first tale asks for training', () => {
      const wins = (level: number) => playDuel('hard', careful, { effects, level }).wins;
      expect(wins(6)).toBeLessThan(10);
      expect(wins(8)).toBeLessThan(wins(9));
    });

    test('coming back stronger helps', () => {
      for (const difficulty of DIFFICULTIES) {
        const now = playDuel(difficulty, careful, { effects }).wins;
        const level = levelFor(difficulty) + 5;
        const later = playDuel(difficulty, careful, { effects, level }).wins;
        expect(later).toBeGreaterThanOrEqual(now);
      }
    });

    test('in Easy, each defeat makes the next try easier', () => {
      const tries = [0, 1, 3, 5].map(
        (defeats) => playDuel('easy', distracted, { effects, defeats }).wins,
      );
      expect(tries).toEqual([...tries].sort((a, b) => a - b));
      expect(tries.at(-1)).toBeGreaterThan(90);
    });
  });

  test('stays within 10 points of the style', () => {
    const style = STYLES[greece.opponents[duel.opponent]?.style ?? 'heavy'];
    for (const difficulty of DIFFICULTIES) {
      const { prepare = style.prepare } = duel.tuning[difficulty];
      expect(Math.abs(prepare - style.prepare)).toBeLessThanOrEqual(0.1);
    }
  });
});

interface Variant extends Partial<Omit<Preparation, 'difficulty'>> {
  effects: DuelEffect[];
  defeats?: number;
}

function duelPlayer(
  episode: LoadedBattle,
  duel: Duel,
  levelFor: (difficulty: Difficulty) => number,
) {
  return (difficulty: Difficulty, player: Player, variant: Variant) => {
    const { effects, defeats = 0, level = levelFor(difficulty), ...rest } = variant;
    const preparation: Preparation = {
      level,
      difficulty,
      points: spreadPoints(pointsAt(level)),
      items: expectedItems(episode)[difficulty],
      consumables: [],
      ...rest,
    };
    const extra = { seed: 1, effects, defeats };
    return playMany(duelSetup(greece, episode, duel, preparation, extra), player);
  };
}
