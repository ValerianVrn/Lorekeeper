import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Choice, Scene } from '../../content/schema.ts';
import { greece, type LoadedEpisode, ui } from '../content.ts';
import { contradicts, type Skip } from '../run.ts';
import { play } from '../sound.ts';
import { FADE_IN, FADE_OUT, useFlow, useTap } from './flow.ts';
import { CROSSFADE, ScenePicture } from './ScenePicture.tsx';
import { isCalm, useTitleFocus } from './use.ts';
import { Words } from './Words.tsx';

/** Milliseconds the chosen answer stays lit, and the old text takes to leave */
const LIT = 800;
const LEAVING = 480;

type Refused = Extract<Choice, { against: true }>;

/** What is on the screen: a scene, or what the hero did instead of an answer */
interface Page {
  scene: Scene;
  refused?: Refused;
  /** Already read: its text comes at once */
  known: boolean;
}

interface Props {
  episode: LoadedEpisode;
  scene: Scene;
  /** This scene was already read */
  known: boolean;
  /** Something is over the screen: the text waits */
  covered: boolean;
  /** The game is paused: the story holds its breath */
  paused: boolean;
  /** Buttons at the end of the top bar */
  tools?: ComponentChildren;
  /** Keeps the answer at once, and gives what moves the screen on */
  onAnswer: (choice: Exclude<Choice, { against: true }>) => () => void;
  onContinue: () => void;
  /** Where a scene already read can jump to */
  skip: Skip | undefined;
  onSkip: (step: string) => void;
}

/** The scenes of one place, one after the other: the picture stays, the figures and the words change */
export function SceneScreen(props: Props) {
  const {
    episode,
    scene: next,
    covered,
    paused,
    tools,
    onAnswer,
    onContinue,
    skip,
    onSkip,
  } = props;
  const { text } = episode;
  const flow = useFlow();
  const [page, turn] = useState<Page>({ scene: next, known: props.known });
  const [phase, setPhase] = useState<'silent' | 'saying' | 'ready'>('silent');
  const [chosen, choose] = useState<string>();
  const talk = useRef<HTMLDivElement>(null);
  const buttons = useRef<HTMLDivElement>(null);
  const { scene, refused } = page;
  const key = `${scene.id} ${refused?.id ?? ''}`;
  const title = useTitleFocus(covered ? undefined : key);

  const speak = ({ known }: Page) => setPhase(known || isCalm() ? 'ready' : 'saying');
  /** The old text leaves completely, then the figures change, then the new text comes */
  const goTo = async (following: Page) => {
    if (!talk.current) return;
    flow.begin();
    setPhase('silent');
    await flow.play(talk.current, FADE_OUT, LEAVING, { fill: 'forwards' });
    choose(undefined);
    turn(following);
    if (!following.known) await flow.wait(document.body, CROSSFADE);
    speak(following);
  };
  useEffect(() => flow.hold(paused), [paused]);
  useEffect(() => {
    if (!covered && phase === 'silent') speak(page);
  }, [covered]);
  useEffect(() => {
    if (next !== scene) goTo({ scene: next, known: props.known });
  }, [next]);
  useLayoutEffect(() => {
    if (phase === 'ready' && !page.known && buttons.current)
      flow.play(buttons.current, FADE_IN, 600);
  }, [phase]);
  useTap(!covered && (phase !== 'ready' || chosen !== undefined), () => flow.skip());

  const pick = async (choice: Choice) => {
    if (chosen) return;
    play('choice');
    choose(choice.id);
    flow.begin();
    const goOn = contradicts(choice)
      ? () => goTo({ scene, refused: choice, known: false })
      : onAnswer(choice);
    await flow.wait(document.body, LIT);
    goOn();
  };

  const leadsToDuel = episode.duels.some(({ id }) => id === scene.next);
  const when = phase === 'silent' && !page.known ? 'later' : page.known ? 'at-once' : 'now';
  const choices = phase === 'ready' ? 'choices' : 'choices unseen';
  return (
    <main class={scene.outcome ? 'split scene outcome' : 'split scene'}>
      <header class="bar">
        <h1 key={key} ref={title} tabIndex={-1}>
          {text(`${scene.id}.title`)}
        </h1>
        <span class="bar-end">
          {ui('scene.part', { part: scene.part, parts: episode.parts })}
          {tools}
        </span>
      </header>
      <ScenePicture
        picture={refused?.picture ?? scene.picture}
        description={text(`${scene.id}.picture`)}
        flow={flow}
      />
      {refused ? (
        <div class="talk" key={key} ref={talk}>
          <p class="muted">{text(`${scene.id}.${refused.id}.chosen`)}</p>
          <section class="against" role="status">
            <h2>{ui('scene.against', { hero: greece.text(`heroes.${episode.hero}.name`) })}</h2>
            <Words
              paragraphs={[text(`${scene.id}.${refused.id}.against`)]}
              when={when}
              flow={flow}
              onSaid={() => setPhase('ready')}
            />
          </section>
          <div class={choices} ref={buttons}>
            <button type="button" class="choice main" onClick={() => goTo({ scene, known: true })}>
              {ui('scene.back')}
            </button>
          </div>
        </div>
      ) : (
        <div class="talk" key={key} ref={talk}>
          <Words
            paragraphs={text.all(`${scene.id}.text`)}
            when={when}
            flow={flow}
            onSaid={() => setPhase('ready')}
          />
          <div class={choices} ref={buttons}>
            {scene.choices?.map((choice) => (
              <button
                type="button"
                class={`choice${chosen ? (chosen === choice.id ? ' lit' : ' unlit') : ''}`}
                key={choice.id}
                onClick={() => pick(choice)}
              >
                {text(`${scene.id}.${choice.id}.choice`)}
              </button>
            )) ?? (
              <button type="button" class="choice main" onClick={onContinue}>
                {ui(leadsToDuel ? 'scene.fight' : 'scene.continue')}
              </button>
            )}
            {skip && (
              <button type="button" class="choice skip" onClick={() => onSkip(skip.step)}>
                {ui('scene.skip')} <small>{ui(`scene.skip-to-${skip.to}`)}</small>
              </button>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
