// One playthrough of an episode: where the player is, and what their choices changed.
import type { Choice, Duel, Episode, Moment, Scene } from '../content/schema.ts';
import type { ConstellationAbility } from './rules/constants.ts';
import type { DuelEffect } from './rules/duel.ts';

export interface Run {
  /** Id of the scene, duel or strong moment being played, or `end` */
  step: string;
  /** Every answer given, in order. Only ids: the save keeps them */
  answers: { scene: string; choice: string }[];
  /** How many of these answers came before the last duel won: they have done their work */
  settled: number;
  /** Defeats in the current duel, which give a little health in Easy */
  defeats: number;
  /** « Demi-tour »: whether one answer can still be taken back, false once used. Left out without the ability */
  thread?: boolean;
}

export type Step =
  | { type: 'scene'; scene: Scene }
  | { type: 'duel'; duel: Duel }
  | { type: 'moment'; moment: Moment }
  | { type: 'end' };
/** A choice that follows the myth */
export type Way = Exclude<Choice, { against: true }>;

export const startRun = (
  episode: Episode,
  abilities: readonly ConstellationAbility[] = [],
): Run => ({
  step: episode.start,
  answers: [],
  settled: 0,
  defeats: 0,
  ...(abilities.includes('choose-again') && { thread: true }),
});

export function currentStep(episode: Episode, run: Run): Step {
  if (run.step === 'end') return { type: 'end' };
  const scene = episode.scenes.find(({ id }) => id === run.step);
  if (scene) return { type: 'scene', scene };
  const duel = episode.duels.find(({ id }) => id === run.step);
  if (duel) return { type: 'duel', duel };
  if (episode.kind === 'story' && episode.moment.id === run.step)
    return { type: 'moment', moment: episode.moment };
  throw new Error(`Unknown step: ${run.step}`);
}

export const contradicts = (choice: Choice): choice is Extract<Choice, { against: true }> =>
  'against' in choice;

export const answer = (run: Run, choice: Way): Run => ({
  ...run,
  step: choice.next,
  answers: [...run.answers, { scene: run.step, choice: choice.id }],
});

/** The scene of the last answer that can still be taken back: a duel won since then settles it */
export const lastChoice = ({ answers, settled }: Run) => answers.slice(settled).at(-1)?.scene;

/** Back to the last scene with a choice, as if it had not been answered */
export function backToLastChoice(run: Run): Run {
  const step = lastChoice(run);
  return step ? { ...run, step, answers: run.answers.slice(0, -1) } : run;
}

/** On the scene that shows what an answer caused: with the thread, the hero can go back to the choice */
export function canChooseAgain(episode: Episode, run: Run): boolean {
  const scene = episode.scenes.find(({ id }) => id === run.step);
  const last = answeredSinceDuel(episode, run).at(-1);
  return Boolean(run.thread && scene?.outcome && last?.choice.next === run.step);
}

/** What the answer changed goes with it: effects, cards, clues and XP are all counted from the answers */
export const chooseAgain = (run: Run): Run => ({ ...backToLastChoice(run), thread: false });

/**
 * What « Demi-tour » can do for the choice being read. Nothing without the ability, nor where no
 * answer shows its result. An answer against the myth comes back for free, and does not count
 */
export function uTurnAt(episode: Episode, run: Run): 'ready' | 'used' | undefined {
  if (run.thread === undefined) return undefined;
  const choices = episode.scenes.find(({ id }) => id === run.step)?.choices ?? [];
  const ways = choices.filter((choice): choice is Way => !contradicts(choice));
  const shown = ways.some(({ next }) =>
    episode.scenes.some(({ id, outcome }) => id === next && outcome),
  );
  if (ways.length < 2 || !shown) return undefined;
  return run.thread ? 'ready' : 'used';
}

export interface Answered {
  scene: string;
  choice: Way;
}

/** The answers of a run, with what the episode says of them */
export const answered = (episode: Episode, run: Run): Answered[] =>
  run.answers.flatMap(({ scene, choice: id }) => {
    const choices = episode.scenes.find((each) => each.id === scene)?.choices ?? [];
    const choice = choices.find((each) => each.id === id);
    return choice && !contradicts(choice) ? [{ scene, choice }] : [];
  });

/** The answers that change the next duel */
export const answeredSinceDuel = (episode: Episode, run: Run) =>
  answered(episode, { ...run, answers: run.answers.slice(run.settled) });

export const duelEffects = (episode: Episode, run: Run): DuelEffect[] =>
  answeredSinceDuel(episode, run).flatMap(({ choice }) => choice.effects ?? []);

export const winDuel = (run: Run, duel: Duel): Run => ({
  ...run,
  step: duel.next,
  settled: run.answers.length,
  defeats: 0,
});

/** How far a scene already read can be skipped, and what waits there */
export interface Skip {
  step: string;
  to: 'choice' | 'duel' | 'new' | 'end';
}

/** Through the scenes already read, up to the next answer to give, duel or new scene. Nothing when « Continuer » does the same */
export function skipFrom(
  episode: Episode,
  scene: Scene,
  read: readonly string[],
): Skip | undefined {
  if (scene.choices || !scene.next || !read.includes(scene.id)) return undefined;
  let step = scene.next;
  for (;;) {
    const next = episode.scenes.find(({ id }) => id === step);
    const known = next && read.includes(next.id);
    if (next?.next && known && !next.choices) {
      step = next.next;
      continue;
    }
    if (step === scene.next) return undefined;
    if (next) return { step, to: known ? 'choice' : 'new' };
    if (step === 'end') return { step, to: 'end' };
    return { step, to: episode.duels.some(({ id }) => id === step) ? 'duel' : 'new' };
  }
}
