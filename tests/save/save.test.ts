import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { techniquesOf } from '../../src/game.ts';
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
  // The tale finished there has taught its technique since
  const { techniques } = old;
  expect({ ...parseSave(example(3)), stories: {}, techniques }).toEqual(old);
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

test('a save from before the techniques has those of the tales finished, or already taught in a run', () => {
  const old = JSON.parse(example(4));
  const learned = (more: object) =>
    parseSave(JSON.stringify({ ...old, wins: {}, stories: {}, runs: {}, ...more })).techniques;
  expect(learned({})).toEqual({ learned: [], taken: [], tried: {}, met: [] });
  // Of any difficulty, and a count of 0 is not a win
  expect(learned({ wins: { 'road-to-athens': { hard: 1 } } })).toEqual({
    learned: ['kick', 'hold', 'hammer'],
    taken: ['kick', 'hold'],
    tried: {},
    met: [],
  });
  expect(learned({ wins: { medusa: { easy: 0 } } }).learned).toEqual([]);
  expect(learned({ stories: { orpheus: { finished: 1, clues: [] } } }).learned).toEqual(['song']);
  const at = (episode: string, step: string) =>
    learned({ runs: { [episode]: { run: { step, answers: [], settled: 0, defeats: 0 } } } })
      .learned;
  expect(at('road-to-athens', 'duel-sciron')).toEqual([]);
  expect(at('road-to-athens', 'eleusis')).toEqual(['kick']);
  // The scene that teaches it is still to be left
  expect(at('road-to-athens', 'out-of-breath')).toEqual(['kick']);
  expect(at('road-to-athens', 'duel-procrustes')).toEqual(['kick', 'hold']);
  expect(at('road-to-athens', 'end')).toEqual(['kick', 'hold', 'hammer']);
  expect(at('theseus-minotaur', 'duel-minotaur')).toEqual([]);
  expect(at('theseus-minotaur', 'way-out')).toEqual(['charge']);
  expect(at('medusa', 'lament')).toEqual(['gaze']);
  expect(at('orpheus', 'climb')).toEqual([]);
  // Those already kept stay as they are
  expect(parseSave(example(5)).techniques).toEqual(JSON.parse(example(5)).techniques);
});

test('every technique of a tale is given to the saves that had already reached it', () => {
  for (const episode of greece.episodes) {
    const won =
      episode.kind === 'battle'
        ? { wins: { [episode.id]: { easy: 1 } } }
        : { stories: { [episode.id]: { finished: 1, clues: [] } } };
    const old = { ...JSON.parse(example(4)), wins: {}, stories: {}, runs: {}, ...won };
    expect(parseSave(JSON.stringify(old)).techniques.learned).toEqual(techniquesOf(episode));
    // After each step of an unfinished run, the same as what the game itself gives
    if (episode.kind === 'story') continue;
    for (const { id, next, technique } of [...episode.scenes, ...episode.duels]) {
      if (!technique || !next) continue;
      const run = { step: next, answers: [], settled: 0, defeats: 0 };
      const left = { ...old, wins: {}, runs: { [episode.id]: { run } } };
      expect(parseSave(JSON.stringify(left)).techniques.learned, id).toContain(technique);
    }
  }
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
  '{"version":5,"level":2}',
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
