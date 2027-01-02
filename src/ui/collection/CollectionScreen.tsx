import { useState } from 'preact/hooks';
import { Icon } from '../../art/icons.tsx';
import { allCards, type CardEntry, cardsOf } from '../../cards.ts';
import { type Mythology, ui } from '../../content.ts';
import { ownedWeapons, worldOf } from '../../game.ts';
import { CARD_KINDS } from '../../rules/constants.ts';
import { allTales, finishedTales } from '../../unlocks.ts';
import { useGame } from '../game.tsx';
import { Counter } from '../library/Counters.tsx';
import { KIND_ICONS, MythCard } from '../MythCard.tsx';
import { useTitleFocus } from '../use.ts';
import { CardScreen } from './CardScreen.tsx';
import { ItemsPage } from './ItemsPage.tsx';
import './collection.css';

interface Props {
  /** Where the way back leads */
  back: string;
  content: Mythology;
  /** The cycle to open first */
  cycle: string | undefined;
  onBack: () => void;
}

export function CollectionScreen({ back, content, cycle, onBack }: Props) {
  const { save } = useGame();
  const [tab, setTab] = useState<'cards' | 'items'>('cards');
  const [reading, read] = useState<CardEntry>();
  /** Cycles without a tale made yet have no card to show */
  const cycles = content.cycles.filter((each) => cardsOf(each, content).length > 0);
  const [at, setAt] = useState(() =>
    Math.max(
      0,
      cycles.findIndex(({ id }) => id === cycle),
    ),
  );
  const title = useTitleFocus();
  if (reading)
    return (
      <CardScreen
        card={reading}
        back={ui('collection.back-to-cards')}
        onBack={() => read(undefined)}
      />
    );

  const cards = allCards(content);
  const owned = cards.filter(({ id }) => save.cards.includes(id)).length;
  // Weapons are shown with the items, and count with them
  const items = [...ownedWeapons(save, content), ...worldOf(save, content).items];
  const allItems = { ...content.weapons, ...content.items };
  const counts = {
    cards: `${owned}/${cards.length}`,
    items: `${items.length}/${Object.keys(allItems).length}`,
  };
  const shown = cycles[at];
  return (
    <main class="column collection">
      <header class="bar">
        <h1 ref={title} tabIndex={-1}>
          {ui('collection.title')}
        </h1>
        <Counter
          icon="book"
          of={[finishedTales(save, content), allTales(content)]}
          name={ui('library.tales')}
        />
        <button type="button" class="plain back" onClick={onBack}>
          <Icon name="left" />
          {back}
        </button>
      </header>
      <nav class="tabs">
        {(['cards', 'items'] as const).map((each) => (
          <button
            key={each}
            type="button"
            aria-current={each === tab ? 'page' : undefined}
            onClick={() => setTab(each)}
          >
            {ui(`collection.${each}`)} {counts[each]}
          </button>
        ))}
      </nav>
      {tab === 'items' && <ItemsPage content={content} />}
      {tab === 'cards' && shown && (
        <CardsPage
          key={shown.id}
          name={content.text(`cycles.${shown.id}`)}
          cards={cardsOf(shown, content)}
          onRead={read}
          before={cycles[at - 1] && (() => setAt(at - 1))}
          after={cycles[at + 1] && (() => setAt(at + 1))}
        />
      )}
    </main>
  );
}

interface CardsProps {
  name: string;
  cards: CardEntry[];
  onRead: (card: CardEntry) => void;
  /** To the other cycles, when there are any */
  before: (() => void) | undefined;
  after: (() => void) | undefined;
}

function CardsPage({ name, cards, onRead, before, after }: CardsProps) {
  const { save } = useGame();
  /** The kind of the missing card that was tapped */
  const [asked, ask] = useState<CardEntry>();
  const has = ({ id }: CardEntry) => save.cards.includes(id);
  const count = (list: CardEntry[]) => `${list.filter(has).length}/${list.length}`;
  return (
    <div class="talk">
      <div class="cycle-name">
        {before && <Turn icon="left" label={ui('library.before')} onTurn={before} />}
        <h2>
          {name} <small>{count(cards)}</small>
        </h2>
        {after && <Turn icon="right" label={ui('library.after')} onTurn={after} />}
      </div>
      <div class="kinds">
        {CARD_KINDS.map((kind) => {
          const list = cards.filter((card) => card.kind === kind);
          if (list.length === 0) return null;
          return (
            <section key={kind} class={list.length > 2 ? 'kind' : 'kind short'}>
              <h3>
                <Icon name={KIND_ICONS[kind]} />
                {ui(`cards.${kind}.short`)} <small>{count(list)}</small>
              </h3>
              <ul class="cards">
                {list.map((card) => (
                  <li key={card.id}>
                    {has(card) ? (
                      <button type="button" class="card" onClick={() => onRead(card)}>
                        <MythCard id={card.id} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        class="card missing"
                        aria-pressed={asked?.id === card.id}
                        onClick={() => ask(card)}
                      >
                        <MythCard id={card.id} missing />
                        <span class="hidden">{ui('cards.missing')}</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <div class="asked" role="status">
        {asked && (
          <p>
            <Icon name={KIND_ICONS[asked.kind]} />
            <span>
              <b class="asked-kind">{ui(`cards.${asked.kind}.name`)}</b>
              {ui(`cards.${asked.kind}.how`)}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

const Turn = (props: { icon: 'left' | 'right'; label: string; onTurn: () => void }) => (
  <button type="button" class="tool" aria-label={props.label} onClick={props.onTurn}>
    <Icon name={props.icon} />
  </button>
);
