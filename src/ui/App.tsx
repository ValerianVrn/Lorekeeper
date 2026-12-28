import { useState } from 'preact/hooks';
import { duelSetup, type Preparation } from '../battle.ts';
import { greece, type LoadedEpisode, ui } from '../content.ts';
import { EXAMPLES, type ExamplePlayer } from '../examples.ts';
import type { Difficulty } from '../rules/constants.ts';
import {
  answer,
  backToLastChoice,
  currentStep,
  duelEffects,
  lastChoice,
  type Run,
  startRun,
  winDuel,
} from '../run.ts';
import type { Save, SavedRun } from '../save/save.ts';
import { loadSave, storeSave } from '../save/storage.ts';
import { DefeatScreen } from './DefeatScreen.tsx';
import { DuelScreen } from './duel/DuelScreen.tsx';
import { duelLabels } from './duel/labels.ts';
import { FullScreenButton } from './FullScreen.tsx';
import { Laurels } from './Laurels.tsx';
import { PauseButton, PauseSheet } from './PauseSheet.tsx';
import { Poster } from './Poster.tsx';
import { SceneScreen } from './SceneScreen.tsx';
import { SetupScreen } from './setup/SetupScreen.tsx';
import { useTitleFocus, useWide } from './use.ts';

export function App() {
  const [save, setSave] = useState(() => loadSave(localStorage).save);
  /** Before the run begins. Once it has, the save holds it */
  const [draft, prepare] = useState<Preparation>();
  /** Over the run: a sheet, a defeat, the setup changed after it, or the poster */
  const [over, show] = useState<'pause' | 'defeat' | 'setup' | 'poster' | undefined>('poster');
  /** Each try at a duel is a new one */
  const [tries, setTries] = useState(0);
  /** On a phone, the button is in the pause sheet: the bars need the room */
  const wide = useWide();
  const episode = greece.episodes[0];
  if (!episode) return null;

  const saved = save.runs[episode.id];
  const run = saved?.run;
  const preparation = saved?.preparation ?? draft;
  const update = (change: Partial<Save>) => {
    const next = { ...save, ...change };
    storeSave(localStorage, next);
    setSave(next);
  };
  /** Leaving and coming back finds the run where it was: every step is saved */
  const keep = (next: SavedRun | undefined) => {
    const { [episode.id]: _, ...others } = save.runs;
    update({ runs: next ? { ...others, [episode.id]: next } : others });
  };
  const goTo = (next: Run | undefined) => {
    if (preparation) keep(next && { run: next, preparation });
    if (!next) prepare(preparation);
    show(undefined);
  };
  const retry = () => {
    setTries(tries + 1);
    show(undefined);
  };

  if (!preparation || over === 'poster') {
    const borrow = ({ level, difficulty, items }: ExamplePlayer) => {
      keep(undefined);
      prepare({ level, difficulty, items, points: {}, consumables: [] });
      show(undefined);
    };
    const resume = run && (() => show(undefined));
    return <StartScreen episode={episode} onPick={borrow} onResume={resume} />;
  }
  if (!run || over === 'setup') {
    const resuming = over === 'setup';
    return (
      <SetupScreen
        episode={episode}
        preparation={preparation}
        onChange={(next) => (run ? keep({ run, preparation: next }) : prepare(next))}
        resuming={resuming}
        onBack={() => show(resuming ? 'defeat' : 'poster')}
        onBegin={() => (resuming ? retry() : goTo(startRun(episode)))}
      />
    );
  }

  const step = currentStep(episode, run);
  const tools = (
    <>
      {wide && <FullScreenButton />}
      <PauseButton onPause={() => show('pause')} />
    </>
  );
  const pause = step.type !== 'end' && over === 'pause' && (
    <PauseSheet
      within={step.type}
      onResume={() => show(undefined)}
      onQuit={() => {
        // Coming back starts the duel again
        setTries(tries + 1);
        show('poster');
      }}
    />
  );

  if (step.type === 'scene') {
    const { scene } = step;
    return (
      <>
        <SceneScreen
          key={scene.id}
          episode={episode}
          scene={scene}
          tools={tools}
          onAnswer={(choice) => goTo(answer(run, choice))}
          onContinue={() => scene.next && goTo({ ...run, step: scene.next })}
        />
        {pause}
      </>
    );
  }
  if (step.type === 'duel') {
    const { duel } = step;
    const { difficulty } = preparation;
    if (over === 'defeat')
      return (
        <DefeatScreen
          episode={episode}
          difficulty={difficulty}
          lastChoice={lastChoice(run)}
          onRetry={retry}
          onChangeSetup={() => show('setup')}
          onLastChoice={() => goTo(backToLastChoice(run))}
          onRestart={() => goTo(undefined)}
          onQuit={() => {
            // In Hard, one defeat ends the run
            if (difficulty === 'hard') keep(undefined);
            setTries(tries + 1);
            show('poster');
          }}
        />
      );
    const extra = { seed: Date.now(), effects: duelEffects(episode, run), defeats: run.defeats };
    return (
      <>
        <DuelScreen
          key={`${duel.id}-${tries}`}
          episode={episode}
          duel={duel}
          setup={duelSetup(greece, episode, duel, preparation, extra)}
          labels={duelLabels(episode, run)}
          paused={over === 'pause'}
          tools={tools}
          known={save.lessons}
          onLearn={(lesson) => update({ lessons: [...save.lessons, lesson] })}
          onEnd={(winner) => {
            if (winner === 'hero') goTo(winDuel(run, duel));
            else {
              keep({ run: { ...run, defeats: run.defeats + 1 }, preparation });
              show('defeat');
            }
          }}
        />
        {pause}
      </>
    );
  }
  return (
    <EndScreen
      difficulty={preparation.difficulty}
      onAgain={() => goTo(undefined)}
      onQuit={() => {
        keep(undefined);
        show('poster');
      }}
    />
  );
}

interface EndProps {
  difficulty: Difficulty;
  onAgain: () => void;
  onQuit: () => void;
}

/** After the victory, until the next scenes exist (lot 1b) */
function EndScreen({ difficulty, onAgain, onQuit }: EndProps) {
  const title = useTitleFocus();
  return (
    <Poster top={<Laurels difficulty={difficulty} />}>
      <h1 ref={title} tabIndex={-1}>
        {ui('end.title')}
      </h1>
      <p>{ui('end.soon')}</p>
      <button type="button" class="button main" onClick={onAgain}>
        {ui('end.again')}
      </button>
      <button type="button" class="button" onClick={onQuit}>
        {ui('end.quit')}
      </button>
    </Poster>
  );
}

/** Stands for the mythology and cycle screens until lot 1b */
function StartScreen(props: {
  episode: LoadedEpisode;
  onPick: (player: ExamplePlayer) => void;
  /** When a run was left */
  onResume: (() => void) | undefined;
}) {
  const { episode, onPick, onResume } = props;
  return (
    <Poster
      top={
        <>
          <span>{ui('name')}</span>
          <FullScreenButton />
        </>
      }
    >
      <h1>{greece.text(`heroes.${episode.hero}.name`)}</h1>
      <p>
        {episode.text('title')}. {ui('start.example')}
      </p>
      {onResume && (
        <button type="button" class="button main" onClick={onResume}>
          {ui('start.resume')}
        </button>
      )}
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
