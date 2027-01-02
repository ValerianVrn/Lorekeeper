import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { goodsOf, ownedWeapons } from '../../src/game.ts';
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
  // The hero wears as many items as the level allows, and 200 of bronze wait
  expect(met.outfits.theseus?.items).toEqual(['aegeus-sandals', 'ariadne-crown']);
  expect(met.worlds.greek).toMatchObject({ bronze: 200, lethe: 0 });
  const strong = lent(12) as Save;
  expect(ownedWeapons(strong, greece)).toEqual(Object.keys(greece.weapons));
  // Every difficulty of every battle tale is won, and what Medium and Hard give is on sale
  const each = { easy: 1, medium: 1, hard: 1 };
  expect(strong.wins).toEqual({
    'road-to-athens': each,
    'theseus-minotaur': each,
    medusa: each,
  });
  expect(goodsOf(strong, greece).map(({ onSale }) => onSale)).toEqual(Array(6).fill(true));
  expect(strong.worlds.greek).toMatchObject({ bronze: 2500, lethe: 3 });
  // The levels they were won at, when a new player meets each tale
  expect(strong.levels.medusa).toEqual({ easy: 4, medium: 7, hard: 12 });
  // Each hero only wears what works for them
  expect(strong.outfits.theseus?.items).toEqual(['turtle-shell', 'aegeus-sandals']);
  expect(strong.outfits.perseus?.items).toEqual(['turtle-shell', 'kibisis']);
});
