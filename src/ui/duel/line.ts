import type { Duel } from '../../../content/schema.ts';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
import type { TechniqueId } from '../../rules/constants.ts';
import type { DuelEvent } from '../../rules/duel.ts';
import type { DuelView } from './useDuel.ts';

/** What the opponent's body does while a big blow is being prepared. Always shown then, and only then */
export function duelHint(episode: LoadedEpisode, duel: Duel, view: DuelView): string | undefined {
  const { event } = view;
  const { turns, opponent, winner } = view.state;
  const landing = event?.type === 'blow' && event.from === 'opponent';
  if (!opponent.preparing || landing || winner) return undefined;
  const lines = episode.text.all(`${duel.id}.${opponent.secondCharge ? 'again' : 'hints'}`);
  return lines[turns % lines.length];
}

/** What has just happened, for a screen reader: the picture shows it to the others */
export function duelLine(episode: LoadedEpisode, duel: Duel, { event }: DuelView): string {
  return event ? eventLine(episode, duel, event) : '';
}

/** What a technique did, or why it did nothing */
export const techniqueLine = ({ opponent }: Duel, id: TechniqueId, failed = false) =>
  greece.text(failed ? `opponents.${opponent}.fails` : `techniques.${id}.used`);

function eventLine(episode: LoadedEpisode, duel: Duel, event: DuelEvent): string {
  switch (event.type) {
    case 'blow':
      if (event.from === 'opponent') {
        const line = episode.text(`${duel.id}.${event.kind}${event.softened ? '-softened' : ''}`);
        return event.pushed ? `${line} ${ui('duel.pushed')}` : line;
      }
      if (event.technique) return techniqueLine(duel, event.technique, event.failed);
      if (event.kind === 'ability') return greece.text(`heroes.${episode.hero}.ability-used`);
      if (event.broke) return ui('duel.attack.broke');
      return ui(duel.goal === 'reach' ? 'duel.advance.done' : 'duel.attack.done');
    case 'trick':
      return ui('duel.trick.done');
    case 'poise':
      return greece.text(`heroes.${episode.hero}.ability-used`);
    case 'dodge':
      return ui('duel.dodged');
    case 'protect':
      return event.who === 'hero' ? ui('duel.protect.done') : episode.text(`${duel.id}.protect`);
    case 'aid':
      return greece.text(`aids.${event.id}.used`);
    case 'song':
      return techniqueLine(duel, 'song', event.failed);
    case 'prepare':
      return '';
    case 'end':
      return ui('duel.fallen');
  }
}
