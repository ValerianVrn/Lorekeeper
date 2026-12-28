import { Icon } from '../../art/icons.tsx';
import { type CardEntry, cardText } from '../../cards.ts';
import { ui } from '../../content.ts';
import { MythCard } from '../MythCard.tsx';
import { useTitleFocus } from '../use.ts';
import './collection.css';

interface Props {
  card: CardEntry;
  /** Where the button leads */
  back: string;
  onBack: () => void;
}

/** One card: its drawing, how it was won, the facts and where they come from */
export function CardScreen({ card, back, onBack }: Props) {
  const title = useTitleFocus();
  return (
    <main class="column card-page">
      <header class="bar">
        <h1 ref={title} tabIndex={-1}>
          {ui(`cards.${card.kind}.name`)}
        </h1>
        <button type="button" class="tool" disabled aria-label={ui('cards.report')}>
          <Icon name="flag" />
        </button>
      </header>
      <div class="talk">
        <MythCard id={card.id} large />
        <div class="facts">
          <p class="muted">{ui(`cards.${card.kind}.won`)}</p>
          <p>{cardText(card.id, 'text')}</p>
          <p class="source">{ui('cards.source', { source: cardText(card.id, 'source') })}</p>
        </div>
        <div class="choices">
          <button type="button" class="button main" onClick={onBack}>
            {back}
          </button>
        </div>
      </div>
    </main>
  );
}
