import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import type { Duel } from '../../../content/schema.ts';
import { Icon, type IconName, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { FIGURES, PLACES } from '../../art/registry.tsx';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
import { PROTECTED_DAMAGE } from '../../rules/constants.ts';
import {
  abilityDamage,
  attackDamage,
  canAct,
  type DuelSetup,
  type DuelState,
  type HeroAction,
  type Side,
  trickMultiplier,
} from '../../rules/duel.ts';
import { decimal } from '../../texts.ts';
import { useTitleFocus, useWide } from '../use.ts';
import './duel.css';
import type { Label } from './labels.ts';
import { type Lesson, nextLesson, sameLesson } from './lessons.ts';
import { duelLine } from './line.ts';
import { Stage } from './stage.ts';
import { useDuel } from './useDuel.ts';

const HERO = { x: 10, y: 172 };

interface Props {
  episode: LoadedEpisode;
  duel: Duel;
  setup: DuelSetup;
  labels: Label[];
  /** Stops time, for a sheet over the duel */
  paused?: boolean;
  /** Buttons over the picture */
  tools?: ComponentChildren;
  /** What the player already knows. Empty in the first duel */
  known: Lesson[];
  onLearn: (lesson: Lesson) => void;
  onEnd: (winner: Side) => void;
}

export function DuelScreen(props: Props) {
  const { episode, duel, setup, labels, paused = false, tools, known, onLearn, onEnd } = props;
  const names = {
    hero: greece.text(`heroes.${episode.hero}.name`),
    opponent: greece.text(`opponents.${duel.opponent}.name`),
  };
  const title = useTitleFocus();
  const wide = useWide();
  const shake = useRef<HTMLDivElement>(null);
  const hero = useRef<SVGGElement>(null);
  const opponent = useRef<SVGGElement>(null);
  const effects = useRef<SVGGElement>(null);
  const flash = useRef<SVGRectElement>(null);
  const energy = { hero: useRef<HTMLElement>(null), opponent: useRef<HTMLElement>(null) };
  const stand = greece.opponents[duel.opponent]?.stand ?? { x: 330, y: 118, scale: 1 };

  const connect = () => {
    const elements = {
      shake: there(shake.current),
      hero: there(hero.current),
      opponent: there(opponent.current),
      effects: there(effects.current),
      flash: there(flash.current),
    };
    const chests = {
      hero: [HERO.x + 160, HERO.y + 188],
      opponent: [stand.x + 160 * stand.scale, stand.y + 186 * stand.scale],
    } as const;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      stage: new Stage(elements, chests, calm),
      energy: { hero: there(energy.hero.current), opponent: there(energy.opponent.current) },
    };
  };
  const { view, act } = useDuel(setup, connect, paused);
  const { state, choosing, over } = view;

  const Place = PLACES[duel.place];
  const Hero = FIGURES[episode.hero];
  const Opponent = FIGURES[duel.opponent];
  const lesson = choosing ? nextLesson(state, known) : undefined;
  const won = over && state.winner === 'hero';

  const lost = over && state.winner === 'opponent';
  useEffect(() => {
    if (lost) onEnd('opponent');
  }, [lost]);

  const choose = (action: HeroAction) => {
    if (!choosing || !canAct(state, action)) return;
    if (lesson) onLearn(lesson);
    act(action);
  };

  return (
    <main class={`split duel${choosing ? ' choosing' : ''}`}>
      <h1 ref={title} tabIndex={-1} class="hidden">
        {episode.text(`${duel.id}.title`)}
      </h1>
      <div class="arena">
        {tools && <div class="arena-tools">{tools}</div>}
        <div class="shake" ref={shake}>
          <svg
            class="arena-picture"
            viewBox={wide ? '6 0 690 600' : '6 84 690 516'}
            preserveAspectRatio={wide ? 'xMidYMax slice' : 'xMidYMax meet'}
            role="img"
            aria-label={episode.text(`${duel.id}.picture`)}
          >
            {Place && <Place />}
            <rect x="-400" y="44" width="1700" height="560" fill="#070403" opacity=".55" />
            <g ref={opponent} class={`fighter${state.opponent.preparing ? ' preparing' : ''}`}>
              <g transform={`translate(${stand.x} ${stand.y}) scale(${stand.scale})`}>
                {Opponent && <Opponent expression="determined" />}
              </g>
            </g>
            <g ref={hero} class="fighter">
              <g class={`trick-${state.hero.trick * 2}`}>
                <g transform={`translate(${HERO.x} ${HERO.y})`}>
                  {Hero && <Hero expression="determined" />}
                </g>
              </g>
            </g>
            <Shield x={HERO.x + 160} y={HERO.y + 188} up={state.hero.protected} />
            <Shield
              x={stand.x + 160 * stand.scale}
              y={stand.y + 186 * stand.scale}
              up={state.opponent.protected}
              back
            />
            <g ref={effects} />
            <rect ref={flash} x="-400" width="1700" height="620" fill="#fff" opacity="0" />
          </svg>
        </div>
      </div>

      <div class="duel-panel">
        <div class="lives">
          {(['hero', 'opponent'] as const).map((side) => (
            <div key={side} class={`life ${side}`}>
              <span>{names[side]}</span>
              <span>
                {state[side].health}/{state[side].most}
              </span>
              <div class="life-bar">
                <i style={{ transform: `scaleX(${state[side].health / state[side].most})` }} />
              </div>
              <div class={`energy${side === 'hero' && choosing ? ' full' : ''}`}>
                <i ref={energy[side]} style="transform: scaleX(0)" />
              </div>
              <ul class="labels">
                {labels
                  .filter(({ who }) => who === side)
                  .map(({ icon, text, good }) => (
                    <li key={text} class={good ? 'label' : 'label bad'}>
                      <Icon name={icon} />
                      {text}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <p class="duel-line" aria-live="polite">
          {duelLine(episode, duel, view)}
        </p>

        {won ? (
          <button type="button" class="button main" onClick={() => onEnd('hero')}>
            {ui('scene.continue')}
          </button>
        ) : (
          <>
            <div class="turn" role="status">
              {choosing && (
                <>
                  <p class="turn-name">{ui('duel.turn', { hero: names.hero })}</p>
                  <p class="hidden">{lives(state, names)}</p>
                  {lesson && <p class="lesson">{lessonText(lesson, episode)}</p>}
                </>
              )}
            </div>
            <div class="aids">
              {state.hero.aids.map(({ id }, index) => {
                const Shape = OBJECTS[id as ObjectId];
                const name = greece.text(`aids.${id}.name`);
                const effect = greece.text(`aids.${id}.effect`);
                return (
                  <button
                    key={`${id}-${index}`}
                    type="button"
                    class={`aid${taught(lesson, { use: id })}`}
                    aria-label={`${name}. ${effect}`}
                    title={`${name}. ${effect}`}
                    aria-disabled={!choosing || !canAct(state, { use: id })}
                    onClick={() => choose({ use: id })}
                  >
                    <Shape />
                  </button>
                );
              })}
            </div>
            <div class="actions">
              {actions(state, episode).map(({ action, icon, name, effect }) => (
                <button
                  key={action}
                  type="button"
                  class={`action${taught(lesson, action)}`}
                  aria-disabled={!choosing || !canAct(state, action)}
                  data-off={!canAct(state, action) || undefined}
                  onClick={() => choose(action)}
                >
                  <Icon name={icon} />
                  <b>{name}</b>
                  <small>{effect}</small>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

function there<Part>(part: Part | null): Part {
  if (!part) throw new Error('The duel is not on the screen');
  return part;
}

/** Two arcs of light in front of a protected fighter */
function Shield({ x, y, up, back }: { x: number; y: number; up: boolean; back?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${back ? -1 : 1} 1)`} fill="none">
      <g class={up ? 'shield up' : 'shield'} stroke-linecap="round">
        <path d="M118 -120C178 -60 178 70 118 130" stroke="#bfe6ff" stroke-width="16" />
        <path d="M98 -100C148 -50 148 60 98 110" stroke="#7fb8e8" stroke-width="7" />
      </g>
    </g>
  );
}

const taught = (lesson: Lesson | undefined, action: HeroAction) =>
  lesson && sameLesson(lesson, action) ? ' taught' : '';

const lives = ({ hero, opponent }: DuelState, names: Record<Side, string>) =>
  ui('duel.lives', {
    hero: names.hero,
    health: hero.health,
    most: hero.most,
    opponent: names.opponent,
    'opponent-health': opponent.health,
    'opponent-most': opponent.most,
  });

function lessonText(lesson: Lesson, episode: LoadedEpisode): string {
  if (typeof lesson === 'object')
    return ui('duel.first.aid', {
      name: greece.text(`aids.${lesson.use}.name`),
      effect: greece.text(`aids.${lesson.use}.effect`),
    });
  return ui(`duel.first.${lesson}`, {
    ability: greece.text(`heroes.${episode.hero}.ability`),
    effect: greece.text(`heroes.${episode.hero}.ability-effect`),
  });
}

interface Button {
  action: Exclude<HeroAction, object>;
  icon: IconName;
  name: string;
  /** What it does now, from the rules */
  effect: string;
}

function actions(state: DuelState, episode: LoadedEpisode): Button[] {
  const { hero, setup } = state;
  const sentBack = abilityDamage(state);
  const ability =
    hero.recharge > 0
      ? ui('duel.ability.recharge', { turns: hero.recharge })
      : sentBack > 0
        ? ui('duel.ability.effect', { damage: sentBack })
        : ui('duel.ability.nothing');
  const trick =
    hero.trick === 1
      ? ui('duel.trick.ready')
      : ui('duel.trick.effect', { multiplier: decimal(trickMultiplier(state)) });
  return [
    {
      action: 'attack',
      icon: 'strength',
      name: ui('duel.attack.name'),
      effect: ui('duel.attack.effect', { damage: Math.round(attackDamage(state)) }),
    },
    { action: 'trick', icon: 'cunning', name: ui('duel.trick.name'), effect: trick },
    {
      action: 'protect',
      icon: 'defense',
      name: ui('duel.protect.name'),
      effect: ui('duel.protect.effect', { share: Math.round(100 * (1 - PROTECTED_DAMAGE)) }),
    },
    {
      action: 'ability',
      icon: setup.ability,
      name: greece.text(`heroes.${episode.hero}.ability`),
      effect: ability,
    },
  ];
}
