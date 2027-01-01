// What a whole constellation gives, for every hero of Greece (docs/greek-cycles.md, « Constellations »).
import { describe, expect, test } from 'vitest';
import { greece } from '../../src/content.ts';
import {
  abilitiesNow,
  finishStory,
  learn,
  otherTechniques,
  pourLethe,
  preparationFor,
  starsWaiting,
  swap,
  takenTechniques,
  worldOf,
} from '../../src/game.ts';
import { itemSlots } from '../../src/rules/stats.ts';
import {
  answer,
  backToLastChoice,
  canChooseAgain,
  chooseAgain,
  contradicts,
  duelEffects,
  type Run,
  startRun,
  uTurnAt,
  winDuel,
} from '../../src/run.ts';
import { newSave } from '../../src/save/save.ts';
import { player } from '../player.ts';

/** The stars of L’Agenouillé */
const ALL = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const tale = (id: string) => {
  const found = greece.episodes.find((each) => each.id === id);
  if (!found) throw new Error(`No tale: ${id}`);
  return found;
};
const minotaur = tale('theseus-minotaur');
if (minotaur.kind !== 'battle') throw new Error('No battle');
const give = (episode: typeof minotaur | ReturnType<typeof tale>, run: Run, id: string): Run => {
  const choices = episode.scenes.find((scene) => scene.id === run.step)?.choices ?? [];
  const choice = choices.find((each) => each.id === id);
  if (!choice || contradicts(choice)) throw new Error(`No answer: ${id}`);
  return answer(run, choice);
};

describe('« Rocher de Trézène »', () => {
  test('one more slot than the level gives, kept for the run', () => {
    const items = ['aegeus-sandals', 'ariadne-crown', 'hades-cap', 'keraton-horn'];
    const outfits = { theseus: { items, consumables: [] } };
    const worn = (stars: Record<string, number[]>, level: number) =>
      preparationFor(player({ level, items, stars }, { outfits }), greece, minotaur).items.length;
    expect(worn({}, 9)).toBe(2);
    expect(worn({ kneeler: ALL.slice(0, 8) }, 9)).toBe(2);
    expect(worn({ kneeler: ALL }, 9)).toBe(3);
    expect(worn({ kneeler: ALL }, 10)).toBe(4);
    expect(itemSlots(1, ['extra-item'])).toBe(2);
  });
});

describe('« Troisième technique »', () => {
  const learned = (['kick', 'hold', 'charge', 'gaze'] as const).reduce(
    (save, technique) => learn(save, greece, technique),
    newSave(),
  );
  const world = worldOf(learned, greece);

  test('three are taken, the next one learned fills the place by itself', () => {
    expect(takenTechniques(world)).toEqual(['kick', 'hold']);
    expect(takenTechniques(world, ['third-technique'])).toEqual(['kick', 'hold', 'charge']);
    expect(otherTechniques(world, ['third-technique'])).toEqual(['gaze']);
  });

  test('each can be replaced, and the third waits when the ability stops', () => {
    const swapped = swap(learned, greece, ['charge', 'gaze'], ['third-technique']);
    const after = worldOf(swapped, greece);
    expect(takenTechniques(after, ['third-technique'])).toEqual(['kick', 'hold', 'gaze']);
    expect(takenTechniques(after)).toEqual(['kick', 'hold']);
  });
});

