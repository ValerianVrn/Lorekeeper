// Finds v, f and the share of prepared blows for one duel, on every path that leads to it.
//   npm run tune -- <episode folder> <duel id> <easy|medium|hard> [least v] [most v]
// It prints the values with the most room inside the limits of spec.md, section 3.7, and the results
// of each path: careful, distracted, only attacks, turns. The balance tests check the rest.
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import type { Duel, Episode } from '../content/schema.ts';
import { duelSetup } from '../src/battle.ts';
import type { Mythology } from '../src/content.ts';
import { type Difficulty, STYLES } from '../src/rules/constants.ts';
import { pointsAt, recommendedLevel, type Tuning, taleLevel } from '../src/rules/stats.ts';
import { expectedItems, LIMITS, PLAYERS, pathsTo, spreadPoints } from '../tests/duels/limits.ts';
import { playMany } from '../tests/duels/players.ts';

const [folder = '', id, level = 'easy', least = '1', most = '2.9'] = process.argv.slice(2);
const difficulty = level as Difficulty;
const read = (path: string) => parse(readFileSync(`content/${path}.yaml`, 'utf8'));
const mythology = folder.split('/')[0];
const tables = Object.fromEntries(
  ['heroes', 'opponents', 'items', 'aids'].map((name) => [name, read(`${mythology}/${name}`)]),
) as Pick<Mythology, 'heroes' | 'opponents' | 'items' | 'aids'>;
const episode = read(`${folder}/episode`) as Episode;
const duel = episode.duels.find((each) => each.id === id) as Duel;
const style = STYLES[tables.opponents[duel.opponent]?.style ?? 'heavy'];
const at = recommendedLevel(taleLevel(episode.episodesBefore), difficulty);
/** Two paths with the same effects are the same duel */
const paths = new Map(
  pathsTo(episode, duel).map((path) => [JSON.stringify(path.effects), path] as const),
);

/** The smallest distance to a limit, in points: under 0, one is broken */
function room(tuning: Tuning, duels: number) {
  const results: Record<string, number[]> = {};
  let smallest = 100;
  for (const { name, effects } of paths.values()) {
    const setup = duelSetup(
      tables,
      episode,
      { ...duel, tuning: { ...duel.tuning, [difficulty]: tuning } },
      {
        level: at,
        difficulty,
        points: spreadPoints(pointsAt(at)),
        items: expectedItems(episode)[difficulty],
        consumables: [],
      },
      { seed: 1, effects },
    );
    const row: number[] = [];
    for (const player of ['careful', 'distracted', 'attackOnly'] as const) {
      const { wins, turns } = playMany(setup, PLAYERS[player], duels);
      const [low, high] = LIMITS[difficulty][player];
      if (low > 0) smallest = Math.min(smallest, wins - low);
      if (high < 100) smallest = Math.min(smallest, high - wins);
      if (player === 'careful') {
        smallest = Math.min(smallest, 3 * (turns - 6), 3 * (16 - turns));
        row.push(Math.round(10 * turns) / 10);
      }
      row.push(Math.round(wins));
    }
    results[name] = [...row.slice(1), row[0] ?? 0];
    if (smallest < -12) break;
  }
  return { smallest, results };
}

const found: { tuning: Tuning; score: number }[] = [];
// Close to the style first: the shares move by 10 points at most
for (const shift of [0, 0.05, -0.05, 0.09, -0.09])
  for (let health = Number(least); health <= Number(most); health += 0.1)
    for (let strength = 0.35; strength <= 2; strength *= 1.06) {
      const tuning: Tuning = {
        health: Number(health.toFixed(2)),
        strength: Number(strength.toFixed(2)),
        ...(shift && { prepare: Number((style.prepare + shift).toFixed(2)) }),
      };
      if (room(tuning, 60).smallest < -6) continue;
      const { smallest } = room(tuning, 300);
      if (smallest > -2) found.push({ tuning, score: smallest - 10 * Math.abs(shift) });
    }
found.sort((a, b) => b.score - a.score);
for (const { tuning } of found.slice(0, 8)) {
  const { smallest, results } = room(tuning, 1000);
  console.log(JSON.stringify(tuning), `room ${smallest.toFixed(1)}`, JSON.stringify(results));
}
if (found.length === 0) console.log('Nothing fits: look at the effects of the choices first');
