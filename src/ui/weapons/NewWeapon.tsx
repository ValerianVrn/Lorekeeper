import { OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { greece, ui } from '../../content.ts';
import { Traits } from './Traits.tsx';
import './weapons.css';

/** Just won, with the rewards of its tale */
export function NewWeapon({ id }: { id: string }) {
  const Shape = OBJECTS[id as ObjectId];
  return (
    <div class="new-weapon" role="status">
      <span class="weapon-round">
        <Shape />
      </span>
      <p>
        <small>{ui('weapons.new')}</small>
        <b>{greece.text(`weapons.${id}.name`)}</b>
        <Traits weapon={id} />
      </p>
    </div>
  );
}
