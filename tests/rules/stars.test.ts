import { describe, expect, test } from 'vitest';
import { STATS } from '../../src/rules/constants.ts';
import {
  abilitiesOf,
  type Constellation,
  canLight,
  isWhole,
  type Lit,
  light,
  litCount,
  litPoints,
  putOut,
  starStats,
  starsAt,
  unlight,
  waitingStars,
} from '../../src/rules/stars.ts';
import { lightEvenly, lightFirst } from '../duels/stars.ts';

/** A fork: 0 to 1, then 2 and 3 on one side, and 4, 5, 6 on the other */
const fork: Constellation = {
  id: 'fork',
  ability: 'extra-item',
  stars: [
    { stat: 'strength' },
    { stat: 'speed' },
    { stat: 'strength' },
    { stat: 'health' },
    { stat: 'cunning' },
    { stat: 'speed' },
    { stat: 'divine' },
  ],
  lines: [
    [0, 1],
    [1, 2],
    [2, 3],
    [1, 4],
    [4, 5],
    [5, 6],
  ],
};
const other: Constellation = { ...fork, id: 'other', ability: 'choose-again' };
const all = (constellation: Constellation, from: Lit = {}) =>
  constellation.stars.reduce((lit, _, place) => light(constellation, lit, place), from);

test('two stars for each level gained, none at level 1', () => {
  expect([1, 2, 4, 12].map(starsAt)).toEqual([0, 2, 6, 22]);
  expect(waitingStars(4, { fork: [0, 1] })).toBe(4);
  // Never less than none, whatever a save says
  expect(waitingStars(1, { fork: [0, 1] })).toBe(0);
});

describe('a star', () => {
  test('is lit at one end first, then beside a lit one, and only once', () => {
    const lightable = (lit: Lit) =>
      fork.stars.flatMap((_, place) => (canLight(fork, lit, place) ? [place] : []));
    expect(lightable({})).toEqual([0]);
    expect(lightable({ fork: [0] })).toEqual([1]);
    expect(lightable({ fork: [0, 1] })).toEqual([2, 4]);
    expect(light(fork, { fork: [0] }, 3)).toEqual({ fork: [0] });
    expect(light(fork, { fork: [0] }, 0)).toEqual({ fork: [0] });
    expect(canLight(fork, {}, 9)).toBe(false);
    // One constellation never opens another
    expect(canLight(other, { fork: [0, 1] }, 1)).toBe(false);
  });

  test('gives one point of its stat, or two when it is one of the last three', () => {
    const sums = starStats([fork], all(fork));
    expect(sums).toEqual({
      health: 5,
      strength: 10,
      defense: 0,
      cunning: 20,
      divine: 16,
      speed: 6,
    });
    expect(litPoints([fork], all(fork))).toBe(10);
    expect(starStats([fork], {})).toEqual(Object.fromEntries(STATS.map((stat) => [stat, 0])));
  });

  test('is taken back from the last one', () => {
    const lit = { fork: [0, 1, 4], other: [0] };
    expect(unlight(fork, lit)).toEqual({ fork: [0, 1], other: [0] });
    expect(unlight(other, lit)).toEqual({ fork: [0, 1, 4] });
  });
});

test('a whole constellation gives its ability, until it is put out', () => {
  const lit = all(other, all(fork));
  expect(isWhole(fork, lit)).toBe(true);
  expect(litCount(lit)).toBe(14);
  expect(abilitiesOf([fork, other], lit)).toEqual(['extra-item', 'choose-again']);
  expect(abilitiesOf([fork, other], unlight(fork, lit))).toEqual(['choose-again']);
  const dark = putOut(other, lit);
  expect(litCount(dark)).toBe(7);
  expect(abilitiesOf([fork, other], dark)).toEqual(['extra-item']);
});

describe('the automated players', () => {
  test('light evenly, as far as the map allows', () => {
    expect(lightEvenly([fork], 3)).toEqual({ fork: [0, 1, 4] });
    expect(litCount(lightEvenly([fork], 12))).toBe(7);
    expect(litCount(lightEvenly([fork, other], 12))).toBe(12);
    expect(lightEvenly([], 4)).toEqual({});
  });

  test('or one stat first, and others only on the way', () => {
    // Force is at 0 and 2, behind 1
    expect(lightFirst([fork], 3, 'strength')).toEqual({ fork: [0, 1, 2] });
    // Divin is at the end of the long side
    expect(lightFirst([fork], 5, 'divine')).toEqual({ fork: [0, 1, 4, 5, 6] });
    // Too far: the stars are not kept for later
    expect(litCount(lightFirst([fork], 3, 'divine'))).toBe(3);
  });
});
