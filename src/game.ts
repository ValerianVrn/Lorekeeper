// What the player owns, and what a run changes in it. Pure: each function gives a new save.
import type { Preparation } from './battle.ts';
import type { LoadedBattle, LoadedEpisode, LoadedStory, Mythology } from './content.ts';
import {
  CLUES,
  CONSUMABLES_PER_RUN,
  DIFFICULTIES,
  type Difficulty,
  MOST_OWNED,
  POINTS_PER_LEVEL,
  STATS,
  type Stat,
  TECHNIQUES_PER_DUEL,
  type TechniqueId,
} from './rules/constants.ts';
import {
  addXp,
  isOpen,
  nextDifficulty,
  noStory,
  noticedXp,
  type Progress,
  type StoryProgress,
  storyGains,
  type Wins,
  winXp,
} from './rules/progress.ts';
import { itemSlots, placedPoints, pointsAt, profileStat, startingLevel } from './rules/stats.ts';
import { answered, type Run } from './run.ts';
import type { Outfit, PreparedRun, Save, SavedRun } from './save/save.ts';
import { cycleCards, isFinished } from './unlocks.ts';

const without = <Entry>(table: Record<string, Entry>, id: string) => {
  const { [id]: _, ...others } = table;
  return others;
};

export const winsOf = (save: Save, episode: string): Wins => save.wins[episode] ?? {};

/** Tales finished, replays included */
export const totalWins = ({ wins, stories }: Pick<Save, 'wins' | 'stories'>) =>
  [
    ...Object.values(wins).flatMap((each) => Object.values(each)),
    ...Object.values(stories).map(({ finished }) => finished),
  ].reduce((sum, count) => sum + count, 0);

export const storyOf = (save: Save, episode: string): StoryProgress =>
  save.stories[episode] ?? noStory();

/** Does this item work for this hero? */
export const suits = ({ items }: Pick<Mythology, 'items'>, id: string, hero: string) => {
  const item = items[id];
  return Boolean(item) && (!item?.heroes || item.heroes.includes(hero));
};

/** Other tales finished, battle or story, in any mythology and any difficulty */
const otherTales = (save: Save, episode: string) =>
  [...new Set([...Object.keys(save.wins), ...Object.keys(save.stories)])].filter(
    (id) => id !== episode && isFinished(save, id),
  ).length;

/** The level of a difficulty: fixed by its first win, or the one it would have if the tale started now */
export const levelOf = (save: Save, episode: string, difficulty: Difficulty): number =>
  save.levels[episode]?.[difficulty] ??
  startingLevel(otherTales(save, episode), difficulty, save.level);

/** The hardest difficulty that is open and suits the player's level */
export function suggestedDifficulty(save: Save, { id }: Pick<LoadedBattle, 'id'>): Difficulty {
  const wins = winsOf(save, id);
  const ready = DIFFICULTIES.filter(
    (difficulty) => isOpen(wins, difficulty) && levelOf(save, id, difficulty) <= save.level,
  );
  return ready.at(-1) ?? 'easy';
}

/** What this hero wore last, as far as the player still can */
export function preparationFor(
  save: Save,
  mythology: Pick<Mythology, 'items'>,
  episode: LoadedBattle,
): Preparation {
  const { level } = save;
  const last: Outfit = save.outfits[episode.hero] ?? { points: {}, items: [], consumables: [] };
  const left = { ...save.consumables };
  return {
    level,
    difficulty: suggestedDifficulty(save, episode),
    points: placedPoints(last.points) > pointsAt(level) ? {} : last.points,
    items: last.items
      .filter((id) => save.items.includes(id) && suits(mythology, id, episode.hero))
      .slice(0, itemSlots(level)),
    consumables: last.consumables
      .filter((id) => {
        left[id] = (left[id] ?? 0) - 1;
        return left[id] >= 0;
      })
      .slice(0, CONSUMABLES_PER_RUN),
  };
}

export const keepRun = (save: Save, episode: string, saved: SavedRun): Save => ({
  ...save,
  runs: { ...save.runs, [episode]: saved },
});
export const dropRun = (save: Save, episode: string): Save => ({
  ...save,
  runs: without(save.runs, episode),
});

/** The hero will find the same outfit next time */
export function keepOutfit(
  save: Save,
  hero: string,
  { points, items, consumables }: Preparation,
): Save {
  const outfit = { points, items: [...items], consumables: [...consumables] };
  return { ...save, outfits: { ...save.outfits, [hero]: outfit } };
}

