// The build fails when a duel leaves the limits of spec.md, section 3.7. Every duel in `content/` is covered.
import { describe, expect, test } from 'vitest';
import type { Duel } from '../../content/schema.ts';
import { duelSetup, type Preparation } from '../../src/battle.ts';
import { greece, type LoadedBattle } from '../../src/content.ts';
import { suits } from '../../src/game.ts';
import {
  type ConstellationAbility,
  DIFFICULTIES,
  type Difficulty,
  STATS,
  STYLES,
  type Stat,
  type TechniqueId,
} from '../../src/rules/constants.ts';
import { canAct, type DuelEffect } from '../../src/rules/duel.ts';
import { recommendedLevel, taleLevel } from '../../src/rules/stats.ts';
import {
  abilityLevel,
  expectedItems,
  LATE,
  LIMITS,
  MOST_WITH_ABILITIES,
  PAIR_LIMITS,
  PAIRS,
  PLAYERS,
  pathsTo,
  statsOf,
  TALE_LEVELS,
  TRIPLES,
} from './limits.ts';
import { careful, distracted, type Player, playMany } from './players.ts';

const duels = greece.episodes.flatMap((episode) =>
  episode.kind === 'battle'
    ? episode.duels.map((duel) => ({ name: `${episode.id}, ${duel.id}`, episode, duel }))
    : [],
);

/** Test files that share the duels, so that they run side by side: balance-1.test.ts and the others */
export const PARTS = 4;

export function checkDuels(part: number) {
  describe.each(duels.filter((_, index) => index % PARTS === part - 1))('$name', checkDuel);
}

