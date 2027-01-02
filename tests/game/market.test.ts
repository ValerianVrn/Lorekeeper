// Bronze: what it is won for, and what it pays for (spec.md, section 3.11)
import { describe, expect, test } from 'vitest';
import { greece, type LoadedEpisode } from '../../src/content.ts';
import {
  buyConsumable,
  buyItem,
  finishRun,
  finishStory,
  goodsOf,
  levelOf,
  preparationFor,
  priceOf,
  type Rewards,
  seeGoods,
  worldOf,
} from '../../src/game.ts';
import type { Difficulty } from '../../src/rules/constants.ts';
import { startRun } from '../../src/run.ts';
import { newSave, type Save } from '../../src/save/save.ts';
import { player } from '../player.ts';

const tale = (id: string) => greece.episodes.find((each) => each.id === id) as LoadedEpisode;
const [ROAD, MINOTAUR, MEDUSA, ORPHEUS] = [
  'road-to-athens',
  'theseus-minotaur',
  'medusa',
  'orpheus',
].map(tale) as [LoadedEpisode, LoadedEpisode, LoadedEpisode, LoadedEpisode];

function win(save: Save, episode: LoadedEpisode, difficulty: Difficulty = 'easy'): [Save, Rewards] {
  const run = { ...startRun(episode), step: 'end' };
  if (episode.kind === 'story') return finishStory(save, greece, episode, run);
  const preparation = { ...preparationFor(save, greece, episode), difficulty };
  const level = levelOf(save, greece, episode.id, difficulty);
  return finishRun(save, greece, episode, { run, preparation, level });
}
const all = (save: Save, ...won: [LoadedEpisode, Difficulty?][]) =>
  won.reduce((last, [episode, difficulty]) => win(last, episode, difficulty)[0], save);
const bronze = (save: Save) => worldOf(save, greece).bronze;
const greek = (save: Save) => worldOf(save, greece);

describe('bronze', () => {
  test('a new tale pays well: the table of the definition', () => {
    expect(bronze(all(newSave(), [ROAD]))).toBe(45);
    expect(bronze(all(newSave(), [ROAD], [MINOTAUR], [ORPHEUS]))).toBe(120);
    const battles = [ROAD, MINOTAUR, MEDUSA].flatMap((each) =>
      (['easy', 'medium', 'hard'] as const).map((difficulty): [LoadedEpisode, Difficulty] => [
        each,
        difficulty,
      ]),
    );
    const everything = all(newSave(), ...battles, [ORPHEUS]);
    expect(bronze(everything)).toBe(485);
    // The six items on sale
    const { rare, unique } = greece.trade.items;
    expect(3 * rare + 3 * unique).toBe(240);
    expect(goodsOf(everything, greece).map(({ onSale }) => onSale)).toEqual(Array(6).fill(true));
  });

  test('about 3,470 for the 49 tales, with some forty duels', () => {
    const { duels, story } = greece.trade;
    const first = duels.easy.first + duels.medium.first + duels.hard.first;
    expect(40 * first + 29 * story).toBe(3470);
  });

  test('the same tale again pays little, and a story nothing', () => {
    const [once, first] = win(newSave(), ROAD);
    const [, again] = win(once, ROAD);
    expect([first.bronze, again.bronze]).toEqual([45, 12]);
    const { duels } = greece.trade;
    for (const { first: one, later } of Object.values(duels)) expect(later).toBeLessThan(one / 3);
    const [told] = win(newSave(), ORPHEUS);
    expect(win(told, ORPHEUS)[1].bronze).toBe(0);
  });
});

describe('the market', () => {
  test('a win in Easy gives its item, the two others put theirs on sale', () => {
    const [easy, given] = win(newSave(), ROAD);
    expect(given).toMatchObject({ item: 'turtle-shell' });
    expect(given).not.toHaveProperty('sale');
    const [medium, sold] = win(easy, ROAD, 'medium');
    expect(sold).toMatchObject({ sale: 'sciron-basin' });
    expect(sold).not.toHaveProperty('item');
    expect(greek(medium)).toMatchObject({ items: ['turtle-shell'], newGoods: ['sciron-basin'] });
    const [hard] = win(medium, ROAD, 'hard');
    expect(goodsOf(hard, greece).slice(0, 2)).toEqual([
      { id: 'sciron-basin', tale: ROAD.id, difficulty: 'medium', onSale: true },
      { id: 'sinis-pine', tale: ROAD.id, difficulty: 'hard', onSale: true },
    ]);
    expect(greek(seeGoods(hard, greece)).newGoods).toEqual([]);
  });

  test('an item is bought once, for its price, and leaves the stall', () => {
    const save = all(player({ bronze: 0 }), [ROAD], [ROAD, 'medium']);
    expect(priceOf(greece, 'sciron-basin')).toBe(30);
    expect(priceOf(greece, 'sinis-pine')).toBe(50);
    const bought = buyItem(save, greece, 'sciron-basin');
    expect(bronze(bought)).toBe(bronze(save) - 30);
    expect(greek(bought).items).toContain('sciron-basin');
    expect(goodsOf(bought, greece).map(({ id }) => id)).not.toContain('sciron-basin');
    expect(buyItem(bought, greece, 'sciron-basin')).toBe(bought);
    // Not on sale yet, nor ever
    expect(buyItem(save, greece, 'sinis-pine')).toBe(save);
    expect(buyItem(save, greece, 'orpheus-lyre')).toBe(save);
  });

  test('nothing is bought without enough bronze, nor a sixth consumable', () => {
    const poor = player({ bronze: 19 }, { wins: { [ROAD.id]: { easy: 1, medium: 1 } } });
    expect(buyItem(poor, greece, 'sciron-basin')).toBe(poor);
    expect(buyConsumable(poor, greece, 'moly')).toBe(poor);
    const save = player({ bronze: 45, consumables: { moly: 3 } });
    const two = buyConsumable(buyConsumable(save, greece, 'moly'), greece, 'moly');
    expect(greek(two)).toMatchObject({ bronze: 5, consumables: { moly: 5 } });
    const full = player({ bronze: 100, consumables: { moly: 5 } });
    expect(buyConsumable(full, greece, 'moly')).toBe(full);
    // Given by a duel, never sold
    expect(buyConsumable(full, greece, 'ariadne-thread')).toBe(full);
  });
});
