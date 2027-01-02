import { Icon } from '../../art/icons.tsx';
import { greece, type Mythology } from '../../content.ts';
import type { WeaponEffect } from '../../rules/constants.ts';

interface Props {
  weapon: string;
  of?: Mythology;
  /** The improvements that work */
  forged?: readonly WeaponEffect[] | undefined;
}

/** What a weapon does as long as it is carried: its traits, an icon and a name each, then what the forge added */
export function Traits({ weapon, of = greece, forged = [] }: Props) {
  const traits = of.weapons[weapon]?.traits ?? [];
  if (traits.length + forged.length === 0) return null;
  return (
    <span class="traits">
      {traits.map((id) => (
        <small key={id}>
          <Icon name={id} />
          <span>{of.text(`traits.${id}.name`)}</span>
        </small>
      ))}
      {forged.length > 0 && (
        <small class="forged">
          {forged.map((id) => (
            <i key={id}>
              <Icon name={id} />
              <span class="hidden">{of.text(`effects.${id}.name`)}</span>
            </i>
          ))}
        </small>
      )}
    </span>
  );
}
