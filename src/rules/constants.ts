// Every number of the rules, from spec.md, section 3. An episode never changes them.

export const STATS = ['health', 'strength', 'defense', 'cunning', 'divine', 'speed'] as const;
export type Stat = (typeof STATS)[number];
export type Stats = Record<Stat, number>;

export const DIFFICULTIES = ['easy', 'medium', 'hard'] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

/**
 * 3.1: a hero's stat is its multiplier times base(level). The multipliers add up to 5. `speed` is added to
 * Vitesse and taken from Vie, so that every hero has the same sum at every level
 */
export const PROFILES = {
  balanced: { health: 1, strength: 1, defense: 1, cunning: 1.35, divine: 0.65, speed: 0 },
  /** Thésée: he lifted a stone no one else could */
  bold: { health: 1.05, strength: 1.03, defense: 1.03, cunning: 1.27, divine: 0.62, speed: 0 },
  /** Persée, helped by the gods, with wings at his feet */
  winged: { health: 0.99, strength: 0.98, defense: 1.01, cunning: 1.34, divine: 0.68, speed: 10 },
  strong: { health: 1.15, strength: 1.1, defense: 1.05, cunning: 0.95, divine: 0.75, speed: 0 },
  clever: { health: 0.95, strength: 0.95, defense: 0.9, cunning: 1.5, divine: 0.7, speed: 0 },
  divine: { health: 1, strength: 0.95, defense: 0.95, cunning: 1, divine: 1.1, speed: 0 },
} satisfies Record<string, Stats>;
export type Profile = keyof typeof PROFILES;

/** base(level) = start + perLevel × level */
export const HERO_BASE = { start: 137, perLevel: 17 };
/** Vitesse by itself, up to the level where the one of opponents stops */
export const HERO_SPEED = { start: 150, perLevel: 0.75 };
/** What a small star is worth: a point */
export const POINT_VALUE: Stats = {
  health: 5,
  strength: 5,
  defense: 5,
  cunning: 10,
  divine: 8,
  speed: 2,
};
/** What a point adds to the power, whatever its stat */
export const POINT_POWER = 5;

/** 3.1: stars lit on the map of a mythology */
export const STARS_PER_LEVEL = 2;
/** As many as a figure needs: its first star, then at least another one before the large ones */
export const LEAST_STARS = 5;
/** The last ones of a constellation are worth two points, the others one */
export const LARGE_STARS = 3;
/** What a whole constellation gives to every hero of the mythology */
export const CONSTELLATION_ABILITIES = [
  /** One more item slot than the level gives */
  'extra-item',
  /** Once in a run, back to a choice whose outcome has just been shown */
  'choose-again',
  /** One more technique in a duel */
  'third-technique',
  /** How opponents fight is known before the first duel */
  'known-styles',
] as const;
export type ConstellationAbility = (typeof CONSTELLATION_ABILITIES)[number];

/** 3.6 */
export const RARITIES = ['common', 'rare', 'unique'] as const;
export type Rarity = (typeof RARITIES)[number];
/** An item gives a share of start + perLevel × level */
export const ITEM_BASE = { start: 130, perLevel: 17 };
/** A full gauge of the hero setup, as a share of the same: no stat fills it before level 29 */
export const GAUGE_SHARE = 2.1;
export const ITEM_SHARE: Record<Rarity, number> = { common: 0.1, rare: 0.2, unique: 0.3 };
/** Small effects of rare and unique items, once in each duel */
export const ITEM_EFFECTS = [
  'steady-trick',
  'swift-guard',
  'ready-ability',
  'charge-breaker',
  'double-trick',
  'swift-aid',
  'mirror-guard',
] as const;
export type ItemEffect = (typeof ITEM_EFFECTS)[number];
export const ITEM_SPEED: Record<Rarity, number> = { common: 10, rare: 15, unique: 20 };
export const SLOT_LEVELS = [1, 3, 10];
export const CONSUMABLES_PER_RUN = 2;
/** Consumables of one kind a player can own */
export const MOST_OWNED = 5;
export const RETRY_HEALTH = { perDefeat: 0.1, most: 0.5 };
/** XP from level L to the next: this times L */
export const LEVEL_XP = 100;
export const FIRST_WIN_XP: Record<Difficulty, number> = { easy: 600, medium: 900, hard: 1200 };
/** First win at a difficulty, second, then every later one */
export const REPLAY_SHARES = [1, 0.5, 0.25];
export const XP_LOST_PER_LEVEL = 0.2;
/** Never less than this share of the first win */
export const LEAST_XP_SHARE = 0.25;
/** Added for each answer that looks closer instead of changing a duel */
export const NOTICED_XP = 0.1;
/** A story episode: finished for the first time, then each clue, once */
export const STORY_XP = 200;
export const CLUE_XP = 20;
export const CLUES = 5;
/** One consumable for finishing it the first time, then one at each of these numbers of clues */
export const GIFT_CLUES = [2, 4];

