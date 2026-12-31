import { globSync } from 'node:fs';
import { expect, test } from 'vitest';
import { checkDuels, PARTS } from './balance.ts';

checkDuels(1);

test('every duel is in one of the parts', () => {
  expect(globSync('tests/duels/balance-*.test.ts')).toHaveLength(PARTS);
});