function checkDuel({ episode, duel }: (typeof duels)[number]) {
  const paths = pathsTo(episode, duel);
  const met = taleLevel(episode.episodesBefore);
  const playDuel = duelPlayer(episode, duel);

  test('has a path to it', () => expect(paths.length).toBeGreaterThan(0));

  describe.each(paths)('after $name', ({ effects }) => {
    describe.each(TALE_LEVELS)('at tale level %i', (tale) => {
      describe.each(DIFFICULTIES)('%s', (difficulty) => {
        test.each(['careful', 'distracted', 'attackOnly'] as const)('%s player', (name) => {
          const { wins, turns } = playDuel(tale, difficulty, PLAYERS[name], { effects });
          const [least, most] = LIMITS[difficulty][name];
          expect(wins).toBeGreaterThanOrEqual(least);
          expect(wins).toBeLessThanOrEqual(most);
          if (name === 'careful') {
            expect(turns).toBeGreaterThanOrEqual(6);
            expect(turns).toBeLessThanOrEqual(16);
          }
        });
      });
    });

    // Where a new player meets it, then late in the game
    describe.each([met, LATE])('at tale level %i, around it', (tale) => {
      const at = (difficulty: Difficulty) => recommendedLevel(tale, difficulty);

      test.each(STATS)('the stars of %s first win at least 30% in Medium', (first) => {
        const { wins } = playDuel(tale, 'medium', careful, { effects, first });
        expect(wins).toBeGreaterThanOrEqual(30);
      });

      test.each(['ambrosia', 'maron-wine', 'moly'])('%s wins at most 95%% in Hard', (id) => {
        const { wins } = playDuel(tale, 'hard', careful, { effects, consumables: [id] });
        expect(wins).toBeLessThanOrEqual(95);
      });

      const worn = Object.keys(greece.items).filter((id) => suits(greece, id, episode.hero));
      test.each(worn)('%s wins at most 95%% in Hard', (id) => {
        const { wins } = playDuel(tale, 'hard', careful, { effects, items: [id] });
        expect(wins).toBeLessThanOrEqual(95);
      });

      test('in Hard, each level of training helps', () => {
        const wins = [3, 1, 0].map(
          (under) => playDuel(tale, 'hard', careful, { effects, level: at('hard') - under }).wins,
        );
        expect(wins[0]).toBeLessThan(wins[1] ?? 0);
        expect(wins[1]).toBeLessThan(wins[2] ?? 0);
        // Winning Easy, then Medium, of a first tale leads to level 6 (spec.md, section 3.5)
        if (tale === 1) expect(wins[0]).toBeLessThan(10);
      });

      test('coming back stronger helps', () => {
        for (const difficulty of DIFFICULTIES) {
          const now = playDuel(tale, difficulty, careful, { effects }).wins;
          const level = at(difficulty) + 5;
          const later = playDuel(tale, difficulty, careful, { effects, level }).wins;
          expect(later).toBeGreaterThanOrEqual(now);
        }
      });

      test('in Easy, each defeat makes the next try easier', () => {
        const tries = [0, 1, 3, 5].map(
          (defeats) => playDuel(tale, 'easy', distracted, { effects, defeats }).wins,
        );
        expect(tries).toEqual([...tries].sort((a, b) => a - b));
        expect(tries.at(-1)).toBeGreaterThan(90);
      });
    });
  });

  // spec.md, section 3.8
  describe.each(paths)('with techniques, after $name', ({ effects }) => {
    test.each([met, LATE])('at tale level %i, the choice of a pair matters in Hard', (tale) => {
      const wins = (techniques: readonly TechniqueId[]) =>
        playDuel(tale, 'hard', careful, { effects, techniques }).wins;
      const none = wins([]);
      const each = PAIRS.map(wins);
      const [best, worst] = [Math.max(...each), Math.min(...each)];
      expect(best).toBeLessThanOrEqual(PAIR_LIMITS.most);
      expect(best - none).toBeGreaterThanOrEqual(PAIR_LIMITS.gain);
      expect(best - worst).toBeGreaterThanOrEqual(PAIR_LIMITS.spread);
      expect(none - worst).toBeLessThanOrEqual(PAIR_LIMITS.loss);
    });
  });

  // docs/lot-2e.md, section 7: the constellation of each ability is whole first, the other stars are lit evenly
  describe.each(paths)('with the abilities, after $name', ({ effects }) => {
    const others = Object.entries(greece.items)
      .filter(([id, { rarity }]) => rarity !== 'unique' && suits(greece, id, episode.hero))
      .map(([id]) => id)
      .filter((id) => !expectedItems(episode).hard.includes(id));
    // Orphée is one of the tales finished by who has a third technique
    const third = abilityLevel(episode, episode.episodesBefore === 0 ? 1 : 2);

    test.each([third, LATE])('at tale level %i, no three techniques win more than 95%', (tale) => {
      for (const techniques of TRIPLES) {
        const more = { techniques, whole: ['third-technique'] as const };
        const { wins } = playDuel(tale, 'hard', careful, { effects, ...more });
        expect(wins, techniques.join()).toBeLessThanOrEqual(MOST_WITH_ABILITIES);
      }
    });

    // Those a tale gives in Easy or in Medium: a unique one asks for a victory in Hard
    test.each([met, third, LATE])('at tale level %i, nor one more item', (tale) => {
      for (const id of others) {
        const items = [...expectedItems(episode).hard, id];
        const more = { items, whole: ['extra-item'] as const };
        const { wins } = playDuel(tale, 'hard', careful, { effects, ...more });
        expect(wins, id).toBeLessThanOrEqual(MOST_WITH_ABILITIES);
      }
    });
  });

  test('a technique called « Efficace » helps, and the one that fails does not', () => {
    const { answers = [], fails } = greece.opponents[duel.opponent] ?? {};
    const mean = (techniques: readonly TechniqueId[]) => {
      const wins = [met, LATE].flatMap((tale) =>
        paths.map(({ effects }) => playDuel(tale, 'hard', careful, { effects, techniques }).wins),
      );
      return wins.reduce((sum, each) => sum + each, 0) / wins.length;
    };
    const none = mean([]);
    for (const answer of answers) expect(mean([answer])).toBeGreaterThan(none + 2);
    if (fails) expect(mean([fails])).toBeLessThan(none + 1);
  });

  test('only protecting never wins, and ends', () => {
    for (const difficulty of DIFFICULTIES) {
      const { wins, turns } = playDuel(met, difficulty, onlyProtects, { effects: [] });
      expect(wins).toBe(0);
      expect(turns).toBeLessThan(LONGEST_GUARD);
    }
  });

  test('stays within 10 points of the style', () => {
    const style = STYLES[greece.opponents[duel.opponent]?.style ?? 'heavy'];
    for (const difficulty of DIFFICULTIES) {
      const { prepare = style.prepare } = duel.tuning[difficulty];
      expect(Math.abs(prepare - style.prepare)).toBeLessThanOrEqual(0.1);
    }
  });
}

/** Hero turns before someone who only protects themselves falls: no duel can be stretched further */
const LONGEST_GUARD = 44;
const onlyProtects: Player = (state) => (canAct(state, 'protect') ? 'protect' : 'attack');

interface Variant extends Partial<Pick<Preparation, 'level' | 'items' | 'consumables'>> {
  effects: DuelEffect[];
  defeats?: number;
  techniques?: readonly TechniqueId[];
  /** Lights the stars of this stat first */
  first?: Stat;
  /** Makes the constellations of these abilities whole first */
  whole?: readonly ConstellationAbility[];
}

function duelPlayer(episode: LoadedBattle, duel: Duel) {
  return (tale: number, difficulty: Difficulty, player: Player, variant: Variant) => {
    const recommended = recommendedLevel(tale, difficulty);
    const {
      effects,
      defeats = 0,
      level = recommended,
      techniques = [],
      first,
      whole,
      ...rest
    } = variant;
    const preparation: Preparation = {
      level,
      difficulty,
      stats: statsOf(greece, {
        profile: greece.heroes[episode.hero]?.profile ?? 'balanced',
        tale: episode.id,
        before: episode.episodesBefore,
        level,
        taleLevel: tale,
        difficulty,
        first,
        ...(whole && { whole }),
      }),
      abilities: [],
      items: expectedItems(episode)[difficulty],
      consumables: [],
      ...rest,
    };
    const extra = { seed: 1, recommended, effects, defeats, techniques };
    return playMany(duelSetup(greece, episode, duel, preparation, extra), player);
  };
}
