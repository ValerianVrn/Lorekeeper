import { OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { greece, ui } from '../../content.ts';
import { canTakeGift, takeGift } from '../../game.ts';
import { play } from '../../sound.ts';
import { useGame } from '../game.tsx';
import './rewards.css';

/** Consumables won by a replay: one to choose among three, now or later in the collection */
export function Gifts() {
  const { save, update } = useGame();
  const kinds = Object.entries(greece.aids).filter(([, { consumable }]) => consumable);
  if (save.gifts === 0) return null;
  const full = kinds.every(([id]) => !canTakeGift(save, id));
  return (
    <section class="gifts" aria-labelledby="gifts-title">
      <h2 id="gifts-title">
        {ui(full ? 'gifts.full' : save.gifts > 1 ? 'gifts.many' : 'gifts.one', {
          count: save.gifts,
        })}
      </h2>
      <ul>
        {kinds.map(([id]) => {
          const Shape = OBJECTS[id as ObjectId];
          return (
            <li key={id}>
              <button
                type="button"
                class="gift"
                disabled={!canTakeGift(save, id)}
                onClick={() => {
                  play('reward');
                  update((last) => takeGift(last, id));
                }}
              >
                <Shape />
                {greece.text(`aids.${id}.name`)}
                <small>{greece.text(`aids.${id}.effect`)}</small>
                <small class="owned">
                  {ui('gifts.owned', { count: save.consumables[id] ?? 0 })}
                </small>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
