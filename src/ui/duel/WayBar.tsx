import { Icon } from '../../art/icons.tsx';
import { ui } from '../../content.ts';
import { stepsLeft, WAY } from './steps.ts';

/** The way left to an opponent to reach, instead of their health: one bar, one line for each four steps */
export function WayBar({ health, most }: { health: number; most: number }) {
  const left = stepsLeft({ health, most });
  return (
    <div class="life-row" aria-hidden="true">
      <div class="life-bar way-bar">
        <i class="way" style={{ clipPath: `inset(0 0 0 ${100 * (1 - left / WAY)}%)` }} />
        <b class="health">
          <Icon name="steps" />
          {ui('duel.steps', { steps: left })}
        </b>
      </div>
      <div class="life-left" />
    </div>
  );
}
