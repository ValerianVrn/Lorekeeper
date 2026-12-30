import { useState } from 'preact/hooks';
import { Icon } from '../../art/icons.tsx';
import { type CardEntry, cardsOf, cardText } from '../../cards.ts';
import { type LoadedEpisode, type Mythology, type Shown, ui } from '../../content.ts';
import { dropRun, winsOf } from '../../game.ts';
import { bestWin } from '../../rules/progress.ts';
import { currentStep } from '../../run.ts';
import { type CycleState, cycleStates, finishedTales, type Tale } from '../../unlocks.ts';
import { KIND_ICONS } from '../collection/CollectionScreen.tsx';
import { useGame } from '../game.tsx';
import { Laurels } from '../Laurels.tsx';
import { MythCard } from '../MythCard.tsx';
import { PosterPage } from '../Poster.tsx';
import { Sheet } from '../Sheet.tsx';
import { LayerButton } from '../Tools.tsx';
import { useTitleFocus } from '../use.ts';
import { Counters } from './Counters.tsx';
import { Shelf } from './Shelf.tsx';

interface Props {
  mythology: Shown;
  content: Mythology;
  at: string | undefined;
  onMove: (cycle: string) => void;
  onBack: () => void;
  onPlay: (episode: LoadedEpisode) => void;
  onCards: () => void;
}

export function CyclesScreen({ mythology, content, at, onMove, onBack, onPlay, onCards }: Props) {
  const { save } = useGame();
  const title = useTitleFocus();
  const poster = mythology.poster ?? '';
  // A cycle with nothing to show is left out: all its tales are hidden sensitive ones
  const states = cycleStates(save, content).filter(({ tales }) => tales.length > 0);
  return (
    <main class="library">
      <header class="poster-top">
        <h1 ref={title} tabIndex={-1} class="hidden">
          {mythology.name}
        </h1>
        <button type="button" class="plain back" onClick={onBack}>
          <Icon name="left" />
          {mythology.name}
        </button>
        <LayerButton layer="settings" />
      </header>
      <Shelf
        label={mythology.name}
        at={at}
        onMove={onMove}
        pages={states.map((state) => ({
          id: state.cycle.id,
          page: (near) => {
            const art = state.cycle.poster ?? poster;
            return state.open ? (
              <PosterPage art={art} near={near}>
                <OpenCycle state={state} content={content} onPlay={onPlay} onCards={onCards} />
              </PosterPage>
            ) : (
              <PosterPage art={art} near={near} kind="shut">
                <ShutCycle state={state} content={content} />
              </PosterPage>
            );
          },
        }))}
      />
    </main>
  );
}

interface CycleProps {
  state: CycleState;
  content: Mythology;
}

function OpenCycle({
  state,
  content,
  onPlay,
  onCards,
}: CycleProps & Pick<Props, 'onPlay' | 'onCards'>) {
  const { cycle, tales, finished } = state;
  const { save, update } = useGame();
  const cards = cardsOf(cycle, content);
  // A tale left in the middle, or the first one still to finish
  const open = tales.filter((tale) => tale.state === 'open');
  const [picked, pick] = useState(
    () =>
      (
        open.find(({ id }) => save.runs[id]) ??
        open.find(({ id }) => !bestWin(winsOf(save, id))) ??
        open[0] ??
        tales[0]
      )?.id,
  );
  const [replacing, replace] = useState<LoadedEpisode>();
  const episode = open.find(({ id }) => id === picked)?.episode;
  const run = episode && save.runs[episode.id]?.run;
  const step = episode && run && currentStep(episode, run);
  const place =
    step?.type === 'scene' ? step.scene.id : step?.type === 'duel' ? step.duel.id : 'ending';
  return (
    <>
      <h2>{content.text(`cycles.${cycle.id}`)}</h2>
      <Counters
        cards={[cards.filter(({ id }) => save.cards.includes(id)).length, cards.length]}
        tales={[finished, tales.length]}
        onCards={onCards}
      />
      <ul class="tales">
        {tales.map((tale) => (
          <li key={tale.id}>
            <TaleTile
              tale={tale}
              content={content}
              cards={cards.filter((card) => card.episode === tale.id)}
              picked={tale.id === picked}
              onPick={() => pick(tale.id)}
            />
          </li>
        ))}
      </ul>
      {episode && <TaleCards cards={cards.filter((card) => card.episode === episode.id)} />}
      {episode && (
        <button type="button" class="button main" onClick={() => onPlay(episode)}>
          {ui(run ? 'cycles.resume' : 'cycles.play')}
          {run && <small>{episode.text(`${place}.title`)}</small>}
        </button>
      )}
      {episode && run && (
        <button type="button" class="button" onClick={() => replace(episode)}>
          {ui('cycles.again')}
        </button>
      )}
      {replacing && (
        <Sheet title={ui('cycles.replace')} onClose={() => replace(undefined)}>
          {(close) => (
            <>
              <p>{ui('cycles.lost')}</p>
              <button type="button" class="button main" onClick={close}>
                {ui('cycles.keep')}
              </button>
              <button
                type="button"
                class="button"
                onClick={() => {
                  update((last) => dropRun(last, replacing.id));
                  onPlay(replacing);
                }}
              >
                {ui('cycles.again')}
              </button>
            </>
          )}
        </Sheet>
      )}
    </>
  );
}

