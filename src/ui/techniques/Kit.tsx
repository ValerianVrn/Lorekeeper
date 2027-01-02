import { useState } from 'preact/hooks';
import { HEAD } from '../../art/figure.ts';
import { Icon, type IconName, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { FIGURES } from '../../art/registry.tsx';
import type { Preparation } from '../../battle.ts';
import { greece, ui } from '../../content.ts';
import { carriedWeapon, otherTechniques, swap, takenTechniques, worldOf } from '../../game.ts';
import type { ConstellationAbility, HabitId, TechniqueId } from '../../rules/constants.ts';
import type { World } from '../../save/save.ts';
import { useGame } from '../game.tsx';
import { Sheet } from '../Sheet.tsx';
import { WeaponSheet } from '../weapons/WeaponSheet.tsx';
import './techniques.css';

/** With « Œil des Grées », the way of fighting of everyone is known */
export const isRevealed = (
  { techniques: { met } }: Pick<World, 'techniques'>,
  opponent: string,
  abilities: readonly ConstellationAbility[],
) => abilities.includes('known-styles') && !met.includes(opponent);

export const HABIT_ICONS: Record<HabitId, IconName> = {
  'strikes-twice': 'strength',
  'thorny-guard': 'defense',
  'second-wind': 'speed',
  'charges-again': 'big-blow',
  'reads-tricks': 'cunning',
  'pushes-back': 'steps',
};

interface KitProps {
  opponent: string;
  /** Of the constellations that were whole when the run began */
  abilities: readonly ConstellationAbility[];
  /** What the forge had added to the weapons then */
  forged: Preparation['forged'];
  onSwap: () => void;
}

/**
 * The weapon and the techniques of the next duel, beside the hero. Nothing is asked: a tap is only
 * there to read what one does, or to change it. `onSwap` comes after the change
 */
export function Kit({ opponent, abilities, forged, onSwap }: KitProps) {
  const { save, update } = useGame();
  /** The one touched */
  const [leaving, replace] = useState<TechniqueId>();
  const world = worldOf(save, greece);
  const taken = takenTechniques(world, abilities);
  const others = otherTechniques(world, abilities);
  const [arming, arm] = useState(false);
  const weapon = carriedWeapon(save, greece);
  const Weapon = OBJECTS[weapon as ObjectId];
  return (
    <div class="kit">
      <p>{ui('weapons.title')}</p>
      <button
        type="button"
        class="kit-tile kit-arm"
        aria-label={ui('weapons.change', { name: greece.text(`weapons.${weapon}.name`) })}
        aria-haspopup="dialog"
        onClick={() => arm(true)}
      >
        <Weapon />
        {greece.text(`weapons.${weapon}.short`)}
        {world.newWeapons.length > 0 && <em class="new">{ui('cycles.new')}</em>}
      </button>
      {taken.length > 0 && <p>{ui('techniques.title')}</p>}
      {taken.map((id, place) => {
        const name = greece.text(`techniques.${id}.name`);
        return (
          <button
            key={place}
            type="button"
            class="kit-tile"
            aria-label={others.length > 0 ? ui('techniques.replace', { name }) : name}
            aria-haspopup="dialog"
            onClick={() => replace(id)}
          >
            <Icon name={id} />
            {name}
          </button>
        );
      })}
      {arming && <WeaponSheet forged={forged} onChange={onSwap} onClose={() => arm(false)} />}
      {leaving && (
        <Sheet
          title={
            others.length > 0
              ? ui('techniques.replace', { name: greece.text(`techniques.${leaving}.name`) })
              : ui('techniques.title')
          }
          class="techniques"
          closable
          onClose={() => replace(undefined)}
        >
          {(close) => (
            <>
              <div class="technique-line taken">
                <What technique={leaving} />
                <Mark opponent={opponent} technique={leaving} />
              </div>
              <Habit opponent={opponent} abilities={abilities} />
              {others.map((id) => (
                <button
                  key={id}
                  type="button"
                  class="technique-line"
                  onClick={() => {
                    update((last) => swap(last, greece, [leaving, id], abilities));
                    onSwap();
                    close();
                  }}
                >
                  <What technique={id} />
                  <Mark opponent={opponent} technique={id} />
                </button>
              ))}
            </>
          )}
        </Sheet>
      )}
    </div>
  );
}

function What({ technique }: { technique: TechniqueId }) {
  return (
    <>
      <Icon name={technique} />
      <span>
        <b>{greece.text(`techniques.${technique}.name`)}</b>
        {greece.text(`techniques.${technique}.effect`)}
      </span>
    </>
  );
}

/** The opponent, and how they fight: grey and locked until they have been met */
function Habit({ opponent, abilities }: Pick<KitProps, 'opponent' | 'abilities'>) {
  const { save } = useGame();
  const world = worldOf(save, greece);
  const revealed = isRevealed(world, opponent, abilities);
  const known = revealed || world.techniques.met.includes(opponent);
  const habit = greece.opponents[opponent]?.habit;
  const Figure = FIGURES[opponent];
  return (
    <div class={`habit ${known ? '' : 'locked'}`}>
      <svg
        viewBox={`${HEAD.x} ${HEAD.y} ${HEAD.width} ${HEAD.height}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {Figure && <Figure expression="determined" />}
      </svg>
      <p>
        <b>{greece.text(`opponents.${opponent}.name`)}</b>
        <span>
          <Icon name={!known ? 'lock' : habit ? HABIT_ICONS[habit] : 'eye'} />
          {known ? greece.text(`opponents.${opponent}.habit`) : ui('techniques.unknown')}
          {revealed && <Icon name="eye" />}
        </span>
      </p>
    </div>
  );
}

/** What was seen of a technique already used against this opponent, when there is something to say */
function Mark({ opponent, technique }: { opponent: string; technique: TechniqueId }) {
  const { save } = useGame();
  const { answers, fails } = greece.opponents[opponent] ?? {};
  if (!worldOf(save, greece).techniques.tried[opponent]?.includes(technique)) return null;
  if (fails === technique)
    return (
      <em class="no">
        <Icon name="cross" />
        {ui('techniques.fails')}
      </em>
    );
  if (!answers?.includes(technique)) return null;
  return (
    <em>
      <Icon name="up" />
      {ui('techniques.works')}
    </em>
  );
}
