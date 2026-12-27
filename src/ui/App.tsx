import { useState } from 'preact/hooks';
import { duelSetup, type Preparation } from '../battle.ts';
import { greece, ui } from '../content.ts';
import { answer, currentStep, duelEffects, type Run, startRun, winDuel } from '../run.ts';
import { DuelScreen } from './duel/DuelScreen.tsx';
import type { Lesson } from './duel/lessons.ts';
import { Poster } from './Poster.tsx';
import { SceneScreen } from './SceneScreen.tsx';

// Until the hero setup exists
const PREPARATION: Preparation = {
  level: 1,
  difficulty: 'easy',
  points: { strength: 1 },
  items: [],
  consumables: [],
};

export function App() {
  const episode = greece.episodes[0];
  const [run, setRun] = useState<Run>();
  const [known, setKnown] = useState<Lesson[]>([]);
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
    if (step.type === 'duel') {
      const { duel } = step;
      const extra = { seed: Date.now(), effects: duelEffects(run) };
      return (
        <DuelScreen
          key={duel.id}
          episode={episode}
          duel={duel}
          setup={duelSetup(greece, episode, duel, PREPARATION, extra)}
          known={known}
          onLearn={(lesson) => setKnown((before) => [...before, lesson])}
          onEnd={(winner) => setRun(winner === 'hero' ? winDuel(duel) : undefined)}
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
