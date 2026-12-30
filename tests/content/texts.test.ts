import { expect, test } from 'vitest';
import { ui } from '../../src/content.ts';
import { reader } from '../../src/texts.ts';

test('every name between braces is replaced, with a hyphen or not', () => {
  const text = reader({ life: '{hero} : {opponent-health} sur {most}' });
  expect(text('life', { hero: 'Thésée', 'opponent-health': 12, most: 30 })).toBe(
    'Thésée\u00a0: 12 sur 30',
  );
  const lives = { hero: 'A', health: 1, most: 2, opponent: 'B' };
  const said = ui('duel.lives', { ...lives, 'opponent-health': 3, 'opponent-most': 4 });
  expect(said).not.toContain('{');
});
