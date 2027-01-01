import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { hasMap, openConstellations, starsWaiting, techniquesOf } from '../../src/game.ts';
import { wear } from '../../src/rules/stats.ts';
import { newSave, parseSave, VERSION } from '../../src/save/save.ts';
import { eraseSave, loadSave, storeSave } from '../../src/save/storage.ts';
import { player } from '../player.ts';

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
    expect(save.cards).toEqual(['minotaur', 'taurus']);
    expect(save.worlds.greek).toMatchObject({ level: 6, xp: 120 });
    expect(save.runs['theseus-minotaur']?.run.step).toBe('labyrinth');
    expect(save.settings).toEqual({ sensitive: true, calm: false, text: 'large' });
  },
);

test('a save from before the story episodes keeps everything, and has none finished', () => {
  const old = parseSave(example(2));
  expect(old.stories).toEqual({});
  // The tale finished there has taught its technique since
  const { worlds } = old;
  expect({ ...parseSave(example(3)), stories: {}, worlds }).toEqual(old);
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
  expect(save.runs['theseus-minotaur']).toMatchObject({ run: run.run, level: 11 });
  expect(save.runs.orpheus).toEqual(story);
  expect(save.wins).toEqual(wins);
  // Levels already kept stay as they are
  expect(parseSave(example(4)).levels).toEqual({ 'theseus-minotaur': { easy: 3, medium: 5 } });
});

test('a save from before the techniques has those of the tales finished, or already taught in a run', () => {
  const old = JSON.parse(example(4));
  const learned = (more: object) =>
    parseSave(JSON.stringify({ ...old, wins: {}, stories: {}, runs: {}, ...more })).worlds.greek
      ?.techniques;
  expect(learned({})).toEqual({ learned: [], taken: [], tried: {}, met: [] });
  // Of any difficulty, and a count of 0 is not a win
  expect(learned({ wins: { 'road-to-athens': { hard: 1 } } })).toEqual({
    learned: ['kick', 'hold', 'hammer'],
    taken: ['kick', 'hold'],
    tried: {},
    met: [],
  });
  expect(learned({ wins: { medusa: { easy: 0 } } })?.learned).toEqual([]);
  expect(learned({ stories: { orpheus: { finished: 1, clues: [] } } })?.learned).toEqual(['song']);
  const at = (episode: string, step: string) =>
    learned({ runs: { [episode]: { run: { step, answers: [], settled: 0, defeats: 0 } } } })
      ?.learned;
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
  expect(parseSave(example(5)).worlds.greek?.techniques).toEqual(JSON.parse(example(5)).techniques);
});

test('every technique of a tale is given to the saves that had already reached it', () => {
  for (const episode of greece.episodes) {
    const won =
      episode.kind === 'battle'
        ? { wins: { [episode.id]: { easy: 1 } } }
        : { stories: { [episode.id]: { finished: 1, clues: [] } } };
    const old = { ...JSON.parse(example(4)), wins: {}, stories: {}, runs: {}, ...won };
    expect(parseSave(JSON.stringify(old)).worlds.greek?.techniques.learned).toEqual(
      techniquesOf(episode),
    );
    // After each step of an unfinished run, the same as what the game itself gives
    if (episode.kind === 'story') continue;
    for (const { id, next, technique } of [...episode.scenes, ...episode.duels]) {
      if (!technique || !next) continue;
      const run = { step: next, answers: [], settled: 0, defeats: 0 };
      const left = { ...old, wins: {}, runs: { [episode.id]: { run } } };
      expect(parseSave(JSON.stringify(left)).worlds.greek?.techniques.learned, id).toContain(
        technique,
      );
    }
  }
});

