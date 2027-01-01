// The level of a tale follows the number of other tales finished (spec.md, section 3.5, and ADR 0012).
import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import {
  finishRun,
  finishStory,
  levelOf,
  preparationFor,
  suggestedDifficulty,
} from '../../src/game.ts';
import { DIFFICULTIES, type Difficulty } from '../../src/rules/constants.ts';
import { startRun } from '../../src/run.ts';
import { newSave, type Save } from '../../src/save/save.ts';
import { player } from '../player.ts';

const tale = (id: string) => {
  const episode = greece.episodes.find((each) => each.id === id);
  if (episode?.kind !== 'battle') throw new Error(`No battle: ${id}`);
  return episode;
};
const [road, minotaur, medusa] = ['road-to-athens', 'theseus-minotaur', 'medusa'].map(tale) as [
  ReturnType<typeof tale>,
  ReturnType<typeof tale>,
  ReturnType<typeof tale>,
];
const orpheus = greece.episodes.find(({ kind }) => kind === 'story');
if (orpheus?.kind !== 'story') throw new Error('No story');

const levels = (save: Save, { id }: { id: string }) =>
  DIFFICULTIES.map((difficulty) => levelOf(save, greece, id, difficulty));
const win = (save: Save, episode: typeof road, difficulty: Difficulty, level?: number) =>
  finishRun(save, greece, episode, {
    run: startRun(episode),
    preparation: { ...preparationFor(save, greece, episode), difficulty },
    level: level ?? levelOf(save, greece, episode.id, difficulty),
  })[0];

test('any tale can be the first one: 1, then 3 and 8 more', () => {
  for (const episode of [road, minotaur, medusa])
    expect(levels(newSave(), episode)).toEqual([1, 4, 9]);
});

test('other tales finished raise it, battle or story, once each', () => {
  const strong = player({ level: 20 });
  const one = win(strong, road, 'easy');
  expect(levels(one, medusa)).toEqual([3, 6, 11]);
  // Playing one again, or harder, does not count twice
  const again = win(win(one, road, 'easy'), road, 'medium');
  expect(levels(again, medusa)).toEqual([3, 6, 11]);
  const [two] = finishStory(again, greece, orpheus, startRun(orpheus));
  expect(levels(two, medusa)).toEqual([4, 7, 12]);
  const [same] = finishStory(two, greece, orpheus, startRun(orpheus));
  expect(levels(same, medusa)).toEqual([4, 7, 12]);
  // A tale of another mythology counts for nothing here (ADR 0013)
  const norse = { ...two, wins: { ...two.wins, 'thor-fishing': { easy: 1 } } };
  expect(levels(norse, medusa)).toEqual([4, 7, 12]);
});

test('Easy is never above the player, the others can be', () => {
  const wins = Object.fromEntries(
    ['medusa', 'andromeda', 'echo', 'midas'].map((id) => [id, { easy: 1 }]),
  );
  expect(levels(player({ level: 2 }, { wins }), road)).toEqual([2, 9, 14]);
});

test('the first win fixes the level of its difficulty for good, and the others go on', () => {
  const start = player({ level: 20 });
  const won = win(win(start, road, 'easy'), minotaur, 'easy');
  expect(won.levels).toEqual({ 'road-to-athens': { easy: 1 }, 'theseus-minotaur': { easy: 3 } });
  expect(levels(won, road)).toEqual([1, 6, 11]);
  const [later] = finishStory(won, greece, orpheus, startRun(orpheus));
  expect(levels(later, road)).toEqual([1, 7, 12]);
  expect(win(later, road, 'easy').levels['road-to-athens']).toEqual({ easy: 1 });
});

test('a win fixes the level the run began with, whatever was finished since', () => {
  const begun = levelOf(newSave(), greece, road.id, 'easy');
  const [since] = finishStory(player({ level: 9 }), greece, orpheus, startRun(orpheus));
  expect(levelOf(since, greece, road.id, 'easy')).toBe(3);
  expect(win(since, road, 'easy', begun).levels[road.id]).toEqual({ easy: 1 });
});

test('the suggested difficulty is the hardest one open that suits the player', () => {
  const wins = { [road.id]: { easy: 1, medium: 1 } };
  const at = (level: number, more = {}) =>
    suggestedDifficulty(player({ level }, { wins: { ...wins, ...more } }), greece, road);
  expect([3, 4, 8, 9].map((level) => at(level))).toEqual(['easy', 'medium', 'medium', 'hard']);
  // The same player, once another tale is finished
  expect(at(9, { [medusa.id]: { easy: 1 } })).toBe('medium');
});
