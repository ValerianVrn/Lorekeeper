import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { Icon, type IconName, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import type { Preparation } from '../../battle.ts';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
import { carriedWeapon, suits, worldOf } from '../../game.ts';
import { CONSUMABLES_PER_RUN, SLOT_LEVELS, type Stat } from '../../rules/constants.ts';
import { itemBonus, itemSlots, type StatItem, wear } from '../../rules/stats.ts';
import type { World } from '../../save/save.ts';
import { useGame } from '../game.tsx';
import { Traits } from '../weapons/Traits.tsx';
import { WeaponSheet } from '../weapons/WeaponSheet.tsx';
import { PickSheet } from './PickSheet.tsx';

interface Props {
  episode: LoadedEpisode;
  preparation: Preparation;
  onChange: (preparation: Preparation) => void;
}

type Open = { kind: 'weapon' } | { kind: 'item' | 'consumable'; index: number };

/** What the hero carries: the weapon, the items, then the consumables. The sheet of each says what it does */
export function Slots({ episode, preparation, onChange }: Props) {
  const { save } = useGame();
  const world = worldOf(save, greece);
  const weapon = carriedWeapon(save, greece);
  const Weapon = OBJECTS[weapon as ObjectId];
  const { level, abilities, forged, items, consumables } = preparation;
  const slots = itemSlots(level, abilities);
  const all = SLOT_LEVELS.length + itemSlots(level, abilities) - itemSlots(level);
  const [open, setOpen] = useState<Open>();
  const usable = world.items.filter((id) => suits(greece, id, episode.hero));
  const free = usable.some((id) => !items.includes(id));
  const close = () => setOpen(undefined);
  return (
    <>
      <ul class={all + CONSUMABLES_PER_RUN > 5 ? 'slots many' : 'slots'}>
        <li>
          <Gear
            kind="arm"
            picture={<Weapon />}
            label={ui('weapons.change', { name: greece.text(`weapons.${weapon}.name`) })}
            mark={world.newWeapons.length > 0 && <em class="new">{ui('cycles.new')}</em>}
            onOpen={() => setOpen({ kind: 'weapon' })}
          >
            <Name of={`weapons.${weapon}`} />
            <Traits weapon={weapon} forged={forged?.[weapon]} />
          </Gear>
        </li>
        {Array.from({ length: all }, (_, index) => {
          const id = items[index];
          const item = id ? greece.items[id] : undefined;
          // One more from the map leaves those of the levels as they are
          const from = SLOT_LEVELS[index - (all - SLOT_LEVELS.length)] ?? 0;
          const openSheet = () => setOpen({ kind: 'item', index });
          if (index >= slots)
            return (
              <li key={index}>
                <Gear kind="locked" picture={<Icon name="lock" />}>
                  <small>{ui('setup.slot-locked', { level: from })}</small>
                </Gear>
              </li>
            );
          if (!id || !item)
            // The slots fill from the left
            return (
              <li key={index}>
                <FreeGear
                  icon="add"
                  label={ui('setup.choose-item')}
                  onOpen={free && index === items.length ? openSheet : undefined}
                />
              </li>
            );
          const value = itemBonus(level, item.stat, [item]);
          const Shape = OBJECTS[id as ObjectId];
          return (
            <li key={index}>
              <Gear
                kind={`rarity ${item.rarity}`}
                picture={<Shape />}
                label={`${greece.text(`items.${id}.name`)}, ${bonus(item, value)}`}
                onOpen={openSheet}
              >
                <Name of={`items.${id}`} />
                <small>
                  <Icon name={item.stat} />
                  <span class="long">{ui(`stats.${item.stat}`)}</span> +{value}
                </small>
              </Gear>
            </li>
          );
        })}
        {Array.from({ length: CONSUMABLES_PER_RUN }, (_, index) => {
          const id = consumables[index];
          const openSheet = () => setOpen({ kind: 'consumable', index });
          const some = index === consumables.length && stock(world, consumables).length > 0;
          const Shape = OBJECTS[id as ObjectId];
          return (
            <li key={`aid-${index}`} class="aid-slot">
              {id ? (
                <Gear
                  kind="aid"
                  picture={<Shape />}
                  label={greece.text(`aids.${id}.name`)}
                  onOpen={openSheet}
                >
                  <Name of={`aids.${id}`} />
                </Gear>
              ) : (
                <FreeGear
                  icon="flask"
                  label={ui('setup.choose-consumable')}
                  onOpen={some ? openSheet : undefined}
                />
              )}
            </li>
          );
        })}
      </ul>
      {open?.kind === 'weapon' && <WeaponSheet forged={forged} onClose={close} />}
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

interface GearProps {
  /** Its state, or its rarity */
  kind: string;
  picture: ComponentChildren;
  /** A word over its tile */
  mark?: ComponentChildren;
  /** What a screen reader says, when it is more than what is shown */
  label?: string;
  /** Opens its sheet. Left out when there is nothing to choose */
  onOpen?: (() => void) | undefined;
  children?: ComponentChildren;
}

/** One thing the hero carries: a tile, and its words beside or under it */
function Gear({ kind, picture, mark, label, onOpen, children }: GearProps) {
  const inside = (
    <>
      {label && <span class="hidden">{label}</span>}
      <span class="tile">
        {picture}
        {mark}
      </span>
      {children && (
        <span class="gear-words" aria-hidden={label ? true : undefined}>
          {children}
        </span>
      )}
    </>
  );
  if (!onOpen) return <div class={`gear ${kind}`}>{inside}</div>;
  return (
    <button type="button" class={`gear ${kind}`} aria-haspopup="dialog" onClick={onOpen}>
      {inside}
    </button>
  );
}

/** A free place: dashed when something can be put there, dull when there is nothing to put */
const FreeGear = (props: { icon: IconName; label: string; onOpen: (() => void) | undefined }) => (
  <Gear
    kind={props.onOpen ? 'empty' : 'none'}
    picture={<Icon name={props.icon} />}
    label={props.onOpen ? props.label : ui('setup.slot-empty')}
    onOpen={props.onOpen}
  />
);

/** The full name where there is room, the short one under a tile of the phone */
const Name = ({ of }: { of: string }) => (
  <b>
    <span class="long">{greece.text(`${of}.name`)}</span>
    <span class="short">{greece.text(`${of}.short`)}</span>
  </b>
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
  /** Without half points, as the setup shows it */
  const shown = (ids: readonly string[], stat: Stat) =>
    Math.round(wear(preparation.stats, level, things(ids))[stat]);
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
            {ui(`stats.${stat}`)} {shown(without, stat)} →{' '}
            <b>{shown(placed(items, index, id), stat)}</b>
          </>
        );
      }}
      onTake={(id) => onChange({ ...preparation, items: placed(items, index, id) })}
      onClose={onClose}
    />
  );
}
