import { GreekCard } from '../art/greek/cards.tsx';
import type { IconName } from '../art/icons.tsx';
import { cardText } from '../cards.ts';
import type { CardKind } from '../rules/constants.ts';

/** What wins each kind of card */
export const KIND_ICONS: Record<CardKind, IconName> = {
  story: 'book',
  scenario: 'path',
  medium: 'cup',
  hard: 'cup',
  cycle: 'crown',
};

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
