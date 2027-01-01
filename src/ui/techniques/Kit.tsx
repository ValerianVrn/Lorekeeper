import { useState } from 'preact/hooks';
import { HEAD } from '../../art/figure.ts';
import { Icon, type IconName } from '../../art/icons.tsx';
import { FIGURES } from '../../art/registry.tsx';
import { greece, ui } from '../../content.ts';
import { otherTechniques, swap } from '../../game.ts';
import type { HabitId, TechniqueId } from '../../rules/constants.ts';
import { useGame } from '../game.tsx';
import { Sheet } from '../Sheet.tsx';
import './techniques.css';

const HABIT_ICONS: Record<HabitId, IconName> = {
  'strikes-twice': 'strength',
  'thorny-guard': 'defense',
  'second-wind': 'speed',
  'charges-again': 'big-blow',
  'reads-tricks': 'cunning',
  'pushes-back': 'steps',
};

/**
 * The techniques of the next duel, beside the hero. Nothing is asked: a tap is only there to read
 * what one does, or to change it. `onSwap` comes after the change
 */
export function Kit({ opponent, onSwap }: { opponent: string; onSwap: () => void }) {
  const { save, update } = useGame();
  /** The one touched */
  const [leaving, replace] = useState<TechniqueId>();
  const { taken } = save.techniques;
  const others = otherTechniques(save);
  if (taken.length === 0) return null;
  return (
    <div class="kit">
      <p>{ui('techniques.title')}</p>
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
              <Habit opponent={opponent} />
              {others.map((id) => (
                <button
                  key={id}
                  type="button"
                  class="technique-line"
                  onClick={() => {
                    update((last) => swap(last, leaving, id));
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
function Habit({ opponent }: { opponent: string }) {
  const { save } = useGame();
  const known = save.techniques.met.includes(opponent);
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
        </span>
      </p>
    </div>
  );
}

/** What was seen of a technique already used against this opponent, when there is something to say */
function Mark({ opponent, technique }: { opponent: string; technique: TechniqueId }) {
  const { save } = useGame();
  const { answers, fails } = greece.opponents[opponent] ?? {};
  if (!save.techniques.tried[opponent]?.includes(technique)) return null;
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
