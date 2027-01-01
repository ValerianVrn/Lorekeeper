// What the hero setup shows in blue: the part of each stat that comes from the items.
import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { STATS } from '../../src/rules/constants.ts';
import { heroStats, wear } from '../../src/rules/stats.ts';

const level = 9;
const hero = heroStats('bold', level);
const added = (...ids: string[]) => {
  const worn = ids.flatMap((id) => greece.items[id] ?? []);
  const stats = wear(hero, level, worn);
  return Object.fromEntries(
    STATS.filter((stat) => stats[stat] !== hero[stat]).map((stat) => [
      stat,
      stats[stat] - hero[stat],
    ]),
  );
};

test('each item adds to its own stat, and to no other', () => {
  expect(added()).toEqual({});
  expect(added('ariadne-crown')).toEqual({ divine: 55 });
  expect(added('ariadne-crown', 'aegeus-sandals')).toEqual({ divine: 55, speed: 10 });
  // Two on the same stat: the second one counts half
  expect(added('ariadne-crown', 'adamant-harpe')).toEqual({ divine: 112.5 });
});
