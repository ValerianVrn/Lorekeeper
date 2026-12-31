import { expect, test } from 'vitest';
import {
  endWalk,
  isLate,
  isOver,
  lastWordsAt,
  pass,
  startWalk,
  type Walk,
  wordsAt,
} from '../../src/ui/moment/walk.ts';
import { story } from '../story.ts';

const { moment } = story;
/** Some seconds, sixty times each */
const after = (walk: Walk, seconds: number, held = true) => {
  let next = walk;
  for (let frame = 0; frame < seconds * 60; frame++) next = pass(moment, next, 1 / 60, held);
  return next;
};

test('nothing moves until the button is held, and letting go stops everything', () => {
  expect(after(startWalk(), 30, false)).toEqual(startWalk());
  const some = after(startWalk(), 5);
  expect(some.progress).toBeGreaterThan(0.2);
  expect(after(some, 30, false)).toEqual(some);
});

test('held all along, it takes about 20 seconds, its words come in order, and it ends by itself', () => {
  let walk = startWalk();
  const said: number[] = [];
  let seconds = 0;
  while (walk.last === undefined) {
    walk = after(walk, 0.1);
    seconds += 0.1;
    if (said.at(-1) !== wordsAt(moment, walk)) said.push(wordsAt(moment, walk));
    expect(seconds).toBeLessThan(25);
  }
  expect(seconds).toBeGreaterThan(15);
  expect(said).toEqual([0, 1, 2]);
  // From there, holding or not changes nothing
  expect(after(walk, 3, false)).toEqual(after(walk, 3));
  expect(lastWordsAt(moment, after(walk, 1))).toBe(0);
  expect(lastWordsAt(moment, after(walk, 3))).toBe(1);
  expect(isOver(moment, after(walk, 4))).toBe(false);
  expect(isOver(moment, after(walk, moment.seconds + 0.1))).toBe(true);
});

test('stopping at the last words brings the same end', () => {
  const late = after(startWalk(), 14.2);
  expect(isLate(moment, late)).toBe(true);
  expect(endWalk(late).last).toBe(0);
  expect(endWalk(endWalk(late))).toEqual(endWalk(late));
});
