import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Moment } from '../../../content/schema.ts';
import { MOMENTS } from '../../art/registry.tsx';
import { type LoadedEpisode, ui } from '../../content.ts';
import { useFlow } from '../flow.ts';
import { isCalm, useTitleFocus, useWide } from '../use.ts';
import { Words } from '../Words.tsx';
import './moment.css';
import { endWalk, isLate, isOver, lastWordsAt, pass, startWalk, wordsAt } from './walk.ts';

/** A press shorter than this goes on alone, until the next one. In milliseconds */
const TAP = 250;
/** Milliseconds of black before the story goes on */
const DARK = 1600;

interface Props {
  episode: LoadedEpisode;
  moment: Moment;
  /** The black screen is still there */
  covered: boolean;
  paused: boolean;
  tools: ComponentChildren;
  /** Lived in an earlier run: it can be skipped */
  known: boolean;
  onEnd: () => void;
}

/** The strong moment of a story episode: it moves while a button is held, and cannot be failed */
export function MomentScreen({ episode, moment, covered, paused, tools, known, onEnd }: Props) {
  const { text } = episode;
  const art = MOMENTS[moment.drawing];
  if (!art) throw new Error(`Unknown drawing: ${moment.drawing}`);
  const { Drawing, move, phone, wide } = art;
  const flow = useFlow();
  const title = useTitleFocus(covered ? undefined : moment.id);
  const drawing = useRef<SVGSVGElement>(null);
  const filling = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  /** Followed at each frame, without drawing the screen again */
  const walk = useRef(startWalk());
  /** Pressed now, or going on alone after a tap */
  const [going, setGoing] = useState<'held' | 'alone'>();
  /** The same at once, for a frame that was already asked for */
  const walking = useRef(false);
  const go = (how: 'held' | 'alone' | undefined) => {
    walking.current = how !== undefined;
    setGoing(how);
  };
  const [said, say] = useState(() => text(`${moment.id}.words.0`));
  const [ended, end] = useState<'last' | 'dark'>();
  const pressed = useRef<{ at: number; stopping: boolean }>(undefined);

  const words = () =>
    walk.current.last === undefined
      ? text(`${moment.id}.words.${wordsAt(moment, walk.current)}`)
      : text(`${moment.id}.last.${lastWordsAt(moment, walk.current)}`);
  const show = () => {
    const { progress, walked, last } = walk.current;
    if (drawing.current)
      move(drawing.current, {
        progress,
        walked,
        seconds: moment.seconds,
        calm: isCalm(),
        ...(last !== undefined && { last }),
      });
    if (filling.current) filling.current.style.transform = `scaleX(${progress})`;
  };
  useLayoutEffect(show, []);

  /** The hero stops: a few words, or the end once the last ones are there */
  const stop = () => {
    go(undefined);
    const { current } = walk;
    if (current.last !== undefined || current.progress === 0) return;
    if (!isLate(moment, current))
      return say(text(`${moment.id}.pauses.${wordsAt(moment, current)}`));
    walk.current = endWalk(current);
    end('last');
    say(words());
  };
  const press = () => {
    if (ended || pressed.current) return;
    pressed.current = { at: performance.now(), stopping: going === 'alone' };
    if (going === 'alone') return stop();
    go('held');
    if (walk.current.progress > 0) say(words());
  };
  const release = () => {
    const { current: press } = pressed;
    pressed.current = undefined;
    if (!press || press.stopping || ended) return;
    if (performance.now() - press.at < TAP) return go('alone');
    stop();
  };

  // A pause, or another window, lets go without a word: the hero waits
  useEffect(() => {
    flow.hold(paused);
    if (!paused) return;
    pressed.current = undefined;
    go(undefined);
  }, [paused]);

  const moving = !covered && !paused && ended !== 'dark' && (going || ended === 'last');
  useEffect(() => {
    if (!moving) return;
    let frame = 0;
    let before = performance.now();
    const tick = (now: number) => {
      if (!walking.current && walk.current.last === undefined) return;
      // After a long wait, such as another tab, time has not passed
      const seconds = Math.min(0.1, Math.max(0, now - before) / 1000);
      before = now;
      walk.current = pass(moment, walk.current, seconds, Boolean(going));
      if (walk.current.last !== undefined) end('last');
      say(words());
      show();
      if (isOver(moment, walk.current)) return end('dark');
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [moving, going]);
  useEffect(() => {
    if (ended !== 'dark' || paused) return;
    const timer = setTimeout(onEnd, isCalm() ? 0 : DARK);
    return () => clearTimeout(timer);
  }, [ended, paused]);

  const isKey = ({ key }: KeyboardEvent) => key === ' ' || key === 'Enter';
  return (
    <main class="moment">
      <svg
        ref={drawing}
        class="moment-drawing"
        viewBox={useWide() ? wide : phone}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={text(`${moment.id}.picture`)}
      >
        <Drawing />
      </svg>
      <div class={ended === 'dark' ? 'moment-dark on' : 'moment-dark'} />
      <header class="bar">
        <h1 ref={title} tabIndex={-1}>
          {text(`${moment.id}.title`)}
        </h1>
        <span class="bar-end">
          {ui('scene.part', { part: moment.part, parts: episode.parts })}
          {tools}
        </span>
      </header>
      <div class="moment-low">
        <div class="moment-words" role="status">
          {ended !== 'dark' && (
            <Words key={said} paragraphs={[said]} when={covered ? 'later' : 'now'} flow={flow} />
          )}
        </div>
        <button
          ref={button}
          type="button"
          class={`hold${going ? ' down' : ''}${ended ? ' unseen' : ''}`}
          aria-pressed={Boolean(going)}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            press();
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onKeyDown={(event) => {
            if (!isKey(event)) return;
            event.preventDefault();
            if (!event.repeat) press();
          }}
          onKeyUp={(event) => {
            if (!isKey(event)) return;
            event.preventDefault();
            release();
          }}
          onBlur={release}
          onClick={(event) => {
            // A screen reader clicks without a finger or a key: the same as a tap
            if (event.detail !== 0) return;
            press();
            release();
          }}
          // A long press on a phone would open a menu
          onContextMenu={(event) => event.preventDefault()}
        >
          <i ref={filling} />
          <span>{text(`${moment.id}.hold`)}</span>
        </button>
        {known && !ended && (
          <button type="button" class="choice skip" onClick={onEnd}>
            {ui('scene.skip')} <small>{ui('scene.skip-to-new')}</small>
          </button>
        )}
      </div>
    </main>
  );
}
