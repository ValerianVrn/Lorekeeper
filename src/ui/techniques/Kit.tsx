import { useState } from 'preact/hooks';
import { Icon, type IconName } from '../../art/icons.tsx';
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
 * The techniques of the next duel, beside the hero. Nothing is asked: a tap is only there to change
 * one. `onSwap` comes after the change
 */
export function Kit({ opponent, onSwap }: { opponent: string; onSwap: () => void }) {
  const { save, update } = useGame();
  /** The one to replace */
  const [leaving, replace] = useState<TechniqueId>();
  const { taken } = save.techniques;
  const others = otherTechniques(save);
  if (taken.length === 0) return null;
  return (
    <div class="kit">
      <p>{ui('techniques.title')}</p>
      {taken.map((id, place) => {
        const name = greece.text(`techniques.${id}.name`);
        if (others.length === 0)
          return (
            <span key={place} class="kit-tile">
              <Icon name={id} />
              {name}
            </span>
          );
        return (
          <button
            key={place}
            type="button"
            class="kit-tile"
            aria-label={ui('techniques.replace', { name })}
            aria-haspopup="dialog"
            onClick={() => replace(id)}
          >
            <Icon name={id} />
            {name}
            <span class="swap-sign">
              <Icon name="swap" />
            </span>
          </button>
        );
      })}
      {leaving && (
        <Sheet
          title={ui('techniques.replace', { name: greece.text(`techniques.${leaving}.name`) })}
          class="techniques"
          closable
          onClose={() => replace(undefined)}
        >
          {(close) => (
            <>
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
                  <Icon name={id} />
                  <span>
                    <b>{greece.text(`techniques.${id}.name`)}</b>
                    {greece.text(`techniques.${id}.effect`)}
                  </span>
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

/** How the opponent fights, once they have been met */
function Habit({ opponent }: { opponent: string }) {
  const { save } = useGame();
  const known = save.techniques.met.includes(opponent);
  const habit = greece.opponents[opponent]?.habit;
  return (
    <p class="habit">
      <Icon name={known && habit ? HABIT_ICONS[habit] : known ? 'eye' : 'help'} />
      {known ? greece.text(`opponents.${opponent}.habit`) : ui('techniques.unknown')}
    </p>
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
