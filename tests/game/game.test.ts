import { expect, test } from 'vitest';
import { allCards, howWon } from '../../src/cards.ts';
import { greece } from '../../src/content.ts';
import {
  finishRun,
  keepOutfit,
  keepRun,
  levelOf,
  markRead,
  preparationFor,
  spend,
  takeGift,
} from '../../src/game.ts';
import type { Difficulty } from '../../src/rules/constants.ts';
import { startRun } from '../../src/run.ts';
import { newSave, type PreparedRun, type Save } from '../../src/save/save.ts';

const episode = greece.episodes.find(({ id }) => id === 'theseus-minotaur');
if (episode?.kind !== 'battle') throw new Error('No episode');
const saved = (
  difficulty: Difficulty,
  save: Save,
  answers: [string, string][] = [],
): PreparedRun => ({
  run: {
    ...startRun(episode),
    answers: answers.map(([scene, choice]) => ({ scene, choice })),
  },
  preparation: { ...preparationFor(save, greece, episode), difficulty },
  level: levelOf(save, episode.id, difficulty),
});
const finish = (difficulty: Difficulty, save: Save, answers?: [string, string][]) =>
  finishRun(save, greece, episode, saved(difficulty, save, answers));

test('a first win gives its XP, item and cards, and opens the next difficulty', () => {
  const start = newSave();
  const begun = keepRun(start, episode.id, saved('easy', start));
  const [save, rewards] = finish('easy', begun, [['promise', 'repeat-promise']]);
  expect(rewards).toMatchObject({
    reasons: [{ xp: 600 }],
    before: { level: 1, xp: 0 },
    after: { level: 4, xp: 0 },
    points: 15,
    cards: ['minotaur', 'white-sail'],
    item: 'aegeus-sandals',
    opened: 'medium',
    gifts: 0,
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
  // Half of the first win, less 20% for each of the three levels above, but never under a quarter
  expect(rewards).toMatchObject({ reasons: [{ xp: 150 }], cards: [], gifts: 1 });
  expect(rewards.item).toBeUndefined();
  const taken = takeGift(again, 'moly');
  expect(taken).toMatchObject({ gifts: 0, consumables: { moly: 1 } });
  expect(takeGift(taken, 'moly')).toBe(taken);
  const full = { ...again, consumables: { moly: 5 } };
  expect(takeGift(full, 'moly')).toBe(full);
});

test('looking closer is worth more XP', () => {
  const [save, rewards] = finish('easy', newSave(), [['delos', 'watch-dance']]);
  expect(rewards.reasons).toEqual([
    { xp: 600 },
    { xp: 60, answer: { scene: 'delos', choice: 'watch-dance' } },
  ]);
  expect(save).toMatchObject({ level: 4, xp: 60 });
});

test('the reasons add up to the XP won, whatever the replays, the level and the answers', () => {
  const total = ({ level, xp }: Pick<Save, 'level' | 'xp'>) => 50 * level * (level - 1) + xp;
  // As if several answers of a tale looked closer
  const closer = episode.scenes.flatMap(({ choices = [], id }) =>
    choices.flatMap((choice) => ('noticed' in choice ? [[id, choice.id] as [string, string]] : [])),
  );
  expect(closer.length).toBeGreaterThan(0);
  for (const [difficulty, base, recommended] of [
    ['easy', 600, 3],
    ['medium', 900, 6],
    ['hard', 1200, 11],
  ] as const)
    for (let level = 1; level <= 30; level++)
      for (const earlier of [0, 1, 2, 7])
        for (const looks of [0, 1, 3]) {
          const wins = { [episode.id]: { easy: 1, medium: 1, hard: 1, [difficulty]: earlier } };
          const answers = Array.from({ length: looks }, () => closer).flat();
          const levels = { [episode.id]: { [difficulty]: recommended } };
          const start = { ...newSave(), level, xp: 35, wins, levels };
          const [save, { reasons, before, after }] = finish(difficulty, start, answers);
          const sum = reasons.reduce((all, { xp }) => all + xp, 0);
          expect(sum).toBe(total(save) - total(start));
          expect(after).toEqual({ level: save.level, xp: save.xp });
          expect(before).toEqual({ level, xp: 35 });
          // spec.md, section 3.6: rounded to 5, never under a quarter, a tenth for each closer look
          const share = ([1, 0.5][earlier] ?? 0.25) * (1 - 0.2 * Math.max(0, level - recommended));
          const wanted = base * Math.max(0.25, share) + 0.1 * base * answers.length;
          expect(sum).toBe(Math.round(wanted / 5) * 5);
          expect(reasons).toHaveLength(1 + answers.length);
          for (const { xp } of reasons) expect(xp).toBeGreaterThan(0);
        }
});

test('every card says how it was won', () => {
  const how = Object.fromEntries(allCards(greece).map((card) => [card.id, howWon(card)]));
  expect(how).toMatchObject({
    minotaur: 'Conte terminé',
    'white-sail': 'Répéter la promesse devant le pilote',
    'crane-dance': 'Mener la danse',
    taurus: 'Fini en Moyen',
    asterion: 'Fini en Difficile',
    theseus: 'Cycle terminé',
  });
});

test('a hero finds the last outfit again, as far as it can still be worn', () => {
  const start = { ...newSave(), level: 4, items: ['aegeus-sandals'], consumables: { moly: 1 } };
  const begun = keepOutfit(start, episode.hero, {
    ...preparationFor(start, greece, episode),
    points: { strength: 7 },
    items: ['aegeus-sandals'],
    consumables: ['moly'],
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