/** 3.2 */
export const FILL_SECONDS = 3;
export const FILL_SPEED = 150;

/** 3.3 */
/** Each blow is drawn evenly between 1 − this and 1 + this */
export const LUCK = 0.15;
export const PROTECTED_DAMAGE = 0.22;
export const HURT_TRICK_SHARE = 0.5;
export const ABILITIES = {
  /** Sends back that share of the last blow, for a hero with as much Divin as the base */
  'juste-retour': { share: 1.5, most: 2.5, recharge: 4 },
  /** Dodges a blow that comes before the next turn, and gives back that share of the energy */
  'winged-sandals': { share: 0.45, most: 1, recharge: 4 },
};
export type AbilityId = keyof typeof ABILITIES;
export const HEAL_SHARE = 0.2;
export const WINE = { attack: 1.8, damageTaken: 1.3 };

/** 3.4 */
export const STYLES = {
  swift: { speed: 150, attack: 0.62, prepare: 0.38, bigBlow: 2.9 },
  heavy: { speed: 120, attack: 0.55, prepare: 0.45, bigBlow: 2.6 },
  guarded: { speed: 140, attack: 0.38, prepare: 0.24, bigBlow: 1.9 },
};
export type Style = keyof typeof STYLES;
/** Less health for the same difficulty: a blow, or the ability, takes that many times less */
export const RESISTANCES = { human: 1.8, monster: 1.5 };
export type Nature = keyof typeof RESISTANCES;
export const GUARDED_DAMAGE = 0.5;
/**
 * The way of fighting particular to one opponent, at every difficulty, weaker in Easy. Périphétès has
 * none: he teaches the basics
 */
export const HABITS = {
  /** An attack is followed by a second one */
  'strikes-twice': { chance: { easy: 0.2, medium: 0.35, hard: 0.5 }, multiplier: 0.4 },
  /** A normal attack on his guard is given back */
  'thorny-guard': { multiplier: { easy: 0.14, medium: 0.16, hard: 0.17 } },
  /** Faster once he has no more than that share of his health */
  'second-wind': { under: 0.5, speed: { easy: 1.05, medium: 1.07, hard: 1.21 } },
  /** A big blow is followed by the preparation of another, never three */
  'charges-again': { chance: { easy: 0.3, medium: 0.33, hard: 0.33 } },
  /** Takes his guard when a trick is ready */
  'reads-tricks': { chance: { easy: 0.4, medium: 0.5, hard: 0.6 } },
  /** A blow received without protection gives back that share of the way */
  'pushes-back': {
    attack: { easy: 0.02, medium: 0.02, hard: 0.02 },
    big: { easy: 0.08, medium: 0.12, hard: 0.16 },
  },
} satisfies Record<string, object>;
export type HabitId = keyof typeof HABITS;

