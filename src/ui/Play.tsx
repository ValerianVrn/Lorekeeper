import { useLayoutEffect, useState } from 'preact/hooks';
import type { Duel } from '../../content/schema.ts';
import { duelSetup, type Preparation } from '../battle.ts';
import { greece, type LoadedBattle, type LoadedEpisode, ui } from '../content.ts';
import {
  abilitiesNow,
  carriedWeapon,
  dropRun,
  finishRun,
  finishStory,
  hasMap,
  keepOutfit,
  keepRun,
  learn,
  levelOf,
  markRead,
  meet,
  otherTechniques,
  ownedWeapons,
  preparationFor,
  type Rewards,
  readied,
  spend,
  storyOf,
  takenTechniques,
  tryOn,
  worldOf,
} from '../game.ts';
import { CLUE_XP, type Stats, type TechniqueId } from '../rules/constants.ts';
import { noticedXp } from '../rules/progress.ts';
import {
  answer,
  backToLastChoice,
  canChooseAgain,
  chooseAgain,
  currentStep,
  duelEffects,
  lastChoice,
  type Run,
  skipFrom,
  startRun,
  uTurnAt,
  winDuel,
} from '../run.ts';
import type { PreparedRun, SavedRun } from '../save/save.ts';
import { type Arrival, arrivalAt, Curtain } from './Curtain.tsx';
import { CollectionScreen } from './collection/CollectionScreen.tsx';
import { DefeatScreen } from './DefeatScreen.tsx';
import { DuelScreen } from './duel/DuelScreen.tsx';
import { duelLabels } from './duel/labels.ts';
import { EndingScreen } from './ending/EndingScreen.tsx';
import { RewardsScreen } from './ending/RewardsScreen.tsx';
import { Gains, useGains } from './Gains.tsx';
import { useGame } from './game.tsx';
import { MomentScreen } from './moment/MomentScreen.tsx';
import { PauseButton, PauseSheet } from './PauseSheet.tsx';
import { SceneScreen } from './SceneScreen.tsx';
import { SetupScreen } from './setup/SetupScreen.tsx';
import { MapScreen } from './stars/MapScreen.tsx';
import { FullScreenButton, LayerButton } from './Tools.tsx';
import { useWide } from './use.ts';

interface Props {
  episode: LoadedEpisode;
  /** The one the player came from, for the collection */
  cycle: string | undefined;
  /** `finished` after the rewards */
  onLeave: (finished?: true) => void;
}

/**
 * One episode, from the hero setup to the rewards. A story episode has no setup: it opens on its
 * first scene. A run that was left goes on where it was
 */
