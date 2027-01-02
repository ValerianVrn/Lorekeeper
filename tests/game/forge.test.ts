// The forge: three steps of each weapon, paid one after the other (spec.md, section 3.12)
import { expect, test } from 'vitest';
import { duelSetup } from '../../src/battle.ts';
import { greece, type LoadedBattle } from '../../src/content.ts';
import {
  chooseEffect,
  forgedNow,
  improve,
  improvementPrice,
  preparationFor,
  readied,
  stepsOf,
  worldOf,
} from '../../src/game.ts';
import { player } from '../player.ts';

const SWORD = 'aegeus-sword';
const CLUB = 'periphetes-club';
const ROAD = greece.episodes.find(({ id }) => id === 'road-to-athens') as LoadedBattle;
const bronze = (save: ReturnType<typeof player>) => worldOf(save, greece).bronze;

test('the steps are paid in order, and a finished weapon has no price', () => {
  let save = player({ bronze: 1100 });
  const paid = [];
  for (const price of [120, 300, 600]) {
    expect(improvementPrice(save, greece, SWORD)).toBe(price);
    const before = bronze(save);
    save = improve(save, greece, SWORD);
    paid.push(before - bronze(save));
  }
  expect(paid).toEqual([120, 300, 600]);
  expect(stepsOf(save, greece, SWORD)).toEqual([null, null, null]);
  expect(improvementPrice(save, greece, SWORD)).toBeUndefined();
  expect(improve(save, greece, SWORD)).toBe(save);
});

test('nothing is forged without enough bronze, nor for a weapon not won yet', () => {
  const poor = player({ bronze: 119 });
  expect(improve(poor, greece, SWORD)).toBe(poor);
  const rich = player({ bronze: 5000 });
  expect(improve(rich, greece, CLUB)).toBe(rich);
});

test('nothing is chosen for the player, and changing is free', () => {
  const save = improve(player({ bronze: 120 }), greece, SWORD);
  expect(forgedNow(save, greece)).toEqual({ [SWORD]: [] });
  const one = chooseEffect(save, greece, SWORD, 0, 'riposte');
  expect(forgedNow(one, greece)).toEqual({ [SWORD]: ['riposte'] });
  const other = chooseEffect(one, greece, SWORD, 0, 'opening');
  expect(forgedNow(other, greece)).toEqual({ [SWORD]: ['opening'] });
  expect(bronze(other)).toBe(bronze(save));
  // Neither what this step does not offer, nor a step not paid
  expect(chooseEffect(save, greece, SWORD, 0, 'hook')).toBe(save);
  expect(chooseEffect(save, greece, SWORD, 1, 'surge')).toBe(save);
});

test('a run keeps the effects it began with, and a weapon only has its own', () => {
  const save = chooseEffect(
    improve(player({ bronze: 120 }), greece, SWORD),
    ...([greece, SWORD, 0, 'riposte'] as const),
  );
  const run = readied(save, greece, ROAD, preparationFor(save, greece, ROAD));
  const changed = chooseEffect(save, greece, SWORD, 0, 'opening');
  expect(forgedNow(changed, greece)[SWORD]).toEqual(['opening']);
  const [duel] = ROAD.duels;
  if (!duel) throw new Error('No duel');
  const effects = (weapon: string) =>
    duelSetup(greece, ROAD, duel, run, { seed: 1, recommended: 1, weapon }).weapon?.effects;
  expect(effects(SWORD)).toEqual(['riposte']);
  expect(effects(CLUB)).toEqual([]);
});
