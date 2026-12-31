// A whole game, tale after tale, with the real rules of XP and levels (spec.md, section 3.5).
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { CLUE_XP, CLUES, DIFFICULTIES, STORY_XP } from '../../src/rules/constants.ts';
import { addXp, type Progress, winXp } from '../../src/rules/progress.ts';
import { startingLevel } from '../../src/rules/stats.ts';

type Kind = 'Battle' | 'Story';
/** The 49 approved tales, in the order of the list */
const TALES = [
  ...readFileSync('docs/greek-cycles.md', 'utf8').matchAll(
    /^\|.*\| (Battle|Story)(?:, sensitive)? \|/gm,
  ),
].map(([, kind]) => kind as Kind);

/** Finishes the tales one after the other, and tells how far the player is from the next one before each */
function play(tales: Kind[], played: readonly (typeof DIFFICULTIES)[number][] = DIFFICULTIES) {
  let player: Progress = { level: 1, xp: 0 };
  return tales.map((kind, finished) => {
    const level = (difficulty: (typeof DIFFICULTIES)[number]) =>
      startingLevel(finished, difficulty, player.level);
    const step = { player: player.level, easy: level('easy'), hard: level('hard') };
    if (kind === 'Story') player = addXp(player, STORY_XP + CLUES * CLUE_XP);
    else
      for (const difficulty of played) {
        const levelsAbove = player.level - level(difficulty);
        player = addXp(player, winXp(difficulty, { earlierWins: 0, levelsAbove }));
      }
    return step;
  });
}
const only = (kind: Kind) => TALES.map(() => kind);
const EASY = ['easy'] as const;

test('the list has 49 tales, 20 of them battles', () => {
  expect(TALES).toHaveLength(49);
  expect(TALES.filter((kind) => kind === 'Battle')).toHaveLength(20);
});

test.each([
  ['only stories', play(only('Story'))],
  ['only battles in Easy', play(only('Battle'), EASY)],
  ['all tales, battles in Easy', play(TALES, EASY)],
  ['all difficulties', play(TALES)],
])('%s: Easy is never above the player', (_, steps) => {
  for (const { player, easy } of steps) expect(easy).toBeLessThanOrEqual(player);
});

test('with every difficulty won on the way, Hard stays within 3 levels of the player after 20 tales', () => {
  const gaps = play(TALES)
    .slice(20)
    .map(({ player, hard }) => player - hard);
  expect(gaps).toHaveLength(29);
  expect(Math.min(...gaps)).toBeGreaterThanOrEqual(-3);
  expect(Math.max(...gaps)).toBeLessThanOrEqual(3);
});
