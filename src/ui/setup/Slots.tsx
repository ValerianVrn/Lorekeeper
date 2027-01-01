import { useState } from 'preact/hooks';
import { Icon, type IconName, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import type { Preparation } from '../../battle.ts';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
import { suits, worldOf } from '../../game.ts';
import { CONSUMABLES_PER_RUN, SLOT_LEVELS } from '../../rules/constants.ts';
import { itemBonus, itemSlots, type StatItem, wear } from '../../rules/stats.ts';
import type { World } from '../../save/save.ts';
import { useGame } from '../game.tsx';
import { PickSheet } from './PickSheet.tsx';

interface Props {
  episode: LoadedEpisode;
  preparation: Preparation;
  onChange: (preparation: Preparation) => void;
}

type Open = { kind: 'item' | 'consumable'; index: number };

/** What the hero carries: items first, then the consumables. Icons and numbers, names for a screen reader */
export function Slots({ episode, preparation, onChange }: Props) {
  const world = worldOf(useGame().save, greece);
  const { level, abilities, items, consumables } = preparation;
  const slots = itemSlots(level, abilities);
  const all = SLOT_LEVELS.length + itemSlots(level, abilities) - itemSlots(level);
  const [open, setOpen] = useState<Open>();
  const usable = world.items.filter((id) => suits(greece, id, episode.hero));
  const free = usable.some((id) => !items.includes(id));
  const close = () => setOpen(undefined);
  return (
    <>
      <ul class="slots">
        {Array.from({ length: all }, (_, index) => {
          const id = items[index];
          const item = id ? greece.items[id] : undefined;
          // One more from the map leaves those of the levels as they are
          const from = SLOT_LEVELS[index - (all - SLOT_LEVELS.length)] ?? 0;
          if (index >= slots)
            return (
              <li key={index} class="slot locked">
                <Icon name="lock" />
                <small>{ui('setup.slot-locked', { level: from })}</small>
              </li>
            );
          if (!id || !item) {
            // The slots fill from the left
            if (!free || index > items.length)
              return (
                <li key={index} class="slot free">
                  <Icon name="add" />
                  <span class="hidden">{ui('setup.slot-empty')}</span>
                </li>
              );
            return (
              <li key={index}>
                <SlotButton
                  icon="add"
                  label={ui('setup.choose-item')}
                  onOpen={() => setOpen({ kind: 'item', index })}
                />
              </li>
            );
          }
          const value = itemBonus(level, item.stat, [item]);
          const Shape = OBJECTS[id as ObjectId];
          return (
            <li key={index}>
              <button
                type="button"
                class={`slot rarity ${item.rarity}`}
                aria-haspopup="dialog"
                onClick={() => setOpen({ kind: 'item', index })}
              >
                <Shape />
                <span class="hidden">
                  {greece.text(`items.${id}.name`)}, {bonus(item, value)}
                </span>
                <small aria-hidden="true">
                  <Icon name={item.stat} />+{value}
                </small>
              </button>
            </li>
          );
        })}
        {Array.from({ length: CONSUMABLES_PER_RUN }, (_, index) => {
          const id = consumables[index];
          if (!id) {
            if (index > consumables.length || stock(world, consumables).length === 0)
              return (
                <li key={`aid-${index}`} class="slot free aid-slot">
                  <Icon name="flask" />
                  <span class="hidden">{ui('setup.slot-empty')}</span>
                </li>
              );
            return (
              <li key={`aid-${index}`} class="aid-slot">
                <SlotButton
                  icon="flask"
                  label={ui('setup.choose-consumable')}
                  onOpen={() => setOpen({ kind: 'consumable', index })}
                />
              </li>
            );
          }
          const Shape = OBJECTS[id as ObjectId];
          return (
            <li key={`aid-${index}`} class="aid-slot">
              <button
                type="button"
                class="slot"
                aria-haspopup="dialog"
                onClick={() => setOpen({ kind: 'consumable', index })}
              >
                <Shape />
                <span class="hidden">{greece.text(`aids.${id}.name`)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {open?.kind === 'item' && (
        <ItemSheet
          episode={episode}
          preparation={preparation}
          usable={usable}
          index={open.index}
          onChange={onChange}
          onClose={close}
        />
      )}
      {open?.kind === 'consumable' && (
        <PickSheet
          title={ui('setup.choose-consumable')}
          current={consumables[open.index]}
          picks={stock(world, consumables, open.index).map(([id, count]) => ({
            id,
            name: greece.text(`aids.${id}.name`),
            gives: greece.text(`aids.${id}.effect`),
            end: `×${count}`,
          }))}
          onTake={(id) =>
            onChange({ ...preparation, consumables: placed(consumables, open.index, id) })
          }
          onClose={close}
        />
      )}
    </>
  );
}

const SlotButton = (props: { icon: IconName; label: string; onOpen: () => void }) => (
  <button
    type="button"
    class="slot empty"
    aria-haspopup="dialog"
    aria-label={props.label}
    onClick={props.onOpen}
  >
    <Icon name={props.icon} />
  </button>
);

const bonus = ({ stat }: StatItem, value: number) =>
  ui('setup.bonus', { stat: ui(`stats.${stat}`), value });

const placed = (list: readonly string[], index: number, id: string | undefined) => {
  const next = [...list];
  next.splice(index, 1, ...(id ? [id] : []));
  return next;
};

/** Consumables left at home, and the one in this slot */
const stock = ({ consumables }: World, carried: readonly string[], index = -1) =>
  Object.entries(greece.aids)
    .filter(([, { consumable }]) => consumable)
    .map(([id]): [string, number] => [
      id,
      (consumables[id] ?? 0) - carried.filter((each, at) => each === id && at !== index).length,
    ])
    .filter(([, count]) => count > 0);

interface ItemSheetProps extends Props {
  usable: string[];
  index: number;
  onClose: () => void;
}

function ItemSheet({ preparation, usable, index, onChange, onClose }: ItemSheetProps) {
  const { level, items } = preparation;
  const current = items[index];
  const things = (ids: readonly string[]) => ids.flatMap((id) => greece.items[id] ?? []);
  const stats = (ids: readonly string[]) => wear(preparation.stats, level, things(ids));
  const without = placed(items, index, undefined);
  return (
    <PickSheet
      title={ui('setup.choose-item')}
      current={current}
      picks={usable
        .filter((id) => !without.includes(id))
        .flatMap((id) => {
          const item = greece.items[id];
          if (!item) return [];
          return {
            id,
            name: greece.text(`items.${id}.name`),
            gives: bonus(item, itemBonus(level, item.stat, [item])),
            effect: item.effect && ui(`setup.item-effect.${item.effect}`),
            end: ui(`rarity.${item.rarity}`),
            tone: item.rarity,
          };
        })}
      preview={(id) => {
        const stat = greece.items[id]?.stat ?? 'health';
        return (
          <>
            <Icon name={stat} />
            {ui(`stats.${stat}`)} {stats(without)[stat]} →{' '}
            <b>{stats(placed(items, index, id))[stat]}</b>
          </>
        );
      }}
      onTake={(id) => onChange({ ...preparation, items: placed(items, index, id) })}
      onClose={onClose}
    />
  );
}
