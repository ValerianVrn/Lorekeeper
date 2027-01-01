import { Icon } from '../../art/icons.tsx';
import { greece, ui } from '../../content.ts';
import type { TechniqueId } from '../../rules/constants.ts';
import './techniques.css';

/** A small card, at the moment of the tale when a technique is learned. It is used in the next duels */
export function NewTechnique({ id }: { id: TechniqueId }) {
  return (
    <div class="new-technique" role="status">
      <Icon name={id} />
      <p>
        <small>{ui('techniques.new')}</small>
        <b>{greece.text(`techniques.${id}.name`)}</b>
        {greece.text(`techniques.${id}.effect`)}
      </p>
    </div>
  );
}
