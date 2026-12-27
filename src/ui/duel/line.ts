import type { Duel } from '../../../content/schema.ts';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
import type { DuelEvent } from '../../rules/duel.ts';
import type { DuelView } from './useDuel.ts';

/** The one line of text of a duel. While a big blow is being prepared, it always shows a hint */
export function duelLine(episode: LoadedEpisode, duel: Duel, view: DuelView): string {
  const { state, event, choosing } = view;
  const { turns, winner, opponent } = state;
  const variant = (key: string, after = 0) => {
    const lines = episode.text.all(`${duel.id}.${key}`);
    return lines[(turns + after) % lines.length] ?? '';
  };

  if (winner === 'hero') return episode.text(`${duel.id}.victory`);
  const landing = event?.type === 'blow' && event.from === 'opponent';
  if (opponent.preparing && !landing) {
    return opponent.secondCharge ? variant('again') : `${variant('hints')} ${variant('hints', 1)}`;
  }
  if (event) return eventLine(episode, duel, event);
  // Before the first turn, or when it comes
  return choosing || turns === 0 ? variant('calm') : '';
}

function eventLine(episode: LoadedEpisode, duel: Duel, event: DuelEvent): string {
  switch (event.type) {
    case 'blow':
      if (event.from === 'opponent')
        return episode.text(`${duel.id}.${event.kind}${event.softened ? '-softened' : ''}`);
      return event.kind === 'ability'
        ? greece.text(`heroes.${episode.hero}.ability-used`)
        : ui('duel.attack.done');
    case 'trick':
      return ui('duel.trick.done');
    case 'protect':
      return event.who === 'hero' ? ui('duel.protect.done') : episode.text(`${duel.id}.protect`);
    case 'aid':
      return greece.text(`aids.${event.id}.used`);
    case 'prepare':
      return '';
    case 'end':
      return ui('duel.fallen');
  }
}