describe('a save from before the constellations', () => {
  const old = () => JSON.parse(example(5));
  const read = (more: object = {}) => parseSave(JSON.stringify({ ...old(), ...more }));

  test('gives to Greece what belonged to the player, and its stars wait to be lit', () => {
    const { level, xp, items, consumables, gifts, techniques } = old();
    const save = read();
    expect(save.worlds).toEqual({
      greek: {
        ...{ level, xp, items, consumables, gifts, techniques },
        ...{ stars: {}, lethe: 0, mapSeen: false },
      },
    });
    // Level 6: two for each level above the first
    expect(starsWaiting(save, greece)).toBe(10);
    // The tales finished, at any difficulty, have opened theirs
    expect(openConstellations(save, greece).map(({ id }) => id)).toEqual(['crown', 'lyre']);
    for (const part of ['level', 'xp', 'items', 'consumables', 'gifts', 'techniques'])
      expect(save).not.toHaveProperty(part);
  });

  test('has one Eau du Léthé for each tale won in Hard', () => {
    const wins = {
      'road-to-athens': { easy: 1, medium: 1, hard: 3 },
      'theseus-minotaur': { easy: 2, medium: 1, hard: 0 },
      medusa: { easy: 1, medium: 1, hard: 1 },
    };
    expect(read({ wins }).worlds.greek?.lethe).toBe(2);
  });

  test('forgets the points, and keeps what each hero wore', () => {
    const { items, consumables } = old().outfits.theseus;
    expect(read().outfits).toEqual({ theseus: { items, consumables } });
  });

  test('keeps the stats that an unfinished run began with', () => {
    const { points: _, ...kept } = old().runs['theseus-minotaur'].preparation;
    const { preparation } = read().runs['theseus-minotaur'] ?? {};
    // Level 6: 135 + 15 × 6 = 225, then 12 points in Force and 8 in Divin
    const stats = {
      ...{ health: 225, strength: 285, defense: 225 },
      ...{ cunning: 305, divine: 209, speed: 150 },
    };
    expect(preparation).toEqual({ ...kept, stats, abilities: [] });
    // And what its items add, as before: the sandals 10, the crown 20% of 225
    const worn = kept.items.flatMap((id: string) => greece.items[id] ?? []);
    expect(wear(stats, 6, worn)).toEqual({ ...stats, divine: 254, speed: 160 });
  });

  test('a new player has nothing of it', () => {
    expect(starsWaiting(newSave(), greece)).toBe(0);
    expect(hasMap(newSave(), greece)).toBe(false);
    expect(hasMap(read(), greece)).toBe(true);
  });
});

describe('a save from before the real figures of the constellations', () => {
  test('takes back the stars lit in Greece, which wait again, and loses nothing else', () => {
    const old = JSON.parse(example(6));
    const save = parseSave(example(6));
    expect(save).toEqual({
      ...old,
      version: VERSION,
      worlds: { greek: { ...old.worlds.greek, stars: {} } },
    });
    // Level 6: two for each level above the first, the four that were lit included
    expect(starsWaiting({ ...old, version: VERSION }, greece)).toBe(6);
    expect(starsWaiting(save, greece)).toBe(10);
    expect(openConstellations(save, greece).map(({ id }) => id)).toEqual(['crown', 'lyre']);
  });

  test('leaves the stars of another mythology, and those lit since', () => {
    const old = JSON.parse(example(6));
    const norse = { ...old.worlds.greek, stars: { ash: [0, 1] } };
    const save = parseSave(JSON.stringify({ ...old, worlds: { ...old.worlds, norse } }));
    expect(save.worlds.norse).toEqual(norse);
    expect(parseSave(example(7)).worlds.greek?.stars).toEqual({ crown: [0, 1, 2, 3, 4] });
  });
});

test('what is stored comes back the same', () => {
  const storage = device();
  expect(loadSave(storage)).toEqual({ save: newSave(), unreadable: false });
  const save = player({ level: 3, items: ['aegeus-sandals'] });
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
  '{"version":6,"level":2}',
  '{"version":7,"level":2}',
  JSON.stringify(player({ level: 'x' as never })),
  JSON.stringify(player({ stars: undefined as never })),
  JSON.stringify({ ...newSave(), worlds: { greek: null } }),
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
