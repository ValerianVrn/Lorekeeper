import { useRef } from 'preact/hooks';
import { POSTERS } from '../../art/registry.tsx';
import { EmblemPoster } from '../../art/shared/emblems.tsx';
import { mythologies, type Shown, ui } from '../../content.ts';
import { worldOf } from '../../game.ts';
import { useGame } from '../game.tsx';
import { PosterPage } from '../Poster.tsx';
import { passBy } from '../pass.ts';
import { FullScreenButton, LayerButton } from '../Tools.tsx';
import { useTitleFocus } from '../use.ts';
import { Shelf } from './Shelf.tsx';

interface Props {
  at: string | undefined;
  onMove: (id: string) => void;
  onEnter: (id: string) => void;
}

export function MythologiesScreen({ at, onMove, onEnter }: Props) {
  const { save } = useGame();
  const title = useTitleFocus();
  const here = mythologies.find(({ id }) => id === at) ?? mythologies[0];
  const page = useRef<HTMLElement>(null);
  /** The poster has its movement, then the place opens */
  const enter = ({ id, poster = '' }: Shown) => {
    const move = POSTERS[poster]?.enter;
    if (page.current && move) passBy(page.current, move, () => onEnter(id));
    else onEnter(id);
  };
  return (
    <main class="library" ref={page}>
      <header class="poster-top" data-fades>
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
          page: (near, here) => (
            <Page mythology={mythology} near={near} here={here} onEnter={() => enter(mythology)} />
          ),
        }))}
      />
    </main>
  );
}

function Page(props: { mythology: Shown; near: boolean; here: boolean; onEnter: () => void }) {
  const { name, emblem, colour, poster, content } = props.mythology;
  const art = poster ?? {
    Drawing: () => <EmblemPoster emblem={emblem} colour={colour} />,
    phone: '-196 -300 392 740',
    wide: '-620 -270 960 540',
  };
  return (
    <PosterPage art={art} near={props.near} stage={props.here ? 'here' : 'beside'}>
      <h2>{name}</h2>
      {content ? (
        <button type="button" class="button main" onClick={props.onEnter}>
          {ui('library.enter')}
        </button>
      ) : (
        <p class="soon">{ui('soon')}</p>
      )}
    </PosterPage>
  );
}
