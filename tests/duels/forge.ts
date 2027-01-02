// The weapons and their improvements (spec.md, sections 3.10 and 3.12), for the careful player and the one
// who only attacks, in Hard. Each weapon has its own file, so that they are played side by side
import { describe, expect, test } from 'vitest';
import type { Duel } from '../../content/schema.ts';
import { duelSetup } from '../../src/battle.ts';
import { greece, type LoadedBattle } from '../../src/content.ts';
import type { WeaponEffect } from '../../src/rules/constants.ts';
import type { DuelSetup } from '../../src/rules/duel.ts';
import { recommendedLevel, taleLevel } from '../../src/rules/stats.ts';
import { expectedItems, FORGE_LIMITS, LATE, pathsTo, statsOf } from './limits.ts';
import { attackOnly, careful, type Player, playMany } from './players.ts';

/** One duel after one path, at one tale level */
interface Case {
  name: string;
  setup: (weapon: string, effects: readonly WeaponEffect[]) => Omit<DuelSetup, 'seed'>;
}

/** Where the duel is met and later, after every path */
function casesOf(episode: LoadedBattle, duel: Duel): Case[] {
  const profile = greece.heroes[episode.hero]?.profile ?? 'balanced';
  // Two paths with the same effects are the same duel
  const paths = new Map(
    pathsTo(episode, duel).map((path) => [JSON.stringify(path.effects), path] as const),
  );
  return [...paths.values()].flatMap(({ name, effects }) =>
    [taleLevel(episode.episodesBefore), LATE].map((tale) => {
      const level = recommendedLevel(tale, 'hard');
      const who = { tale: episode.id, before: episode.episodesBefore, taleLevel: tale };
      const stats = statsOf(greece, { profile, level, difficulty: 'hard', ...who });
      const items = expectedItems(episode).hard;
      return {
        name: `tale level ${tale}, ${name}`,
        setup: (weapon, forged) =>
          duelSetup(
            greece,
            episode,
            duel,
            {
              ...{ level, difficulty: 'hard', stats, items },
              ...{ abilities: [], consumables: [], forged: { [weapon]: forged } },
            },
            { seed: 1, recommended: level, effects, weapon },
          ),
      };
    }),
  );
}

export const DUELS = greece.episodes.flatMap((episode) =>
  episode.kind === 'battle'
    ? episode.duels.map((duel) => ({ id: duel.id, cases: casesOf(episode, duel) }))
    : [],
);

const mean = (values: readonly number[]) =>
  values.reduce((sum, each) => sum + each, 0) / values.length;

/** By duel, then by case: the share won */
export const winsWith = (
  weapon: string,
  effects: readonly WeaponEffect[] = [],
  player: Player = careful,
) =>
  DUELS.map(({ cases }) => cases.map(({ setup }) => playMany(setup(weapon, effects), player).wins));
export const meanWins = (weapon: string, effects?: readonly WeaponEffect[]) =>
  winsWith(weapon, effects).map(mean);

const { most, loss, attackOnly: mostAttacking, throughGuard, effect: range } = FORGE_LIMITS;

/** A test plays tens of thousands of duels: more than the usual five seconds on a busy machine */
const TIME = { timeout: 60_000 };

export function checkForge(weapon: string) {
  const [first = [], second = [], third = []] = greece.weapons[weapon]?.improvements ?? [];
  const bare = winsWith(weapon);

  describe(`the forge, ${weapon}`, TIME, () => {
    const sets = first.flatMap((one) =>
      second.flatMap((two) => third.map((three) => [one, two, three])),
    );
    test.each(sets)('finished with %s, %s and %s', (...effects) => {
      const wins = winsWith(weapon, effects);
      const attacks = winsWith(weapon, effects, attackOnly);
      for (const [index, { id, cases }] of DUELS.entries())
        for (const [place, { name, setup }] of cases.entries()) {
          const where = `${id}, ${name}`;
          /** A result outside its limit by chance is played again, ten times longer */
          const within = (limit: number, short: number, long: () => number, what = '') =>
            expect(short > limit ? long() : short, where + what).toBeLessThanOrEqual(limit);
          const long = (forged: readonly WeaponEffect[], player = careful) =>
            playMany(setup(weapon, forged), player, 10_000).wins;
          const won = wins[index]?.[place] ?? 0;
          within(most, won, () => long(effects));
          const lost = (bare[index]?.[place] ?? 0) - won;
          within(loss, lost, () => long([]) - long(effects), ', loses');
          // No number keeps Procuste safe from who strikes through his guard without stopping
          const club = greece.weapons[weapon]?.traits.includes('through-guard');
          const through = club ? throughGuard.weapon : throughGuard.hook;
          const safe = id !== 'duel-procrustes' || !(club || effects.includes('hook'));
          within(
            safe ? mostAttacking : through,
            attacks[index]?.[place] ?? 0,
            () => long(effects, attackOnly),
            ', only attacks',
          );
        }
    });

    const pairs = [first, second, third].map(([one, other]) => ({ one, other }));
    test.each(pairs)('$one or $other: a real choice', ({ one, other }) => {
      if (!one || !other) throw new Error('Two effects are needed');
      const usual = bare.map(mean);
      const [a, b] = [meanWins(weapon, [one]), meanWins(weapon, [other])];
      for (const [effect, wins] of [
        [one, a],
        [other, b],
      ] as const) {
        const gain = mean(wins.map((win, index) => win - (usual[index] ?? 0)));
        expect(gain, effect).toBeGreaterThanOrEqual(range[0]);
        expect(gain, effect).toBeLessThanOrEqual(range[1]);
      }
      expect(a.filter((win, index) => win > (b[index] ?? 0)).length, one).toBeGreaterThan(0);
      expect(b.filter((win, index) => win > (a[index] ?? 0)).length, other).toBeGreaterThan(0);
    });
  });
}
