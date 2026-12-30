import { useState } from 'preact/hooks';
import { OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { greece, ui } from '../../content.ts';
import { canTakeGift, takeGift } from '../../game.ts';
import type { Save } from '../../save/save.ts';
import { useGame } from '../game.tsx';
import './rewards.css';

const kinds = Object.keys(greece.aids).filter((id) => greece.aids[id]?.consumable);

/** Something was won, and at least one can still be taken */
export const mustChoose = (save: Save) => kinds.some((id) => canTakeGift(save, id));

interface Props {
  chosen: string | undefined;
  onChoose: (id: string) => void;
}

/** A consumable won by a replay. All of them stay in sight, and nothing is taken yet */
export function Gifts({ chosen, onChoose }: Props) {
  const { save } = useGame();
  return (
    <section class="gifts" aria-labelledby="gifts-title">
      <h2 id="gifts-title">{ui(mustChoose(save) ? 'gifts.title' : 'gifts.full')}</h2>
      <ul class={chosen ? 'chosen' : undefined}>
        {kinds.map((id) => {
          const Shape = OBJECTS[id as ObjectId];
          return (
            <li key={id}>
              <button
                type="button"
                class="gift"
                aria-pressed={id === chosen}
                disabled={!canTakeGift(save, id)}
                onClick={() => onChoose(id)}
              >
                <Shape />
                {greece.text(`aids.${id}.name`)}
                <small>{greece.text(`aids.${id}.effect`)}</small>
                <b class="owned">×{(save.consumables[id] ?? 0) + (id === chosen ? 1 : 0)}</b>
                <svg class="tick" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 13L10 18L19 7" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Those that were not chosen after their tale wait in the collection */
export function LeftGifts() {
  const { save, update } = useGame();
  const [chosen, choose] = useState<string>();
  if (save.gifts === 0) return null;
  return (
    <>
      <Gifts chosen={chosen} onChoose={choose} />
      {chosen && (
        <button
          type="button"
          class="button main"
          onClick={() => {
            update((last) => takeGift(last, chosen));
            choose(undefined);
          }}
        >
          {ui('setup.take')}
        </button>
      )}
    </>
  );
}
