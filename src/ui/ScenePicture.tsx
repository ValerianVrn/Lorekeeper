import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { Picture } from '../../content/schema.ts';
import { FIGURES, PLACES } from '../art/registry.tsx';
import { FADE_IN, FADE_OUT, type Flow } from './flow.ts';
import { useWide } from './use.ts';

/** Milliseconds for the figures of the next scene to replace the others */
export const CROSSFADE = 700;

type Drawn = Picture['figures'][number];
/** Where and how large, then with which face */
const pose = ({ id, x, y, scale, dark }: Drawn) => [id, x, y, scale, dark].join(' ');
const look = (figure: Drawn) => `${pose(figure)} ${figure.expression}`;

/**
 * A place with its figures. The part of the drawing that is shown follows the shape of the screen.
 * In the same place, only the figures change, in a crossfade; otherwise the old picture leaves.
 */
export function ScenePicture(props: { picture: Picture; description: string; flow: Flow }) {
  const { picture, description, flow } = props;
  const drawing = useRef<SVGSVGElement>(null);
  const shade = useRef<SVGRectElement>(null);
  const layers = useRef<{ now: Picture; before?: Picture | undefined }>({ now: picture });
  const [, refresh] = useState(0);
  if (layers.current.now !== picture) layers.current = { now: picture, before: layers.current.now };
  const elsewhere = layers.current.before?.place !== picture.place && layers.current.before;
  const before = elsewhere ? undefined : layers.current.before;

  useLayoutEffect(() => {
    if (!layers.current.before || !drawing.current) return;
    const fade = (kind: string, steps: Keyframe[]) =>
      [...(drawing.current?.querySelectorAll(kind) ?? [])].map((figure) =>
        flow.play(figure, steps, CROSSFADE, { fill: 'both' }),
      );
    const moves = [...fade('.entering', FADE_IN), ...fade('.leaving', FADE_OUT)];
    if (shade.current && before && before.dark !== picture.dark)
      moves.push(
        flow.play(
          shade.current,
          [{ opacity: before.dark ?? 0 }, { opacity: picture.dark ?? 0 }],
          CROSSFADE,
        ),
      );
    Promise.all(moves).then(() => {
      if (layers.current.now !== picture) return;
      layers.current = { now: picture };
      refresh((count) => count + 1);
    });
  }, [picture]);

  const known = new Set(before?.figures.map(look));
  const next = new Set(picture.figures.map(look));
  const covered = new Set(picture.figures.map(pose));
  const figures = [
    // The same figure with another face stays under the new one until it is there
    ...(before?.figures ?? [])
      .filter((figure) => !next.has(look(figure)))
      .map((figure) => ({ figure, move: covered.has(pose(figure)) ? undefined : 'leaving' })),
    ...picture.figures.map((figure) => ({
      figure,
      move: before && !known.has(look(figure)) ? 'entering' : undefined,
    })),
  ];
  const drawn = (figure: Drawn, move?: string) => {
    const { id, expression, x, y, scale = 1, dark, rush } = figure;
    const Figure = FIGURES[id];
    return (
      <g key={look(figure)} class={move}>
        <g class={rush && 'rush'}>
          <g
            transform={`translate(${x} ${y}) scale(${scale})`}
            style={dark ? { filter: `brightness(${1 - dark}) saturate(0.75)` } : undefined}
          >
            {Figure && <Figure expression={expression} />}
          </g>
        </g>
      </g>
    );
  };
  const Place = PLACES[picture.place];
  const OldPlace = elsewhere && PLACES[elsewhere.place];
  return (
    <svg
      ref={drawing}
      class="picture"
      viewBox={useWide() ? '-10 0 680 600' : '10 120 640 476'}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label={description}
    >
      {Place && <Place />}
      <rect
        ref={shade}
        x="-600"
        y="-200"
        width="2100"
        height="1000"
        fill="#050302"
        opacity={picture.dark ?? 0}
      />
      {figures.map(({ figure, move }) => drawn(figure, move))}
      {elsewhere && OldPlace && (
        <g class="leaving">
          <OldPlace />
          {elsewhere.figures.map((figure) => drawn(figure))}
        </g>
      )}
    </svg>
  );
}
