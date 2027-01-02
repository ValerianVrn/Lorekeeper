// The limits of spec.md, section 3.7, and what an automated player brings to a duel. Shared by the
// balance tests and by `npm run tune`
import type { Battle, Constellations, Duel, Episode } from '../../content/schema.ts';
import {
  type ConstellationAbility,
  type Difficulty,
  type Profile,
  type Stat,
  type Stats,
  TECHNIQUE_IDS,
  type TechniqueId,
} from '../../src/rules/constants.ts';
import type { DuelEffect } from '../../src/rules/duel.ts';
import { type Lit, litCount, starStats, starsAt } from '../../src/rules/stars.ts';
import { heroStats, taleLevel } from '../../src/rules/stats.ts';
import { attackOnly, careful, distracted } from './players.ts';
import { lightEvenly, lightFirst, openMap, type Sky } from './stars.ts';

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
/** Every set of three, with « Troisième technique » */
export const TRIPLES: readonly (readonly TechniqueId[])[] = PAIRS.flatMap((pair) =>
  TECHNIQUE_IDS.slice(TECHNIQUE_IDS.indexOf(pair[1]) + 1).map((third) => [...pair, third]),
);
/** The most a careful player may win in Hard, with the abilities of his constellations */
export const MOST_WITH_ABILITIES = 95;
/** The most between two weapons without improvement, in points, on average over the paths of a duel in Hard */
export const WEAPON_SPREAD = 10;
/**
 * With a finished weapon: the most a careful player may win, and lose against the same weapon without
 * improvement, the most of who only attacks, the same against Procuste with what goes through his guard,
 * and what one effect adds alone, on average over the duels
 */
export const FORGE_LIMITS = {
  ...{ most: 95, loss: 3, attackOnly: 15, throughGuard: { weapon: 55, hook: 25 } },
  effect: [2, 12],
} as const;
/** The first tale level where a duel is met with an ability: another tale has opened its constellation */
export const abilityLevel = ({ episodesBefore }: Battle, finished: number) =>
  taleLevel(Math.max(episodesBefore, finished));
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

/** Other tales finished, the fewest that give this tale level. Greece has 48 others at most */
export function othersAt(tale: number): number {
  let others = 0;
  while (taleLevel(others) < tale && others < 48) others++;
  return others;
}

/** Who plays a duel: a hero at some level, who has met the tale after some others */
export interface Who {
  profile: Profile;
  tale: string;
  level: number;
  /** The tale level of the run, and its difficulty: from Medium, the tale has been finished once */
  taleLevel: number;
  /** Tales that must be finished to reach this one, whatever its level */
  before: number;
  difficulty: Difficulty;
  /** Lights the stars of this stat first. Evenly when left out */
  first?: Stat | undefined;
  /** Makes the constellations of these abilities whole first */
  whole?: readonly ConstellationAbility[];
}

/** The stars lit by an automated player, as far as the map is open */
export function starsOf(sky: Sky, who: Who): { map: Constellations; lit: Lit } {
  const won = who.difficulty !== 'easy';
  const others = Math.max(who.before, othersAt(who.taleLevel));
  const map = openMap(sky, others, { tale: who.tale, won });
  const wanted = sky.constellations.filter(
    ({ ability }) => ability && who.whole?.includes(ability),
  );
  // A player can have finished its tale before, whatever the order of the list
  const open = [...map, ...wanted.filter((each) => !map.includes(each))];
  const count = starsAt(who.level);
  if (who.first) return { map: open, lit: lightFirst(open, count, who.first) };
  const first = wanted.reduce((sum, { stars }) => sum + stars.length, 0);
  let lit = lightEvenly(wanted, Math.min(count, first));
  lit = lightEvenly(open, count - litCount(lit), lit);
  return { map: open, lit };
}

/** The hero without items, as the game counts them */
export function statsOf(sky: Sky, who: Who): Stats {
  const { map, lit } = starsOf(sky, who);
  return heroStats(who.profile, who.level, starStats(map, lit));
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
