import type { ComponentChildren } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon, type IconName, StarGem } from '../../art/icons.tsx';
import type { LandChoice, LandSign } from '../../art/land.ts';
import { LANDS } from '../../art/registry.tsx';
import { type LoadedEpisode, type Mythology, type Shown, ui } from '../../content.ts';
import { hasMap, lastLeft, starsWaiting, worldOf } from '../../game.ts';
import { thousands } from '../../texts.ts';
import { useGame } from '../game.tsx';
import { passBy } from '../pass.ts';
import { LittleConstellation } from '../stars/Little.tsx';
import { current, waitingText } from '../stars/MapButton.tsx';
import { LayerButton } from '../Tools.tsx';
import { useMedia, useTitleFocus } from '../use.ts';
import './land.css';

interface Props {
  mythology: Shown;
  content: Mythology;
  onBack: () => void;
  onMap: () => void;
  onCards: () => void;
  onMarket: () => void;
  onForge: () => void;
  onTales: () => void;
  /** Goes on with the tale left last, where it was left */
  onResume: (episode: LoadedEpisode, cycle: string) => void;
}

/** The place of a mythology: one picture, where each destination has its sign */
export function LandScreen({
  mythology,
  content,
  onBack,
  onMap,
  onCards,
  onMarket,
  onForge,
  onTales,
  onResume,
}: Props) {
  const { save } = useGame();
  const title = useTitleFocus();
  const wide = useMedia('(min-aspect-ratio: 7/10)');
  const short = useMedia('(min-aspect-ratio: 53/100)');
  const shape = wide ? 'wide' : short ? 'short' : 'tall';
  /** Little room from top to bottom: smaller signs, and the name between the buttons */
  const low = useMedia('(max-height: 560px)') || shape === 'short';
  const art = LANDS[mythology.land ?? ''];
  if (!art) throw new Error(`Unknown place: ${mythology.land}`);
  const { width, height, signs, below } = art.frames[shape];
  const picture = useRef<HTMLElement>(null);
  /** The picture moves, then the screen it leads to opens */
  const choose = (what: LandChoice, next?: () => void) => () =>
    picture.current && passBy(picture.current, art.moves[what], next);

  const world = worldOf(save, content);
  const open = hasMap(save, content);
  const waiting = starsWaiting(save, content);
  const left = lastLeft(save, content);
  const at = (sign: LandSign) => {
    const { x, y, edge } = signs[sign];
    const across = `${(100 * (edge ? width - x : x)) / width}%`;
    return { top: `${(100 * y) / height}%`, [edge ?? 'left']: across };
  };
  return (
    <main
      ref={picture}
      class={`land ${shape}${low ? ' low' : ''}`}
      style={{ '--ratio': width / height }}
    >
      <div class="land-picture">
        <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
          <art.Drawing shape={shape} constellations={content.constellations} />
        </svg>
        <Sign
          class={`night${open && !world.mapSeen ? ' fresh' : ''}`}
          style={at('constellations')}
          icon={<LittleConstellation of={current(save, content) ?? content.constellations[0]} />}
          name={content.text('map')}
          locked={open ? undefined : ui('land.after')}
          onChoose={choose('constellations', open ? onMap : undefined)}
        >
          {waiting > 0 && (
            <>
              <span aria-hidden="true">{waiting}</span>
              <StarGem />
              <span class="hidden">{waitingText(waiting)}</span>
            </>
          )}
        </Sign>
        <Sign
          style={at('collection')}
          icon="cards"
          name={ui('collection.title')}
          onChoose={choose('collection', onCards)}
        />
        <Sign
          style={at('forge')}
          icon="anvil"
          name={content.text('forge')}
          locked={open ? undefined : ui('land.after')}
          onChoose={choose('forge', open ? onForge : undefined)}
        >
          {world.bronze > 0 && (
            <>
              <span class="hidden">{content.text('bronze')}</span>
              {thousands(world.bronze)}
              <Icon name="bronze" />
            </>
          )}
        </Sign>
        <Sign
          style={at('market')}
          icon="stall"
          name={content.text('market')}
          locked={open ? undefined : ui('land.after')}
          onChoose={choose('market', open ? onMarket : undefined)}
        >
          {world.newGoods.length > 0 && <em class="land-new">{ui('cycles.new')}</em>}
        </Sign>
        <div class="land-below" style={{ left: `${(100 * below) / width}%` }}>
          <Sign
            class={left ? '' : 'main'}
            icon="book"
            name={ui('land.tales')}
            onChoose={choose('tales', onTales)}
          />
          {left && (
            <Sign
              class="main"
              icon="play"
              name={ui('cycles.resume')}
              onChoose={choose('tales', () => onResume(left.episode, left.cycle))}
            >
              {content.text(`tales.${left.episode.id}`)}
            </Sign>
          )}
        </div>
      </div>
      <Top name={mythology.name} level={world.level} title={title} onBack={onBack} />
    </main>
  );
}

interface SignProps {
  class?: string;
  style?: Record<string, string>;
  icon: IconName | ComponentChildren;
  name: string;
  /** Why it cannot be opened yet */
  locked?: string | undefined;
  onChoose: () => void;
  /** What can be spent there, or the tale it leads to */
  children?: ComponentChildren;
}

function Sign({ class: look = '', style, icon, name, locked, onChoose, children }: SignProps) {
  return (
    <button
      type="button"
      class={`land-sign ${locked ? 'locked' : look}`}
      style={style}
      data-fades
      disabled={Boolean(locked)}
      onClick={onChoose}
    >
      {typeof icon === 'string' ? <Icon name={icon as IconName} /> : icon}
      <b>{name}</b>
      {locked ? (
        <small>
          <Icon name="lock" />
          {locked}
        </small>
      ) : (
        children && <small>{children}</small>
      )}
    </button>
  );
}

interface TopProps {
  name: string;
  level: number;
  title: ReturnType<typeof useTitleFocus>;
  onBack: () => void;
}

/** On a short phone, the name goes between the buttons when it touches none of them */
function Top({ name, level, title, onBack }: TopProps) {
  const back = useRef<HTMLButtonElement>(null);
  const end = useRef<HTMLSpanElement>(null);
  const [fits, setFits] = useState(false);
  useLayoutEffect(() => {
    const measure = () => {
      if (!back.current || !end.current || !title.current) return;
      const room = end.current.offsetLeft - back.current.offsetLeft - back.current.offsetWidth;
      setFits(title.current.offsetWidth + 12 <= room);
    };
    measure();
    // The size of the text, the window, and the fonts once they are there
    const watch = new ResizeObserver(measure);
    for (const each of [back.current, end.current, title.current]) if (each) watch.observe(each);
    window.addEventListener('resize', measure);
    return () => {
      watch.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);
  return (
    <header class={fits ? 'land-top fits' : 'land-top'} data-fades>
      <button type="button" class="pill back" ref={back} onClick={onBack}>
        <Icon name="left" />
        {ui('library.mythologies')}
      </button>
      <h1 ref={title} tabIndex={-1}>
        {name}
      </h1>
      <span class="land-end" ref={end}>
        <span class="land-level">
          {ui('level')} {level}
        </span>
        <LayerButton layer="settings" />
      </span>
    </header>
  );
}
