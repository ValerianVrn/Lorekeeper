import { Fragment } from 'preact';
import { healthLayers } from './layers.ts';

/** Colours for the bars laid over each other. They come back in the same order after the last one */
const COLOURS = 4;

/**
 * Health as stacked bars, with its number inside. One square under them for each full bar still
 * waiting below, emptied when that bar is reached, so that nothing is told by colour alone.
 */
export function LifeBar({ health, most }: { health: number; most: number }) {
  const { bars, left, track } = healthLayers(health, most);
  return (
    <div class="life-row" aria-hidden="true">
      <div class="life-bar" style={{ width: `${100 * track}%` }}>
        {bars.map((full, index) => {
          const style = { transform: `scaleX(${full / track})` };
          return (
            <Fragment key={index}>
              <i class="lost" style={style} />
              <i class={`held layer-${index % COLOURS}`} style={style} />
            </Fragment>
          );
        })}
        <b class="health">{health}</b>
      </div>
      <div class="life-left">
        {bars.slice(1).map((_, index) => (
          <i key={index} class={`layer-${index % COLOURS}${index < left - 1 ? '' : ' reached'}`} />
        ))}
      </div>
    </div>
  );
}
