import { GreekCard } from '../art/greek/cards.tsx';
import { cardText } from '../cards.ts';

/** A won card: its drawing, and its name on the dark band below */
export function MythCard({ id }: { id: string }) {
  return (
    <span class="myth-card">
      <GreekCard id={id} />
      <b>{cardText(id, 'name')}</b>
    </span>
  );
}
