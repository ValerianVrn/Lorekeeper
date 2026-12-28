import { healthLayers } from './layers.ts';

/** Colours for the bars laid over each other. They come back in the same order after the last one */
const COLOURS = 4;

/** Health as stacked bars. The count beside them says how many are left, without their colours */
export function LifeBar({ health, most }: { health: number; most: number }) {
  const { bars, left, track } = healthLayers(health, most);
  return (
    <div class="life-row" aria-hidden="true">
      <div class="life-track">
        <div class="life-bar" style={{ width: `${100 * track}%` }}>
          {bars.map((full, index) => (
            <i
              key={index}
              class={`layer-${index % COLOURS}`}
              style={{ transform: `scaleX(${full / track})` }}
            />
          ))}
        </div>
      </div>
      {bars.length > 1 && <span class="life-count">{left > 1 && `×${left}`}</span>}
    </div>
  );
}
