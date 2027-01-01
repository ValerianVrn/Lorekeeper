import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Choice, Scene } from '../../content/schema.ts';
import { Icon } from '../art/icons.tsx';
import { greece, type LoadedEpisode, ui } from '../content.ts';
import type { TechniqueId } from '../rules/constants.ts';
import { contradicts, type Skip } from '../run.ts';
import { FADE_IN, FADE_OUT, LEAVING, LIT, useFlow, useTap } from './flow.ts';
import { ScenePicture } from './ScenePicture.tsx';
import { ABILITY_ICONS, abilityText } from './stars/abilities.ts';
import { NewTechnique } from './techniques/NewTechnique.tsx';
import { isCalm, useTitleFocus } from './use.ts';
import { Words } from './Words.tsx';

type Refused = Extract<Choice, { against: true }>;

/** What is on the screen: a scene, or what the hero did instead of an answer */
interface Page {
  scene: Scene;
  refused?: Refused;
  /** What it teaches, still there while it leaves */
  learns?: TechniqueId | undefined;
  /** « Demi-tour », under the answers it works for: still there, or used in this run */
  uTurn?: 'ready' | 'used' | undefined;
  /** Back from an answer that contradicts the myth: this text was there a moment ago */
  again?: true;
}

interface Props {
  episode: LoadedEpisode;
  scene: Scene;
  /** Something is over the screen: the text waits */
  covered: boolean;
  /** The game is paused: the story holds its breath */
  paused: boolean;
  /** Buttons at the end of the top bar */
  tools?: ComponentChildren;
  /** A technique learned when this scene is left */
  learns?: TechniqueId | undefined;
  /** What « Demi-tour » can do for this choice */
  uTurn?: 'ready' | 'used' | undefined;
  /** Keeps the answer at once, and gives what moves the screen on */
  onAnswer: (choice: Exclude<Choice, { against: true }>) => () => void;
  onContinue: () => void;
  /** Back to the choice that led here, once in a run, with « Demi-tour » */
  onChooseAgain?: (() => void) | undefined;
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
    learns,
    uTurn,
    onAnswer,
    onContinue,
    onChooseAgain,
    skip,
    onSkip,
  } = props;
  const { text } = episode;
  const flow = useFlow();
  const [page, turn] = useState<Page>({ scene: next, learns, uTurn });
  const [phase, setPhase] = useState<'silent' | 'saying' | 'ready'>('silent');
  const [chosen, choose] = useState<string>();
  const talk = useRef<HTMLDivElement>(null);
  const buttons = useRef<HTMLDivElement>(null);
  const { scene, refused, again } = page;
  const key = `${scene.id} ${refused?.id ?? ''}`;
  const title = useTitleFocus(covered ? undefined : key);

  const speak = (told: Page) => setPhase(told.again || isCalm() ? 'ready' : 'saying');
  /** The old text leaves completely, then the new one comes while the figures change */
  const goTo = async (following: Page) => {
    if (!talk.current) return;
    flow.begin();
    setPhase('silent');
    await flow.play(talk.current, FADE_OUT, LEAVING, { fill: 'forwards' });
    choose(undefined);
    turn(following);
    speak(following);
  };
  useEffect(() => flow.hold(paused), [paused]);
  useEffect(() => {
    if (!covered && phase === 'silent') speak(page);
  }, [covered]);
  useEffect(() => {
    if (next !== scene) goTo({ scene: next, learns, uTurn });
  }, [next]);
  useLayoutEffect(() => {
    if (phase === 'ready' && !again && buttons.current) flow.play(buttons.current, FADE_IN, 600);
  }, [phase]);
  useTap(!covered && (phase !== 'ready' || chosen !== undefined), () => flow.skip());

  const pick = async (choice: Choice) => {
    if (chosen) return;
    choose(choice.id);
    flow.begin();
    const goOn = contradicts(choice)
      ? () => goTo({ scene, uTurn, refused: choice })
      : onAnswer(choice);
    await flow.wait(document.body, LIT);
    goOn();
  };

  const leadsToDuel = episode.duels.some(({ id }) => id === scene.next);
  const when = again ? 'at-once' : phase === 'silent' ? 'later' : 'now';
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
            <button
              type="button"
              class="choice main"
              onClick={() => goTo({ scene, uTurn, again: true })}
            >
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
            {page.learns && <NewTechnique id={page.learns} />}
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
            {page.uTurn && (
              <p class={`u-turn ${page.uTurn} ${chosen ? 'unlit' : ''}`}>
                <Icon name={ABILITY_ICONS['choose-again']} />
                <span aria-hidden="true">{abilityText('choose-again', 'ability')}</span>
                <span class="hidden">
                  {ui(`scene.u-turn-${page.uTurn}`, {
                    name: abilityText('choose-again', 'ability'),
                  })}
                </span>
              </p>
            )}
            {onChooseAgain && (
              <button type="button" class="choice choose-again" onClick={onChooseAgain}>
                <Icon name={ABILITY_ICONS['choose-again']} />
                <span>
                  {ui('scene.choose-again')}
                  <small>{abilityText('choose-again', 'ability')}</small>
                </span>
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
