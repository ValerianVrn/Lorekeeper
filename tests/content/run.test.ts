import { expect, test } from 'vitest';
import { greece, type LoadedEpisode } from '../../src/content.ts';
import {
  answer,
  backToLastChoice,
  contradicts,
  currentStep,
  duelEffects,
  type Run,
  startRun,
  winDuel,
} from '../../src/run.ts';

const minotaur = greece.episodes.find(({ id }) => id === 'theseus-minotaur') as LoadedEpisode;

const choose = (run: Run, id: string) => {
  const step = currentStep(minotaur, run);
  const choice = step.type === 'scene' && step.scene.choices?.find((each) => each.id === id);
  if (!choice || contradicts(choice)) throw new Error(`Not a way forward: ${id}`);
  return answer(run, choice);
};

test('the thread, then either answer, leads to the Minotaur with its effect', () => {
  const inside = choose(startRun(minotaur), 'tie-thread');
  expect(inside.step).toBe('labyrinth');
  const dark = choose(inside, 'put-out-torch');
  expect(currentStep(minotaur, dark).type).toBe('duel');
  expect(duelEffects(dark)).toEqual([{ kind: 'full-bar', who: 'hero' }]);
  expect(duelEffects(choose(inside, 'walk-to-noise'))).toHaveLength(2);
});

test('going back to the last choice forgets its effect', () => {
  const inside = choose(startRun(minotaur), 'tie-thread');
  const back = backToLastChoice(choose(inside, 'walk-to-noise'));
  expect(back).toEqual(inside);
  expect(duelEffects(back)).toEqual([]);
});

test('a victory leads to the next step', () => {
  const [duel] = minotaur.duels;
  if (duel) expect(currentStep(minotaur, winDuel(duel)).type).toBe('end');
});
