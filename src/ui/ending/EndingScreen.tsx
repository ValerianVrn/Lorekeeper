import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { LoadedEpisode } from '../../content.ts';
import { ui } from '../../content.ts';
import { FADE_IN, useFlow, useTap } from '../flow.ts';
import { Poster } from '../Poster.tsx';
import { isCalm, useTitleFocus } from '../use.ts';
import { Words } from '../Words.tsx';

interface Props {
  episode: LoadedEpisode;
  /** The tale was already finished: its text comes at once */
  known: boolean;
  /** Something is over the screen: the text waits */
  covered: boolean;
  onContinue: () => void;
}

/** The end of the story, alone: the rewards come after */
export function EndingScreen({ episode, known, covered, onContinue }: Props) {
  const { text, ending } = episode;
  const flow = useFlow();
  const [phase, setPhase] = useState<'silent' | 'saying' | 'ready'>('silent');
  const button = useRef<HTMLButtonElement>(null);
  const title = useTitleFocus(covered ? undefined : 'ending');
  useEffect(() => {
    if (!covered) setPhase(known || isCalm() ? 'ready' : 'saying');
  }, [covered]);
  useLayoutEffect(() => {
    if (phase === 'ready' && !known && button.current) flow.play(button.current, FADE_IN, 600);
  }, [phase]);
  useTap(!covered && phase !== 'ready', () => flow.skip());
  return (
    <Poster art={ending} kind="ending" label={text('ending.picture')}>
      <h1 ref={title} tabIndex={-1}>
        {text('ending.title')}
      </h1>
      <Words
        paragraphs={text.all('ending.text')}
        when={known ? 'at-once' : phase === 'silent' ? 'later' : 'now'}
        flow={flow}
        onSaid={() => setPhase('ready')}
      />
      <button
        ref={button}
        type="button"
        class={phase === 'ready' ? 'button main' : 'button main unseen'}
        onClick={onContinue}
      >
        {ui('scene.continue')}
      </button>
    </Poster>
  );
}
