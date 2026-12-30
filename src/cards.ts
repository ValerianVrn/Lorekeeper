// Every card of a mythology, with the cycle it belongs to and how it is won.
import type { Cycle } from '../content/schema.ts';
import { greece, type Mythology, ui } from './content.ts';
import type { CardKind } from './rules/constants.ts';

export interface CardEntry {
  id: string;
  kind: CardKind;
  /** Missing for the card of a whole cycle */
  episode?: string;
}

export const cardsOf = (cycle: Cycle, { episodes }: Pick<Mythology, 'episodes'>): CardEntry[] => [
  ...cycle.episodes.flatMap(({ id }) =>
    (episodes.find((each) => each.id === id)?.cards ?? []).map((card) => ({
      ...card,
      episode: id,
    })),
  ),
  ...(cycle.card ? [{ id: cycle.card, kind: 'cycle' as const }] : []),
];

export const allCards = (mythology: Pick<Mythology, 'cycles' | 'episodes'>) =>
  mythology.cycles.flatMap((cycle) => cardsOf(cycle, mythology));

/** The texts of a card are with its episode, or with the mythology for the card of a cycle */
export function cardText(id: string, part: 'name' | 'text' | 'source'): string {
  const episode = greece.episodes.find(({ cards }) => cards.some((card) => card.id === id));
  return (episode?.text ?? greece.text)(`cards.${id}.${part}`);
}

/** How a card was won, in a few words. An answer is quoted in its own words */
export function howWon({ id, kind }: CardEntry): string {
  if (kind !== 'scenario') return ui(`cards.${kind}.done`);
  for (const { scenes, text } of greece.episodes)
    for (const scene of scenes)
      for (const choice of scene.choices ?? [])
        if ('card' in choice && choice.card === id) return text(`${scene.id}.${choice.id}.choice`);
  throw new Error(`No answer gives this card: ${id}`);
}
