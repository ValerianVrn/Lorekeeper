// The player's progress: one versioned document. A change of format raises VERSION. From the first release
// on, it will also have to read the older ones (spec.md, section 5).
import type { Preparation } from '../battle.ts';
import type { Difficulty, TechniqueId, WeaponEffect } from '../rules/constants.ts';
import type { Progress, StoryProgress, Wins } from '../rules/progress.ts';
import type { Lit } from '../rules/stars.ts';
import type { Run } from '../run.ts';
import type { Lesson } from '../ui/duel/lessons.ts';

export const VERSION = 10;

export const TEXT_SIZES = ['small', 'normal', 'large'] as const;
export type TextSize = (typeof TEXT_SIZES)[number];

export interface Settings {
  /** Show episodes about sensitive themes. Missing until the first screen is answered */
  sensitive?: boolean;
  /** Less movement, on top of the setting of the device */
  calm: boolean;
  text: TextSize;
}

/** What a hero wore and carried last, offered again before the next run */
export interface Outfit {
  items: string[];
  consumables: string[];
}

/** A run that was left */
export interface SavedRun {
  run: Run;
  /** What the player brought to it. A story episode needs nothing */
  preparation?: Preparation;
  /** The recommended level, set when the tale was started. A story episode has none */
  level?: number;
}
export type PreparedRun = Required<SavedRun>;

/** Moves learned in the tales. Any hero of the mythology can use them */
export interface Techniques {
  /** In the order they were learned */
  learned: TechniqueId[];
  /** Those of the next duel, and of the last one */
  taken: TechniqueId[];
  /** By opponent, those already used against them */
  tried: Record<string, TechniqueId[]>;
  /** Opponents already met in a duel, whose way of fighting is known */
  met: string[];
}

/** What belongs to one mythology, and works only in its tales (ADR 0013) */
export interface World extends Progress {
  /** Stars lit on its map, for all its heroes */
  stars: Lit;
  /** Waters that put out a whole constellation */
  lethe: number;
  /** The map has been opened once */
  mapSeen: boolean;
  techniques: Techniques;
  /** The weapon carried last, by any of its heroes. Missing before the first choice */
  weapon?: string;
  /** By weapon, each step paid at the forge, and its effect. None before one is chosen */
  forged: Record<string, (WeaponEffect | null)[]>;
  /** Weapons won since the list was last opened */
  newWeapons: string[];
  items: string[];
  consumables: Record<string, number>;
  /** Consumables won and not chosen yet */
  gifts: number;
  /** Won in duels and tales, spent at the market and the forge */
  bronze: number;
  /** Items put on sale since the market was last opened */
  newGoods: string[];
}

export interface Save {
  version: typeof VERSION;
  /** By mythology. Missing until its first tale gives something */
  worlds: Record<string, World>;
  /** By hero */
  outfits: Record<string, Outfit>;
  cards: string[];
  /** By episode, then the number of wins at each difficulty */
  wins: Record<string, Wins>;
  /** By episode, the level of each difficulty won, fixed by its first win */
  levels: Record<string, Partial<Record<Difficulty, number>>>;
  /** Story episodes finished, with the clues noticed in them */
  stories: Record<string, StoryProgress>;
  /** Scenes read, by episode */
  read: Record<string, string[]>;
  /** Actions and objects a duel has already introduced */
  lessons: Lesson[];
  settings: Settings;
  /** Unfinished runs, by episode. The one played last is the last one */
  runs: Record<string, SavedRun>;
  /** The mythology played last, where the game opens. Missing before the first tale */
  played?: string;
}

export const newWorld = (): World => ({
  level: 1,
  xp: 0,
  stars: {},
  lethe: 0,
  mapSeen: false,
  techniques: { learned: [], taken: [], tried: {}, met: [] },
  forged: {},
  newWeapons: [],
  items: [],
  consumables: {},
  gifts: 0,
  bronze: 0,
  newGoods: [],
});

export const newSave = (): Save => ({
  version: VERSION,
  worlds: {},
  outfits: {},
  cards: [],
  wins: {},
  levels: {},
  stories: {},
  read: {},
  lessons: [],
  settings: { calm: false, text: 'normal' },
  runs: {},
});

/**
 * Throws when the text is not a save this game can read. Until the first release, only the author plays:
 * an older format is set aside like one that is broken, and the game starts again
 */
export function parseSave(text: string): Save {
  const found: unknown = JSON.parse(text);
  if (typeof found !== 'object' || found === null) throw new Error('Not a save');
  const { version } = found as { version?: unknown };
  if (version !== VERSION) throw new Error(`Another version: ${String(version)}`);
  return check(found as Partial<Save>);
}

const kind = (value: unknown) =>
  Array.isArray(value) ? 'list' : value === null ? 'nothing' : typeof value;
/** Every part must be of the kind the game expects */
function compare<Model extends object>(found: Partial<Model>, model: Model) {
  for (const key of Object.keys(model) as (keyof Model)[])
    if (kind(found[key]) !== kind(model[key])) throw new Error(`Unreadable part: ${String(key)}`);
}

/** Or the whole save is set aside */
function check(found: Partial<Save>): Save {
  const model = newSave();
  compare(found, model);
  const save = found as Save;
  for (const world of Object.values(save.worlds)) {
    compare(world, newWorld());
    const { level, xp } = world;
    if (!Number.isInteger(level) || level < 1 || !(xp >= 0)) throw new Error('Unreadable level');
  }
  return { ...save, settings: { ...model.settings, ...save.settings } };
}
