// The stars over a whole game, with the real rules of XP and levels (docs/lot-2e.md, sections 1, 2 and 7).
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import { CLUE_XP, CLUES, DIFFICULTIES, STORY_XP } from '../../src/rules/constants.ts';
import { addXp, type Progress, winXp } from '../../src/rules/progress.ts';
import { type Lit, litCount, starsAt, waitingStars } from '../../src/rules/stars.ts';
import { startingLevel } from '../../src/rules/stats.ts';
import { lightEvenly } from '../duels/stars.ts';

const kinds = [
  ...readFileSync('docs/greek-cycles.md', 'utf8').matchAll(
    /^\|.*\| (Battle|Story)(?:, sensitive)? \|/gm,
  ),
].map(([, kind]) => kind);
const tales = greece.cycles.flatMap(({ episodes }) => episodes.map(({ id }) => id));

/** Every tale in the order of the list, every difficulty won once. What waits after each win */
function play() {
  let player: Progress = { level: 1, xp: 0 };
  let lit: Lit = {};
  const waiting: number[] = [];
  for (const [finished, kind] of kinds.entries()) {
    const open = greece.constellations.filter(({ tale }) => tales.indexOf(tale) <= finished);
    const gain = (xp: number) => {
      player = addXp(player, xp);
      lit = lightEvenly(open, waitingStars(player.level, lit), lit);
      waiting.push(waitingStars(player.level, lit));
    };
    if (kind === 'Story') gain(STORY_XP + CLUES * CLUE_XP);
    else
      for (const difficulty of DIFFICULTIES) {
        const levelsAbove = player.level - startingLevel(finished, difficulty, player.level);
        gain(winXp(difficulty, { earlierWins: 0, levelsAbove }));
      }
  }
  return { level: player.level, lit, waiting };
}

test('a whole game lights 60 to 70% of the map, and few stars ever wait', () => {
  expect(kinds).toHaveLength(tales.length);
  const { level, lit, waiting } = play();
  const all = greece.constellations.flatMap(({ stars }) => stars).length;
  expect(all).toBe(84);
  expect(litCount(lit)).toBe(starsAt(level));
  expect(Math.max(...waiting)).toBeLessThanOrEqual(6);
  expect(litCount(lit) / all).toBeGreaterThanOrEqual(0.6);
  expect(litCount(lit) / all).toBeLessThanOrEqual(0.7);
});
