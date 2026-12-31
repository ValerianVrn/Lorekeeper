// What a finished episode earns, from spec.md, section 3.6. Pure numbers: no save, no content.
import {
  CLUE_XP,
  DIFFICULTIES,
  type Difficulty,
  FIRST_WIN_XP,
  GIFT_CLUES,
  LEAST_XP_SHARE,
  LEVEL_XP,
  NOTICED_XP,
  REPLAY_SHARES,
  STORY_XP,
  XP_LOST_PER_LEVEL,
} from './constants.ts';

export interface Progress {
  level: number;
  /** Earned since this level was reached */
  xp: number;
}

/** From this level to the next */
export const levelCost = (level: number) => LEVEL_XP * level;

export function addXp({ level, xp }: Progress, gained: number): Progress {
  let next = { level, xp: xp + gained };
  while (next.xp >= levelCost(next.level))
    next = { level: next.level + 1, xp: next.xp - levelCost(next.level) };
  return next;
}

const toFive = (xp: number) => Math.round(xp / 5) * 5;

/** For each answer that looked closer, whatever the replays and the level */
export const noticedXp = (difficulty: Difficulty) => toFive(FIRST_WIN_XP[difficulty] * NOTICED_XP);

/**
 * For finishing a battle episode: always something, however often it is played and however strong
 * the player is. Rounded alone, so that the reasons shown add up to the XP won
 */
export function winXp(
  difficulty: Difficulty,
  { earlierWins, levelsAbove }: Record<'earlierWins' | 'levelsAbove', number>,
): number {
  const replay = REPLAY_SHARES[Math.min(earlierWins, REPLAY_SHARES.length - 1)] ?? 1;
  const strong = 1 - XP_LOST_PER_LEVEL * Math.max(0, levelsAbove);
  return toFive(FIRST_WIN_XP[difficulty] * Math.max(LEAST_XP_SHARE, replay * strong));
}

/** What the player has reached in a story episode, kept for good */
export interface StoryProgress {
  /** Times it was finished */
  finished: number;
  /** Clues noticed in a finished run, by the scene that holds them */
  clues: string[];
}

export const noStory = (): StoryProgress => ({ finished: 0, clues: [] });

const giftsAt = ({ finished, clues }: StoryProgress) =>
  finished === 0 ? 0 : 1 + GIFT_CLUES.filter((needed) => clues.length >= needed).length;

/** For what was not reached before: finishing it, each clue, and each step of the clues */
export const storyGains = (before: StoryProgress, after: StoryProgress) => ({
  finished: before.finished === 0 ? STORY_XP : 0,
  clues: CLUE_XP * (after.clues.length - before.clues.length),
  gifts: giftsAt(after) - giftsAt(before),
});

export type Wins = Partial<Record<Difficulty, number>>;

/** Finishing one difficulty opens the next */
export const isOpen = (wins: Wins, difficulty: Difficulty) => {
  const before = DIFFICULTIES[DIFFICULTIES.indexOf(difficulty) - 1];
  return !before || Boolean(wins[before]);
};

export const nextDifficulty = (difficulty: Difficulty): Difficulty | undefined =>
  DIFFICULTIES[DIFFICULTIES.indexOf(difficulty) + 1];

export const bestWin = (wins: Wins): Difficulty | undefined =>
  DIFFICULTIES.filter((difficulty) => wins[difficulty]).at(-1);
