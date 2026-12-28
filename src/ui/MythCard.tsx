import { GreekCard } from '../art/greek/cards.tsx';
import { cardText } from '../cards.ts';

interface Props {
  id: string;
  /** Alone on its screen */
  large?: boolean;
  /** Not won yet: its shape, without its name */
  missing?: boolean;
}

/** A card: its drawing, and its name on the dark band below */
export function MythCard({ id, large, missing }: Props) {
  return (
    <span class={large ? 'myth-card large' : 'myth-card'}>
      <GreekCard id={id} />
      <b>{missing ? '' : cardText(id, 'name')}</b>
    </span>
  );
}
