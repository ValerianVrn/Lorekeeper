// The player's progress: one versioned document. A change of format raises VERSION, adds a step in
// `migrate` and an example of the old format in tests/save (spec.md, section 5).
import type { Preparation } from '../battle.ts';
import {
  DIFFICULTIES,
  type Difficulty,
  type Stats,
  TECHNIQUES_PER_DUEL,
  type TechniqueId,
} from '../rules/constants.ts';
import type { Progress, StoryProgress, Wins } from '../rules/progress.ts';
import type { Lit } from '../rules/stars.ts';
import { recommendedLevel } from '../rules/stats.ts';
import type { Run } from '../run.ts';
import type { Lesson } from '../ui/duel/lessons.ts';

export const VERSION = 7;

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
  items: string[];
  consumables: Record<string, number>;
  /** Consumables won and not chosen yet */
  gifts: number;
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
  items: [],
  consumables: {},
  gifts: 0,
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

/** Reads any older format. Throws when the text is not a save this game can read */
export function parseSave(text: string): Save {
  const found: unknown = JSON.parse(text);
  if (typeof found !== 'object' || found === null) throw new Error('Not a save');
  return check(migrate(found as { version?: unknown }));
}

/** Brings an older format up to date, one version at a time */
function migrate(found: { version?: unknown; settings?: unknown }): Partial<Save> {
  let save = found;
  // 2: the game is silent until the audio lot, and no longer has a sound setting
  if (save.version === 1) {
    const { sound: _, ...settings } = (save.settings ?? {}) as Record<string, unknown>;
    save = { ...save, version: 2, ...(save.settings !== undefined && { settings }) };
  }
  // 3: story episodes, finished without a difficulty
  if (save.version === 2) save = { ...save, version: 3, stories: {} } as typeof save;
  if (save.version === 3) save = withLevels(save as Record<string, unknown>);
  if (save.version === 4) save = withTechniques(save as Record<string, unknown>);
  if (save.version === 5) save = withWorlds(save as unknown as Version5);
  if (save.version === 6) save = withRealFigures(save as Partial<Save> & { version: 6 });
  if (save.version !== VERSION) throw new Error(`Unknown version: ${String(save.version)}`);
  return save as Partial<Save>;
}

/** Tales had a fixed level before version 4 */
const OLD_LEVELS: Record<string, number> = {
  'road-to-athens': 1,
  'theseus-minotaur': 3,
  medusa: 4,
};

/** 4: what was won, or left in the middle, keeps the level it had */
function withLevels(save: Record<string, unknown>) {
  const { wins = {}, runs = {} } = save as Partial<Pick<Save, 'wins' | 'runs'>>;
  const levelOf = (episode: string, difficulty: Difficulty) =>
    recommendedLevel(OLD_LEVELS[episode] ?? 1, difficulty);
  return {
    ...save,
    version: 4,
    levels: Object.fromEntries(
      Object.entries(wins).map(([episode, won]) => [
        episode,
        Object.fromEntries(
          DIFFICULTIES.filter((difficulty) => won[difficulty]).map((difficulty) => [
            difficulty,
            levelOf(episode, difficulty),
          ]),
        ),
      ]),
    ),
    runs: Object.fromEntries(
      Object.entries(runs).map(([episode, run]) => [
        episode,
        run.preparation ? { ...run, level: levelOf(episode, run.preparation.difficulty) } : run,
      ]),
    ),
  };
}

/** What version 5 gives for each tale, and the steps that come after it was learned, as they were then */
const TAUGHT: { id: TechniqueId; episode: string; after: string[] }[] = [
  {
    id: 'kick',
    episode: 'road-to-athens',
    after: [
      ...['eleusis', 'out-of-breath', 'off-the-ground', 'host', 'unmasked', 'awake'],
      ...['duel-procrustes', 'river', 'banquet', 'end'],
    ],
  },
  {
    id: 'hold',
    episode: 'road-to-athens',
    after: ['host', 'unmasked', 'awake', 'duel-procrustes', 'river', 'banquet', 'end'],
  },
  { id: 'hammer', episode: 'road-to-athens', after: ['river', 'banquet', 'end'] },
  {
    id: 'charge',
    episode: 'theseus-minotaur',
    after: [
      ...['way-out', 'flight', 'hulls', 'captives', 'duel-deucalion', 'naxos', 'delos', 'end'],
    ],
  },
  { id: 'gaze', episode: 'medusa', after: ['winged-horse', 'lament', 'end'] },
  { id: 'song', episode: 'orpheus', after: [] },
];

