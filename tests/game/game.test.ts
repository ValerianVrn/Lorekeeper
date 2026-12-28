import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { beginRun, finishRun, markRead, preparationFor, spend, takeGift } from '../../src/game.ts';
import type { Difficulty } from '../../src/rules/constants.ts';
import { startRun } from '../../src/run.ts';
import { newSave, type Save, type SavedRun } from '../../src/save/save.ts';

const [episode] = greece.episodes;
if (!episode) throw new Error('No episode');
const saved = (difficulty: Difficulty, save: Save, answers: [string, string][] = []): SavedRun => ({
  run: {
    ...startRun(episode),
    answers: answers.map(([scene, choice]) => ({ scene, choice })),
  },
  preparation: { ...preparationFor(save, greece, episode), difficulty },
});
const finish = (difficulty: Difficulty, save: Save, answers?: [string, string][]) =>
  finishRun(save, greece, episode, saved(difficulty, save, answers));

test('a first win gives its XP, item and cards, and opens the next difficulty', () => {
  const start = newSave();
  const begun = beginRun(start, episode, saved('easy', start));
  const [save, rewards] = finish('easy', begun, [['promise', 'repeat-promise']]);
  expect(rewards).toMatchObject({
    xp: 600,
    before: { level: 1, xp: 0 },
    after: { level: 4, xp: 0 },
    points: 15,
    cards: ['minotaur', 'white-sail'],
    item: 'aegeus-sandals',
    opened: 'medium',
    gift: false,
  });
  expect(rewards.stats.map(({ stat }) => stat)).not.toContain('speed');
  expect(rewards.stats[0]).toEqual({ stat: 'health', before: 150, after: 195 });
  expect(save).toMatchObject({ level: 4, items: ['aegeus-sandals'], gifts: 0, runs: {} });
  expect(save.wins).toEqual({ 'theseus-minotaur': { easy: 1 } });
});

test('Easy then Medium leads to level 6, with the cards of Medium and no card twice', () => {
  const [easy] = finish('easy', newSave());
  const [medium, rewards] = finish('medium', easy);
  expect(medium.level).toBe(6);
  expect(rewards).toMatchObject({
    cards: ['taurus', 'dionysus'],
    item: 'ariadne-crown',
    opened: 'hard',
  });
  const [, last] = finish('hard', medium);
  expect(last).toMatchObject({ cards: ['asterion'], item: 'keraton-horn' });
  expect(last.opened).toBeUndefined();
});

test('a replay gives less XP and a consumable to choose, five of each at most', () => {
  const [first] = finish('easy', newSave());
  const [again, rewards] = finish('easy', first);
  expect(rewards).toMatchObject({ xp: 150, cards: [], gift: true });
  expect(rewards.item).toBeUndefined();
  const taken = takeGift(again, 'moly');
  expect(taken).toMatchObject({ gifts: 0, consumables: { moly: 1 } });
  expect(takeGift(taken, 'moly')).toBe(taken);
  const full = { ...again, consumables: { moly: 5 } };
  expect(takeGift(full, 'moly')).toBe(full);
});

test('looking closer is worth more XP', () => {
  expect(finish('easy', newSave(), [['delos', 'watch-dance']])[1].xp).toBe(660);
});

test('a hero finds the last outfit again, as far as it can still be worn', () => {
  const start = { ...newSave(), level: 4, items: ['aegeus-sandals'], consumables: { moly: 1 } };
  const begun = beginRun(start, episode, {
    run: startRun(episode),
    preparation: {
      ...preparationFor(start, greece, episode),
      points: { strength: 7 },
      items: ['aegeus-sandals'],
      consumables: ['moly'],
    },
  });
  expect(preparationFor(begun, greece, episode)).toMatchObject({
    points: { strength: 7 },
    items: ['aegeus-sandals'],
    consumables: ['moly'],
  });
  const used = { ...begun, consumables: { moly: 0 }, items: [] };
  expect(preparationFor(used, greece, episode)).toMatchObject({ items: [], consumables: [] });
});

test('a used consumable leaves the stock and the run, the other stays', () => {
  const save = { ...newSave(), consumables: { moly: 2, ambrosia: 1 } };
  const run = saved('easy', save);
  const carried = { ...run.preparation, consumables: ['moly', 'moly'] };
  const [after, rest] = spend(save, { ...run, preparation: carried }, ['moly', 'ariadne-thread']);
  expect(after.consumables).toEqual({ moly: 1, ambrosia: 1 });
  expect(rest.preparation.consumables).toEqual(['moly']);
});

test('a scene is marked as read once', () => {
  const read = markRead(newSave(), episode.id, 'tribute');
  expect(read.read).toEqual({ [episode.id]: ['tribute'] });
  expect(markRead(read, episode.id, 'tribute')).toBe(read);
});
