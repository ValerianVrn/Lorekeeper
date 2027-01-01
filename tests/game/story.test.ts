import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { finishStory, keepRun, totalWins, worldOf } from '../../src/game.ts';
import { newSave, type Save } from '../../src/save/save.ts';
import { player } from '../player.ts';
import { loaded, runWith } from '../story.ts';

const finish = (save: Save, ...clues: number[]) =>
  finishStory(save, greece, loaded, runWith(...clues));

test('the first time gives 200 XP, 20 for each clue, and consumables at the end, at two and at four clues', () => {
  for (const [clues, xp, gifts] of [
    [[], 0, 1],
    [[3], 20, 1],
    [[1, 5], 40, 2],
    [[1, 2, 3], 60, 2],
    [[1, 2, 3, 4], 80, 3],
    [[1, 2, 3, 4, 5], 100, 3],
  ] as const) {
    const [save, rewards] = finish(newSave(), ...clues);
    expect(rewards.reasons).toEqual([
      { xp: 200 },
      ...(clues.length ? [{ xp, clues: clues.length }] : []),
    ]);
    expect(rewards).toMatchObject({ gifts, replayed: false, stats: [] });
    expect(rewards.clues).toEqual({ before: 0, now: clues.length });
    expect(worldOf(save, greece).gifts).toBe(gifts);
    expect(save.stories).toEqual({
      invented: { finished: 1, clues: clues.map((clue) => `scene-${clue}`) },
    });
    // The unique item asks for all five
    expect(worldOf(save, greece).items).toEqual(clues.length === 5 ? ['keraton-horn'] : []);
  }
});

test('its cards come with the end, and with the answer that gives one', () => {
  expect(finish(newSave())[1].cards).toEqual(['finished']);
  expect(finish(newSave(), 1)[1].cards).toEqual(['finished', 'chosen']);
});

test('played again, only what was not reached before pays', () => {
  const [first] = finish(newSave(), 1, 2, 3);
  const [same, nothing] = finish(first, 1, 2);
  expect(nothing).toMatchObject({ reasons: [], gifts: 0, cards: [], stars: 0, replayed: true });
  expect(nothing.clues).toEqual({ before: 3, now: 3 });
  expect({ ...same, stories: {} }).toEqual({ ...first, stories: {} });
  // The two others, without the three of the first time: all five are known now
  const [all, rest] = finish(same, 4, 5);
  expect(rest).toMatchObject({
    reasons: [{ xp: 40, clues: 2 }],
    clues: { before: 3, now: 5 },
    gifts: 1,
    item: 'keraton-horn',
  });
  const [, last] = finish(all, 1, 2, 3, 4, 5);
  expect(last).toMatchObject({ reasons: [], gifts: 0 });
  expect(last.item).toBeUndefined();
});

test('its XP raises the level like the others, and its run is over', () => {
  const start = keepRun(player({ xp: 50 }), loaded.id, { run: runWith() });
  const [save, rewards] = finish(start, 1, 2, 3, 4);
  expect(save.runs).toEqual({});
  expect(worldOf(save, greece)).toMatchObject({ level: 3, xp: 30 });
  expect(rewards.stars).toBe(4);
  expect(totalWins(save)).toBe(1);
});
