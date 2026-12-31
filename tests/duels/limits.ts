// The limits of spec.md, section 3.7, and what an automated player brings to a duel. Shared by the
// balance tests and by `npm run tune`
import type { Battle, Duel, Episode } from '../../content/schema.ts';
import { type Difficulty, STATS, type Stat } from '../../src/rules/constants.ts';
import type { DuelEffect } from '../../src/rules/duel.ts';
import { mostPoints, type Points, pointsAt } from '../../src/rules/stats.ts';
import { attackOnly, careful, distracted } from './players.ts';

export const LIMITS = {
  easy: { careful: [95, 100], distracted: [60, 95], attackOnly: [0, 80] },
  medium: { careful: [80, 97], distracted: [25, 65], attackOnly: [0, 35] },
  hard: { careful: [55, 85], distracted: [5, 50], attackOnly: [0, 10] },
} as const;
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

/** One point in each stat in turn, starting with the most obvious */
export function spreadPoints(count: number, among: readonly Stat[] = ORDER): Points {
  const points: Points = {};
  for (let index = 0; index < count; index++) {
    const stat = among[index % among.length] as Stat;
    points[stat] = (points[stat] ?? 0) + 1;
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
