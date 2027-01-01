import type { Ref } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Constellation } from '../../../content/schema.ts';
import { iconLine, STAR } from '../../art/icons.tsx';
import { type Mythology, ui } from '../../content.ts';
import { STATS } from '../../rules/constants.ts';
import { canLight, isLarge, isWhole, type Lit, litIn, starValue } from '../../rules/stars.ts';
import { isCalm } from '../use.ts';
import { between, closeView, ease, edgesOf, type Size, type View, wholeView } from './camera.ts';

export interface Touched {
  id: string;
  place: number;
}

interface Props {
  svg: Ref<SVGSVGElement>;
  mythology: Mythology;
  /** Ids of the constellations whose tale is finished */
  open: readonly string[];
  stars: Lit;
  waiting: number;
  /** The constellation seen from close. The whole map when left out */
  at: number | undefined;
  onStar: (star: Touched) => void;
  onConstellation: (place: number) => void;
}

/** Milliseconds from one constellation to another */
const FLIGHT = 750;

/** Small lights of no constellation, always at the same places */
const DUST = Array.from({ length: 260 }, (_, index) => ({
  x: ((index * 397) % 2100) - 450,
  y: ((index * index * 53) % 1900) - 300,
  r: 0.6 + (index % 5) * 0.35,
  warm: index % 7 === 0,
  light: 0.2 + (index % 4) * 0.13,
}));

/** In rem: the bar, the name and the tale, then a star. Longer words push the star down */
const NAME = 8.2;
const UNDER_NAME = 1.2;

/** On the whole map, a long name takes two lines */
const LONG_NAME = 14;
function linesOf(name: string): string[] {
  const cut = name.lastIndexOf(' ');
  return name.length > LONG_NAME && cut > 0 ? [name.slice(0, cut), name.slice(cut + 1)] : [name];
}

/** Every constellation in one drawing: the camera goes from one to another */
export function StarMap(props: Props) {
  const { svg, mythology, open, stars, waiting, at, onStar, onConstellation } = props;
  const { constellations } = mythology;
  const frame = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size>({ width: 360, height: 480 });
  const camera = useRef<View>(undefined);
  const shown = at === undefined ? undefined : constellations[at];

  useLayoutEffect(() => {
    const room = frame.current;
    if (!room) return;
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = room;
      if (width && height) setSize({ width, height });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(room);
    return () => observer.disconnect();
  }, []);

  /** The window alone changes the view at once */
  const last = useRef(at);
  useLayoutEffect(() => {
    const room = frame.current;
    const drawing = room?.querySelector('svg');
    if (!drawing || !room) return;
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
    const words =
      room.parentElement?.querySelector('.star-name')?.getBoundingClientRect().bottom ?? 0;
    const under = words - room.getBoundingClientRect().top + UNDER_NAME * rem;
    const target = shown
      ? closeView(shown, { ...size, name: Math.max(NAME * rem, under) })
      : wholeView(constellations, size);
    const look = (view: View) => {
      camera.current = view;
      drawing.setAttribute('viewBox', view.map((value) => value.toFixed(2)).join(' '));
    };
    const from = camera.current;
    const still = !from || last.current === at || isCalm();
    last.current = at;
    if (still) return look(target);
    let next = 0;
    const start = performance.now();
    const fly = (now: number) => {
      const part = Math.min(1, Math.max(0, now - start) / FLIGHT);
      look(between(from, target, ease(part)));
      if (part < 1) next = requestAnimationFrame(fly);
    };
    next = requestAnimationFrame(fly);
    return () => cancelAnimationFrame(next);
  }, [at, size]);

  return (
    <div class={shown ? 'star-sky' : 'star-sky far'} ref={frame}>
      <svg ref={svg} preserveAspectRatio="xMidYMid meet">
        <title>{mythology.text('map')}</title>
        <defs>
          {STATS.map((stat) => (
            <radialGradient key={stat} id={`star-${stat}`} class={`stat-${stat}`}>
              <stop offset="0" stop-color="#fff" stop-opacity=".95" />
              <stop offset=".22" stop-color="currentColor" stop-opacity=".6" />
              <stop offset="1" stop-color="currentColor" stop-opacity="0" />
            </radialGradient>
          ))}
        </defs>
        <g>
          {DUST.map(({ x, y, r, warm, light }, index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={r}
              fill={warm ? '#ffe9bd' : '#cfd8ff'}
              opacity={light}
            />
          ))}
        </g>
        {constellations.map((constellation, place) => (
          <g
            key={constellation.id}
            data-constellation={constellation.id}
            class={`constellation${shown && place !== at ? ' away' : ''}${open.includes(constellation.id) ? '' : ' closed'}${isWhole(constellation, stars) ? ' whole' : ''}`}
          >
            <Lines of={constellation} lit={litIn(stars, constellation)} />
            {open.includes(constellation.id) ? (
              <Stars
                of={constellation}
                stars={stars}
                waiting={waiting}
                here={place === at}
                onStar={onStar}
              />
            ) : (
              constellation.stars.map(({ x, y }, star) => (
                <circle key={star} class="closed-star" cx={x} cy={y} r="4.5" />
              ))
            )}
          </g>
        ))}
        {!shown &&
          constellations.map((constellation, place) => (
            <Name
              key={constellation.id}
              of={constellation}
              name={mythology.text(`constellations.${constellation.id}.name`)}
              state={
                open.includes(constellation.id)
                  ? `${litIn(stars, constellation).length} / ${constellation.stars.length}`
                  : ui('stars.closed')
              }
              kind={
                !open.includes(constellation.id)
                  ? 'closed'
                  : isWhole(constellation, stars)
                    ? 'whole'
                    : ''
              }
              onPress={() => onConstellation(place)}
            />
          ))}
      </svg>
    </div>
  );
}

