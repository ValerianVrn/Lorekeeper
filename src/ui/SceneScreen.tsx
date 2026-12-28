import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import type { Choice, Scene } from '../../content/schema.ts';
import { greece, type LoadedEpisode, ui } from '../content.ts';
import { contradicts, type Skip } from '../run.ts';
import { play } from '../sound.ts';
import { ScenePicture } from './ScenePicture.tsx';
import { useTitleFocus } from './use.ts';

interface Props {
  episode: LoadedEpisode;
  scene: Scene;
  /** Buttons at the end of the top bar */
  tools?: ComponentChildren;
  onAnswer: (choice: Exclude<Choice, { against: true }>) => void;
  onContinue: () => void;
  /** Where a scene already read can jump to */
  skip: Skip | undefined;
  onSkip: (step: string) => void;
}

export function SceneScreen({ episode, scene, tools, onAnswer, onContinue, skip, onSkip }: Props) {
  const { text } = episode;
  const title = useTitleFocus();
  const [refused, refuse] = useState<Extract<Choice, { against: true }>>();
  const leadsToDuel = episode.duels.some(({ id }) => id === scene.next);
  const paragraphs = text.all(`${scene.id}.text`);

  return (
    <main class={scene.outcome ? 'split scene outcome' : 'split scene'}>
      <header class="bar">
        <h1 ref={title} tabIndex={-1}>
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
      />
      {refused ? (
        <div class="talk" key="refused">
          <p class="muted">{text(`${scene.id}.${refused.id}.chosen`)}</p>
          <section class="against" role="status">
            <h2>{ui('scene.against', { hero: greece.text(`heroes.${episode.hero}.name`) })}</h2>
            <p>{text(`${scene.id}.${refused.id}.against`)}</p>
          </section>
          <div class="choices">
            <button type="button" class="choice main" onClick={() => refuse(undefined)}>
              {ui('scene.back')}
            </button>
          </div>
        </div>
      ) : (
        <div class="talk" key="text">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} class={paragraph.startsWith('«') ? 'speech' : undefined}>
              {paragraph}
            </p>
          ))}
          <div class="choices">
            {scene.choices?.map((choice) => (
              <button
                type="button"
                class="choice"
                key={choice.id}
                onClick={() => {
                  play('choice');
                  if (contradicts(choice)) refuse(choice);
                  else onAnswer(choice);
                }}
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
