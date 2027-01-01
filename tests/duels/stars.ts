// How the automated players light their stars (docs/lot-2e.md, section 7), and what a player who has
// finished some of the Greek tales can light. They only use what a player can see.
import type { Constellations, Cycles } from '../../content/schema.ts';
import { STATS, type Stat } from '../../src/rules/constants.ts';
import {
  beside,
  type Constellation,
  canLight,
  type Lit,
  light,
  litIn,
  starPoints,
} from '../../src/rules/stars.ts';

/** Force and Défense first, the most obvious */
const ORDER: Stat[] = [
  'strength',
  'defense',
  ...STATS.filter((stat) => stat !== 'strength' && stat !== 'defense'),
];

interface Place {
  constellation: Constellation;
  place: number;
}

const places = (map: readonly Constellation[], lit: Lit, wanted = true): Place[] =>
  map.flatMap((constellation) =>
    constellation.stars.flatMap((_, place) =>
      canLight(constellation, lit, place) === wanted && !litIn(lit, constellation).includes(place)
        ? [{ constellation, place }]
        : [],
    ),
  );
const statOf = ({ constellation, place }: Place) => constellation.stars[place]?.stat as Stat;

/** One after the other, each time in the stat that has the least */
export function lightEvenly(
  open: readonly Constellation[],
  count: number,
  from: Lit = {},
  among: readonly Stat[] = ORDER,
): Lit {
  let lit = from;
  const points = Object.fromEntries(STATS.map((stat) => [stat, 0])) as Record<Stat, number>;
  for (const constellation of open)
    for (const place of litIn(from, constellation))
      points[statOf({ constellation, place })] += starPoints(constellation, place);
  for (let left = count; left > 0; left--) {
    const order = ({ constellation, place }: Place) => {
      const stat = statOf({ constellation, place });
      return 100 * points[stat] + among.indexOf(stat);
    };
    const [next] = places(open, lit).sort((a, b) => order(a) - order(b));
    if (!next) break;
    points[statOf(next)] += starPoints(next.constellation, next.place);
    lit = light(next.constellation, lit, next.place);
  }
  return lit;
}

/** The stars of one stat first, others only on the way to them, the nearest first. Then evenly */
export function lightFirst(open: readonly Constellation[], count: number, stat: Stat): Lit {
  let lit: Lit = {};
  let left = count;
  while (left > 0) {
    const [way] = open
      .flatMap((constellation) => waysTo(constellation, lit, stat))
      .sort((a, b) => a.places.length - b.places.length);
    if (!way || way.places.length > left) break;
    for (const place of way.places) lit = light(way.constellation, lit, place);
    left -= way.places.length;
  }
  return lightEvenly(open, left, lit);
}

/** The shortest way to each star of a stat that is not lit yet, in one constellation */
function waysTo(constellation: Constellation, lit: Lit, stat: Stat) {
  const reached = constellation.stars.flatMap((_, place) =>
    canLight(constellation, lit, place) ? [[place]] : [],
  );
  const seen = new Set([...litIn(lit, constellation), ...reached.flat()]);
  const found: { constellation: Constellation; places: number[] }[] = [];
  for (let way = reached.shift(); way; way = reached.shift()) {
    const last = way.at(-1) as number;
    if (constellation.stars[last]?.stat === stat) found.push({ constellation, places: way });
    for (const next of beside(constellation, last)) {
      if (seen.has(next)) continue;
      seen.add(next);
      reached.push([...way, next]);
    }
  }
  return found;
}

export interface Sky {
  cycles: Cycles;
  constellations: Constellations;
  /** The tales that are made: nobody can have finished another before them */
  episodes: readonly { id: string }[];
}

/**
 * The constellations open to someone who has finished that many tales, and the tale being played if it
 * is already won. The tales that are made come first, in the order of the list, then the others
 */
export function openMap(
  { cycles, constellations, episodes }: Sky,
  others: number,
  played: { tale: string; won: boolean },
): Constellations {
  const all = cycles.flatMap((cycle) => cycle.episodes.map(({ id }) => id));
  const made = all.filter((id) => episodes.some((episode) => episode.id === id));
  const finished = [...new Set([...made, ...all])]
    .filter((id) => id !== played.tale)
    .slice(0, others);
  if (played.won) finished.push(played.tale);
  return constellations.filter(({ tale }) => finished.includes(tale));
}
