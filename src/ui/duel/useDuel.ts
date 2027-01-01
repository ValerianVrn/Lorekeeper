import { useEffect, useRef, useState } from 'preact/hooks';
import {
  advance,
  createDuel,
  type DuelEvent,
  type DuelSetup,
  type DuelState,
  type HeroAction,
  heroAct,
  nextTurn,
  opponentAct,
  type Side,
} from '../../rules/duel.ts';
import type { Stage } from './stage.ts';
import { stepsLeft } from './steps.ts';

export interface DuelView {
  /** What the screen shows. During a blow, it follows the picture */
  state: DuelState;
  /** The last thing that happened, until time runs again */
  event?: DuelEvent | undefined;
  /** Everything waits for the player */
  choosing: boolean;
  /** The last movement is finished */
  over: boolean;
}

export interface DuelParts {
  stage: Stage;
  energy: Record<Side, HTMLElement>;
}

/** Health changes when the blow lands; the rest of the state follows the last event */
function shownAfter(shown: DuelState, event: DuelEvent): DuelState {
  if (event.type === 'aid') {
    return { ...shown, hero: { ...shown.hero, health: shown.hero.health + event.healed } };
  }
  if (event.type !== 'blow') return shown;
  const target = event.from === 'hero' ? 'opponent' : 'hero';
  const health = Math.max(0, shown[target].health - event.damage);
  const after = { ...shown, [target]: { ...shown[target], health } };
  const { opponent } = after;
  const pushed = event.pushed ?? 0;
  return { ...after, opponent: { ...opponent, health: opponent.health + pushed } };
}

/** `steps`: how far the way left changes, when the duel is won by reaching the opponent */
function movement(stage: Stage, event: DuelEvent, steps: number) {
  switch (event.type) {
    case 'blow':
      return stage.blow(event, steps);
    case 'trick':
      return stage.trick();
    case 'poise':
      return stage.poise();
    case 'dodge':
      return stage.dodge(event.kind);
    case 'protect':
      return stage.protect(event.who);
    case 'prepare':
      return stage.prepare();
    case 'song':
      return stage.sing(event.failed);
    case 'aid':
      return stage.aid(event.effect, event.healed);
    case 'end':
      return stage.end(event.winner);
  }
}

/** Runs a duel in real time. `connect` gives the parts of the screen that move, once they exist */
export function useDuel(setup: DuelSetup, connect: () => DuelParts, paused: boolean) {
  const [view, setView] = useState<DuelView>(() => ({
    state: createDuel(setup),
    choosing: false,
    over: false,
  }));
  const choose = useRef<((action: HeroAction) => void) | null>(null);
  const running = useRef<Stage>(null);

  useEffect(() => {
    const { stage, energy } = connect();
    running.current = stage;
    let state = view.state;
    let left = false;

    const run = async () => {
      // Time to see who is there
      await stage.wait(700);
      while (!state.winner && !left) {
        const { who, seconds } = nextTurn(state);
        const before = state;
        state = advance(state, seconds);
        for (const side of ['hero', 'opponent'] as const)
          stage.fill(energy[side], before[side].energy, state[side].energy, seconds * 1000);
        await stage.wait(seconds * 1000);

        let shown = state;
        let events: DuelEvent[];
        if (who === 'hero') {
          setView({ state, choosing: true, over: false });
          const action = await new Promise<HeroAction>((resolve) => {
            choose.current = resolve;
          });
          [state, events] = heroAct(state, action);
        } else [state, events] = opponentAct(state);
        energy[who].style.transform = `scaleX(${state[who].energy})`;

        for (const [index, event] of events.entries()) {
          setView({ state: shown, event, choosing: false, over: false });
          const after = shownAfter(shown, event);
          const steps = Math.abs(stepsLeft(shown.opponent) - stepsLeft(after.opponent));
          const { impact, end } = movement(stage, event, steps);
          await stage.wait(impact);
          shown = index === events.length - 1 ? state : after;
          setView({ state: shown, event, choosing: false, over: false });
          await stage.wait(end - impact);
        }
        // A dodge gives energy back during the opponent's turn
        energy.hero.style.transform = `scaleX(${Math.max(0, state.hero.energy)})`;
      }
      setView((last) => ({ ...last, over: true }));
    };
    run();
    return () => {
      left = true;
      stage.clear();
    };
  }, []);

  useEffect(() => {
    const update = () => {
      if (paused || document.hidden) running.current?.pause();
      else running.current?.resume();
    };
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, [paused]);

  const act = (action: HeroAction) => {
    choose.current?.(action);
    choose.current = null;
  };
  return { view, act };
}
