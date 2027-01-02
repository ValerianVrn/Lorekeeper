// Until the public release: `?niveau=9` in the address lends a player of that level, for the author
// and the tests. Their progress is kept apart, so the real one is never touched.
import { greece } from '../content.ts';
import { techniquesOf } from '../game.ts';
import { type Difficulty, TECHNIQUES_PER_DUEL, type TechniqueId } from '../rules/constants.ts';
import type { Wins } from '../rules/progress.ts';
import { itemSlots, recommendedLevel, taleLevel } from '../rules/stats.ts';
import { newSave, newWorld, type Save } from './save.ts';
import { KEY } from './storage.ts';

export interface Trial {
  key: string;
  save: Save;
}

/** From this level on, the lent player has finished every battle tale */
const EVERYTHING = 12;
const LAST_TALE = greece.episodes.filter(({ kind }) => kind === 'battle').at(-1)?.id;

/** What a lent player can spend: a first improvement, or everything */
const bronzeAt = (level: number) => {
  if (level >= EVERYTHING) return 2500;
  return level >= 9 ? 200 : 0;
};

/** What each tale gives to win once in Easy, then in Medium, when a player of this level would have */
function wonAt(level: number) {
  const wins: Record<string, Wins> = {};
  const levels: Save['levels'] = {};
  const items: string[] = [];
  const cards: string[] = [];
  const learned: TechniqueId[] = [];
  // A story episode is left to play: it asks for no level
  for (const episode of greece.episodes) {
    if (episode.kind === 'story') continue;
    // The last tale too, with the weapon it gives, until everything is lent
    if (level < EVERYTHING && episode.id === LAST_TALE) continue;
    const from = (difficulty: Difficulty) =>
      recommendedLevel(taleLevel(episode.episodesBefore), difficulty);
    if (level < from('medium')) continue;
    // Medium leads two levels higher
    const medium = level >= from('medium') + 2;
    const hard = level >= EVERYTHING;
    wins[episode.id] = { easy: 1, ...(medium && { medium: 1 }), ...(hard && { hard: 1 }) };
    levels[episode.id] = {
      easy: from('easy'),
      ...(medium && { medium: from('medium') }),
      ...(hard && { hard: from('hard') }),
    };
    learned.push(...techniquesOf(episode));
    // Then everything that was won is on sale, and nothing bought yet
    items.push(episode.items.easy, ...(medium && !hard ? [episode.items.medium] : []));
    const kinds = ['story', ...(medium ? ['medium'] : []), ...(hard ? ['hard'] : [])];
    cards.push(...episode.cards.filter(({ kind }) => kinds.includes(kind)).map(({ id }) => id));
  }
  const techniques = {
    ...newWorld().techniques,
    learned,
    taken: learned.slice(0, TECHNIQUES_PER_DUEL),
  };
  return { wins, levels, items, cards, techniques };
}

/** What someone of this level would usually own (spec.md, sections 3.5 and 3.7) */
export function trialFrom(address: string): Trial | undefined {
  const level = Number(new URLSearchParams(address).get('niveau'));
  if (!Number.isInteger(level) || level < 1 || level > 60) return undefined;
  const { wins, levels, cards, items, techniques } = wonAt(level);
  const started = items.length > 0;
  const model = newSave();
  const worn = (hero: string) =>
    items.filter((id) => greece.items[id]?.heroes?.includes(hero) ?? true).slice(-itemSlots(level));
  return {
    key: `${KEY}-trial-${level}`,
    save: {
      ...model,
      ...{ wins, levels, cards },
      // Their stars wait, to be lit
      worlds: {
        [greece.id]: {
          ...newWorld(),
          ...{ level, items, techniques, bronze: bronzeAt(level) },
          lethe: Object.values(wins).filter(({ hard }) => hard).length,
          consumables: started ? { ambrosia: 2, 'maron-wine': 2, moly: 2 } : {},
        },
      },
      outfits: Object.fromEntries(
        Object.keys(greece.heroes).map((hero) => [hero, { items: worn(hero), consumables: [] }]),
      ),
      settings: { ...model.settings, sensitive: true },
    },
  };
}
