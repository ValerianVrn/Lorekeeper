import { expect, test } from 'vitest';
import { episodeSchema } from '../../content/schema.ts';
import { answer, contradicts, currentStep, skipFrom, startRun } from '../../src/run.ts';
import { story } from '../story.ts';

const accepts = (change: object) => episodeSchema.safeParse({ ...story, ...change }).success;
const [first, ...others] = story.scenes;
if (!first) throw new Error('No scene');
const [look, leave] = first.choices ?? [];

test('a story episode has a strong moment, no duel, and no difficulty', () => {
  expect(accepts({})).toBe(true);
  expect(accepts({ moment: undefined })).toBe(false);
  expect(accepts({ episodesBefore: 0 })).toBe(false);
  expect(accepts({ items: { easy: 'a', medium: 'b', hard: 'c' } })).toBe(false);
  expect(accepts({ item: undefined })).toBe(true);
  expect(accepts({ cards: [{ id: 'a', kind: 'medium' }] })).toBe(false);
});

test('it has exactly five clues, in five different choices', () => {
  const both = { ...first, choices: [look, { ...leave, noticed: true }] };
  expect(accepts({ scenes: [both, ...others] })).toBe(false);
  const none = { ...first, choices: [{ ...look, noticed: undefined }, leave] };
  expect(accepts({ scenes: [none, ...others] })).toBe(false);
});

test('no answer changes a duel', () => {
  const effects = [{ kind: 'full-bar', who: 'hero' }];
  const changed = { ...first, choices: [look, { ...leave, effects }] };
  expect(accepts({ scenes: [changed, ...others] })).toBe(false);
});

test('the words of the strong moment come one after the other, before its end', () => {
  const moment = (change: object) => accepts({ moment: { ...story.moment, ...change } });
  expect(moment({ words: [0, 0.6, 0.6] })).toBe(false);
  expect(moment({ words: [0.1, 0.6] })).toBe(false);
  expect(moment({ last: [0, 6] })).toBe(false);
});

test('the last answer leads to the strong moment, which leads to the end', () => {
  let run = startRun(story);
  for (;;) {
    const step = currentStep(story, run);
    if (step.type !== 'scene') break;
    const [choice] = step.scene.choices ?? [];
    if (!choice || contradicts(choice)) throw new Error('No way forward');
    run = answer(run, choice);
  }
  const step = currentStep(story, run);
  expect(step).toEqual({ type: 'moment', moment: story.moment });
  expect(currentStep(story, { ...run, step: story.moment.next }).type).toBe('end');
});

test('« Passer » never goes over the strong moment', () => {
  const plain = [
    { id: 'a', part: 1, picture: first.picture, next: 'b' },
    { id: 'b', part: 1, picture: first.picture, next: 'climb' },
  ];
  const told = { ...story, scenes: [...plain, ...story.scenes] };
  const [scene] = plain;
  if (!scene) throw new Error('No scene');
  expect(skipFrom(told, scene, ['a', 'b', 'climb'])).toEqual({ step: 'climb', to: 'new' });
});
