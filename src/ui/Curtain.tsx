import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { greece, type LoadedEpisode, ui } from '../content.ts';
import { FADE_IN, FADE_OUT, useFlow, useTap } from './flow.ts';
import { Words } from './Words.tsx';

/** What the black screen says before a step of the tale */
export interface Arrival {
  /** A place or a moment, or both fighters of a duel */
  names: string[];
  /** A few words under the name */
  detail?: string;
  /** How we got here, from the scene before */
  link?: string;
}

/** A new place or moment has its texts under `opening`; a duel is always announced */
export function arrivalAt(episode: LoadedEpisode, step: string): Arrival | undefined {
  const { text, hero, duels } = episode;
  const duel = duels.find(({ id }) => id === step);
  if (duel)
    return {
      names: [greece.text(`heroes.${hero}.name`), greece.text(`opponents.${duel.opponent}.name`)],
      detail: text(`${duel.id}.announce`),
    };
  const opening = `${step === 'end' ? 'ending' : step}.opening`;
  if (!text.has(`${opening}.name`)) return undefined;
  const optional = (key: 'detail' | 'link') =>
    text.has(`${opening}.${key}`) ? { [key]: text(`${opening}.${key}`) } : {};
  return { names: [text(`${opening}.name`)], ...optional('detail'), ...optional('link') };
}

/** Milliseconds to read a name, or both names of a duel */
const NAME = 2000;
const NAMES = 2600;

interface Props extends Arrival {
  /** Already read: everything at once, and no tap to wait for */
  known: boolean;
  /** Nothing to hide: black from the start */
  black: boolean;
  /** The screen under it can change */
  onBlack: () => void;
  onDone: () => void;
}

/** Fades to black, says where we are and how we got there, then opens on the next step */
export function Curtain({ names, detail, link, known, black, onBlack, onDone }: Props) {
  const curtain = useRef<HTMLDialogElement>(null);
  const said = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const flow = useFlow();
  const [phase, setPhase] = useState<'closing' | 'name' | 'link' | 'waiting' | 'opening'>(
    'closing',
  );
  const waits = Boolean(link) && !known;

  useLayoutEffect(() => {
    const dialog = curtain.current;
    if (!dialog) return;
    dialog.showModal();
    title.current?.focus();
    (async () => {
      if (!black) await flow.play(dialog, FADE_IN, 500);
      onBlack();
      setPhase('name');
      if (said.current) await flow.play(said.current, FADE_IN, 500);
      if (waits) return setPhase('link');
      await flow.wait(dialog, names.length > 1 ? NAMES : NAME, true);
      open();
    })();
  }, []);

  const open = async () => {
    setPhase('opening');
    if (!curtain.current || !said.current) return;
    await flow.play(said.current, FADE_OUT, 350, { fill: 'forwards' });
    await flow.play(curtain.current, FADE_OUT, 700, { fill: 'forwards' });
    onDone();
  };
  const goOn = () => {
    flow.begin();
    open();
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

  return (
    <dialog ref={curtain} class="curtain" aria-labelledby="curtain-name" onClose={onDone}>
      <div ref={said} class={phase === 'closing' ? 'said later' : 'said'}>
        <h2 id="curtain-name" class="arrival" ref={title} tabIndex={-1}>
          {names[0]}
          <Ornament />
          {names[1] && <span class="other">{names[1]}</span>}
        </h2>
        {detail && <p class="muted">{detail}</p>}
        {link && (
          <Words
            paragraphs={[link]}
            when={known ? 'at-once' : phase === 'closing' || phase === 'name' ? 'later' : 'now'}
            flow={flow}
            onSaid={() => setPhase('waiting')}
          />
        )}
        {waits && (
          <button
            type="button"
            class={phase === 'waiting' ? 'choice main' : 'choice main unseen'}
            onClick={goOn}
          >
            {ui('scene.continue')}
          </button>
        )}
      </div>
    </dialog>
  );
}

const Ornament = () => (
  <svg class="ornament" viewBox="0 0 150 14" aria-hidden="true">
    <path d="M0 7H56M94 7H150" stroke="currentColor" />
    <path d="M75 1L81 7L75 13L69 7Z" fill="currentColor" />
  </svg>
);
