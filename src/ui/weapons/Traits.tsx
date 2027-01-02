import { Icon } from '../../art/icons.tsx';
import { greece, type Mythology } from '../../content.ts';

/** What a weapon does as long as it is carried, an icon and its name each. Nothing for an ordinary one */
export function Traits({ weapon, of = greece }: { weapon: string; of?: Mythology }) {
  const traits = of.weapons[weapon]?.traits ?? [];
  if (traits.length === 0) return null;
  return (
    <span class="traits">
      {traits.map((id) => (
        <small key={id}>
          <Icon name={id} />
          <span>{of.text(`traits.${id}.name`)}</span>
        </small>
      ))}
    </span>
  );
}
