// The limits of spec.md, section 3.7, and what an automated player brings to a duel. Shared by the
// balance tests and by `npm run tune`
import type { Battle, Duel, Episode } from '../../content/schema.ts';
import {
  type Difficulty,
  MAX_SPEED_POINTS,
  STATS,
  type Stat,
  TECHNIQUE_IDS,
  type TechniqueId,
} from '../../src/rules/constants.ts';
import type { DuelEffect } from '../../src/rules/duel.ts';
import { mostPoints, type Points, pointsAt } from '../../src/rules/stats.ts';
import { attackOnly, careful, distracted } from './players.ts';

export const LIMITS = {
  easy: { careful: [95, 100], distracted: [60, 95], attackOnly: [0, 80] },
  medium: { careful: [80, 97], distracted: [25, 65], attackOnly: [0, 35] },
  hard: { careful: [55, 85], distracted: [5, 50], attackOnly: [0, 10] },
} as const;
/** Tale levels where every duel must hold: a tale can be met early or late */
export const TALE_LEVELS = [1, 5, 10, 20, 30];
/** The one where the other checks are played again */
export const LATE = 20;
/** Every pair of techniques, for the good player of 3.8 in Hard */
export const PAIRS: readonly (readonly [TechniqueId, TechniqueId])[] = TECHNIQUE_IDS.flatMap(
  (first, index) => TECHNIQUE_IDS.slice(index + 1).map((second) => [first, second] as const),
);
/** In points: the most a pair may win, the least the best one adds, the least between the best and the worst, and the most one may cost */
export const PAIR_LIMITS = { most: 95, gain: 8, spread: 8, loss: 3 };
/** The smallest distance to these limits: under 0, one is broken */
export function pairRoom(none: number, wins: readonly number[]): number {
  const [best, worst] = [Math.max(...wins), Math.min(...wins)];
  const { most, gain, spread, loss } = PAIR_LIMITS;
  return Math.min(most - best, best - none - gain, best - worst - spread, worst - none + loss);
}
export const PLAYERS = { careful, distracted, attackOnly };
/** None in Easy, one common in Medium, a common and a rare in Hard: those the tale itself gives */
export const expectedItems = ({
  items: { easy, medium },
}: Battle): Record<Difficulty, string[]> => ({
  easy: [],
  medium: [easy],
  hard: [easy, medium],
});
const ORDER: Stat[] = [
  'strength',
  'defense',
  ...STATS.filter((stat) => stat !== 'strength' && stat !== 'defense'),
];

/** One point in each stat in turn, starting with the most obvious. Vitesse stops at its limit */
export function spreadPoints(count: number, among: readonly Stat[] = ORDER): Points {
  const points: Points = {};
  for (let left = count, index = 0; left > 0; index++) {
    const stat = among[index % among.length] as Stat;
    if (stat === 'speed' && (points.speed ?? 0) >= MAX_SPEED_POINTS) continue;
    points[stat] = (points[stat] ?? 0) + 1;
    left--;
  }
  return points;
}

/** As many points as allowed in one stat, the others spread out */
export function oneStat(level: number, stat: Stat): Points {
  const most = Math.min(pointsAt(level), mostPoints(level, stat));
  const others = ORDER.filter((other) => other !== stat);
  return { ...spreadPoints(pointsAt(level) - most, others), [stat]: most };
}

/** What the player may have answered since the last duel, one entry for each path */
export function pathsTo(episode: Episode, duel: Duel): { name: string; effects: DuelEffect[] }[] {
  const paths: { name: string; effects: DuelEffect[] }[] = [];
  const follow = (step: string, names: string[], effects: DuelEffect[]) => {
    if (step === duel.id) {
      paths.push({ name: names.join(', '), effects });
      return;
    }
    const scene = episode.scenes.find(({ id }) => id === step);
    if (scene?.next) follow(scene.next, names, effects);
    for (const choice of scene?.choices ?? [])
      if ('next' in choice)
        follow(choice.next, [...names, choice.id], [...effects, ...(choice.effects ?? [])]);
    const other = episode.duels.find(({ id }) => id === step);
    if (other) follow(other.next, [], []);
  };
  follow(episode.start, [], []);
  // Answers given before an earlier duel lead to the same path several times
  return [...new Map(paths.map((path) => [path.name, path])).values()];
}