/** Consumables leave the stock when the duel that used them is over for good: a retry gives them back */
export function spend(
  save: Save,
  saved: PreparedRun,
  left: readonly string[],
): [Save, PreparedRun] {
  const remaining = [...left];
  const consumables = { ...save.consumables };
  const kept = saved.preparation.consumables.filter((id) => {
    const index = remaining.indexOf(id);
    if (index >= 0) {
      remaining.splice(index, 1);
      return true;
    }
    consumables[id] = Math.max(0, (consumables[id] ?? 0) - 1);
    return false;
  });
  return [
    { ...save, consumables },
    { ...saved, preparation: { ...saved.preparation, consumables: kept } },
  ];
}

export const markRead = (save: Save, episode: string, scene: string): Save => {
  const read = save.read[episode] ?? [];
  if (read.includes(scene)) return save;
  return { ...save, read: { ...save.read, [episode]: [...read, scene] } };
};

/** One part of the XP won, and what earned it. Without an answer or clues, it is for finishing the tale */
export interface XpReason {
  xp: number;
  answer?: { scene: string; choice: string };
  /** New clues noticed in a story episode */
  clues?: number;
}

/** Kept apart from the texts and drawings of the rewards screen, which shows all of it */
export interface Rewards {
  /** Of a battle episode */
  difficulty?: Difficulty;
  /** Of a story episode: clues noticed before this run, then with it */
  clues?: { before: number; now: number };
  /** The tale had already been finished, at this difficulty if it has one */
  replayed: boolean;
  /** The XP won is their sum */
  reasons: XpReason[];
  before: Progress;
  after: Progress;
  /** What the hero gained by rising in level, before points and items */
  stats: { stat: Stat; before: number; after: number }[];
  /** New points to place */
  points: number;
  cards: string[];
  item?: string;
  /** Learned by finishing a story episode */
  technique?: TechniqueId;
  /** Difficulty opened by this win */
  opened?: Difficulty;
  /** Consumables won, to choose */
  gifts: number;
}

function cardsWon(episode: LoadedEpisode, run: Run, difficulty?: Difficulty): string[] {
  const chosen = answered(episode, run).flatMap(({ choice }) => choice.card ?? []);
  const reached: string[] = difficulty
    ? DIFFICULTIES.slice(0, DIFFICULTIES.indexOf(difficulty) + 1)
    : [];
  return episode.cards
    .filter(({ id, kind }) => {
      if (kind === 'story') return true;
      return kind === 'scenario' ? chosen.includes(id) : reached.includes(kind);
    })
    .map(({ id }) => id);
}

const addReasons = (before: Progress, reasons: readonly XpReason[]) =>
  addXp(
    before,
    reasons.reduce((sum, { xp }) => sum + xp, 0),
  );

const unique = <Entry>(list: readonly Entry[]) => [...new Set(list)];

/** Every technique a tale teaches, in the order of the tale */
export const techniquesOf = (episode: LoadedEpisode): TechniqueId[] => {
  const end = episode.kind === 'story' ? [episode] : [];
  const reached = [...episode.scenes, ...episode.duels];
  const order = (id: TechniqueId) =>
    reached.find(({ technique }) => technique === id)?.part ?? Number.POSITIVE_INFINITY;
  return unique([...reached, ...end].flatMap(({ technique }) => technique ?? [])).sort(
    (a, b) => order(a) - order(b),
  );
};

/** Kept whatever happens next. It fills a free place by itself */
export function learn(save: Save, technique: TechniqueId | undefined): Save {
  const { techniques } = save;
  if (!technique || techniques.learned.includes(technique)) return save;
  const { learned, taken } = techniques;
  return {
    ...save,
    techniques: {
      ...techniques,
      learned: [...learned, technique],
      taken: taken.length < TECHNIQUES_PER_DUEL ? [...taken, technique] : taken,
    },
  };
}

/** Those that could take the place of another */
export const otherTechniques = ({ techniques: { learned, taken } }: Save) =>
  learned.filter((id) => !taken.includes(id));

/** One takes the place of another, for this duel and the next ones */
export const swap = (save: Save, out: TechniqueId, technique: TechniqueId): Save =>
  otherTechniques(save).includes(technique)
    ? {
        ...save,
        techniques: {
          ...save.techniques,
          taken: save.techniques.taken.map((id) => (id === out ? technique : id)),
        },
      }
    : save;

export const tryOn = (save: Save, opponent: string, technique: TechniqueId): Save => ({
  ...save,
  techniques: {
    ...save.techniques,
    tried: {
      ...save.techniques.tried,
      [opponent]: unique([...(save.techniques.tried[opponent] ?? []), technique]),
    },
  },
});

export const meet = (save: Save, opponent: string): Save => ({
  ...save,
  techniques: { ...save.techniques, met: unique([...save.techniques.met, opponent]) },
});