function Lines({ of: { stars, lines }, lit }: { of: Constellation; lit: readonly number[] }) {
  return (
    <g class="star-lines">
      {lines.map(([a, b]) => {
        const [from, to] = [stars[a], stars[b]];
        if (!from || !to) return null;
        const path = `M${from.x} ${from.y}L${to.x} ${to.y}`;
        return (
          <g key={`${a}-${b}`}>
            <path d={path} class="line" />
            {lit.includes(a) && lit.includes(b) && (
              <g data-line={`${a}-${b}`}>
                <path d={path} class="line-glow" pathLength="1" />
                <path d={path} class="line-light" pathLength="1" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

interface StarsProps {
  of: Constellation;
  stars: Lit;
  waiting: number;
  here: boolean;
  onStar: (star: Touched) => void;
}

/** Each star says its stat, its value and its state, in words too */
function Stars({ of: constellation, stars, waiting, here, onStar }: StarsProps) {
  const lit = litIn(stars, constellation);
  return (
    <>
      {constellation.stars.map(({ stat, x, y }, place) => {
        const isLit = lit.includes(place);
        const near = canLight(constellation, stars, place);
        const ready = near && waiting > 0;
        const state = isLit ? 'lit' : ready ? 'ready' : near ? 'none' : 'apart';
        const value = starValue(constellation, place);
        const large = isLarge(constellation, place);
        const press = () => ready && onStar({ id: constellation.id, place });
        return (
          // biome-ignore lint/a11y/useSemanticElements: a button cannot be drawn in an SVG
          <g
            key={place}
            class={`star stat-${stat} ${state}${large ? ' large' : ''}`}
            data-star={place}
            role="button"
            tabindex={here ? 0 : -1}
            aria-hidden={!here}
            aria-disabled={!ready}
            aria-label={`${ui('stars.star', { stat: ui(`stats.${stat}`), value })}, ${ui(`stars.state.${state}`)}`}
            onClick={press}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' && event.key !== ' ') return;
              event.preventDefault();
              press();
            }}
          >
            <circle class="star-hit" cx={x} cy={y} r="27" />
            {isLit ? (
              <g class="star-light">
                <circle
                  class="star-halo"
                  cx={x}
                  cy={y}
                  r={large ? 34 : 26}
                  fill={`url(#star-${stat})`}
                  style={{ animationDelay: `-${x % 5}s` }}
                />
                <path
                  d={STAR}
                  transform={`translate(${x} ${y}) scale(${large ? 1.4 : 1.05}) translate(-12 -12)`}
                />
              </g>
            ) : (
              <>
                {ready && <circle class="star-call" cx={x} cy={y} r={large ? 19 : 15} />}
                <circle class="star-dot" cx={x} cy={y} r={(large ? 7.5 : 5) + (ready ? 1 : 0)} />
              </>
            )}
            <g class="star-gives" transform={`translate(${x + 9} ${y + 11})`}>
              <path d={iconLine(stat)} transform="scale(.56)" />
              <text x="16" y="12">
                +{value}
              </text>
            </g>
          </g>
        );
      })}
    </>
  );
}

interface NameProps {
  of: Constellation;
  name: string;
  state: string;
  kind: string;
  onPress: () => void;
}

/** On the whole map, the name under the figure leads to it */
function Name({ of: { stars, 'name-shift': shift = 0 }, name, state, kind, onPress }: NameProps) {
  const { left, right, top, bottom } = edgesOf(stars);
  const middle = (left + right) / 2;
  const lines = linesOf(name);
  return (
    // biome-ignore lint/a11y/useSemanticElements: a button cannot be drawn in an SVG
    <g
      class={`constellation-name ${kind}`}
      role="button"
      tabindex={0}
      aria-label={`${name}, ${state}`}
      onClick={onPress}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        onPress();
      }}
    >
      <rect
        class="star-hit"
        x={middle - Math.max(110, (right - left) / 2 + 20)}
        y={top - 25}
        width={Math.max(220, right - left + 40)}
        height={bottom - top + 48 + 37 * lines.length}
        rx="30"
      />
      <text x={middle + shift} y={bottom + (lines.length > 1 ? 42 : 48)}>
        {lines.map((line, index) => (
          <tspan key={line} x={middle + shift} dy={index && '1em'}>
            {/* A space, for those who hear the name */}
            {index < lines.length - 1 ? `${line} ` : line}
          </tspan>
        ))}
      </text>
    </g>
  );
}
