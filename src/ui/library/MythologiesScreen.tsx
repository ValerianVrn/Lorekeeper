import { EmblemPoster } from '../../art/shared/emblems.tsx';
import { allCards } from '../../cards.ts';
import { mythologies, type Shown, ui } from '../../content.ts';
import { hasMap, worldOf } from '../../game.ts';
import { allTales, finishedTales } from '../../unlocks.ts';
import { useGame } from '../game.tsx';
import { PosterPage } from '../Poster.tsx';
import { MapButton } from '../stars/MapButton.tsx';
import { CollectionButton, FullScreenButton, LayerButton } from '../Tools.tsx';
import { useTitleFocus } from '../use.ts';
import { Counters } from './Counters.tsx';
import { Shelf } from './Shelf.tsx';

interface Props {
  at: string | undefined;
  onMove: (id: string) => void;
  onEnter: (id: string) => void;
  onCards: (id: string) => void;
  onMap: (id: string) => void;
}

export function MythologiesScreen({ at, onMove, onEnter, onCards, onMap }: Props) {
  const { save } = useGame();
  const title = useTitleFocus();
  /** The collection of the mythology on the screen, or of the first one that is made */
  const made = mythologies.filter(({ content }) => content);
  const here = mythologies.find(({ id }) => id === at) ?? mythologies[0];
  const collection = made.find(({ id }) => id === at) ?? made[0];
  return (
    <main class="library">
      <header class="poster-top">
        <h1 ref={title} tabIndex={-1} class="hidden">
          {ui('library.mythologies')}
        </h1>
        {/* Each mythology has its own level */}
        {here?.content ? (
          <span>
            {ui('level')} {worldOf(save, here.content).level}
          </span>
        ) : (
          <span />
        )}
        <span class="bar-end">
          {collection && <CollectionButton onOpen={() => onCards(collection.id)} />}
          <FullScreenButton />
          <LayerButton layer="settings" />
        </span>
      </header>
      <Shelf
        label={ui('library.mythologies')}
        at={at}
        onMove={onMove}
        pages={mythologies.map((mythology) => ({
          id: mythology.id,
          page: (near) => (
            <Page
              mythology={mythology}
              near={near}
              onEnter={() => onEnter(mythology.id)}
              onCards={() => onCards(mythology.id)}
              onMap={() => onMap(mythology.id)}
            />
          ),
        }))}
      />
    </main>
  );
}

function Page(props: {
  mythology: Shown;
  near: boolean;
  onEnter: () => void;
  onCards: () => void;
  onMap: () => void;
}) {
  const { save } = useGame();
  const { name, emblem, colour, poster, content } = props.mythology;
  const art = poster ?? {
    Drawing: () => <EmblemPoster emblem={emblem} colour={colour} />,
    phone: '-196 -300 392 740',
    wide: '-620 -270 960 540',
  };
  const cards = content ? allCards(content) : [];
  return (
    <PosterPage art={art} near={props.near}>
      <h2>{name}</h2>
      {content ? (
        <>
          <Counters
            cards={[cards.filter(({ id }) => save.cards.includes(id)).length, cards.length]}
            tales={[finishedTales(save, content), allTales(content)]}
            onCards={props.onCards}
          />
          {hasMap(save, content) && <MapButton mythology={content} onOpen={props.onMap} />}
          <button type="button" class="button main" onClick={props.onEnter}>
            {ui('library.enter')}
          </button>
        </>
      ) : (
        <p class="soon">{ui('soon')}</p>
      )}
    </PosterPage>
  );
}
