import { useState } from 'preact/hooks';
import { Icon } from '../../art/icons.tsx';
import { type CardEntry, cardsOf, cardText, howWon } from '../../cards.ts';
import {
  greece,
  type LoadedBattle,
  type LoadedEpisode,
  type Mythology,
  type Shown,
  ui,
} from '../../content.ts';
import { dropRun, lastLeft, levelOf, storyOf, suggestedDifficulty, winsOf } from '../../game.ts';
import { CLUES } from '../../rules/constants.ts';
import { bestWin } from '../../rules/progress.ts';
import {
  type CycleState,
  cycleStates,
  finishedTales,
  isFinished,
  type Tale,
} from '../../unlocks.ts';
import { CardScreen } from '../collection/CardScreen.tsx';
import { useGame } from '../game.tsx';
import { Laurels } from '../Laurels.tsx';
import { KIND_ICONS, MythCard } from '../MythCard.tsx';
import { PosterPage } from '../Poster.tsx';
import { Sheet } from '../Sheet.tsx';
import { CollectionButton, LayerButton } from '../Tools.tsx';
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
  /** A won card, read from the list of its tale */
  const [reading, read] = useState<CardEntry>();
  /** The tale chosen in each cycle, kept while a card is read */
  const [picks, setPicks] = useState<Record<string, string>>({});
  if (reading)
    return (
      <CardScreen card={reading} back={ui('collection.back')} onBack={() => read(undefined)} />
    );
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
        <span class="bar-end">
          <CollectionButton onOpen={onCards} />
          <LayerButton layer="settings" />
        </span>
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
                <OpenCycle
                  state={state}
                  content={content}
                  onPlay={onPlay}
                  onCards={onCards}
                  onRead={read}
                  picked={picks[state.cycle.id]}
                  onPick={(tale) => setPicks({ ...picks, [state.cycle.id]: tale })}
                />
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

interface OpenProps extends CycleProps, Pick<Props, 'onPlay' | 'onCards'> {
  picked: string | undefined;
  onPick: (tale: string) => void;
  onRead: (card: CardEntry) => void;
}

function OpenCycle(props: OpenProps) {
  const { state, content, picked: chosen, onPick, onPlay, onCards, onRead } = props;
  const { cycle, tales, finished } = state;
  const { save, update } = useGame();
  const cards = cardsOf(cycle, content);
  // The tale left last, or the first one still to finish
  const open = tales.filter((tale) => tale.state === 'open');
  const picked =
    chosen ??
    (
      lastLeft(save, { ...content, cycles: [cycle] })?.episode ??
      open.find(({ id }) => !isFinished(save, id)) ??
      open[0] ??
      tales[0]
    )?.id;
  const [replacing, replace] = useState<LoadedEpisode>();
  const episode = open.find(({ id }) => id === picked)?.episode;
  const run = episode && save.runs[episode.id];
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
              onPick={() => onPick(tale.id)}
            />
          </li>
        ))}
      </ul>
      {episode && (
        <TaleCards cards={cards.filter((card) => card.episode === episode.id)} onRead={onRead} />
      )}
      {episode && (
        <button type="button" class="button main" onClick={() => onPlay(episode)}>
          {ui(run ? 'cycles.resume' : 'cycles.play')}
          {episode.kind === 'battle' && <NextLevel episode={episode} />}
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

/** The difficulty that « Jouer » proposes, or the one of the run that was left, and its level */
function NextLevel({ episode }: { episode: LoadedBattle }) {
  const { save } = useGame();
  const run = save.runs[episode.id];
  const difficulty = run?.preparation?.difficulty ?? suggestedDifficulty(save, greece, episode);
  const level = run?.level ?? levelOf(save, greece, episode.id, difficulty);
  return (
    <>
      <Laurels difficulty={difficulty} silent />
      <span class="next-level">{ui('cycles.level', { level })}</span>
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
      <Best tale={tale} />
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

/** Laurels of the best difficulty, or the clues noticed in a story episode */
function Best({ tale }: { tale: Tale }) {
  const { save } = useGame();
  if (!isFinished(save, tale.id)) return <small>{ui('cycles.new')}</small>;
  const best = bestWin(winsOf(save, tale.id));
  if (best) return <Laurels difficulty={best} silent />;
  return (
    <span class="tale-clues">
      <Icon name="eye" />
      <span class="hidden">{ui('library.clues')}</span> {storyOf(save, tale.id).clues.length}/
      {CLUES}
    </span>
  );
}

/** Every card of the chosen tale, large enough for a thumb: in colour once won, otherwise grey */
function TaleCards({ cards, onRead }: { cards: CardEntry[]; onRead: (card: CardEntry) => void }) {
  const { save } = useGame();
  const [asked, ask] = useState<CardEntry>();
  const has = ({ id }: CardEntry) => save.cards.includes(id);
  return (
    <>
      <ul class="tale-cards" aria-label={ui('library.cards')}>
        {cards.map((card) => (
          <li key={card.id} class={has(card) ? undefined : 'missing'}>
            <button type="button" aria-haspopup="dialog" onClick={() => ask(card)}>
              <MythCard id={card.id} bare />
              <span class="hidden">
                {has(card)
                  ? cardText(card.id, 'name')
                  : `${ui('cards.missing')}, ${ui(`cards.${card.kind}.short`)}`}
              </span>
              {!has(card) && (
                <span class="kind-badge">
                  <Icon name={KIND_ICONS[card.kind]} />
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      {asked && (
        <Sheet
          class={has(asked) ? 'card-sheet' : 'card-sheet missing'}
          title={has(asked) ? cardText(asked.id, 'name') : ui('cards.missing')}
          // Its name is read on the card
          quiet={has(asked)}
          onClose={() => ask(undefined)}
        >
          {(close) => (
            <>
              <MythCard id={asked.id} bare={!has(asked)} large />
              <p class="how">
                <Icon name={KIND_ICONS[asked.kind]} />
                {has(asked) ? howWon(asked) : ui(`cards.${asked.kind}.how`)}
              </p>
              {has(asked) && (
                <button type="button" class="button main" onClick={() => onRead(asked)}>
                  {ui('cards.read')}
                </button>
              )}
              <button type="button" class={has(asked) ? 'button' : 'button main'} onClick={close}>
                {ui('close')}
              </button>
            </>
          )}
        </Sheet>
      )}
    </>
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
