import { expect, test } from 'vitest';
import { greece, type LoadedEpisode } from '../../src/content.ts';
import {
  answer,
  answered,
  backToLastChoice,
  contradicts,
  currentStep,
  duelEffects,
  lastChoice,
  type Run,
  startRun,
  winDuel,
} from '../../src/run.ts';
import { duelLabels } from '../../src/ui/duel/labels.ts';

const minotaur = greece.episodes.find(({ id }) => id === 'theseus-minotaur') as LoadedEpisode;

/** At the door of the Labyrinth */
const atGate: Run = { ...startRun(minotaur), step: 'gate' };

const choose = (run: Run, id: string) => {
  const step = currentStep(minotaur, run);
  const choice = step.type === 'scene' && step.scene.choices?.find((each) => each.id === id);
  if (!choice || contradicts(choice)) throw new Error(`Not a way forward: ${id}`);
  return answer(run, choice);
};

test('the thread, then either answer, leads through its scene to the Minotaur, with its effect', () => {
  const inside = choose(atGate, 'tie-thread');
  expect(inside.step).toBe('labyrinth');
  const dark = choose(inside, 'put-out-torch');
  const outcome = currentStep(minotaur, dark);
  expect(outcome).toMatchObject({ type: 'scene', scene: { id: 'in-the-dark', outcome: true } });
  const fight = { ...dark, step: outcome.type === 'scene' ? (outcome.scene.next ?? '') : '' };
  expect(currentStep(minotaur, fight).type).toBe('duel');
  expect(duelEffects(minotaur, fight)).toEqual([{ kind: 'full-bar', who: 'hero' }]);
  const heard = choose(inside, 'walk-to-noise');
  expect(heard.step).toBe('heard');
  expect(duelEffects(minotaur, heard)).toHaveLength(2);
});

test('the duel recalls what the last answers changed, beside the right fighter', () => {
  const inside = choose(atGate, 'tie-thread');
  expect(duelLabels(minotaur, choose(inside, 'put-out-torch'))).toMatchObject([
    { who: 'hero', text: 'Tu agis en premier', good: true },
  ]);
  expect(duelLabels(minotaur, choose(inside, 'walk-to-noise'))).toMatchObject([
    { who: 'opponent', text: 'Il agit en premier', good: false },
    { who: 'opponent', text: 'Fatigué −\u00a025\u00a0%', good: true },
  ]);
});

test('going back to the last choice forgets its effect', () => {
  const inside = choose(atGate, 'tie-thread');
  const back = backToLastChoice(choose(inside, 'walk-to-noise'));
  expect(back).toEqual(inside);
  expect(duelEffects(minotaur, back)).toEqual([]);
});

test('a victory leads to the next step, and settles the answers before it', () => {
  const duel = minotaur.duels.find(({ id }) => id === 'duel-minotaur');
  if (!duel) throw new Error('No duel');
  const inside = choose(atGate, 'tie-thread');
  const won = winDuel({ ...choose(inside, 'walk-to-noise'), defeats: 2 }, duel);
  expect(won).toMatchObject({ step: duel.next, defeats: 0 });
  expect(duelEffects(minotaur, won)).toEqual([]);
  expect(lastChoice(won)).toBeUndefined();
  // The answers themselves are kept: they win cards at the end
  expect(answered(minotaur, won).map(({ choice }) => choice.id)).toEqual([
    'tie-thread',
    'walk-to-noise',
  ]);
});
