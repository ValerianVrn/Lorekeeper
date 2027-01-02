import { useEffect, useState } from 'preact/hooks';
import { Icon, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import type { Preparation } from '../../battle.ts';
import { greece, ui } from '../../content.ts';
import { carriedWeapon, carry, ownedWeapons, seeWeapons, worldOf } from '../../game.ts';
import { useGame } from '../game.tsx';
import { Sheet } from '../Sheet.tsx';
import { Traits } from './Traits.tsx';
import './weapons.css';

interface Props {
  /** By weapon, what the forge added: a run keeps what it began with */
  forged: Preparation['forged'];
  /** After another one was taken */
  onChange?: () => void;
  onClose: () => void;
}

/** One is always carried: a tap on another takes it, and closes the sheet */
export function WeaponSheet({ forged = {}, onChange, onClose }: Props) {
  const { save, update } = useGame();
  const owned = ownedWeapons(save, greece);
  const carried = carriedWeapon(save, greece);
  /** Said as long as the sheet is open, and no more */
  const [fresh] = useState(worldOf(save, greece).newWeapons);
  useEffect(() => update((last) => seeWeapons(last, greece)), []);
  return (
    <Sheet title={ui('weapons.choose')} closable onClose={onClose}>
      {(close) =>
        Object.entries(greece.weapons).map(([id, { tale }]) => {
          const Shape = OBJECTS[id as ObjectId];
          const name = <b>{greece.text(`weapons.${id}.name`)}</b>;
          if (!owned.includes(id))
            return (
              <p key={id} class="weapon-line locked">
                <Shape />
                <span>
                  {name}
                  <small>
                    <Icon name="lock" />
                    {greece.text(`tales.${tale}`)}
                  </small>
                </span>
              </p>
            );
          return (
            <button
              key={id}
              type="button"
              class="weapon-line"
              aria-pressed={id === carried}
              onClick={() => {
                if (id !== carried) {
                  update((last) => carry(last, greece, id));
                  onChange?.();
                }
                close();
              }}
            >
              <Shape />
              <span>
                {name}
                <Traits weapon={id} forged={forged[id]} />
              </span>
              {fresh.includes(id) && <em class="new">{ui('cycles.new')}</em>}
            </button>
          );
        })
      }
    </Sheet>
  );
}
