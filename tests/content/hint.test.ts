import { expect, test } from 'vitest';
import { duelSetup } from '../../src/battle.ts';
import { greece } from '../../src/content.ts';
import { createDuel, type DuelState } from '../../src/rules/duel.ts';
import { heroStats } from '../../src/rules/stats.ts';
import { duelHint } from '../../src/ui/duel/line.ts';

const episode = greece.episodes.find(({ id }) => id === 'theseus-minotaur');
// The Minotaur, the only one who can charge twice in a row
const duel = episode?.duels.find(({ id }) => id === 'duel-minotaur');
if (episode?.kind !== 'battle' || !duel) throw new Error('No duel');

const calm = createDuel(
  duelSetup(
    greece,
    episode,
    duel,
    {
      level: 1,
      difficulty: 'easy',
      stats: heroStats('balanced', 1),
      abilities: [],
      items: [],
      consumables: [],
    },
    { seed: 1, recommended: 1 },
  ),
);
const hint = (state: DuelState) =>
  duelHint(episode, duel, { state, choosing: true, over: false }) ?? '';

test('a hint shows only while a big blow is being prepared, and never after the end', () => {
  const preparing = { ...calm, opponent: { ...calm.opponent, preparing: true } };
  const again = { ...calm, opponent: { ...preparing.opponent, secondCharge: true } };
  expect(hint(calm)).toBe('');
  expect(episode.text.all(`${duel.id}.hints`)).toContain(hint(preparing));
  expect(episode.text.all(`${duel.id}.again`)).toContain(hint(again));
  expect(hint({ ...preparing, winner: 'hero' })).toBe('');
});
