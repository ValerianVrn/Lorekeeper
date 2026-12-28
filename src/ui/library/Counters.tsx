import { Icon } from '../../art/icons.tsx';
import { ui } from '../../content.ts';

interface Props {
  cards: [number, number];
  /** The open book always means finished tales */
  tales: [number, number];
}

export function Counters({ cards, tales }: Props) {
  return (
    <p class="counters">
      {/* A cycle with no tale made yet has no card yet */}
      {cards[1] > 0 && <Counter icon="cards" of={cards} name={ui('library.cards')} />}
      <Counter icon="book" of={tales} name={ui('library.tales')} />
    </p>
  );
}

function Counter(props: { icon: 'cards' | 'book'; of: [number, number]; name: string }) {
  const [count, total] = props.of;
  return (
    <span class="counter">
      <Icon name={props.icon} />
      <span class="hidden">{props.name}</span> {count}/{total}
    </span>
  );
}
