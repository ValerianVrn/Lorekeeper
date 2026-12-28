// Until the public release: `?niveau=9` in the address lends a player of that level, for the author
// and the tests. Their progress is kept apart, so the real one is never touched.
import { type Difficulty, SLOT_LEVELS } from '../rules/constants.ts';
import { recommendedLevel, taleLevel } from '../rules/stats.ts';
import { newSave, type Save } from './save.ts';
import { KEY } from './storage.ts';

export interface Trial {
  key: string;
  save: Save;
}

/** What someone of this level would usually own (spec.md, sections 3.5 and 3.7) */
export function trialFrom(address: string): Trial | undefined {
  const level = Number(new URLSearchParams(address).get('niveau'));
  if (!Number.isInteger(level) || level < 1 || level > 60) return undefined;
  const reached = (difficulty: Difficulty) => level >= recommendedLevel(taleLevel(0), difficulty);
  const medium = reached('medium');
  /** Medium leads to level 6 */
  const hard = level >= 6;
  const items = [...(medium ? ['aegeus-sandals'] : []), ...(hard ? ['ariadne-crown'] : [])];
  const model = newSave();
  return {
    key: `${KEY}-trial-${level}`,
    save: {
      ...model,
      level,
      items,
      cards: [...(medium ? ['minotaur'] : []), ...(hard ? ['taurus', 'dionysus'] : [])],
      consumables: medium ? { ambrosia: 2, 'maron-wine': 2, moly: 2 } : {},
      outfits: {
        theseus: { points: {}, items: items.slice(0, SLOT_LEVELS.length), consumables: [] },
      },
      wins: medium ? { 'theseus-minotaur': { easy: 1, ...(hard && { medium: 1 }) } } : {},
      settings: { ...model.settings, sensitive: true },
    },
  };
}
