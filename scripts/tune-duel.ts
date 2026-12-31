// Finds v, f and the share of prepared blows for one duel, on every path that leads to it, at the five
// tale levels of the balance tests.
//   npm run tune -- <episode folder> <duel id> <easy|medium|hard> [least v] [most v]
// It prints the values with the most room inside the limits of spec.md, section 3.7, and the results
// of each path, from the worst to the best level: careful, distracted, only attacks, turns. The balance tests check the rest.
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import type { Battle, Duel } from '../content/schema.ts';
import { duelSetup } from '../src/battle.ts';
import type { Mythology } from '../src/content.ts';
import { type Difficulty, STYLES } from '../src/rules/constants.ts';
import { pointsAt, recommendedLevel, type Tuning } from '../src/rules/stats.ts';
import {
  expectedItems,
  LIMITS,
  PLAYERS,
  pathsTo,
  spreadPoints,
  TALE_LEVELS,
} from '../tests/duels/limits.ts';
import { playMany } from '../tests/duels/players.ts';

const [folder = '', id, level = 'easy', least = '1', most = '2.9'] = process.argv.slice(2);
const difficulty = level as Difficulty;
const read = (path: string) => parse(readFileSync(`content/${path}.yaml`, 'utf8'));
const mythology = folder.split('/')[0];
const tables = Object.fromEntries(
  ['heroes', 'opponents', 'items', 'aids'].map((name) => [name, read(`${mythology}/${name}`)]),
) as Pick<Mythology, 'heroes' | 'opponents' | 'items' | 'aids'>;
const episode = read(`${folder}/episode`) as Battle;
const duel = episode.duels.find((each) => each.id === id) as Duel;
const style = STYLES[tables.opponents[duel.opponent]?.style ?? 'heavy'];
const levels = TALE_LEVELS.map((tale) => recommendedLevel(tale, difficulty));
/** Two paths with the same effects are the same duel */
const paths = new Map(
  pathsTo(episode, duel).map((path) => [JSON.stringify(path.effects), path] as const),
);

/** The smallest distance to a limit, in points: under 0, one is broken */
function room(tuning: Tuning, duels: number) {
  const results: Record<string, string[]> = {};
  let smallest = 100;
  const edges: [number, number][] = [];
  const add = (column: number, value: number) => {
    const [low, high] = edges[column] ?? [value, value];
    edges[column] = [Math.min(low, value), Math.max(high, value)];
  };
  for (const { name, effects } of paths.values()) {
    edges.length = 0;
    for (const level of levels) {
      const setup = duelSetup(
        tables,
        episode,
        { ...duel, tuning: { ...duel.tuning, [difficulty]: tuning } },
        {
          level,
          difficulty,
          points: spreadPoints(pointsAt(level)),
          items: expectedItems(episode)[difficulty],
          consumables: [],
        },
        { seed: 1, recommended: level, effects },
      );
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
        if (smallest < -12) return { smallest, results };
      }
    }
    results[name] = edges.map(([low, high]) => `${low}-${high}`);
  }
  return { smallest, results };
}

const found: { tuning: Tuning; score: number }[] = [];
// Close to the style first: the shares move by 10 points at most
for (const shift of [0, 0.05, -0.05, 0.09, -0.09])
  for (let health = Number(least); health <= Number(most) + 1e-9; health += 0.1)
    for (let strength = 0.35; strength <= 2; strength *= 1.06) {
      const tuning: Tuning = {
        health: Number(health.toFixed(2)),
        strength: Number(strength.toFixed(2)),
        ...(shift && { prepare: Number((style.prepare + shift).toFixed(2)) }),
      };
      if (room(tuning, 60).smallest < -6) continue;
      const { smallest } = room(tuning, 300);
      if (smallest > -6) found.push({ tuning, score: smallest - 10 * Math.abs(shift) });
    }
const best = (count: number) => found.sort((a, b) => b.score - a.score).slice(0, count);
// Then smaller steps around the best ones
const seen = new Set<string>();
for (let round = 0; round < 3; round++)
  for (const { tuning } of best(4))
    for (const health of [-0.05, 0, 0.05])
      for (const strength of [0.97, 1, 1.03])
        for (const prepare of [-0.02, 0, 0.02]) {
          const next = {
            health: Number((tuning.health + health).toFixed(2)),
            strength: Number((tuning.strength * strength).toFixed(3)),
            prepare: Number(((tuning.prepare ?? style.prepare) + prepare).toFixed(2)),
          };
          const key = JSON.stringify(next);
          const shift = Math.abs(next.prepare - style.prepare);
          if (seen.has(key) || shift > 0.1) continue;
          seen.add(key);
          const { smallest } = room(next, 300);
          if (smallest > -2) found.push({ tuning: next, score: smallest - 10 * shift });
        }
for (const { tuning } of best(8)) {
  const { smallest, results } = room(tuning, 1000);
  console.log(JSON.stringify(tuning), `room ${smallest.toFixed(1)}`, JSON.stringify(results));
}
if (found.length === 0) console.log('Nothing fits: look at the effects of the choices first');