/** Everything a finished battle episode gives, in one step: closing the game on the next screen loses nothing */
export function finishRun(
  save: Save,
  mythology: Mythology,
  episode: LoadedBattle,
  { run, preparation, level: recommended }: PreparedRun,
): [Save, Rewards] {
  const { difficulty } = preparation;
  const wins = winsOf(save, episode.id);
  const earlierWins = wins[difficulty] ?? 0;
  const before = { level: save.level, xp: save.xp };
  const reasons: XpReason[] = [
    { xp: winXp(difficulty, { earlierWins, levelsAbove: save.level - recommended }) },
    ...answered(episode, run)
      .filter(({ choice }) => choice.noticed)
      .map(({ scene, choice }) => ({
        xp: noticedXp(difficulty),
        answer: { scene, choice: choice.id },
      })),
  ];
  const after = addReasons(before, reasons);

  const played: Save = {
    ...dropRun(save, episode.id),
    ...after,
    wins: { ...save.wins, [episode.id]: { ...wins, [difficulty]: earlierWins + 1 } },
    // The first win fixes the level for good
    levels: {
      ...save.levels,
      [episode.id]: { [difficulty]: recommended, ...save.levels[episode.id] },
    },
  };
  const earned = [...cardsWon(episode, run, difficulty), ...cycleCards(played, mythology)];
  const cards = earned.filter((id) => !save.cards.includes(id));
  const first = earlierWins === 0;
  const item = episode.items[difficulty];
  const isNew = first && !save.items.includes(item);
  const next = nextDifficulty(difficulty);
  const profile = mythology.heroes[episode.hero]?.profile ?? 'balanced';
  return [
    {
      ...played,
      cards: [...save.cards, ...cards],
      items: isNew ? [...save.items, item] : save.items,
      gifts: save.gifts + (first ? 0 : 1),
    },
    {
      difficulty,
      replayed: !first,
      reasons,
      before,
      after,
      stats: STATS.map((stat) => ({
        stat,
        before: profileStat(profile, before.level, stat),
        after: profileStat(profile, after.level, stat),
      })).filter((gain) => gain.after > gain.before),
      points: POINTS_PER_LEVEL * (after.level - before.level),
      cards,
      ...(isNew && { item }),
      ...(first && next && { opened: next }),
      gifts: first ? 0 : 1,
    },
  ];
}

/** The scenes of a run where the answer used the clue */
export const cluesIn = (episode: LoadedStory, run: Run): string[] =>
  answered(episode, run).flatMap(({ scene, choice }) => (choice.noticed ? [scene] : []));

/** The same for a story episode: only what was never reached before pays */
export function finishStory(
  save: Save,
  mythology: Mythology,
  episode: LoadedStory,
  run: Run,
): [Save, Rewards] {
  const known = storyOf(save, episode.id);
  const reached: StoryProgress = {
    finished: known.finished + 1,
    clues: [...new Set([...known.clues, ...cluesIn(episode, run)])],
  };
  const gains = storyGains(known, reached);
  const found = reached.clues.length - known.clues.length;
  const reasons: XpReason[] = [
    ...(gains.finished ? [{ xp: gains.finished }] : []),
    ...(gains.clues ? [{ xp: gains.clues, clues: found }] : []),
  ];
  const before = { level: save.level, xp: save.xp };
  const after = addReasons(before, reasons);
  const played: Save = {
    ...dropRun(save, episode.id),
    ...after,
    stories: { ...save.stories, [episode.id]: reached },
  };
  const earned = [...cardsWon(episode, run), ...cycleCards(played, mythology)];
  const cards = earned.filter((id) => !save.cards.includes(id));
  const { item } = episode;
  const { technique } = episode;
  const learns = technique && !save.techniques.learned.includes(technique);
  const wins = item && reached.clues.length === CLUES && !save.items.includes(item);
  return [
    {
      ...learn(played, technique),
      cards: [...save.cards, ...cards],
      items: wins ? [...save.items, item] : save.items,
      gifts: save.gifts + gains.gifts,
    },
    {
      clues: { before: known.clues.length, now: reached.clues.length },
      replayed: known.finished > 0,
      reasons,
      before,
      after,
      // They belong to a hero who fights
      stats: [],
      points: POINTS_PER_LEVEL * (after.level - before.level),
      cards,
      ...(wins && { item }),
      ...(learns && { technique }),
      gifts: gains.gifts,
    },
  ];
}

export const canTakeGift = ({ gifts, consumables }: Save, id: string) =>
  gifts > 0 && (consumables[id] ?? 0) < MOST_OWNED;

export const takeGift = (save: Save, id: string): Save =>
  canTakeGift(save, id)
    ? {
        ...save,
        gifts: save.gifts - 1,
        consumables: { ...save.consumables, [id]: (save.consumables[id] ?? 0) + 1 },
      }
    : save;
