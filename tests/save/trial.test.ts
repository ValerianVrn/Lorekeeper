import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { ownedWeapons } from '../../src/game.ts';
import type { Save } from '../../src/save/save.ts';
import { trialFrom } from '../../src/save/trial.ts';

const lent = (level: number) => trialFrom(`?niveau=${level}`)?.save;

test('a lent player owns what the tales give up to that level', () => {
  expect(trialFrom('')).toBeUndefined();
  const greek = (level: number) => lent(level)?.worlds.greek;
  expect(lent(1)).toMatchObject({ wins: {}, cards: [] });
  expect(greek(1)).toMatchObject({ level: 1, items: [], consumables: {}, stars: {} });
  expect(lent(4)).toMatchObject({
    wins: { 'road-to-athens': { easy: 1 } },
    cards: ['procrustes'],
  });
  expect(greek(4)).toMatchObject({ items: ['turtle-shell'], consumables: { moly: 2 } });
  // The last tale is left to play, with the weapon it gives
  const met = lent(9) as Save;
  expect(Object.keys(met.wins)).toEqual(['road-to-athens', 'theseus-minotaur']);
  expect(ownedWeapons(met, greece)).toEqual(['aegeus-sword', 'periphetes-club']);
  const strong = lent(12) as Save;
  expect(ownedWeapons(strong, greece)).toEqual(Object.keys(greece.weapons));
  // Hard is open in every tale, and the hero wears as many items as the level allows
  expect(strong.wins).toMatchObject({
    'road-to-athens': { easy: 1, medium: 1 },
    'theseus-minotaur': { easy: 1, medium: 1 },
    medusa: { easy: 1, medium: 1 },
  });
  expect(strong.outfits.theseus?.items).toEqual(['aegeus-sandals', 'ariadne-crown', 'hades-cap']);
  // The levels they were won at, when a new player meets each tale
  expect(strong.levels.medusa).toEqual({ easy: 4, medium: 7 });
  // Each hero only wears what works for them
  expect(strong.outfits.perseus?.items).toEqual(['ariadne-crown', 'kibisis', 'hades-cap']);
});
