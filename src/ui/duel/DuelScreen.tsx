import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import type { Duel } from '../../../content/schema.ts';
import { Icon, type IconName, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { FIGURES, PLACES } from '../../art/registry.tsx';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
import { ABILITIES } from '../../rules/constants.ts';
import {
  abilityMoment,
  canAct,
  type DuelSetup,
  type DuelState,
  type HeroAction,
  type Side,
} from '../../rules/duel.ts';
import { PowerPage } from '../power/PowerPage.tsx';
import { isCalm, useTitleFocus, useWide } from '../use.ts';
import { AidSheet } from './AidSheet.tsx';
import './duel.css';
import { LifeBar } from './LifeBar.tsx';
import type { Label } from './labels.ts';
import {
  abilityLesson,
  actionOf,
  type Lesson,
  nextLesson,
  powerIsNew,
  sameLesson,
} from './lessons.ts';
import { duelHint, duelLine } from './line.ts';
import { type Anchor, Stage } from './stage.ts';
import { useDuel } from './useDuel.ts';

interface Stand {
  x: number;
  y: number;
  scale: number;
}
/** Where the fighters stand. On a computer they stand further apart, and higher, over the buttons */
const HERO: Stand = { x: 10, y: 172, scale: 1 };
const HERO_WIDE: Stand = { x: -110, y: 128, scale: 1 };
const further = ({ x, y, scale }: Stand): Stand => ({ x: x + 65, y: y + 10, scale: scale * 0.9 });

interface Props {
  episode: LoadedEpisode;
  duel: Duel;
  setup: DuelSetup;
  labels: Label[];
  /** Stops time, for a sheet over the duel */
  paused?: boolean;
  /** The curtain is still down */
  covered?: boolean;
  /** Buttons over the picture */
  tools?: ComponentChildren;
  /** What the player already knows. Empty in the first duel */
  known: Lesson[];
  onLearn: (lesson: Lesson) => void;
  /** With the objects that were not used */
  onEnd: (winner: Side, left: string[]) => void;
}

export function DuelScreen(props: Props) {
  const {
    episode,
    duel,
    setup,
    labels,
    paused = false,
    covered = false,
    tools,
    known,
    onLearn,
    onEnd,
  } = props;
  const names = {
    hero: greece.text(`heroes.${episode.hero}.name`),
    opponent: greece.text(`opponents.${duel.opponent}.name`),
  };
  const title = useTitleFocus(covered ? undefined : duel.id);
  const wide = useWide();
  const shake = useRef<HTMLDivElement>(null);
  const hero = useRef<SVGGElement>(null);
  const opponent = useRef<SVGGElement>(null);
  const effects = useRef<SVGGElement>(null);
  const flash = useRef<SVGRectElement>(null);
  const energy = { hero: useRef<HTMLElement>(null), opponent: useRef<HTMLElement>(null) };
  const opponentKind = greece.opponents[duel.opponent];
  const near = opponentKind?.stand ?? { x: 330, y: 118, scale: 1 };
  const stands = wide
    ? { hero: HERO_WIDE, opponent: further(near) }
    : { hero: HERO, opponent: near };
  const chest = ({ x, y, scale }: Stand): Anchor => ({
    x: x + 160 * scale,
    y: y + 187 * scale,
    top: wide ? 190 : y + 15,
  });
  const anchors = { hero: chest(stands.hero), opponent: chest(stands.opponent) };
  const chests = useRef(anchors);
  chests.current = anchors;

  const connect = () => {
    const elements = {
      shake: there(shake.current),
      hero: there(hero.current),
      opponent: there(opponent.current),
      effects: there(effects.current),
      flash: there(flash.current),
    };
    return {
      stage: new Stage(elements, () => chests.current, isCalm(), opponentKind?.gaze),
      energy: { hero: there(energy.hero.current), opponent: there(energy.opponent.current) },
    };
  };
  /** The object whose sheet is open. Time stops while it is read */
  const [reading, read] = useState<string>();
  const { view, act } = useDuel(setup, connect, paused || covered || reading !== undefined);
  const { state, choosing, over } = view;

  const Place = PLACES[duel.place];
  const Hero = FIGURES[duel.figure ?? episode.hero];
  const Opponent = FIGURES[duel.opponent];
  const lesson = choosing ? nextLesson(state, known) : undefined;
  const presents = choosing && powerIsNew(state, known);
  /** At rest while time runs, it only says whether it is recharged */
  const usable = canAct(state, 'ability') ? 'ready' : 'rest';
  const moment = choosing ? abilityMoment(state) : usable;
  const won = over && state.winner === 'hero';

  const end = (winner: Side) =>
    onEnd(
      winner,
      state.hero.aids.map(({ id }) => id),
    );
  const lost = over && state.winner === 'opponent';
  useEffect(() => {
    if (lost) end('opponent');
  }, [lost]);

  const choose = (action: HeroAction) => {
    if (!choosing || !canAct(state, action)) return;
    if (lesson) onLearn(lesson);
    act(action);
  };

  const hint = duelHint(episode, duel, view);
  return (
    <main class={`duel${choosing ? ' choosing' : ''}`}>
      <h1 ref={title} tabIndex={-1} class="hidden">
        {episode.text(`${duel.id}.title`)}
      </h1>
      <div class="arena">
        <div class="shake" ref={shake}>
          <svg
            class="arena-place"
            viewBox={wide ? '-190 0 1066 600' : '6 0 690 600'}
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
          >
            {Place && <Place />}
            <rect x="-400" width="1700" height="600" fill="#070403" opacity=".48" />
          </svg>
          <svg
            class="arena-fighters"
            viewBox={wide ? '-190 0 1066 600' : '6 84 690 516'}
            preserveAspectRatio="xMidYMax meet"
            role="img"
            aria-label={episode.text(`${duel.id}.picture`)}
          >
            <g ref={opponent} class={`fighter${state.opponent.preparing ? ' preparing' : ''}`}>
              <g transform={standing(stands.opponent)}>
                {Opponent && <Opponent expression="determined" />}
              </g>
            </g>
            <g ref={hero} class="fighter">
              <g class={`trick-${state.hero.trick * 2}`}>
                <g transform={standing(stands.hero)}>{Hero && <Hero expression="determined" />}</g>
              </g>
            </g>
            <Wings at={anchors.hero} up={state.hero.dodging} />
            <Shield at={anchors.hero} up={state.hero.protected} />
            <Shield at={anchors.opponent} up={state.opponent.protected} back />
            <g ref={effects} />
            <rect
              ref={flash}
              x="-1200"
              y="-1200"
              width="3200"
              height="1900"
              fill="#fff"
              opacity="0"
            />
          </svg>
        </div>
      </div>

      <div class="lives">
        {(['hero', 'opponent'] as const).map((side) => (
          <div key={side} class={`life ${side}`}>
            <p class="life-name">{names[side]}</p>
            <LifeBar health={state[side].health} most={state[side].most} />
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
            {side === 'hero' && <TrickSign left={state.hero.trick} />}
          </div>
        ))}
        {tools && <div class="duel-tools">{tools}</div>}
      </div>

      <div class="says">
        <p class="hint" aria-live="polite">
          {hint && <span>{hint}</span>}
          {state.opponent.plain && state.opponent.preparing && (
            <b class="told">
              <Icon name="eye" /> {ui('duel.big-blow')}
            </b>
          )}
        </p>
        {lesson && <p class="lesson">{lessonText(lesson)}</p>}
      </div>
      <p class="hidden" aria-live="polite">
        {duelLine(episode, duel, view)}
      </p>
      <div class="hidden" role="status">
        {choosing && (
          <>
            <p>{ui('duel.turn', { hero: names.hero })}</p>
            <p>{lives(state, names)}</p>
            {state.hero.trick > 0 && <p>{trickText(state.hero.trick)}</p>}
            {state.hero.dodging && <p>{ui('duel.dodge-ready')}</p>}
          </>
        )}
      </div>

      {won ? (
        <div class="duel-panel won">
          <p class="victory">{episode.text(`${duel.id}.victory`)}</p>
          <button type="button" class="button main" onClick={() => end('hero')}>
            {ui('scene.continue')}
          </button>
        </div>
      ) : (
        <div class="duel-panel">
          <div class="actions">
            {ACTIONS.map((action) => {
              const isAbility = action === 'ability';
              const { ability } = setup;
              const ready = action === 'attack' && state.hero.trick > 0;
              const waited = 1 - state.hero.recharge / ABILITIES[ability].recharge;
              return (
                <button
                  key={action}
                  type="button"
                  class={`action${taught(lesson, action)}${ready ? ' ready' : ''}${isAbility ? ` power ${moment}` : ''}`}
                  aria-disabled={!choosing || !canAct(state, action)}
                  data-off={!canAct(state, action) || undefined}
                  onClick={() => choose(action)}
                >
                  <Icon name={isAbility ? ability : ICONS[action]} />
                  {isAbility ? (
                    <span>
                      <small>{ui('power.name')}</small>{' '}
                      {greece.text(`heroes.${episode.hero}.ability`)}
                      {moment === 'best' && <span class="hidden">, {ui('power.best')}</span>}
                    </span>
                  ) : (
                    ui(`duel.${action}.name`)
                  )}
                  {isAbility && state.hero.recharge > 0 && (
                    <span class="recharge">
                      <i class="recharged" style={{ width: `${100 * waited}%` }} />
                      <span class="hidden">{ui('duel.recharging')}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div class="aids">
            {state.hero.aids.map(({ id }, index) => {
              const Shape = OBJECTS[id as ObjectId];
              return (
                <button
                  key={`${id}-${index}`}
                  type="button"
                  class={`aid${taught(lesson, { use: id })}`}
                  aria-haspopup="dialog"
                  data-off={!canAct(state, { use: id }) || undefined}
                  onClick={() => read(id)}
                >
                  <Shape />
                  {greece.text(`aids.${id}.name`)}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {presents && (
        <PowerPage hero={episode.hero} onClose={() => onLearn(abilityLesson(setup.ability))} />
      )}
      {reading && (
        <AidSheet
          id={reading}
          canUse={choosing && canAct(state, { use: reading })}
          swift={state.hero.itemEffects.includes('swift-aid')}
          onUse={() => choose({ use: reading })}
          onClose={() => read(undefined)}
        />
      )}
    </main>
  );
}

type Action = Exclude<HeroAction, object>;
const ACTIONS: readonly Action[] = ['attack', 'trick', 'protect', 'ability'];
const ICONS: Record<Exclude<Action, 'ability'>, IconName> = {
  attack: 'strength',
  trick: 'cunning',
  protect: 'defense',
};

const standing = ({ x, y, scale }: Stand) => `translate(${x} ${y}) scale(${scale})`;

function there<Part>(part: Part | null): Part {
  if (!part) throw new Error('The duel is not on the screen');
  return part;
}

const trickText = (left: number) => ui(left < 1 ? 'duel.trick.weakened' : 'duel.trick.ready');

/** Stays until an attack uses the trick. A blow that weakens it empties half of the sign */
function TrickSign({ left }: { left: number }) {
  return (
    <p class={left ? 'trick-sign' : 'trick-sign none'} aria-hidden={left === 0}>
      <span class="trick-dot" style={{ '--left': `${100 * left}%` }}>
        <Icon name="cunning" />
      </span>
      <span aria-hidden="true">{ui('stats.cunning')}</span>
      <span class="hidden">{left > 0 && trickText(left)}</span>
    </p>
  );
}

/** Two arcs of light in front of a protected fighter */
function Shield({ at, up, back }: { at: Anchor; up: boolean; back?: boolean }) {
  return (
    <g transform={`translate(${at.x} ${at.y}) scale(${back ? -1 : 1} 1)`} fill="none">
      <g class={up ? 'shield up' : 'shield'} stroke-linecap="round">
        <path d="M118 -120C178 -60 178 70 118 130" stroke="#bfe6ff" stroke-width="16" />
        <path d="M98 -100C148 -50 148 60 98 110" stroke="#7fb8e8" stroke-width="7" />
      </g>
    </g>
  );
}

/** Two wings beside a hero ready to dodge */
function Wings({ at, up }: { at: Anchor; up: boolean }) {
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <g class={up ? 'shield up' : 'shield'}>
        {[-1, 1].map((side) => (
          <path
            key={side}
            transform={`translate(${side * 96} -28) scale(${side} 1)`}
            d="M0 40C6 0 40 -34 92 -52C86 -34 78 -24 64 -16C76 -18 84 -18 90 -20C82 -4 70 4 56 8C66 8 72 10 78 10C64 26 34 44 0 40Z"
            fill="#fff0d6"
            stroke="#ffd35c"
            stroke-width="5"
            stroke-linejoin="round"
          />
        ))}
      </g>
    </g>
  );
}

const taught = (lesson: Lesson | undefined, action: HeroAction) =>
  lesson && sameLesson(actionOf(lesson), action) ? ' taught' : '';

const lives = ({ hero, opponent }: DuelState, names: Record<Side, string>) =>
  ui('duel.lives', {
    hero: names.hero,
    health: hero.health,
    most: hero.most,
    opponent: names.opponent,
    'opponent-health': opponent.health,
    'opponent-most': opponent.most,
  });

function lessonText(lesson: Lesson): string {
  if (typeof lesson === 'object')
    return ui('duel.first.aid', {
      name: greece.text(`aids.${lesson.use}.name`),
      effect: greece.text(`aids.${lesson.use}.effect`),
    });
  return ui(`duel.first.${actionOf(lesson)}`);
}
