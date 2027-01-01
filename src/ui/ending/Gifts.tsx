import { useState } from 'preact/hooks';
import { OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { greece, ui } from '../../content.ts';
import { canTakeGift, takeGift, worldOf } from '../../game.ts';
import { MOST_OWNED } from '../../rules/constants.ts';
import type { World } from '../../save/save.ts';
import { thousands } from '../../texts.ts';
import { useGame } from '../game.tsx';
import './rewards.css';

const kinds = Object.keys(greece.aids).filter((id) => greece.aids[id]?.consumable);

/** Something was won, and at least one can still be taken */
export const mustChoose = (world: World) => kinds.some((id) => canTakeGift(world, id));

/** How many of one kind are owned. A full one says so, as a share of the most that can be */
export const ownedText = (count: number) =>
  count >= MOST_OWNED ? `${count}/${MOST_OWNED}` : `×${count}`;

/** « Un consommable… », or « 12 consommables… » */
const keptText = (count: number, where: 'later' | 'here') =>
  ui(`gifts.${where}${count === 1 ? '-one' : ''}`, { count: thousands(count) });

/** How many can still be taken, all kinds together */
export const roomLeft = (world: World) =>
  kinds.reduce(
    (room, id) => room + MOST_OWNED - Math.min(MOST_OWNED, world.consumables[id] ?? 0),
    0,
  );

interface Props {
  chosen: string | undefined;
  onChoose: (id: string) => void;
  /** In the collection, where those kept for later wait */
  here?: boolean;
}

/** A consumable won by a replay. All of them stay in sight, and nothing is taken yet */
export function Gifts({ chosen, onChoose, here = false }: Props) {
  const world = worldOf(useGame().save, greece);
  const open = mustChoose(world);
  /** After a tale, one is chosen now, and only the others wait */
  const kept = open && !here ? world.gifts - 1 : world.gifts;
  return (
    <section class="gifts" aria-labelledby="gifts-title">
      <h2 id="gifts-title">{ui(open ? 'gifts.title' : 'gifts.full')}</h2>
      <ul class={chosen ? 'chosen' : undefined}>
        {kinds.map((id) => {
          const Shape = OBJECTS[id as ObjectId];
          return (
            <li key={id}>
              <button
                type="button"
                class="gift"
                aria-pressed={id === chosen}
                disabled={!canTakeGift(world, id)}
                onClick={() => onChoose(id)}
              >
                <Shape />
                {greece.text(`aids.${id}.name`)}
                <small>{greece.text(`aids.${id}.effect`)}</small>
                <b class="owned">
                  {ownedText((world.consumables[id] ?? 0) + (id === chosen ? 1 : 0))}
                </b>
                <svg class="tick" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 13L10 18L19 7" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>
      {kept > 0 && <p class="kept">{keptText(kept, here ? 'here' : 'later')}</p>}
    </section>
  );
}

interface SeveralProps {
  /** One place for each */
  places: number;
  chosen: readonly string[];
  onChange: (chosen: string[]) => void;
}

/** The consumables of a story episode: a tap takes one, the same kind again if wanted, and a tap on its circle gives it back */
export function SeveralGifts({ places, chosen, onChange }: SeveralProps) {
  const world = worldOf(useGame().save, greece);
  const taken = (id: string) => chosen.filter((each) => each === id).length;
  const owned = (id: string) => (world.consumables[id] ?? 0) + taken(id);
  const room = Math.min(places, roomLeft(world));
  /** What no place of the reserves can hold waits for later, with those of earlier tales */
  const kept = world.gifts - room;
  return (
    <section class="gifts several" aria-labelledby="gifts-title">
      <h2 id="gifts-title">
        {room === 0
          ? ui('gifts.full')
          : ui(room === 1 ? 'gifts.title' : 'gifts.several', { count: room })}
      </h2>
      {room > 0 && (
        <ul class="places">
          {Array.from({ length: room }, (_, place) => {
            const id = chosen[place];
            const Shape = id && OBJECTS[id as ObjectId];
            return (
              <li key={place}>
                <button
                  type="button"
                  disabled={!id}
                  aria-label={
                    id
                      ? ui('gifts.give-back', { name: greece.text(`aids.${id}.name`) })
                      : ui('gifts.free')
                  }
                  onClick={() => onChange(chosen.filter((_, index) => index !== place))}
                >
                  {Shape && <Shape />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <ul>
        {kinds.map((id) => {
          const Shape = OBJECTS[id as ObjectId];
          return (
            <li key={id}>
              <button
                type="button"
                class={taken(id) ? 'gift taken' : 'gift'}
                disabled={chosen.length >= room || owned(id) >= MOST_OWNED}
                onClick={() => onChange([...chosen, id])}
              >
                <Shape />
                {greece.text(`aids.${id}.name`)}
                <small>{greece.text(`aids.${id}.effect`)}</small>
                <b class="owned">{ownedText(owned(id))}</b>
              </button>
            </li>
          );
        })}
      </ul>
      {kept > 0 && <p class="kept">{keptText(kept, 'later')}</p>}
    </section>
  );
}

/** Those that were not chosen after their tale wait in the collection */
export function LeftGifts() {
  const { save, update } = useGame();
  const [chosen, choose] = useState<string>();
  if (worldOf(save, greece).gifts === 0) return null;
  return (
    <>
      <Gifts chosen={chosen} onChoose={choose} here />
      {chosen && (
        <button
          type="button"
          class="button main"
          onClick={() => {
            update((last) => takeGift(last, greece, chosen));
            choose(undefined);
          }}
        >
          {ui('setup.take')}
        </button>
      )}
    </>
  );
}
