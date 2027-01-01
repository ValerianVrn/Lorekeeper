import {
  type Difficulty,
  type HabitId,
  HERO_SPEED,
  ITEM_SHARE,
  ITEM_SPEED,
  MAX_SPEED_POINTS,
  type Nature,
  OPPONENT_FOLLOWS,
  POINT_POWER,
  POINT_VALUE,
  POINTS_PER_LEVEL,
  PROFILES,
  type Profile,
  type Rarity,
  RECOMMENDED_ABOVE_TALE,
  REFERENCE,
  RESISTANCES,
  SLOT_LEVELS,
  SPEED_GROWS,
  STATS,
  STYLES,
  type Stat,
  type Stats,
  type Style,
  type TechniqueId,
} from './constants.ts';

export type Points = Partial<Record<Stat, number>>;
export interface StatItem {
  stat: Stat;
  rarity: Rarity;
  /** Replaces the share of its rarity, when its effect in duels is worth the rest */
  share?: number | undefined;
}

const round5 = (value: number) => Math.round(value / 5) * 5;

export const base = (level: number) => 135 + 15 * level;
/** What a balanced player has at that level, with their points spread out: a duel is measured by it */
export const reference = (level: number) => REFERENCE.start + REFERENCE.perLevel * level;

const speedGrowth = (level: number) =>
  (SPEED_GROWS.from + Math.min(level, SPEED_GROWS.until)) / SPEED_GROWS.full;

export function profileStat(profile: Profile, level: number, stat: Stat): number {
  return stat === 'speed' ? HERO_SPEED : round5(PROFILES[profile][stat] * base(level));
}

/** What the items add to a stat: the best one counts fully, the others half */
export function itemBonus(level: number, stat: Stat, items: readonly StatItem[]): number {
  return items
    .filter((item) => item.stat === stat)
    .map(({ rarity, share = ITEM_SHARE[rarity] }) =>
      stat === 'speed'
        ? Math.round(ITEM_SPEED[rarity] * speedGrowth(level))
        : round5(share * base(level)),
    )
    .sort((a, b) => b - a)
    .reduce((sum, value, index) => sum + (index === 0 ? value : value / 2), 0);
}

export function heroStats(
  profile: Profile,
  level: number,
  points: Points = {},
  items: readonly StatItem[] = [],
): Stats {
  const entries = STATS.map((stat) => [
    stat,
    profileStat(profile, level, stat) +
      (points[stat] ?? 0) * POINT_VALUE[stat] +
      itemBonus(level, stat, items),
  ]);
  return Object.fromEntries(entries) as Stats;
}

/** Placed points all count the same, so that moving one never changes the power */
export function power(
  profile: Profile,
  level: number,
  points: Points = {},
  items: readonly StatItem[] = [],
): number {
  const stats = heroStats(profile, level, {}, items);
  const placed = placedPoints(points);
  return STATS.reduce((sum, stat) => sum + stats[stat], 0) + placed * POINT_POWER;
}

export const pointsAt = (level: number) => POINTS_PER_LEVEL * level;

export const placedPoints = (points: Points) =>
  STATS.reduce((sum, stat) => sum + (points[stat] ?? 0), 0);

export function mostPoints(level: number, stat: Stat): number {
  const most = POINTS_PER_LEVEL * (2 + Math.floor(level / 3));
  return stat === 'speed' ? Math.min(most, MAX_SPEED_POINTS) : most;
}

/** The most this stat can hold with the points that are left */
export function reachablePoints(level: number, points: Points, stat: Stat): number {
  const left = pointsAt(level) - placedPoints(points);
  return Math.min(mostPoints(level, stat), (points[stat] ?? 0) + left);
}

export const canAddPoint = (level: number, points: Points, stat: Stat) =>
  (points[stat] ?? 0) < reachablePoints(level, points, stat);

export const itemSlots = (level: number) => SLOT_LEVELS.filter((from) => level >= from).length;

/** The level of a tale, from the number of other tales the player has finished */
export const taleLevel = (others: number) => Math.floor(0.5 + Math.sqrt(0.25 + 8.4 * others));

export const recommendedLevel = (tale: number, difficulty: Difficulty) =>
  tale + RECOMMENDED_ABOVE_TALE[difficulty];

/** The one of a tale started now: Easy never asks for more than the player has */
export const startingLevel = (others: number, difficulty: Difficulty, playerLevel: number) => {
  const level = recommendedLevel(taleLevel(others), difficulty);
  return difficulty === 'easy' ? Math.min(level, playerLevel) : level;
};

export const recommendedPower = (level: number) => 825 + 100 * level;

export const opponentLevel = (recommended: number, playerLevel: number) =>
  recommended + OPPONENT_FOLLOWS * Math.max(0, playerLevel - recommended);

/** v and f of one opponent at one difficulty */
export interface Tuning {
  health: number;
  strength: number;
  /** Replaces the style's share of turns spent preparing; normal attacks take the difference */
  prepare?: number | undefined;
}

export interface OpponentKind {
  style: Style;
  nature: Nature;
  habit?: HabitId | undefined;
  /** The technique that does nothing to them, beyond its blow */
  fails?: TechniqueId | undefined;
}

export interface OpponentStats {
  level: number;
  style: Style;
  habit?: HabitId | undefined;
  fails?: TechniqueId | undefined;
  /** Divides health and what the ability takes; already counted in the defense */
  resistance: number;
  health: number;
  strength: number;
  defense: number;
  speed: number;
  /** Shares of the turns; the rest is spent protecting */
  attack: number;
  prepare: number;
}

export function opponentStats(kind: OpponentKind, level: number, tuning: Tuning): OpponentStats {
  const ref = reference(level);
  const { style, nature, habit, fails } = kind;
  const { speed, attack, prepare } = STYLES[style];
  const resistance = RESISTANCES[nature];
  const preparing = tuning.prepare ?? prepare;
  return {
    level,
    style,
    habit,
    fails,
    resistance,
    health: Math.round((ref * tuning.health) / resistance),
    strength: ref * tuning.strength,
    defense: ref * resistance,
    speed: speed * speedGrowth(level),
    attack: attack + prepare - preparing,
    prepare: preparing,
  };
}
