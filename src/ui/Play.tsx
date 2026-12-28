import { useState } from 'preact/hooks';
import type { Duel } from '../../content/schema.ts';
import { duelSetup, type Preparation } from '../battle.ts';
import { greece, type LoadedEpisode } from '../content.ts';
import {
  dropRun,
  finishRun,
  keepOutfit,
  keepRun,
  markRead,
  preparationFor,
  type Rewards,
  spend,
} from '../game.ts';
import {
  answer,
  backToLastChoice,
  currentStep,
  duelEffects,
  lastChoice,
  type Run,
  skipFrom,
  startRun,
  winDuel,
} from '../run.ts';
import { DefeatScreen } from './DefeatScreen.tsx';
import { DuelScreen } from './duel/DuelScreen.tsx';
import { duelLabels } from './duel/labels.ts';
import { EndingScreen } from './ending/EndingScreen.tsx';
import { RewardsScreen } from './ending/RewardsScreen.tsx';
import { useGame } from './game.tsx';
import { PauseButton, PauseSheet } from './PauseSheet.tsx';
import { SceneScreen } from './SceneScreen.tsx';
import { SetupScreen } from './setup/SetupScreen.tsx';
import { FullScreenButton, LayerButton } from './Tools.tsx';
import { useWide } from './use.ts';

interface Props {
  episode: LoadedEpisode;
  /** `finished` after the rewards */
  onLeave: (finished?: true) => void;
}

/** One episode, from the hero setup to the rewards. A run that was left goes on where it was */
export function Play({ episode, onLeave }: Props) {
  const { save, update, covered } = useGame();
  /** Before the run begins. Once it has, the save holds it */
  const [draft, prepare] = useState<Preparation>(() => preparationFor(save, greece, episode));
  /** Over the run: a sheet, or the setup changed after a defeat */
  const [over, show] = useState<'pause' | 'defeat' | 'setup'>();
  /** The duel just lost: in Hard, the run has already ended */
  const [lost, lose] = useState<Duel>();
  const [rewards, reward] = useState<Rewards>();
  /** Each try at a duel is a new one */
  const [tries, setTries] = useState(0);
  /** On a phone, the button is in the pause sheet: the bars need the room */
  const wide = useWide();

  const saved = save.runs[episode.id];
  const difficulty = (saved?.preparation ?? draft).difficulty;

  if (rewards)
    return <RewardsScreen episode={episode} rewards={rewards} onContinue={() => onLeave(true)} />;

  const restart = () => {
    update((last) => {
      const next = dropRun(last, episode.id);
      prepare({ ...preparationFor(next, greece, episode), difficulty });
      return next;
    });
    show(undefined);
  };
  if (over === 'defeat' && lost)
    return (
      <DefeatScreen
        episode={episode}
        duel={lost}
        difficulty={difficulty}
        lastChoice={saved && lastChoice(saved.run)}
        onRetry={() => show(undefined)}
        onChangeSetup={() => show('setup')}
        onLastChoice={() => {
          if (saved) goTo(backToLastChoice(saved.run));
        }}
        onRestart={restart}
        onQuit={() => onLeave()}
      />
    );

  if (!saved || over === 'setup') {
    const change = (next: Preparation) => {
      if (!saved) prepare(next);
      update((last) => {
        const dressed = keepOutfit(last, episode.hero, next);
        return saved ? keepRun(dressed, episode.id, { ...saved, preparation: next }) : dressed;
      });
    };
    return (
      <SetupScreen
        episode={episode}
        preparation={saved?.preparation ?? draft}
        onChange={change}
        resuming={Boolean(saved)}
        onBack={() => (saved ? show('defeat') : onLeave())}
        onBegin={() => {
          if (!saved)
            update((last) =>
              keepRun(last, episode.id, { run: startRun(episode), preparation: draft }),
            );
          show(undefined);
        }}
      />
    );
  }

  const { run, preparation } = saved;
  const read = save.read[episode.id] ?? [];
  function goTo(next: Run) {
    update((last) => {
      const current = last.runs[episode.id];
      if (!current) return last;
      const seen = markRead(last, episode.id, current.run.step);
      return keepRun(seen, episode.id, { ...current, run: next });
    });
    show(undefined);
  }

  const step = currentStep(episode, run);
  if (step.type === 'end')
    return (
      <EndingScreen
        episode={episode}
        onContinue={() =>
          update((last) => {
            const [next, earned] = finishRun(last, greece, episode, saved);
            reward(earned);
            return next;
          })
        }
      />
    );

  const tools = (
    <>
      {wide && <FullScreenButton />}
      {wide && step.type === 'duel' && <LayerButton layer="guide" tab="duel" />}
      <PauseButton onPause={() => show('pause')} />
    </>
  );
  const pause = over === 'pause' && (
    <PauseSheet within={step.type} onResume={() => show(undefined)} onQuit={() => onLeave()} />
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
          skip={skipFrom(episode, scene, read)}
          onSkip={(step) => goTo({ ...run, step })}
        />
        {pause}
      </>
    );
  }

  const { duel } = step;
  const extra = { seed: Date.now(), effects: duelEffects(episode, run), defeats: run.defeats };
  const finish = (winner: 'hero' | 'opponent', left: string[]) => {
    if (winner === 'hero') {
      update((last) => {
        const [next, rest] = spend(last, saved, left);
        return keepRun(next, episode.id, { ...rest, run: winDuel(run, duel) });
      });
      return;
    }
    update((last) => {
      // In Hard, one defeat ends the run, and what was used is lost
      if (difficulty === 'hard') return dropRun(spend(last, saved, left)[0], episode.id);
      return keepRun(last, episode.id, { ...saved, run: { ...run, defeats: run.defeats + 1 } });
    });
    prepare(preparation);
    lose(duel);
    setTries(tries + 1);
    show('defeat');
  };
  return (
    <>
      <DuelScreen
        key={`${duel.id}-${tries}`}
        episode={episode}
        duel={duel}
        setup={duelSetup(greece, episode, duel, preparation, extra)}
        labels={duelLabels(episode, run)}
        paused={over === 'pause' || covered}
        tools={tools}
        known={save.lessons}
        onLearn={(lesson) => update((last) => ({ ...last, lessons: [...last.lessons, lesson] }))}
        onEnd={finish}
      />
      {pause}
    </>
  );
}
