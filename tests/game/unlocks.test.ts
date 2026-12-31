import { expect, test } from 'vitest';
import type { Cycles } from '../../content/schema.ts';
import { greece, type LoadedEpisode } from '../../src/content.ts';
import type { SavedRun } from '../../src/save/save.ts';
import { cycleCards, cycleStates, finishedTales, talesOf } from '../../src/unlocks.ts';

const made = (id: string) => ({ id }) as LoadedEpisode;
const CYCLES: Cycles = [
  {
    id: 'first',
    card: 'first',
    episodes: [{ id: 'unmade' }, { id: 'a' }, { id: 'b', sensitive: true }, { id: 'c' }],
  },
  { id: 'second', opensAt: 2, episodes: [{ id: 'd' }] },
];
const tales = { cycles: CYCLES, episodes: ['a', 'b', 'c', 'd'].map(made) };
const progress = (finished: string[], sensitive = true) => ({
  wins: Object.fromEntries(finished.map((id) => [id, { easy: 1 }])),
  stories: {},
  settings: { calm: false, text: 'normal' as const, sensitive },
});
const states = (finished: string[], sensitive?: boolean) =>
  CYCLES[0] && talesOf(CYCLES[0], progress(finished, sensitive), tales).map(({ state }) => state);

test('finishing an episode opens the next one, and an episode not made yet blocks nothing', () => {
  expect(states([])).toEqual(['soon', 'open', 'locked', 'locked']);
  expect(states(['a'])).toEqual(['soon', 'open', 'open', 'locked']);
});

test('hidden sensitive episodes are not shown, and block nothing', () => {
  expect(states([], false)).toEqual(['soon', 'open', 'locked']);
  expect(states(['a'], false)).toEqual(['soon', 'open', 'open']);
});

test('a cycle opens once enough episodes are finished, whichever they are', () => {
  const second = (finished: string[]) => cycleStates(progress(finished), tales)[1]?.open;
  expect(second(['a'])).toBe(false);
  expect(second(['a', 'b'])).toBe(true);
  expect(finishedTales(progress(['a', 'b']), tales)).toBe(2);
});

test('the card of a cycle needs all its episodes', () => {
  const cycles: Cycles = [{ id: 'one', card: 'one', episodes: [{ id: 'a' }, { id: 'c' }] }];
  expect(cycleCards(progress(['a']), { ...tales, cycles })).toEqual([]);
  expect(cycleCards(progress(['a', 'c']), { ...tales, cycles })).toEqual(['one']);
});

test('a tale begun, or finished, stays open when another one comes before it', () => {
  const run = { run: {}, preparation: {} } as unknown as SavedRun;
  const [cycle] = CYCLES;
  if (!cycle) throw new Error('No cycle');
  const left = { ...progress([]), runs: { b: run } };
  expect(talesOf(cycle, left, tales).map(({ state }) => state)).toEqual([
    'soon',
    'open',
    'open',
    'locked',
  ]);
  expect(states(['c'])).toEqual(['soon', 'open', 'locked', 'open']);
});

test('a finished story episode counts like the others', () => {
  const story = { ...progress(['a']), stories: { b: { finished: 1, clues: [] } } };
  expect(finishedTales(story, tales)).toBe(2);
  expect(cycleStates(story, tales)[1]?.open).toBe(true);
  expect(CYCLES[0] && talesOf(CYCLES[0], story, tales)[3]?.state).toBe('open');
});

test('in Greece, the road to Athens comes first, and the numbers can be reached', () => {
  const thesee = (finished: string[]) =>
    cycleStates(progress(finished, false), greece)[0]?.tales.map(({ state }) => state);
  expect(thesee([])).toEqual(['open', 'locked']);
  expect(thesee(['road-to-athens'])).toEqual(['open', 'open']);
  // Someone who played the Minotaur before the road was made keeps it
  expect(thesee(['theseus-minotaur'])).toEqual(['open', 'open']);
  let before = 0;
  for (const { opensAt = 0, episodes } of greece.cycles) {
    expect(before).toBeGreaterThanOrEqual(opensAt);
    before += episodes.filter(({ sensitive }) => !sensitive).length;
  }
});