export function Play({ episode, cycle, onLeave }: Props) {
  const { save, update, covered } = useGame();
  /** Before the run begins. Once it has, the save holds it */
  const battle = episode.kind === 'battle' ? episode : undefined;
  const [draft, prepare] = useState<Preparation | undefined>(
    () => battle && preparationFor(save, greece, battle),
  );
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
  const [first] = useState(
    () => saved?.run ?? (battle ? undefined : startRun(episode, abilitiesNow(save, greece))),
  );
  useLayoutEffect(() => {
    if (!saved && first) update((last) => keepRun(last, episode.id, { run: first }));
  }, []);
  /** What is on the screen. The save goes first: the screen follows behind the curtain */
  const [shown, setShown] = useState<Run | undefined>(first);
  /** Black screen that names the next place or duel, then opens on it */
  const [curtain, draw] = useState<{ arrival: Arrival; to: Run; black: boolean } | undefined>(
    () => {
      const arrival = first && arrivalAt(episode, first.step);
      return arrival && { arrival, to: first, black: true };
    },
  );
  /** Behind a curtain, everything is new */
  const [visit, setVisit] = useState(0);
  const [gains, giveGains] = useGains();
  /** The collection, opened from the hero setup, which waits as it was */
  const [browsing, browse] = useState<'collection' | 'map'>();
  /** The hero before the map was opened: what has grown since is shown */
  const [before, remember] = useState<Stats>();
  const world = worldOf(save, greece);
  /** A duel has no room for what an answer gave: its bars are there */
  const duelling = episode.duels.some(({ id }) => id === (curtain?.to ?? shown)?.step);
  // Until the run begins, the hero follows the stars just lit
  const preparation =
    saved?.preparation ?? (battle && draft && readied(save, greece, battle, draft));
  const difficulty = preparation?.difficulty;

  /** What this moment of the tale teaches, if it is new */
  const toLearn = (technique: TechniqueId | undefined) =>
    technique && !world.techniques.learned.includes(technique) ? technique : undefined;

  const readIds = save.read[episode.id] ?? [];
  /** The story never closes a pause opened just before it moved on */
  const uncover = () => show((what) => (what === 'pause' ? what : undefined));
  /** Shows the next step, after its black screen if it has one */
  const moveTo = (next: Run) => {
    const arrival = arrivalAt(episode, next.step);
    if (arrival) return draw({ arrival, to: next, black: false });
    setShown(next);
    uncover();
  };

  if (rewards)
    return <RewardsScreen episode={episode} rewards={rewards} onContinue={() => onLeave(true)} />;
  if (browsing === 'map') return <MapScreen mythology={greece} onBack={() => browse(undefined)} />;
  if (browsing)
    return (
      <CollectionScreen
        back={ui('collection.back')}
        content={greece}
        cycle={cycle}
        onBack={() => browse(undefined)}
      />
    );
  return (
    <>
      {screen()}
      {curtain && (
        <Curtain
          key={curtain.to.step}
          episode={episode}
          arrival={curtain.arrival}
          black={curtain.black}
          onBlack={() => {
            if (curtain.black) return;
            setShown(curtain.to);
            setVisit((count) => count + 1);
            uncover();
          }}
          onDone={() => draw(undefined)}
          // The duel behind is made again with it
          onSwap={() => setVisit((count) => count + 1)}
        >
          {!duelling && <Gains {...gains} />}
        </Curtain>
      )}
      {!duelling && <Gains {...gains} first />}
    </>
  );

  /** Another try is announced again when there is another weapon or technique to choose */
  function retry() {
    const choice =
      ownedWeapons(save, greece).length > 1 ||
      otherTechniques(world, saved?.preparation?.abilities).length > 0;
    if (!saved || !lost || !choice) return show(undefined);
    draw({ arrival: { duel: lost }, to: saved.run, black: false });
  }

  function screen() {
    if (battle && preparation) {
      const before = preparing(battle, preparation);
      if (before) return before;
    }
    if (!saved || !shown) return null;
    return playing(saved, shown);
  }

  /** Before the story, or between two tries at a duel */
  function preparing(battle: LoadedBattle, preparation: Preparation) {
    const { difficulty } = preparation;
    const restart = () => {
      update((last) => {
        const next = dropRun(last, episode.id);
        prepare({ ...preparationFor(next, greece, battle), difficulty });
        return next;
      });
      setShown(undefined);
      show(undefined);
    };
    if (over === 'defeat' && lost)
      return (
        <DefeatScreen
          episode={episode}
          duel={lost}
          difficulty={difficulty}
          lastChoice={saved && lastChoice(saved.run)}
          onRetry={retry}
          onChangeSetup={() => show('setup')}
          onLastChoice={() => {
            if (saved) goTo(backToLastChoice(saved.run))();
          }}
          onRestart={restart}
          onQuit={() => onLeave()}
        />
      );

    if (!shown || over === 'setup') {
      const change = (next: Preparation) => {
        if (!saved) prepare(next);
        update((last) => {
          const dressed = keepOutfit(last, episode.hero, next);
          return saved ? keepRun(dressed, episode.id, { ...saved, preparation: next }) : dressed;
        });
      };
      return (
        <SetupScreen
          episode={battle}
          preparation={preparation}
          onChange={change}
          runLevel={shown && saved?.level}
          onCollection={() => browse('collection')}
          onMap={
            saved || !hasMap(save, greece)
              ? undefined
              : () => {
                  remember(preparation.stats);
                  browse('map');
                }
          }
          before={before}
          onBack={() => (saved ? show('defeat') : onLeave())}
          onBegin={() => {
            if (saved) return retry();
            const run = startRun(episode, preparation.abilities);
            // Set now, and kept through defeats and pauses
            update((last) => {
              const level = levelOf(last, greece, episode.id, preparation.difficulty);
              return keepRun(last, episode.id, { run, preparation, level });
            });
            moveTo(run);
          }}
        />
      );
    }
    return undefined;
  }

  /** Saved at once. What it gives moves the screen on, when it is time */
  function goTo(next: Run) {
    update((last) => {
      const current = last.runs[episode.id];
      if (!current) return last;
      const left = episode.scenes.find(({ id }) => id === current.run.step);
      const read = markRead(last, episode.id, current.run.step);
      const seen = learn(read, greece, left?.technique);
      return keepRun(seen, episode.id, { ...current, run: next });
    });
    return () => moveTo(next);
  }

  /** « Demi-tour »: what the scene teaches is not learned, since it has not been left */
  function takeBack() {
    update((last) => {
      const current = last.runs[episode.id];
      if (!current) return last;
      const seen = markRead(last, episode.id, current.run.step);
      return keepRun(seen, episode.id, { ...current, run: chooseAgain(current.run) });
    });
    // The same place, a moment ago: nothing is announced again
    if (shown) setShown(chooseAgain(shown));
  }

  function playing(saved: SavedRun, run: Run) {
    const step = currentStep(episode, run);
    if (step.type === 'end')
      return (
        <EndingScreen
          key={visit}
          episode={episode}
          covered={Boolean(curtain)}
          onContinue={() =>
            update((last) => {
              const [next, earned] =
                episode.kind === 'story'
                  ? finishStory(last, greece, episode, run)
                  : finishRun(last, greece, episode, prepared(saved));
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
      <PauseSheet
        within={step.type === 'duel' ? 'duel' : 'scene'}
        hero={step.type === 'duel' ? episode.hero : undefined}
        onResume={() => show(undefined)}
        onQuit={() => onLeave()}
      />
    );

    if (step.type === 'scene') {
      const { scene } = step;
      return (
        <>
          <SceneScreen
            key={visit}
            episode={episode}
            scene={scene}
            covered={Boolean(curtain)}
            paused={over === 'pause' || covered}
            tools={tools}
            learns={toLearn(scene.technique)}
            uTurn={uTurnAt(episode, run)}
            onAnswer={(choice) => {
              const card =
                choice.card && !save.cards.includes(choice.card) ? choice.card : undefined;
              // A clue pays once: played again, the eye only recalls it
              const known = storyOf(save, episode.id).clues.includes(scene.id);
              const xp = difficulty ? noticedXp(difficulty) : CLUE_XP;
              giveGains({ card, ...(choice.noticed && (known ? { known } : { xp })) });
              return goTo(answer(run, choice));
            }}
            onChooseAgain={canChooseAgain(episode, run) ? takeBack : undefined}
            onContinue={() => scene.next && goTo({ ...run, step: scene.next })()}
            skip={skipFrom(episode, scene, readIds)}
            onSkip={(step) => goTo({ ...run, step })()}
          />
          {pause}
        </>
      );
    }

    if (step.type === 'moment') {
      const { moment } = step;
      return (
        <>
          <MomentScreen
            key={visit}
            episode={episode}
            moment={moment}
            covered={Boolean(curtain)}
            paused={over === 'pause' || covered}
            tools={tools}
            known={readIds.includes(moment.id)}
            onEnd={() => goTo({ ...run, step: moment.next })()}
          />
          {pause}
        </>
      );
    }

    if (!battle) return null;
    const { duel } = step;
    const ready = prepared(saved);
    const extra = {
      seed: Date.now(),
      recommended: ready.level,
      effects: duelEffects(episode, run),
      techniques: takenTechniques(world, ready.preparation.abilities),
      weapon: carriedWeapon(save, greece),
      defeats: run.defeats,
    };
    const finish = (winner: 'hero' | 'opponent', left: string[]) => {
      if (winner === 'hero') {
        const won = winDuel(run, duel);
        update((last) => {
          const met = learn(meet(last, greece, duel.opponent), greece, duel.technique);
          const [next, rest] = spend(met, greece, ready, left);
          return keepRun(next, episode.id, { ...rest, run: won });
        });
        moveTo(won);
        return;
      }
      const beaten = { ...run, defeats: run.defeats + 1 };
      update((last) => {
        // In Hard, one defeat ends the run, and what was used is lost
        const met = meet(last, greece, duel.opponent);
        if (difficulty === 'hard') return dropRun(spend(met, greece, ready, left)[0], episode.id);
        return keepRun(met, episode.id, { ...saved, run: beaten });
      });
      setShown(beaten);
      prepare(ready.preparation);
      lose(duel);
      setTries(tries + 1);
      show('defeat');
    };
    return (
      <>
        <DuelScreen
          key={`${duel.id}-${visit}-${tries}`}
          covered={Boolean(curtain)}
          episode={episode}
          duel={duel}
          setup={duelSetup(greece, battle, duel, ready.preparation, extra)}
          weapon={extra.weapon}
          labels={duelLabels(episode, run, duel.goal)}
          paused={over === 'pause' || covered}
          tools={tools}
          known={save.lessons}
          onLearn={(lesson) => update((last) => ({ ...last, lessons: [...last.lessons, lesson] }))}
          onTry={(technique) => update((last) => tryOn(last, greece, duel.opponent, technique))}
          learns={toLearn(duel.technique)}
          onEnd={finish}
        />
        {pause}
      </>
    );
  }
}

/** A battle episode never begins without what the hero brings to it */
function prepared({ run, preparation, level }: SavedRun): PreparedRun {
  if (!preparation || !level) throw new Error('A battle without its preparation');
  return { run, preparation, level };
}
