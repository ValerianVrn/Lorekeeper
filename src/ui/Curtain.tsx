import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Duel } from '../../content/schema.ts';
import { type LoadedEpisode, ui } from '../content.ts';
import { FaceToFace } from './FaceToFace.tsx';
import { FADE_IN, FADE_OUT, LEAVING, useFlow, useTap } from './flow.ts';
import { Words } from './Words.tsx';

/** What the screen says before a step of the tale: a place or a moment, or both fighters of a duel */
export type Arrival =
  | {
      name: string;
      /** A few words under the name */
      detail?: string;
      /** How we got here, from the scene before */
      link?: string;
    }
  | { duel: Duel };

/** The hero comes from the left, the opponent from the right */
const SLIDES: Keyframe[][] = [-90, 90].map((from) => [
  { transform: `translateX(${from}%)` },
  { transform: 'none' },
]);
const SLIDE = { easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' };

/** A new place or moment has its texts under `opening`; a duel is always announced */
export function arrivalAt(episode: LoadedEpisode, step: string): Arrival | undefined {
  const { text, duels } = episode;
  const duel = duels.find(({ id }) => id === step);
  if (duel) return { duel };
  const opening = `${step === 'end' ? 'ending' : step}.opening`;
  if (!text.has(`${opening}.name`)) return undefined;
  const optional = (key: 'detail' | 'link') =>
    text.has(`${opening}.${key}`) ? { [key]: text(`${opening}.${key}`) } : {};
  return { name: text(`${opening}.name`), ...optional('detail'), ...optional('link') };
}

interface Props {
  episode: LoadedEpisode;
  arrival: Arrival;
  /** Nothing to hide: black from the start */
  black: boolean;
  /** The screen under it can change */
  onBlack: () => void;
  onDone: () => void;
  /** Another weapon or technique was chosen for the duel it announces */
  onSwap: () => void;
  /** Stays over it: what the last answer gave */
  children?: ComponentChildren;
}

/**
 * Fades to black, says where we are and how we got there, or puts both fighters face to face, and
 * waits for the player
 */
export function Curtain({ episode, arrival, black, onBlack, onDone, onSwap, children }: Props) {
  const curtain = useRef<HTMLDialogElement>(null);
  const said = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const flow = useFlow();
  const duel = 'duel' in arrival ? arrival.duel : undefined;
  const link = 'link' in arrival ? arrival.link : undefined;
  const [phase, setPhase] = useState<'closing' | 'name' | 'link' | 'waiting' | 'opening'>(
    'closing',
  );

  useLayoutEffect(() => {
    const dialog = curtain.current;
    if (!dialog) return;
    dialog.showModal();
    title.current?.focus();
    (async () => {
      if (!black) await flow.play(dialog, FADE_IN, LEAVING);
      onBlack();
      setPhase('name');
      if (duel) {
        const sides = said.current?.querySelectorAll('.fighter-side') ?? [];
        await Promise.all(
          [...sides].map((side, index) => flow.play(side, SLIDES[index] ?? [], 600, SLIDE)),
        );
      } else if (said.current) await flow.play(said.current, FADE_IN, 500);
      setPhase(link ? 'link' : 'waiting');
    })();
  }, []);

  const goOn = async () => {
    flow.begin();
    setPhase('opening');
    if (!curtain.current || !said.current) return;
    await flow.play(said.current, FADE_OUT, 350, { fill: 'forwards' });
    await flow.play(curtain.current, FADE_OUT, 700, { fill: 'forwards' });
    onDone();
  };
  useTap(true, () => (phase === 'waiting' ? goOn() : flow.skip()));

  /** Escape skips like a tap, and never closes it */
  useEffect(() => {
    const dialog = curtain.current;
    const stay = (event: Event) => {
      event.preventDefault();
      flow.skip();
    };
    dialog?.addEventListener('cancel', stay);
    return () => dialog?.removeEventListener('cancel', stay);
  }, []);

  const button = (
    <button
      type="button"
      class={phase === 'waiting' ? 'choice main' : 'choice main unseen'}
      onClick={goOn}
    >
      {ui(duel ? 'scene.fight' : 'scene.continue')}
    </button>
  );
  return (
    <dialog
      ref={curtain}
      class={duel ? 'curtain duel-curtain' : 'curtain'}
      aria-labelledby="curtain-name"
      onClose={onDone}
    >
      {'duel' in arrival ? (
        <div ref={said} class={phase === 'closing' ? 'versus later' : 'versus'}>
          <FaceToFace episode={episode} duel={arrival.duel} title={title} onSwap={onSwap}>
            {button}
          </FaceToFace>
        </div>
      ) : (
        <div ref={said} class={phase === 'closing' ? 'said later' : 'said'}>
          <h2 id="curtain-name" class="arrival" ref={title} tabIndex={-1}>
            {arrival.name}
            <Ornament />
          </h2>
          {arrival.detail && <p class="muted">{arrival.detail}</p>}
          {link && (
            <Words
              paragraphs={[link]}
              when={phase === 'closing' || phase === 'name' ? 'later' : 'now'}
              flow={flow}
              onSaid={() => setPhase('waiting')}
            />
          )}
          {button}
        </div>
      )}
      {children}
    </dialog>
  );
}

const Ornament = () => (
  <svg class="ornament" viewBox="0 0 150 14" aria-hidden="true">
    <path d="M0 7H56M94 7H150" stroke="currentColor" />
    <path d="M75 1L81 7L75 13L69 7Z" fill="currentColor" />
  </svg>
);
