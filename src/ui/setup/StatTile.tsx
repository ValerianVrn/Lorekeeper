import { Icon } from '../../art/icons.tsx';
import { ui } from '../../content.ts';
import type { Stat } from '../../rules/constants.ts';
import type { Gains } from './gains.ts';
import { useHold } from './useHold.ts';

interface Props {
  stat: Stat;
  value: number;
  placed: number;
  /** Points this stat can take at this level */
  most: number;
  canAdd: boolean;
  gains: Gains;
  /** What the stat changes for this hero, in a word or two */
  effect: string;
  onPlace: (points: number) => void;
}

const signed = (percent: number) => `${percent < 0 ? '−' : '+'}${Math.abs(percent)}\u00a0%`;

/** One stat. A tap on the tile adds a point, a slide fills it; the buttons lie over the text, which stays readable */
export function StatTile(props: Props) {
  const { stat, value, placed, most, canAdd, gains, effect, onPlace } = props;
  const name = ui(`stats.${stat}`);
  const add = useHold(() => canAdd && onPlace(placed + 1), {
    from: placed,
    most,
    onSlide: onPlace,
  });
  const remove = useHold(() => placed > 0 && onPlace(placed - 1));
  const kind = placed ? ' from-points' : gains.items ? ' from-items' : '';
  return (
    <li class={`tile${kind}`}>
      <p class="tile-name">
        <Icon name={stat} />
        {name}
        {placed > 0 && <span class="tile-placed">{placed}</span>}
      </p>
      <p class="tile-value">
        <output>{value}</output>
      </p>
      <p class="tile-effect">
        {effect}
        {gains.points !== 0 && <b class="gain-points"> {signed(gains.points)}</b>}
        {gains.items !== 0 && <b class="gain-items"> {signed(gains.items)}</b>}
      </p>
      <span class="tile-bar" aria-hidden="true">
        <i style={{ width: `${(100 * placed) / most}%` }} />
        <b style={{ left: `${(100 * placed) / most}%` }} />
      </span>
      <button
        type="button"
        class="tile-add"
        aria-label={ui('setup.add', { stat: name })}
        aria-disabled={!canAdd}
        {...add}
      />
      {placed > 0 && (
        <button
          type="button"
          class="tile-remove"
          aria-label={ui('setup.remove', { stat: name })}
          {...remove}
        >
          −
        </button>
      )}
    </li>
  );
}
