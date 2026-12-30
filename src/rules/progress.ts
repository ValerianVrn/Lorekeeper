// What a finished episode earns, from spec.md, section 3.6. Pure numbers: no save, no content.
import {
  DIFFICULTIES,
  type Difficulty,
  FIRST_WIN_XP,
  LEAST_XP_SHARE,
  LEVEL_XP,
  NOTICED_XP,
  REPLAY_SHARES,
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

/** A battle episode always gives something, however often it is played and however strong the player is */
export function battleXp(
  difficulty: Difficulty,
  { earlierWins, levelsAbove, noticed }: Record<'earlierWins' | 'levelsAbove' | 'noticed', number>,
): number {
  const replay = REPLAY_SHARES[Math.min(earlierWins, REPLAY_SHARES.length - 1)] ?? 1;
  const strong = 1 - XP_LOST_PER_LEVEL * Math.max(0, levelsAbove);
  const share = Math.max(LEAST_XP_SHARE, replay * strong);
  return toFive(FIRST_WIN_XP[difficulty] * share) + noticedXp(difficulty) * noticed;
}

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