interface TileProps {
  tale: Tale;
  content: Mythology;
  cards: CardEntry[];
  picked: boolean;
  onPick: () => void;
}

function TaleTile({ tale, content, cards, picked, onPick }: TileProps) {
  const { save } = useGame();
  const best = bestWin(winsOf(save, tale.id));
  const name = content.text(`tales.${tale.id}`);
  if (tale.state !== 'open')
    return (
      <div class="tale shut">
        {name}
        {tale.state === 'soon' ? (
          <small>{ui('soon')}</small>
        ) : (
          <span>
            <Icon name="lock" />
            <span class="hidden">{ui('cycles.locked')}</span>
          </span>
        )}
      </div>
    );
  const won = cards.filter(({ id }) => save.cards.includes(id)).length;
  return (
    <button type="button" class="tale" aria-pressed={picked} onClick={onPick}>
      {name}
      {best ? <Laurels difficulty={best} silent /> : <small>{ui('cycles.new')}</small>}
      <span class={won === cards.length ? 'tale-count all' : 'tale-count'}>
        <Icon name="cards" />
        <span class="hidden">{ui('library.cards')}</span> {won}/{cards.length}
        <span class="tale-bar">
          <i style={{ width: `${(100 * won) / cards.length}%` }} />
        </span>
      </span>
    </button>
  );
}

/** Every card of the chosen tale: in colour once won, otherwise grey with how it is won */
function TaleCards({ cards }: { cards: CardEntry[] }) {
  const { save } = useGame();
  return (
    <ul class="tale-cards" aria-label={ui('library.cards')}>
      {cards.map(({ id, kind }) => {
        const won = save.cards.includes(id);
        return (
          <li key={id} class={won ? undefined : 'missing'}>
            <MythCard id={id} missing />
            <span class="hidden">
              {won ? cardText(id, 'name') : `${ui('cards.missing')}, ${ui(`cards.${kind}.short`)}`}
            </span>
            {!won && <Icon name={KIND_ICONS[kind]} />}
          </li>
        );
      })}
    </ul>
  );
}

/** How many tales are finished out of the number needed, on a lock inside the open book */
function ShutCycle({ state, content }: CycleProps) {
  const { save } = useGame();
  const { cycle, tales } = state;
  const needed = cycle.opensAt ?? 0;
  const done = Math.min(needed, finishedTales(save, content));
  return (
    <>
      <div class="shut-book">
        <svg class="shut-drawing" viewBox="0 0 160 116" aria-hidden="true">
          <path
            d="M80 20C58 4 30 2 8 10V100C30 92 58 94 80 110C102 94 130 92 152 100V10C130 2 102 4 80 20Z"
            fill="#0b0705"
            fill-opacity=".55"
            stroke="#fff0d6"
            stroke-width="6"
            stroke-linejoin="round"
          />
          <path
            d="M64 54V42C64 22 96 22 96 42V54"
            fill="none"
            stroke="#ffd35c"
            stroke-width="8"
            stroke-linecap="round"
          />
          <path
            fill-rule="evenodd"
            d="M58 52H102A5 5 0 0 1 107 57V87A5 5 0 0 1 102 92H58A5 5 0 0 1 53 87V57A5 5 0 0 1 58 52ZM80 62A5 5 0 0 0 77 71V80H83V71A5 5 0 0 0 80 62Z"
            fill="#ffd35c"
          />
        </svg>
        <p class="needed">
          <span class="hidden">{ui('cycles.needed')}</span> {done}/{needed}
        </p>
        <span class="needed-bar">
          <i style={{ width: `${(100 * done) / needed}%` }} />
        </span>
      </div>
      <h2>{content.text(`cycles.${cycle.id}`)}</h2>
      {tales.every((tale) => tale.state === 'soon') && <p class="soon">{ui('soon')}</p>}
    </>
  );
}
