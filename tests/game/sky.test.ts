// The stars over a whole game, with the real rules of XP and levels (docs/lot-2e.md, sections 1, 2 and 7).
import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import {
  finishRun,
  lightStar,
  openConstellations,
  preparationFor,
  READY_ABILITIES,
  readied,
  starsWaiting,
  takeBackStar,
  worldOf,
} from '../../src/game.ts';
import { CLUE_XP, CLUES, DIFFICULTIES, STORY_XP } from '../../src/rules/constants.ts';
import { addXp, type Progress, winXp } from '../../src/rules/progress.ts';
import { type Lit, litCount, starsAt, waitingStars } from '../../src/rules/stars.ts';
import { startingLevel } from '../../src/rules/stats.ts';
import { startRun } from '../../src/run.ts';
import { newSave, type Save } from '../../src/save/save.ts';
import { lightEvenly } from '../duels/stars.ts';
import { player } from '../player.ts';

const kinds = [
  ...readFileSync('docs/greek-cycles.md', 'utf8').matchAll(
    /^\|.*\| (Battle|Story)(?:, sensitive)? \|/gm,
  ),
].map(([, kind]) => kind);
const tales = greece.cycles.flatMap(({ episodes }) => episodes.map(({ id }) => id));

/** Every tale in the order of the list, every difficulty won once. What waits after each win */
function play() {
  let hero: Progress = { level: 1, xp: 0 };
  let lit: Lit = {};
  const waiting: number[] = [];
  for (const [finished, kind] of kinds.entries()) {
    const open = greece.constellations.filter(({ tale }) => tales.indexOf(tale) <= finished);
    const gain = (xp: number) => {
      hero = addXp(hero, xp);
      lit = lightEvenly(open, waitingStars(hero.level, lit), lit);
      waiting.push(waitingStars(hero.level, lit));
    };
    if (kind === 'Story') gain(STORY_XP + CLUES * CLUE_XP);
    else
      for (const difficulty of DIFFICULTIES) {
        const levelsAbove = hero.level - startingLevel(finished, difficulty, hero.level);
        gain(winXp(difficulty, { earlierWins: 0, levelsAbove }));
      }
  }
  return { level: hero.level, lit, waiting };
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

describe('the map of a player', () => {
  const won = { wins: { 'road-to-athens': { easy: 1 } } };
  const lit = (save: Save) => worldOf(save, greece).stars;
  const lightAll = (save: Save, id: string) =>
    [0, 1, 2, 3, 4, 5, 6].reduce((last, place) => lightStar(last, greece, id, place), save);

  test('lights a star that waits, in an open constellation', () => {
    const start = player({ level: 2 }, won);
    expect(starsWaiting(start, greece)).toBe(2);
    const one = lightStar(start, greece, 'kneeler', 0);
    expect(lit(one)).toEqual({ kneeler: [0] });
    // Its tale is not finished, it touches no lit star, or nothing waits
    expect(lightStar(one, greece, 'crown', 0)).toBe(one);
    expect(lightStar(one, greece, 'kneeler', 5)).toBe(one);
    const two = lightStar(one, greece, 'kneeler', 1);
    expect(starsWaiting(two, greece)).toBe(0);
    expect(lightStar(two, greece, 'kneeler', 2)).toBe(two);
    expect(lit(takeBackStar(two, greece, 'kneeler'))).toEqual({ kneeler: [0] });
  });

  test('gives its stars to every hero, before a run, and no more once it has begun', () => {
    const start = player({ level: 4 }, won);
    const save = lightStar(start, greece, 'kneeler', 0);
    for (const id of ['road-to-athens', 'medusa']) {
      const episode = greece.episodes.find((each) => each.id === id);
      if (episode?.kind !== 'battle') throw new Error('No battle');
      const [before, after] = [start, save].map((each) => preparationFor(each, greece, episode));
      expect(after?.stats.strength).toBe((before?.stats.strength ?? 0) + 5);
      expect(after?.abilities).toEqual([]);
      if (before) expect(readied(save, greece, episode, before)).toEqual(after);
    }
  });

  test('a whole constellation gives its ability, whoever the hero is', () => {
    const save = lightAll(player({ level: 12 }, won), 'kneeler');
    const medusa = greece.episodes.find(({ id }) => id === 'medusa');
    if (medusa?.kind !== 'battle') throw new Error('No battle');
    const ready = READY_ABILITIES.filter((id) => id === 'extra-item');
    expect(preparationFor(save, greece, medusa).abilities).toEqual(ready);
  });

  test('each tale opens its own constellation, the first time only', () => {
    const road = greece.episodes.find(({ id }) => id === 'road-to-athens');
    if (road?.kind !== 'battle') throw new Error('No battle');
    const finish = (save: Save) =>
      finishRun(save, greece, road, {
        run: startRun(road),
        preparation: preparationFor(save, greece, road),
        level: 1,
      });
    const [once, first] = finish(newSave());
    expect(first).toMatchObject({ constellation: 'kneeler', stars: 6 });
    expect(openConstellations(once, greece).map(({ id }) => id)).toEqual(['kneeler']);
    expect(finish(once)[1].constellation).toBeUndefined();
  });
});
