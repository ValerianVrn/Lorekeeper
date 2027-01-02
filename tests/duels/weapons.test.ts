// spec.md, section 3.10: no weapon is the best one. The other limits are played with the first weapon
import { globSync, readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { DUELS, meanWins } from './forge.ts';
import { WEAPON_SPREAD } from './limits.ts';

const weapons = Object.keys(greece.weapons);
const wins = weapons.map((weapon) => meanWins(weapon));
/** Of each weapon in one duel */
const inDuel = (index: number) => wins.map((each) => each[index] ?? 0);

describe('the weapons without improvement, for the careful player in Hard', () => {
  test.each(DUELS.map(({ id }, index) => ({ id, index })))('are close: $id', ({ index }) => {
    expect(Math.max(...inDuel(index)) - Math.min(...inDuel(index))).toBeLessThanOrEqual(
      WEAPON_SPREAD,
    );
  });

  test.each(weapons)('%s is the best one against at least one opponent', (weapon) => {
    const own = weapons.indexOf(weapon);
    const best = DUELS.filter((_, index) =>
      inDuel(index).every((win, other) => other === own || win < (inDuel(index)[own] ?? 0)),
    );
    expect(best.length).toBeGreaterThan(0);
  });
});

test('the improvements of every weapon are checked', () => {
  const files = globSync('tests/duels/forge-*.test.ts').map((path) => readFileSync(path, 'utf8'));
  for (const weapon of weapons) expect(files.join()).toContain(`checkForge('${weapon}')`);
});
