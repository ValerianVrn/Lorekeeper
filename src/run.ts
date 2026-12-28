// One playthrough of an episode: where the player is, and what their choices changed.
import type { Choice, Duel, Episode, Scene } from '../content/schema.ts';
import type { DuelEffect } from './rules/duel.ts';

export interface Run {
  /** Id of the scene or duel being played, or `end` */
  step: string;
  /** Answers given since the last duel, which change the next one */
  answers: { scene: string; choice: string; effects: readonly DuelEffect[] }[];
  /** Defeats in the current duel, which give a little health in Easy */
  defeats: number;
}

export type Step = { type: 'scene'; scene: Scene } | { type: 'duel'; duel: Duel } | { type: 'end' };

export const startRun = (episode: Episode): Run => ({
  step: episode.start,
  answers: [],
  defeats: 0,
});

export function currentStep(episode: Episode, run: Run): Step {
  if (run.step === 'end') return { type: 'end' };
  const scene = episode.scenes.find(({ id }) => id === run.step);
  if (scene) return { type: 'scene', scene };
  const duel = episode.duels.find(({ id }) => id === run.step);
  if (duel) return { type: 'duel', duel };
  throw new Error(`Unknown step: ${run.step}`);
}

export const contradicts = (choice: Choice): choice is Extract<Choice, { against: true }> =>
  'against' in choice;

export function answer(run: Run, choice: Exclude<Choice, { against: true }>): Run {
  return {
    ...run,
    step: choice.next,
    answers: [
      ...run.answers,
      { scene: run.step, choice: choice.id, effects: choice.effects ?? [] },
    ],
  };
}

/** Back to the last scene with a choice, as if it had not been answered */
export function backToLastChoice(run: Run): Run {
  const last = run.answers.at(-1);
  return last ? { ...run, step: last.scene, answers: run.answers.slice(0, -1) } : run;
}

export const duelEffects = (run: Run) => run.answers.flatMap(({ effects }) => effects);

/** After a victory, the earlier answers have done their work */
export const winDuel = (duel: Duel): Run => ({ step: duel.next, answers: [], defeats: 0 });