/** 5: techniques, from the tales finished and from those left in the middle */
function withTechniques(save: Record<string, unknown>) {
  const { wins = {}, stories = {}, runs = {} } = save as Partial<Save>;
  const learned = TAUGHT.filter(
    ({ episode, after }) =>
      Object.values(wins[episode] ?? {}).some((count) => count > 0) ||
      (stories[episode]?.finished ?? 0) > 0 ||
      after.includes(runs[episode]?.run.step ?? ''),
  ).map(({ id }) => id);
  const taken = learned.slice(0, TECHNIQUES_PER_DUEL);
  return { ...save, version: 5, techniques: { learned, taken, tried: {}, met: [] } };
}

/** One level and one set of things for every mythology, and points in place of stars */
interface Version5 extends Omit<Save, 'version' | 'worlds' | 'outfits' | 'runs'> {
  version: 5;
  level: number;
  xp: number;
  techniques: Techniques;
  items: string[];
  consumables: Record<string, number>;
  gifts: number;
  outfits: Record<string, Outfit & { points?: unknown }>;
  runs: Record<
    string,
    Omit<SavedRun, 'preparation'> & {
      preparation?: Omit<Preparation, 'stats' | 'abilities'> & { points?: Partial<Stats> };
    }
  >;
}

/** What both heroes had before version 6, for a level and the points placed */
function oldStats(level: number, points: Partial<Stats> = {}): Stats {
  const base = 135 + 15 * level;
  const stat = (share: number, placed = 0, worth = 5) =>
    Math.round((share * base) / 5) * 5 + worth * placed;
  return {
    health: stat(1, points.health),
    strength: stat(1, points.strength),
    defense: stat(1, points.defense),
    cunning: stat(1.35, points.cunning, 10),
    divine: stat(0.65, points.divine, 8),
    speed: 150 + 2 * (points.speed ?? 0),
  };
}

/** 6: what belonged to the player belongs to Greece. Points are forgotten, and stars wait for each level */
function withWorlds(save: Version5) {
  const { level, xp, techniques, items, consumables, gifts, ...others } = save;
  const { outfits = {}, runs = {}, wins = {} } = others;
  const greek = {
    ...{ level, xp, stars: {}, mapSeen: false, techniques, items, consumables, gifts },
    lethe: Object.values(wins).filter(({ hard }) => hard).length,
  };
  return {
    ...others,
    version: 6,
    worlds: { greek },
    outfits: Object.fromEntries(
      Object.entries(outfits).map(([hero, { points: _, ...outfit }]) => [hero, outfit]),
    ),
    // A run that was left keeps the strength it began with
    runs: Object.fromEntries(
      Object.entries(runs).map(([episode, { preparation, ...run }]) => {
        if (!preparation) return [episode, run];
        const { points, ...kept } = preparation;
        const stats = oldStats(preparation.level, points);
        return [episode, { ...run, preparation: { ...kept, stats, abilities: [] } }];
      }),
    ),
  };
}

/**
 * 7: the constellations of Greece have the stars of the real ones, and a place no longer means the same
 * star. Those that were lit wait to be lit again. An unfinished run keeps the strength it began with
 */
function withRealFigures(save: Omit<Partial<Save>, 'version'>) {
  const { greek, ...others } = save.worlds ?? {};
  return {
    ...save,
    version: VERSION,
    ...(save.worlds && { worlds: { ...others, ...(greek && { greek: { ...greek, stars: {} } }) } }),
  };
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
