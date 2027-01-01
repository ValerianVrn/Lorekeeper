import {
  type ConstellationAbility,
  type Difficulty,
  GAUGE_SHARE,
  type HabitId,
  HERO_BASE,
  HERO_SPEED,
  ITEM_BASE,
  ITEM_SHARE,
  ITEM_SPEED,
  type Nature,
  OPPONENT_FOLLOWS,
  POINT_POWER,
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

export interface StatItem {
  stat: Stat;
  rarity: Rarity;
  /** Replaces the share of its rarity, when its effect in duels is worth the rest */
  share?: number | undefined;
}

const round5 = (value: number) => Math.round(value / 5) * 5;

export const base = (level: number) => HERO_BASE.start + HERO_BASE.perLevel * level;
/** What a balanced player has at that level, with their stars lit evenly: a duel is measured by it */
export const reference = (level: number) => REFERENCE.start + REFERENCE.perLevel * level;

const speedGrowth = (level: number) =>
  (SPEED_GROWS.from + Math.min(level, SPEED_GROWS.until)) / SPEED_GROWS.full;

/** What a hero has by their level alone */
export function profileStat(profile: Profile, level: number, stat: Stat): number {
  const { speed } = PROFILES[profile];
  if (stat === 'speed') {
    const { start, perLevel } = HERO_SPEED;
    return Math.round(start + perLevel * Math.min(level, SPEED_GROWS.until)) + speed;
  }
  return round5(PROFILES[profile][stat] * base(level)) - (stat === 'health' ? speed : 0);
}

const itemBase = (level: number) => ITEM_BASE.start + ITEM_BASE.perLevel * level;

/** What the items add to a stat: the best one counts fully, the others half */
export function itemBonus(level: number, stat: Stat, items: readonly StatItem[]): number {
  return items
    .filter((item) => item.stat === stat)
    .map(({ rarity, share = ITEM_SHARE[rarity] }) =>
      stat === 'speed'
        ? Math.round(ITEM_SPEED[rarity] * speedGrowth(level))
        : round5(share * itemBase(level)),
    )
    .sort((a, b) => b - a)
    .reduce((sum, value, index) => sum + (index === 0 ? value : value / 2), 0);
}

const byStat = (value: (stat: Stat) => number) =>
  Object.fromEntries(STATS.map((stat) => [stat, value(stat)])) as Stats;

/** A hero without items: their level, and what the lit stars add */
export const heroStats = (profile: Profile, level: number, stars?: Stats): Stats =>
  byStat((stat) => profileStat(profile, level, stat) + (stars?.[stat] ?? 0));

/** The same hero, with the items they wear */
export const wear = (stats: Stats, level: number, items: readonly StatItem[]): Stats =>
  byStat((stat) => stats[stat] + itemBonus(level, stat, items));

export interface StatParts {
  /** The hero at their level */
  hero: number;
  stars: number;
  items: number;
  /** The number shown: always the sum of the three, without half points */
  total: number;
}

/** Where a stat comes from, as the hero setup shows it. `stats`: the hero with their stars, without items */
export function statParts(
  profile: Profile,
  level: number,
  stats: Stats,
  items: readonly StatItem[],
  stat: Stat,
): StatParts {
  const hero = Math.min(profileStat(profile, level, stat), stats[stat]);
  // Only a second item on the same stat can bring a half
  const added = Math.round(itemBonus(level, stat, items));
  return { hero, stars: stats[stat] - hero, items: added, total: stats[stat] + added };
}

/** A point of stars always counts the same, so that no way through the map looks stronger */
export function power(
  profile: Profile,
  level: number,
  points = 0,
  items: readonly StatItem[] = [],
): number {
  const stats = wear(heroStats(profile, level), level, items);
  return STATS.reduce((sum, stat) => sum + stats[stat], 0) + points * POINT_POWER;
}

/** What a full gauge is worth in the hero setup: the same for the six stats and for every hero */
export const fullGauge = (level: number) => GAUGE_SHARE * itemBase(level);

/** « Rocher de Trézène » adds one to those of the level */
export const itemSlots = (level: number, abilities: readonly ConstellationAbility[] = []) =>
  SLOT_LEVELS.filter((from) => level >= from).length + (abilities.includes('extra-item') ? 1 : 0);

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
