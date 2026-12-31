// The time of a strong moment: how far a held button has led. Pure, so that a test can follow it.
import type { Moment } from '../../../content/schema.ts';

/** Seconds from the start to the last words */
const WALK = 14;
/** The last words slow everything down, then the end comes by itself after so many seconds */
const SLOW = 1 / 3;
const SILENCE = 3.4;

export interface Walk {
  /** From 0 to 1 */
  progress: number;
  /** Seconds spent walking, slower at the end */
  walked: number;
  /** Seconds since the last words came */
  silence: number;
  /** Seconds since the end began. Missing before */
  last?: number;
}

export const startWalk = (): Walk => ({ progress: 0, walked: 0, silence: 0 });

/** Which of the words are said at this point */
export const wordsAt = ({ words }: Moment, { progress }: Walk) =>
  words.findLastIndex((from) => progress >= from);

/** The same once the end has begun */
export const lastWordsAt = ({ last }: Moment, { last: seconds = 0 }: Walk) =>
  last.findLastIndex((from) => seconds >= from);

export const isLate = (moment: Moment, walk: Walk) =>
  wordsAt(moment, walk) === moment.words.length - 1;

/** The end cannot be avoided, nor failed: it comes when the hero stops at the last words, or a little after them */
export const endWalk = (walk: Walk): Walk =>
  walk.last === undefined ? { ...walk, last: 0 } : walk;

export const isOver = ({ seconds }: Moment, { last = 0 }: Walk) => last >= seconds;

/** Some time later. Nothing moves while the button is not held, except the end */
export function pass(moment: Moment, walk: Walk, seconds: number, held: boolean): Walk {
  if (walk.last !== undefined)
    return { ...walk, last: Math.min(moment.seconds, walk.last + seconds) };
  if (!held) return walk;
  const late = isLate(moment, walk);
  const reached = moment.words.at(-1) ?? 1;
  const speed = (reached / WALK) * (late ? SLOW : 1);
  const next: Walk = {
    progress: Math.min(1, walk.progress + seconds * speed),
    walked: walk.walked + seconds * (late ? SLOW : 1),
    silence: late ? walk.silence + seconds : 0,
  };
  return next.silence >= SILENCE ? endWalk(next) : next;
}
