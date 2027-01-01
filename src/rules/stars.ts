// The stars of a mythology: what can be lit, and what the lit ones give. Pure: no save, no content.
import {
  type ConstellationAbility,
  LARGE_STARS,
  POINT_VALUE,
  STARS_PER_LEVEL,
  STATS,
  type Stat,
  type Stats,
} from './constants.ts';

export interface Constellation {
  id: string;
  ability?: ConstellationAbility | undefined;
  stars: readonly { stat: Stat }[];
  /** Pairs of places in `stars` */
  lines: readonly (readonly [number, number])[];
}

/** By constellation, the places of its lit stars, in the order they were lit */
export type Lit = Readonly<Record<string, readonly number[]>>;

/** Two for each level gained: none at level 1 */
export const starsAt = (level: number) => STARS_PER_LEVEL * (level - 1);

export const litIn = (lit: Lit, { id }: Pick<Constellation, 'id'>) => lit[id] ?? [];
export const litCount = (lit: Lit) =>
  Object.values(lit).reduce((sum, places) => sum + places.length, 0);
/** Won and not lit yet */
export const waitingStars = (level: number, lit: Lit) =>
  Math.max(0, starsAt(level) - litCount(lit));

export const isLarge = ({ stars }: Constellation, place: number) =>
  place >= stars.length - LARGE_STARS;
/** In points: what a star is worth, whatever its stat */
export const starPoints = (constellation: Constellation, place: number) =>
  isLarge(constellation, place) ? 2 : 1;
/** What it adds to its stat */
export const starValue = (constellation: Constellation, place: number) => {
  const star = constellation.stars[place];
  return star ? starPoints(constellation, place) * POINT_VALUE[star.stat] : 0;
};

/** The places joined to this one by a line */
export const beside = ({ lines }: Constellation, place: number) =>
  lines.flatMap(([a, b]) => (a === place ? [b] : b === place ? [a] : []));

/** The first star of a figure, then those that touch a lit one. Whether the constellation is open is not known here */
export function canLight(constellation: Constellation, lit: Lit, place: number): boolean {
  const places = litIn(lit, constellation);
  if (!constellation.stars[place] || places.includes(place)) return false;
  return place === 0 || beside(constellation, place).some((near) => places.includes(near));
}

/** Nothing changes when the star cannot be lit */
export const light = (constellation: Constellation, lit: Lit, place: number): Lit =>
  canLight(constellation, lit, place)
    ? { ...lit, [constellation.id]: [...litIn(lit, constellation), place] }
    : lit;

/** Takes back the last star lit in a constellation */
export const unlight = (constellation: Pick<Constellation, 'id'>, lit: Lit): Lit =>
  keep(constellation, lit, litIn(lit, constellation).slice(0, -1));

/** Puts out a whole constellation: its stars can be lit again, anywhere */
export const putOut = (constellation: Pick<Constellation, 'id'>, lit: Lit): Lit =>
  keep(constellation, lit, []);

function keep({ id }: Pick<Constellation, 'id'>, lit: Lit, places: readonly number[]): Lit {
  const { [id]: _, ...others } = lit;
  return places.length > 0 ? { ...others, [id]: places } : others;
}

export const isWhole = (constellation: Constellation, lit: Lit) =>
  litIn(lit, constellation).length === constellation.stars.length;

/** What every lit star adds together, by stat */
export function starStats(map: readonly Constellation[], lit: Lit): Stats {
  const sums = Object.fromEntries(STATS.map((stat) => [stat, 0])) as Stats;
  for (const constellation of map)
    for (const place of litIn(lit, constellation)) {
      const star = constellation.stars[place];
      if (star) sums[star.stat] += starValue(constellation, place);
    }
  return sums;
}

/** In points, whatever the stats: for the power */
export const litPoints = (map: readonly Constellation[], lit: Lit) =>
  map.reduce(
    (sum, constellation) =>
      sum +
      litIn(lit, constellation).reduce(
        (points, place) => points + starPoints(constellation, place),
        0,
      ),
    0,
  );

/** Those of the constellations that are whole */
export const abilitiesOf = (map: readonly Constellation[], lit: Lit): ConstellationAbility[] =>
  map.flatMap((each) => (each.ability && isWhole(each, lit) ? [each.ability] : []));
