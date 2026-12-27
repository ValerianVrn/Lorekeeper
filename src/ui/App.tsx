import { useState } from 'preact/hooks';
import { greece, ui } from '../content.ts';
import { answer, currentStep, type Run, startRun } from '../run.ts';
import { Poster } from './Poster.tsx';
import { SceneScreen } from './SceneScreen.tsx';

export function App() {
  const episode = greece.episodes[0];
  const [run, setRun] = useState<Run>();
  if (!episode) return null;
  const hero = greece.text(`heroes.${episode.hero}.name`);

  if (run) {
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
  }

  return (
    <Poster top={<span>{ui('name')}</span>}>
      <h1>{hero}</h1>
      <p>
        {episode.text('title')}
        {run && ` : ${ui('soon')}`}
      </p>
      <button type="button" class="button main" onClick={() => setRun(startRun(episode))}>
        {ui('play')}
      </button>
    </Poster>
  );
}
