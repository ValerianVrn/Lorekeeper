import { describe, expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import {
  finishStory,
  learn,
  meet,
  otherTechniques,
  swap,
  takenTechniques,
  techniquesOf,
  tryOn,
  worldOf,
} from '../../src/game.ts';
import { TECHNIQUE_IDS } from '../../src/rules/constants.ts';
import { startRun } from '../../src/run.ts';
import { newSave, type Save } from '../../src/save/save.ts';
import { trialFrom } from '../../src/save/trial.ts';

test('each technique is learned in one tale, at the place the author chose', () => {
  const taught = greece.episodes.flatMap(techniquesOf);
  expect([...taught].sort()).toEqual([...TECHNIQUE_IDS].sort());
  const of = (id: string) => greece.episodes.find((episode) => episode.id === id);
  const road = of('road-to-athens');
  // Cercyon: whatever the answer
  const wrestling = road?.scenes.find(({ id }) => id === 'eleusis')?.choices ?? [];
  for (const choice of wrestling) {
    const next = 'next' in choice ? choice.next : '';
    expect(road?.scenes.find(({ id }) => id === next)?.technique).toBe('hold');
  }
});

describe('the techniques of a player', () => {
  const two = learn(learn(newSave(), greece, 'kick'), greece, 'hold');
  const of = (save: Save) => worldOf(save, greece);
  const taken = (save: Save) => takenTechniques(of(save));

  test('fill the free places by themselves, then wait to be chosen', () => {
    expect(of(two).techniques.learned).toEqual(['kick', 'hold']);
    expect(taken(two)).toEqual(['kick', 'hold']);
    expect(otherTechniques(of(two))).toEqual([]);
    const three = learn(two, greece, 'charge');
    expect(taken(three)).toEqual(['kick', 'hold']);
    expect(otherTechniques(of(three))).toEqual(['charge']);
    // Once only
    expect(learn(three, greece, 'kick')).toBe(three);
    expect(learn(three, greece, undefined)).toBe(three);
  });

  test('one takes the place of another, and nothing else moves', () => {
    const three = learn(two, greece, 'charge');
    expect(taken(swap(three, greece, ['kick', 'charge']))).toEqual(['charge', 'hold']);
    // Neither one already taken, nor one not learned
    expect(swap(three, greece, ['kick', 'hold'])).toBe(three);
    expect(swap(three, greece, ['kick', 'song'])).toBe(three);
  });

  test('remember the opponents met, and what was tried against them', () => {
    const tried = (['kick', 'kick', 'hold'] as const).reduce(
      (save, technique) => tryOn(save, greece, 'taurus', technique),
      two,
    );
    const save = meet(tried, greece, 'taurus');
    expect(of(save).techniques.tried).toEqual({ taurus: ['kick', 'hold'] });
    expect(of(meet(save, greece, 'taurus')).techniques.met).toEqual(['taurus']);
  });
});

test('the song of Orphée comes with the end of his tale, once', () => {
  const orpheus = greece.episodes.find(({ id }) => id === 'orpheus');
  if (orpheus?.kind !== 'story') throw new Error('No tale');
  const [save, rewards] = finishStory(newSave(), greece, orpheus, startRun(orpheus));
  expect(rewards.technique).toBe('song');
  expect(worldOf(save, greece).techniques.learned).toEqual(['song']);
  expect(takenTechniques(worldOf(save, greece))).toEqual(['song']);
  expect(finishStory(save, greece, orpheus, startRun(orpheus))[1]).not.toHaveProperty('technique');
});

test('a lent player knows the techniques of the tales they won', () => {
  const techniques = (level: number) =>
    trialFrom(`?niveau=${level}`)?.save.worlds.greek?.techniques;
  expect(techniques(1)?.learned).toEqual([]);
  expect(techniques(9)?.learned).toEqual(['kick', 'hold', 'hammer', 'charge']);
  expect(techniques(12)?.learned).toEqual(['kick', 'hold', 'hammer', 'charge', 'gaze']);
  expect(techniques(9)?.taken).toEqual(['kick', 'hold']);
});
