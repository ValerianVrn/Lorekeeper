import { GreekCard } from '../art/greek/cards.tsx';
import { cardText } from '../cards.ts';

interface Props {
  id: string;
  /** Alone on its screen */
  large?: boolean;
  /** Not won yet: its shape, without its name */
  missing?: boolean;
  /** Too small to read: its name is beside it, and the card has none */
  bare?: boolean;
}

/** A card: its drawing, and its name on the dark band below */
export function MythCard({ id, large, missing, bare }: Props) {
  return (
    <span class={large ? 'myth-card large' : 'myth-card'}>
      <GreekCard id={id} />
      {!bare && <b>{missing ? '' : cardText(id, 'name')}</b>}
    </span>
  );
}
