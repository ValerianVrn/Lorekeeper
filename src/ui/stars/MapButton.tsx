import { StarGem } from '../../art/icons.tsx';
import { type Mythology, ui } from '../../content.ts';
import { openConstellations, starsWaiting, worldOf } from '../../game.ts';
import { litIn } from '../../rules/stars.ts';
import { useGame } from '../game.tsx';
import { LittleConstellation } from './Little.tsx';
import './stars.css';

export const waitingText = (count: number) =>
  count === 0
    ? ui('stars.waiting-none')
    : ui(count === 1 ? 'stars.waiting-one' : 'stars.waiting', { count });

/** The constellation being lit, or the one that could be next */
export function current(
  save: Parameters<typeof openConstellations>[0] & Parameters<typeof worldOf>[0],
  mythology: Mythology,
) {
  const open = openConstellations(save, mythology);
  const { stars } = worldOf(save, mythology);
  const left = open.filter((each) => litIn(stars, each).length < each.stars.length);
  return left.find((each) => litIn(stars, each).length > 0) ?? left.at(-1) ?? open.at(-1);
}

/** To the map, with the stars that wait. It shines until the map has been opened once */
export function MapButton({ mythology, onOpen }: { mythology: Mythology; onOpen: () => void }) {
  const { save } = useGame();
  const { stars, mapSeen } = worldOf(save, mythology);
  const waiting = starsWaiting(save, mythology);
  const shown = current(save, mythology);
  return (
    <button type="button" class={mapSeen ? 'map-button' : 'map-button fresh'} onClick={onOpen}>
      <b>{mythology.text('map')}</b>
      {shown && <LittleConstellation of={shown} lit={litIn(stars, shown)} />}
      {waiting > 0 && (
        <span class="stars-waiting">
          <span aria-hidden="true">{waiting}</span>
          <StarGem />
          <span class="hidden">{waitingText(waiting)}</span>
        </span>
      )}
    </button>
  );
}
