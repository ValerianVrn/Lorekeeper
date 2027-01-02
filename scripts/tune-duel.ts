// Finds v, f and the share of prepared blows for one duel, on every path that leads to it, at the five
// tale levels of the balance tests.
//   npm run tune -- <episode folder> <duel id> <easy|medium|hard> [least v] [most v]
//   npm run tune -- <episode folder> <duel id> hard pairs
// The habit of the opponent and the goal of the duel are played as in the game. In Hard, the fifteen
// pairs of techniques count too (section 3.8); « pairs » only shows them, with the present numbers.
// It prints the values with the most room inside the limits of spec.md, section 3.7, and the results
// of each path, from the worst to the best level: careful, distracted, only attacks, turns. The balance tests check the rest.
import { globSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import type { Battle, Duel } from '../content/schema.ts';
import { duelSetup } from '../src/battle.ts';
import type { Mythology } from '../src/content.ts';
import { type Difficulty, STYLES, type Stats, type TechniqueId } from '../src/rules/constants.ts';
import type { DuelEffect } from '../src/rules/duel.ts';
import { draw } from '../src/rules/random.ts';
import { recommendedLevel, type Tuning, taleLevel } from '../src/rules/stats.ts';
import {
  expectedItems,
  LATE,
  LIMITS,
  PAIRS,
  PLAYERS,
  pairRoom,
  pathsTo,
  statsOf,
  TALE_LEVELS,
} from '../tests/duels/limits.ts';
import { playMany } from '../tests/duels/players.ts';

const [folder = '', id, level = 'easy', least = '1.4', most = '2.9'] = process.argv.slice(2);
const difficulty = level as Difficulty;
const read = (path: string) => parse(readFileSync(`content/${path}.yaml`, 'utf8'));
const mythology = folder.split('/')[0];
const tables = Object.fromEntries(
  [...['heroes', 'opponents', 'items'], ...['weapons', 'aids', 'cycles', 'constellations']].map(
    (name) => [name, read(`${mythology}/${name}`)],
  ),
) as Pick<
  Mythology,
  'heroes' | 'opponents' | 'items' | 'weapons' | 'aids' | 'cycles' | 'constellations'
>;
const episode = read(`${folder}/episode`) as Battle;
/** Every tale that is made, for the constellations a player can have opened */
const sky = {
  ...tables,
  episodes: globSync(`content/${mythology}/*/episode.yaml`).map(
    (path) => parse(readFileSync(path, 'utf8')) as Battle,
  ),
};
const duel = episode.duels.find((each) => each.id === id) as Duel;
const style = STYLES[tables.opponents[duel.opponent]?.style ?? 'heavy'];
/** The hero at each tale level, with the stars that such a player can have lit */
const statsAt = new Map(
  [...new Set([...TALE_LEVELS, taleLevel(episode.episodesBefore), LATE])].map((tale) => [
    tale,
    statsOf(sky, {
      profile: tables.heroes[episode.hero]?.profile ?? 'balanced',
      tale: episode.id,
      before: episode.episodesBefore,
      level: recommendedLevel(tale, difficulty),
      taleLevel: tale,
      difficulty,
    }),
  ]),
);
/** Two paths with the same effects are the same duel */
const paths = new Map(
  pathsTo(episode, duel).map((path) => [JSON.stringify(path.effects), path] as const),
);

const setupAt = (tuning: Tuning, tale: number, effects: DuelEffect[]) => {
  const level = recommendedLevel(tale, difficulty);
  return duelSetup(
    tables,
    episode,
    { ...duel, tuning: { ...duel.tuning, [difficulty]: tuning } },
    {
      level,
      difficulty,
      stats: statsAt.get(tale) as Stats,
      abilities: [],
      items: expectedItems(episode)[difficulty],
      consumables: [],
    },
    { seed: 1, recommended: level, effects },
  );
};

/** Wins of the careful player in Hard: without technique, then with each pair */
function pairs(tuning: Tuning, tale: number, effects: DuelEffect[], duels: number) {
  const setup = setupAt(tuning, tale, effects);
  const wins = (techniques: readonly TechniqueId[]) =>
    playMany({ ...setup, techniques }, PLAYERS.careful, duels).wins;
  return { none: wins([]), each: PAIRS.map(wins) };
}
/** Where the pairs are played: the tale level where the duel is met, and later */
const PAIR_LEVELS = [taleLevel(episode.episodesBefore), LATE];

/** The smallest distance to a limit, in points: under 0, one is broken. Stops once it is under `enough` */
function room(tuning: Tuning, duels: number, { enough = -12, withPairs = false } = {}) {
  const results: Record<string, string[]> = {};
  let smallest = 100;
  const edges: [number, number][] = [];
  const add = (column: number, value: number) => {
    const [low, high] = edges[column] ?? [value, value];
    edges[column] = [Math.min(low, value), Math.max(high, value)];
  };
  for (const { name, effects } of paths.values()) {
    edges.length = 0;
    for (const tale of TALE_LEVELS) {
      const setup = setupAt(tuning, tale, effects);
      for (const [column, player] of (['careful', 'distracted', 'attackOnly'] as const).entries()) {
        const { wins, turns } = playMany(setup, PLAYERS[player], duels);
        const [low, high] = LIMITS[difficulty][player];
        if (low > 0) smallest = Math.min(smallest, wins - low);
        if (high < 100) smallest = Math.min(smallest, high - wins);
        add(column, Math.round(wins));
        if (player === 'careful') {
          smallest = Math.min(smallest, 3 * (turns - 6), 3 * (16 - turns));
          add(3, Math.round(10 * turns) / 10);
        }
        // Far outside: the rest would change nothing
        if (smallest < enough) return { smallest, results };
      }
    }
    results[name] = edges.map(([low, high]) => `${low}-${high}`);
  }
  if (withPairs)
    for (const { effects } of paths.values())
      for (const tale of PAIR_LEVELS) {
        const { none, each } = pairs(tuning, tale, effects, duels);
        smallest = Math.min(smallest, pairRoom(none, each));
        if (smallest < enough) return { smallest, results };
      }
  return { smallest, results };
}

function showPairs(tuning: Tuning) {
  const short = (all: readonly string[]) => all.map((id) => id.slice(0, 2)).join('+');
  console.log(['none', ...PAIRS.map(short)].map((name) => name.padStart(6)).join(''));
  for (const { name, effects } of paths.values())
    for (const tale of PAIR_LEVELS) {
      const { none, each } = pairs(tuning, tale, effects, 1000);
      const wins = [none, ...each].map((value) => value.toFixed(0).padStart(6)).join('');
      console.log(wins, `room ${pairRoom(none, each).toFixed(1)}, tale level ${tale}, ${name}`);
    }
}
if (least === 'pairs') {
  showPairs(duel.tuning.hard);
  process.exit();
}

const found: { tuning: Tuning; score: number }[] = [];
const best = (count: number) => found.sort((a, b) => b.score - a.score).slice(0, count);
// Close to the style first: the shares move by 10 points at most
for (const shift of [0, 0.06, -0.06])
  for (let health = Number(least); health <= Number(most) + 1e-9; health += 0.1)
    for (let strength = 0.35; strength <= 2; strength *= 1.08) {
      const tuning: Tuning = {
        health: Number(health.toFixed(2)),
        strength: Number(strength.toFixed(2)),
        prepare: Number((style.prepare + shift).toFixed(2)),
      };
      const enough = Math.max(-8, (best(6)[5]?.score ?? -20) - 4);
      const { smallest } = room(tuning, 60, { enough });
      if (smallest > enough) found.push({ tuning, score: smallest - 10 * Math.abs(shift) });
    }

// Then small steps around the best ones, always the same, with more duels and the pairs
const withPairs = difficulty === 'hard';
const score = (tuning: Tuning, enough?: number) =>
  room(tuning, 300, { withPairs, enough }).smallest -
  10 * Math.abs((tuning.prepare ?? style.prepare) - style.prepare);
const starts = best(6).map(({ tuning }) => ({ tuning, score: score(tuning) }));
found.splice(0, found.length, ...starts);
let seed = 1;
const step = (size: number) => {
  const [value, next] = draw(seed);
  seed = next;
  return size * (2 * value - 1);
};
for (let round = 0; round < 250 && found.length > 0; round++) {
  const around = best(4);
  const { tuning } = around[round % around.length] as (typeof around)[number];
  const size = round % 2 ? 1 : 2.5;
  const shift = (tuning.prepare ?? style.prepare) - style.prepare + step(0.03 * size);
  const next = {
    health: Number((tuning.health + step(0.12 * size)).toFixed(2)),
    strength: Number((tuning.strength * (1 + step(0.06 * size))).toFixed(3)),
    prepare: Number((style.prepare + Math.max(-0.1, Math.min(0.1, shift))).toFixed(2)),
  };
  found.push({ tuning: next, score: score(next, around.at(-1)?.score) });
}
for (const { tuning } of best(4)) {
  const { smallest, results } = room(tuning, 1000, { withPairs });
  console.log(JSON.stringify(tuning), `room ${smallest.toFixed(1)}`, JSON.stringify(results));
}
if (found.length === 0) console.log('Nothing fits: look at the effects of the choices first');
else if (withPairs) showPairs((best(1)[0] as (typeof found)[number]).tuning);
