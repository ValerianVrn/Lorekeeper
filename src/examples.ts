// Players to borrow until progress is saved (lot 1b): one at the recommended level of each difficulty,
// with the items expected there (spec.md, section 3.7).
import type { Difficulty } from './rules/constants.ts';

export interface ExamplePlayer {
  level: number;
  /** The difficulty made for this level. The others stay open */
  difficulty: Difficulty;
  items: readonly string[];
}

export const EXAMPLES: readonly ExamplePlayer[] = [
  { level: 1, difficulty: 'easy', items: [] },
  { level: 4, difficulty: 'medium', items: ['aegeus-sandals'] },
  { level: 6, difficulty: 'hard', items: ['aegeus-sandals', 'ariadne-crown'] },
];
