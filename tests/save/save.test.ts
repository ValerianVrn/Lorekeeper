import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { carriedWeapon, hasMap, ownedWeapons, starsWaiting } from '../../src/game.ts';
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

// Until the first release, a change of format starts the game again (CLAUDE.md, « Rules »)
test.each(Array.from({ length: VERSION - 1 }, (_, index) => index + 1))(
  'a save of version %i is set aside, never erased, and the game starts again',
  (version) => {
    const storage = device();
    storage.setItem('lorekeeper', example(version));
    expect(() => parseSave(example(version))).toThrow();
    expect(loadSave(storage, 'lorekeeper', 5)).toEqual({ save: newSave(), unreadable: true });
    expect(storage.getItem('lorekeeper-unreadable-5')).toBe(example(version));
  },
);

test('a new player has no star, no map, and the first weapon', () => {
  expect(starsWaiting(newSave(), greece)).toBe(0);
  expect(hasMap(newSave(), greece)).toBe(false);
  expect(ownedWeapons(newSave(), greece)).toEqual(['aegeus-sword']);
  expect(carriedWeapon(newSave(), greece)).toBe('aegeus-sword');
});

test('what is stored comes back the same', () => {
  const storage = device();
  expect(loadSave(storage)).toEqual({ save: newSave(), unreadable: false });
  const save = player({ level: 3, items: ['aegeus-sandals'], weapon: 'periphetes-club' });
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
  '{"version":8,"level":2}',
  '{"version":9,"level":2}',
  '{"version":10,"level":2}',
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
