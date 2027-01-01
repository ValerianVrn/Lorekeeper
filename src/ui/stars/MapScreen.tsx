import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon, type IconName, StarGem } from '../../art/icons.tsx';
import { FIGURES } from '../../art/registry.tsx';
import { type Mythology, ui } from '../../content.ts';
import {
  lightStar,
  openConstellations,
  READY_ABILITIES,
  seeMap,
  starsWaiting,
  takeBackStar,
  worldOf,
} from '../../game.ts';
import { type ConstellationAbility, STATS } from '../../rules/constants.ts';
import { isWhole, type Lit, litCount, litIn, starStats } from '../../rules/stars.ts';
import { useGame } from '../game.tsx';
import { isCalm, useTitleFocus } from '../use.ts';
import { current, waitingText } from './MapButton.tsx';
import { showLight, showWhole } from './movements.ts';
import { StarMap, type Touched } from './StarMap.tsx';
import './stars.css';

const ABILITY_ICONS: Record<ConstellationAbility, IconName> = {
  'extra-item': 'add',
  'choose-again': 'undo',
  'third-technique': 'techniques',
  'known-styles': 'eye',
};

interface Props {
  mythology: Mythology;
  onBack: () => void;
}

/** The map of a mythology, one constellation at a time. A star is lit by a tap, and stays lit */
export function MapScreen({ mythology, onBack }: Props) {
  const { save, update } = useGame();
  const { constellations, text } = mythology;
  const title = useTitleFocus();
  const { stars } = worldOf(save, mythology);
  const waiting = starsWaiting(save, mythology);
  const open = openConstellations(save, mythology).map(({ id }) => id);
  /** The place in the list of the constellation on the screen, and whether the whole map is */
  const [at, turn] = useState(() =>
    Math.max(0, constellations.indexOf(current(save, mythology) ?? (constellations[0] as never))),
  );
  const [whole, widen] = useState(false);
  /** The stars lit since the map was opened, which can still be taken back */
  const [undo, setUndo] = useState<string[]>([]);
  /** What the totals say: they wait for the light to arrive */
  const [told, tell] = useState<{ stars: Lit; gain?: Touched }>({ stars });
  /** The star just lit, whose light runs along the line */
  const [lighting, setLighting] = useState<Touched>();
  const sky = useRef<SVGSVGElement>(null);
  const gift = useRef<HTMLDivElement>(null);

  useEffect(() => update((last) => seeMap(last, mythology)), []);

  const shown = constellations[at];
  const go = (step: number) => {
    widen(false);
    turn((place) => (place + step + constellations.length) % constellations.length);
  };
  const light = ({ id, place }: Touched) => {
    const next = lightStar(save, mythology, id, place);
    if (next === save) return;
    update((last) => lightStar(last, mythology, id, place));
    setUndo([...undo, id]);
    setLighting({ id, place });
  };
  const takeBack = () => {
    const id = undo.at(-1);
    if (!id) return;
    update((last) => takeBackStar(last, mythology, id));
    setUndo(undo.slice(0, -1));
    setLighting(undefined);
    // Back where it happens
    turn(constellations.findIndex((each) => each.id === id));
  };
  useLayoutEffect(() => {
    if (!lighting) return tell({ stars });
    const constellation = constellations.find(({ id }) => id === lighting.id);
    if (!sky.current || !constellation) return;
    return showLight(sky.current, constellation, lighting.place, () => {
      tell({ stars, gain: lighting });
      if (isWhole(constellation, stars)) showWhole(sky.current, gift.current);
    });
  }, [stars, lighting]);

  useEffect(() => {
    const press = ({ key }: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return;
      if (key === 'ArrowRight' || key === 'ArrowLeft') go(key === 'ArrowRight' ? 1 : -1);
    };
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  }, []);
  /** A swipe turns the page. The click that ends it lights nothing */
  const from = useRef<{ x: number; y: number }>(undefined);
  const swiped = useRef(false);

  if (!shown) return null;
  const isOpen = open.includes(shown.id);
  const tale = text(`tales.${shown.tale}`);
  const name = (key: string) => text(`constellations.${shown.id}.${key}`);
  const count = litIn(told.stars, shown).length;
  const full = isOpen && isWhole(shown, told.stars);
  return (
    <main
      class="star-map"
      onPointerDown={(event) => {
        from.current = { x: event.clientX, y: event.clientY };
        swiped.current = false;
      }}
      onPointerUp={(event) => {
        const start = from.current;
        from.current = undefined;
        if (!start || whole) return;
        const [across, down] = [event.clientX - start.x, event.clientY - start.y];
        if (Math.abs(across) < 50 || Math.abs(down) > 0.8 * Math.abs(across)) return;
        swiped.current = true;
        go(across < 0 ? 1 : -1);
      }}
      onPointerCancel={() => {
        from.current = undefined;
      }}
    >
      <div class="star-dust" aria-hidden="true" />
      {constellations.map(({ id, figure = '' }, place) => {
        const Figure = FIGURES[figure];
        const lit = constellations[place] && isWhole(constellations[place], told.stars);
        return (
          Figure && (
            <svg
              key={id}
              class={`star-figure${place === at && !whole ? ' here' : ''}${lit ? ' whole' : ''}`}
              viewBox="0 0 320 440"
              aria-hidden="true"
            >
              <Figure expression="neutral" />
            </svg>
          )
        );
      })}
      <h1 ref={title} tabIndex={-1} class="hidden">
        {text('map')}
      </h1>
      <StarMap
        svg={sky}
        mythology={mythology}
        open={open}
        stars={stars}
        waiting={waiting}
        at={whole ? undefined : at}
        onStar={(star) => !swiped.current && light(star)}
        onConstellation={(place) => {
          turn(place);
          widen(false);
        }}
      />

      <header class="star-bar">
        <button type="button" class="pill" onClick={onBack}>
          <Icon name="left" />
          {ui('setup.back')}
        </button>
        <span class="stars-waiting" role="status">
          <span aria-hidden="true">{waiting}</span>
          <StarGem />
          <span class="hidden">{waitingText(waiting)}</span>
        </span>
        {undo.length > 0 && <Round icon="undo" name={ui('stars.undo')} onPress={takeBack} />}
        <Round
          icon={whole ? 'expand' : 'shrink'}
          name={ui(whole ? 'stars.closer' : 'stars.whole-map')}
          onPress={() => widen(!whole)}
        />
      </header>
      {!whole && (
        <div class="star-name">
          <Round icon="left" name={ui('stars.before')} onPress={() => go(-1)} />
          <div aria-live="polite" class={isOpen ? '' : 'closed'}>
            <h2>{name('name')}</h2>
            {isOpen && <p>{tale}</p>}
          </div>
          <Round icon="right" name={ui('stars.after')} onPress={() => go(1)} />
        </div>
      )}

      <footer class="star-low">
        <div
          class={`star-gift${isOpen || whole ? '' : ' closed'}${full && !whole ? ' whole' : ''}`}
          ref={gift}
        >
          {whole ? (
            <>
              <span class="star-sign">
                <StarGem />
              </span>
              <p>
                <b>{text('map')}</b>
                {ui('stars.lit', {
                  count: litCount(stars),
                  all: constellations.flatMap((each) => each.stars).length,
                })}
              </p>
            </>
          ) : isOpen && shown.ability ? (
            <>
              <Sign icon={ABILITY_ICONS[shown.ability]} />
              <p>
                <b>{name('ability')}</b>
                {READY_ABILITIES.includes(shown.ability) ? name('effect') : ui('soon')}
                {full && <span class="hidden">, {ui('stars.whole')}</span>}
              </p>
              {!full && (
                <span class="star-count">
                  {count} / {shown.stars.length}
                </span>
              )}
            </>
          ) : (
            <>
              <Sign icon="lock" />
              <p>
                <b>{ui('stars.closed')}</b>
                {ui('stars.tale', { tale })}
              </p>
            </>
          )}
        </div>
        <Totals mythology={mythology} stars={told.stars} gain={told.gain} />
      </footer>
    </main>
  );
}