/** 3.8: each works once in a duel. `blow` is what an attack is worth 1 */
export const TECHNIQUES = {
  /** Empties the energy of the opponent */
  kick: { blow: 0.8 },
  /** Goes through a guard, and removes it */
  hold: { blow: 1.15 },
  /** Slows the opponent for some of their turns */
  hammer: { blow: 0.7, speed: 0.5, turns: 1 },
  /** The hero is open until their next turn. An opponent who stands firm takes it as an attack */
  charge: { blow: 1.7, failed: 1, damageTaken: 1.5 },
  /** Stops the energy of the opponent until the hero's next turn */
  gaze: { blow: 0.6 },
  /** Cancels the big blow being prepared, without using the turn */
  song: { blow: 0 },
};
export type TechniqueId = keyof typeof TECHNIQUES;
export const TECHNIQUE_IDS = Object.keys(TECHNIQUES) as TechniqueId[];
export const TECHNIQUES_PER_DUEL = 2;

/** 3.10: what a weapon changes in « Attaquer », as long as it is carried */
export const WEAPON_TRAITS = {
  /** A guard does not soften the attack, and gives nothing back. The bonus of a trick is lost all the same */
  'through-guard': {},
  /** Less Vitesse */
  slow: { speed: 0.97 },
  /** An attack ends the duel when the opponent has no more than that share of their health */
  finish: { under: 0.2 },
  light: { blow: 0.92 },
} satisfies Record<string, object>;
export type WeaponTrait = keyof typeof WEAPON_TRAITS;

/** 3.12: what an improvement of a weapon does, whatever the weapon */
export const WEAPON_EFFECTS = {
  /** The first attack after the hero's guard took a blow */
  riposte: { blow: 1.15 },
  /** The first attack of the duel. With a trick or the wine, never more than `most` */
  opening: { blow: 1.17, most: 3 },
  /** Each attack makes the next use of the power stronger by that share, so many times at most */
  surge: { power: 0.2, times: 2 },
  /** A trick stopped by a guard stays ready */
  finesse: {},
  /** The opponent has that share of their health or less */
  thrust: { blow: 1.2, under: 0.3 },
  /** More Vitesse, when the hero has that share of his health or less */
  composure: { speed: 1.1, under: 0.3 },
  /** Each attack takes that share of a full bar from the opponent */
  jolt: { energy: 0.05 },
  /** That share of « Lente » is left */
  balance: { slow: 0.5 },
  /** One attack out of so many */
  pounding: { every: 3, blow: 1.1 },
  /** Each attack takes that share of their defense, until the end of the duel, so many times at most */
  breach: { defense: 0.035, times: 2 },
  /** The first attack on a guard goes through it, removes it, and leaves that share of the bar of the opponent */
  hook: { left: 0.5 },
} satisfies Record<string, object>;
export type WeaponEffect = keyof typeof WEAPON_EFFECTS;
/** Steps of a weapon at the forge, paid one after the other */
export const IMPROVEMENTS = 3;

/** What wins a duel: beating the opponent, or reaching them, step by step. The rules are the same */
export const GOALS = ['beat', 'reach'] as const;
export type Goal = (typeof GOALS)[number];

/** 3.5 */
export const RECOMMENDED_ABOVE_TALE: Record<Difficulty, number> = { easy: 0, medium: 3, hard: 8 };
/** 3.4: what a balanced hero has in Vie, Force or Défense at a level, with their stars lit evenly */
export const REFERENCE = { start: 134.5, perLevel: 19.45 };
/**
 * Vitesse grows with the level, as the one of a balanced hero does, for opponents and for what an item
 * adds: (from + level) / full. The Vitesse of a style is reached at level 8. It stops where the whole map
 * can be lit
 */
export const SPEED_GROWS = { from: 90, full: 98, until: 43 };
export const OPPONENT_FOLLOWS = 0.75;

/** 3.6, effects of choices */
export const MORE_HEALTH = 0.05;
/** Larger than MORE_HEALTH: it always comes with an opponent who strikes first */
export const LESS_HEALTH = 0.25;
export const ENRAGED = { strength: 1.09, defense: 0.9 };
export const LESS_DEFENSE = 0.84;

export const CARD_KINDS = ['story', 'scenario', 'medium', 'hard', 'cycle'] as const;
export type CardKind = (typeof CARD_KINDS)[number];
