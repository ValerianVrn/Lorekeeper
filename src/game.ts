// What the player owns, and what a run changes in it. Pure: each function gives a new save.
import type { Preparation } from './battle.ts';
import type { LoadedEpisode, Mythology } from './content.ts';
import {
  CONSUMABLES_PER_RUN,
  DIFFICULTIES,
  type Difficulty,
  MOST_OWNED,
  POINTS_PER_LEVEL,
  STATS,
  type Stat,
} from './rules/constants.ts';
import {
  addXp,
  isOpen,
  nextDifficulty,
  noticedXp,
  type Progress,
  type Wins,
  winXp,
} from './rules/progress.ts';
import {
  itemSlots,
  placedPoints,
  pointsAt,
  profileStat,
  recommendedLevel,
  taleLevel,
} from './rules/stats.ts';
import { answered, type Run } from './run.ts';
import type { Outfit, Save, SavedRun } from './save/save.ts';
import { cycleCards } from './unlocks.ts';

const without = <Entry>(table: Record<string, Entry>, id: string) => {
  const { [id]: _, ...others } = table;
  return others;
};

export const winsOf = (save: Save, episode: string): Wins => save.wins[episode] ?? {};

/** Tales finished, replays included */
export const totalWins = ({ wins }: Pick<Save, 'wins'>) =>
  Object.values(wins)
    .flatMap((each) => Object.values(each))
    .reduce((sum, count) => sum + count, 0);

/** Does this item work for this hero? */
export const suits = ({ items }: Pick<Mythology, 'items'>, id: string, hero: string) => {
  const item = items[id];
  return Boolean(item) && (!item?.heroes || item.heroes.includes(hero));
};

/** The hardest difficulty that is open and suits the player's level */
export function suggestedDifficulty(save: Save, { id, episodesBefore }: LoadedEpisode): Difficulty {
  const wins = winsOf(save, id);
  const ready = DIFFICULTIES.filter(
    (difficulty) =>
      isOpen(wins, difficulty) &&
      recommendedLevel(taleLevel(episodesBefore), difficulty) <= save.level,
  );
  return ready.at(-1) ?? 'easy';
}

/** What this hero wore last, as far as the player still can */
export function preparationFor(
  save: Save,
  mythology: Pick<Mythology, 'items'>,
  episode: LoadedEpisode,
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
export function spend(save: Save, saved: SavedRun, left: readonly string[]): [Save, SavedRun] {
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

/** Kept apart from the texts and drawings of the rewards screen, which shows all of it */
/** One part of the XP won, and the answer that earned it. Without one, it is for finishing the tale */
export interface XpReason {
  xp: number;
  answer?: { scene: string; choice: string };
}

export interface Rewards {
  difficulty: Difficulty;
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
  /** Difficulty opened by this win */
  opened?: Difficulty;
  /** A consumable to choose, for a win that is not the first */
  gift: boolean;
}

function cardsWon(episode: LoadedEpisode, run: Run, difficulty: Difficulty): string[] {
  const chosen = answered(episode, run).flatMap(({ choice }) => choice.card ?? []);
  const reached = DIFFICULTIES.slice(0, DIFFICULTIES.indexOf(difficulty) + 1);
  return episode.cards
    .filter(({ id, kind }) => {
      if (kind === 'story') return true;
      return kind === 'scenario' ? chosen.includes(id) : reached.includes(kind);
    })
    .map(({ id }) => id);
}

/** Everything a finished episode gives, in one step: closing the game on the next screen loses nothing */
export function finishRun(
  save: Save,
  mythology: Mythology,
  episode: LoadedEpisode,
  { run, preparation }: SavedRun,
): [Save, Rewards] {
  const { difficulty } = preparation;
  const wins = winsOf(save, episode.id);
  const earlierWins = wins[difficulty] ?? 0;
  const before = { level: save.level, xp: save.xp };
  const recommended = recommendedLevel(taleLevel(episode.episodesBefore), difficulty);
  const reasons: XpReason[] = [
    { xp: winXp(difficulty, { earlierWins, levelsAbove: save.level - recommended }) },
    ...answered(episode, run)
      .filter(({ choice }) => choice.noticed)
      .map(({ scene, choice }) => ({
        xp: noticedXp(difficulty),
        answer: { scene, choice: choice.id },
      })),
  ];
  const after = addXp(
    before,
    reasons.reduce((sum, { xp }) => sum + xp, 0),
  );

  const played: Save = {
    ...dropRun(save, episode.id),
    ...after,
    wins: { ...save.wins, [episode.id]: { ...wins, [difficulty]: earlierWins + 1 } },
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
      gift: !first,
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