describe('« Demi-tour »', () => {
  const at = (step: string, abilities: Parameters<typeof startRun>[1] = ['choose-again']) => ({
    ...startRun(minotaur, abilities),
    step,
  });

  test('goes back to the choice, on the scene that shows what it caused', () => {
    const before = at('labyrinth');
    expect(canChooseAgain(minotaur, before)).toBe(false);
    const caused = give(minotaur, before, 'walk-to-noise');
    expect(duelEffects(minotaur, caused)).not.toEqual([]);
    expect(canChooseAgain(minotaur, caused)).toBe(true);
    const back = chooseAgain(caused);
    expect(back).toMatchObject({ step: 'labyrinth', answers: [] });
    // What the first answer changed is undone
    expect(duelEffects(minotaur, back)).toEqual([]);
    const other = give(minotaur, back, 'put-out-torch');
    expect(duelEffects(minotaur, other)).toEqual([{ kind: 'full-bar', who: 'hero' }]);
    // Once in each run
    expect(canChooseAgain(minotaur, other)).toBe(false);
  });

  test('only with the ability, and only for an answer that has its own scene', () => {
    expect(canChooseAgain(minotaur, give(minotaur, at('labyrinth', []), 'walk-to-noise'))).toBe(
      false,
    );
    // A scene without a choice before it, then an answer that a duel has settled
    expect(canChooseAgain(minotaur, at('in-the-dark'))).toBe(false);
    const [duel] = minotaur.duels;
    if (!duel) throw new Error('No duel');
    const settled = winDuel(give(minotaur, at('labyrinth'), 'walk-to-noise'), duel);
    expect(canChooseAgain(minotaur, { ...settled, step: 'heard' })).toBe(false);
  });

  test('is still there after going back to a choice by another way', () => {
    const caused = give(minotaur, at('labyrinth'), 'walk-to-noise');
    expect(backToLastChoice(caused).thread).toBe(true);
  });

  test('is announced at the choices where it works, then greyed until the end of the tale', () => {
    const before = at('labyrinth');
    expect(uTurnAt(minotaur, before)).toBe('ready');
    const back = chooseAgain(give(minotaur, before, 'walk-to-noise'));
    expect(uTurnAt(minotaur, back)).toBe('used');
    expect(uTurnAt(minotaur, { ...back, step: 'flight' })).toBe('used');
    // A new run has it back
    expect(uTurnAt(minotaur, at('promise'))).toBe('ready');
    // Without the ability, and on a run begun before the game remembered it
    expect(uTurnAt(minotaur, at('labyrinth', []))).toBeUndefined();
    // Answers that lead straight on, one against the myth, and a scene without a choice
    for (const step of ['delos', 'gate', 'heard'])
      expect(uTurnAt(minotaur, at(step))).toBeUndefined();
  });

  test('every sign keeps its word: « Refaire ce choix » waits behind at least one answer', () => {
    for (const episode of greece.episodes)
      for (const { id, choices = [] } of episode.scenes) {
        const run = { ...startRun(episode, ['choose-again']), step: id };
        const works = choices.some(
          (choice) => !contradicts(choice) && canChooseAgain(episode, answer(run, choice)),
        );
        expect(uTurnAt(episode, run), `${episode.id} ${id}`).toBe(works ? 'ready' : undefined);
      }
  });

  test('pays nothing twice: a clue taken back is not counted', () => {
    const orpheus = tale('orpheus');
    if (orpheus.kind !== 'story') throw new Error('No story');
    const scene = orpheus.scenes.find(({ choices = [] }) =>
      choices.some((choice) => 'noticed' in choice),
    );
    const clue = scene?.choices?.find((choice) => 'noticed' in choice);
    const other = scene?.choices?.find((choice) => !('noticed' in choice));
    if (!scene || !clue || !other) throw new Error('No clue');
    const start = { ...startRun(orpheus, ['choose-again']), step: scene.id };
    const noticed = give(orpheus, start, clue.id);
    expect(canChooseAgain(orpheus, noticed)).toBe(true);
    const clues = (run: Run) => finishStory(newSave(), greece, orpheus, run)[1].clues?.now;
    expect(clues(noticed)).toBe(1);
    expect(clues(give(orpheus, chooseAgain(noticed), clue.id))).toBe(1);
    if (!contradicts(other)) expect(clues(give(orpheus, chooseAgain(noticed), other.id))).toBe(0);
  });
});

describe('« Eau du Léthé »', () => {
  const stars = { kneeler: ALL, crown: [0, 1] };
  const rich = player({ level: 9, stars, lethe: 2 });

  test('it puts out one constellation, whose stars wait again and whose ability stops', () => {
    expect(abilitiesNow(rich, greece)).toEqual(['extra-item']);
    expect(starsWaiting(rich, greece)).toBe(5);
    const poured = pourLethe(rich, greece, 'kneeler');
    expect(worldOf(poured, greece)).toMatchObject({ stars: { crown: [0, 1] }, lethe: 1 });
    expect(starsWaiting(poured, greece)).toBe(14);
    expect(abilitiesNow(poured, greece)).toEqual([]);
  });

  test('one that is not whole can be put out too', () => {
    const poured = pourLethe(rich, greece, 'crown');
    expect(worldOf(poured, greece)).toMatchObject({ stars: { kneeler: ALL }, lethe: 1 });
  });

  test('without any, or with nothing to put out, nothing is lost', () => {
    const poor = player({ level: 9, stars });
    expect(pourLethe(poor, greece, 'kneeler')).toBe(poor);
    expect(pourLethe(rich, greece, 'lyre')).toBe(rich);
  });

  test('an item that has no slot any more is left at the next run', () => {
    const items = ['aegeus-sandals', 'ariadne-crown', 'hades-cap'];
    const outfits = { theseus: { items, consumables: [] } };
    const worn = player({ level: 9, items, stars, lethe: 1 }, { outfits });
    expect(preparationFor(worn, greece, minotaur).items).toHaveLength(3);
    const poured = pourLethe(worn, greece, 'kneeler');
    expect(preparationFor(poured, greece, minotaur).items).toHaveLength(2);
  });
});
