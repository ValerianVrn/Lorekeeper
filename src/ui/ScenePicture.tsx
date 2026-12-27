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
      {picture.figures.map(({ id, expression, x, y }) => {
        const Figure = FIGURES[id];
        return (
          <g key={id} transform={`translate(${x} ${y})`}>
            {Figure && <Figure expression={expression} />}
          </g>
        );
      })}
    </svg>
  );
}
