import type { Constellation } from '../../../content/schema.ts';
import { edgesOf } from './camera.ts';

/** The shape of a constellation, small, with its lit stars */
export function LittleConstellation(props: {
  of: Constellation | undefined;
  lit?: readonly number[];
}) {
  if (!props.of) return null;
  const { stars, lines } = props.of;
  const { lit = [] } = props;
  const { left, top, right, bottom } = edgesOf(stars);
  const spread = Math.max(right - left, bottom - top);
  const size = spread / 22;
  return (
    <svg
      class="little-stars"
      viewBox={`${left - 2 * size} ${top - 2 * size} ${right - left + 4 * size} ${bottom - top + 4 * size}`}
      aria-hidden="true"
    >
      {lines.map(([a, b]) => {
        const [from, to] = [stars[a], stars[b]];
        return (
          from &&
          to && (
            <path
              key={`${a}-${b}`}
              class={lit.includes(a) && lit.includes(b) ? 'on' : ''}
              d={`M${from.x} ${from.y}L${to.x} ${to.y}`}
              stroke-width={size / 2.4}
            />
          )
        );
      })}
      {stars.map(({ x, y }, place) => (
        <circle
          key={place}
          class={lit.includes(place) ? 'on' : ''}
          cx={x}
          cy={y}
          r={lit.includes(place) ? 1.5 * size : size}
        />
      ))}
    </svg>
  );
}
