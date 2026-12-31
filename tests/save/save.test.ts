import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { newSave, parseSave, VERSION } from '../../src/save/save.ts';
import { eraseSave, loadSave, storeSave } from '../../src/save/storage.ts';

const example = (version: number) => readFileSync(`tests/save/version-${version}.json`, 'utf8');

function device(refuses = false): Storage {
  const kept = new Map<string, string>();
  return {
    getItem: (key) => kept.get(key) ?? null,
    setItem: (key, value) => {
      if (refuses) throw new Error('No room');
      kept.set(key, value);
    },
    removeItem: (key) => kept.delete(key),
    clear: () => kept.clear(),
    key: (index) => [...kept.keys()][index] ?? null,
    get length() {
      return kept.size;
    },
  };
}

test.each(Array.from({ length: VERSION }, (_, index) => index + 1))(
  'a save of version %i can still be read',
  (version) => {
    const save = parseSave(example(version));
    expect(save.version).toBe(VERSION);
    expect(save).toMatchObject({ level: 6, xp: 120, cards: ['minotaur', 'taurus'] });
    expect(save.runs['theseus-minotaur']?.run.step).toBe('labyrinth');
    expect(save.settings).toEqual({ sensitive: true, calm: false, text: 'large' });
  },
);

test('a save from before the story episodes keeps everything, and has none finished', () => {
  const old = parseSave(example(2));
  expect(old.stories).toEqual({});
  expect({ ...parseSave(example(3)), stories: {} }).toEqual(old);
  expect(parseSave(example(3)).stories).toEqual({ orpheus: { finished: 1, clues: ['wedding'] } });
});

test('in a save from before the levels of tales, what was won or begun keeps the level it had', () => {
  const old = JSON.parse(example(3));
  const wins = {
    'road-to-athens': { easy: 1, medium: 2, hard: 1 },
    'theseus-minotaur': { easy: 2, medium: 1, hard: 0 },
    medusa: { easy: 1 },
  };
  const run = old.runs['theseus-minotaur'];
  const story = { run: run.run };
  const save = parseSave(JSON.stringify({ ...old, wins, runs: { ...old.runs, orpheus: story } }));
  expect(save.levels).toEqual({
    'road-to-athens': { easy: 1, medium: 4, hard: 9 },
    'theseus-minotaur': { easy: 3, medium: 6 },
    medusa: { easy: 4 },
  });
  // In Hard, begun and left
  expect(save.runs['theseus-minotaur']).toEqual({ ...run, level: 11 });
  expect(save.runs.orpheus).toEqual(story);
  expect(save.wins).toEqual(wins);
  // Levels already kept stay as they are
  expect(parseSave(example(4)).levels).toEqual({ 'theseus-minotaur': { easy: 3, medium: 5 } });
});

test('what is stored comes back the same', () => {
  const storage = device();
  expect(loadSave(storage)).toEqual({ save: newSave(), unreadable: false });
  const save = { ...newSave(), level: 3, items: ['aegeus-sandals'] };
  expect(storeSave(storage, save)).toBe(true);
  expect(loadSave(storage)).toEqual({ save, unreadable: false });
  eraseSave(storage);
  expect(loadSave(storage).save).toEqual(newSave());
});

test.each([
  'not a save',
  '{"version":99}',
  '{"version":1,"level":2}',
  '{"version":2,"level":2}',
  '{"version":3,"level":2}',
  '{"version":4,"level":2}',
  JSON.stringify({ ...newSave(), level: 'x' }),
])('an unreadable save is kept aside, and the player is told: %s', (text) => {
  const storage = device();
  storage.setItem('lorekeeper', text);
  expect(loadSave(storage, 'lorekeeper', 5)).toEqual({ save: newSave(), unreadable: true });
  expect(storage.getItem('lorekeeper-unreadable-5')).toBe(text);
});

test('a device that keeps nothing does not stop the game', () => {
  const storage = device(true);
  expect(loadSave(storage).unreadable).toBe(false);
  expect(storeSave(storage, newSave())).toBe(false);
});
