import type { Picture } from '../../content/schema.ts';
import { FIGURES, PLACES } from '../art/registry.tsx';
import { useWide } from './use.ts';

/** A place with its figures. The part of the drawing that is shown follows the shape of the screen */
export function ScenePicture({ picture, description }: { picture: Picture; description: string }) {
  const Place = PLACES[picture.place];
  return (
    <svg
      class="picture"
      viewBox={useWide() ? '-10 0 680 600' : '10 120 640 476'}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label={description}
    >
      {Place && <Place />}
      {picture.dark && (
        <rect x="-600" y="-200" width="2100" height="1000" fill="#050302" opacity={picture.dark} />
      )}
      {picture.figures.map(({ id, expression, x, y, scale = 1, dark, rush }) => {
        const Figure = FIGURES[id];
        return (
          <g key={id} class={rush && 'rush'}>
            <g
              transform={`translate(${x} ${y}) scale(${scale})`}
              style={dark ? { filter: `brightness(${1 - dark}) saturate(0.75)` } : undefined}
            >
              {Figure && <Figure expression={expression} />}
            </g>
          </g>
        );
      })}
    </svg>
  );
}