function Round(props: { icon: IconName; name: string; onPress: () => void }) {
  return (
    <button
      type="button"
      class="star-round"
      aria-label={props.name}
      title={props.name}
      onClick={props.onPress}
    >
      <Icon name={props.icon} />
    </button>
  );
}

const Sign = ({ icon }: { icon: IconName }): ComponentChildren => (
  <span class="star-sign">
    <Icon name={icon} />
  </span>
);

/** What every lit star adds together, for all the heroes */
function Totals(props: { mythology: Mythology; stars: Lit; gain?: Touched | undefined }) {
  const { mythology, stars, gain } = props;
  const sums = starStats(mythology.constellations, stars);
  const constellation = mythology.constellations.find(({ id }) => id === gain?.id);
  const grown = gain && constellation?.stars[gain.place]?.stat;
  return (
    <dl class="star-totals">
      {STATS.map((stat) => (
        <div key={stat} class={`stat-${stat}${sums[stat] ? '' : ' none'}`}>
          <dt>
            <Icon name={stat} />
            <span>{ui(`stats.${stat}`)}</span>
          </dt>
          <dd
            key={grown === stat && !isCalm() ? litCount(stars) : 0}
            class={grown === stat ? 'grown' : ''}
          >
            +{sums[stat]}
          </dd>
        </div>
      ))}
    </dl>
  );
}
