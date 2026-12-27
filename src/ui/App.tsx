import { useState } from 'preact/hooks';
import { duelSetup, type Preparation } from '../battle.ts';
import { greece, type LoadedEpisode, ui } from '../content.ts';
import { EXAMPLES, type ExamplePlayer } from '../examples.ts';
import { answer, currentStep, duelEffects, type Run, startRun, winDuel } from '../run.ts';
import { DuelScreen } from './duel/DuelScreen.tsx';
import type { Lesson } from './duel/lessons.ts';
import { Laurels } from './Laurels.tsx';
import { Poster } from './Poster.tsx';
import { SceneScreen } from './SceneScreen.tsx';
import { SetupScreen } from './setup/SetupScreen.tsx';

export function App() {
  const [preparation, prepare] = useState<Preparation>();
  const [run, setRun] = useState<Run>();
  const [known, setKnown] = useState<Lesson[]>([]);
  const episode = greece.episodes[0];
  if (!episode) return null;

  if (!preparation) {
    const borrow = ({ level, difficulty, items }: ExamplePlayer) =>
      prepare({ level, difficulty, items, points: {}, consumables: [] });
    return <StartScreen episode={episode} onPick={borrow} />;
  }
  if (!run) {
    return (
      <SetupScreen
        episode={episode}
        preparation={preparation}
        onChange={prepare}
        onBack={() => prepare(undefined)}
        onBegin={() => setRun(startRun(episode))}
      />
    );
  }

  const step = currentStep(episode, run);
  if (step.type === 'scene') {
    const { scene } = step;
    return (
      <SceneScreen
        key={scene.id}
        episode={episode}
        scene={scene}
        onAnswer={(choice) => setRun(answer(run, choice))}
        onContinue={() => scene.next && setRun({ ...run, step: scene.next })}
      />
    );
  }
  if (step.type === 'duel') {
    const { duel } = step;
    const extra = { seed: Date.now(), effects: duelEffects(run) };
    return (
      <DuelScreen
        key={duel.id}
        episode={episode}
        duel={duel}
        setup={duelSetup(greece, episode, duel, preparation, extra)}
        known={known}
        onLearn={(lesson) => setKnown((before) => [...before, lesson])}
        onEnd={(winner) => setRun(winner === 'hero' ? winDuel(duel) : undefined)}
      />
    );
  }
  return (
    <Poster top={<Laurels difficulty={preparation.difficulty} />}>
      <h1>{ui('end.title')}</h1>
      <p>{ui('end.soon')}</p>
      <button type="button" class="button main" onClick={() => setRun(undefined)}>
        {ui('end.again')}
      </button>
      <button
        type="button"
        class="button"
        onClick={() => {
          setRun(undefined);
          prepare(undefined);
        }}
      >
        {ui('end.quit')}
      </button>
    </Poster>
  );
}

/** Stands for the mythology and cycle screens until lot 1b */
function StartScreen(props: { episode: LoadedEpisode; onPick: (player: ExamplePlayer) => void }) {
  const { episode, onPick } = props;
  return (
    <Poster top={<span>{ui('name')}</span>}>
      <h1>{greece.text(`heroes.${episode.hero}.name`)}</h1>
      <p>
        {episode.text('title')}. {ui('start.example')}
      </p>
      <div class="examples">
        {EXAMPLES.map((player) => (
          <button key={player.level} type="button" class="button" onClick={() => onPick(player)}>
            {ui('start.level', { level: player.level })}
            <small>
              {player.items.map((id) => greece.text(`items.${id}.short`)).join(', ') ||
                ui('start.no-item')}
            </small>
          </button>
        ))}
      </div>
    </Poster>
  );
}
