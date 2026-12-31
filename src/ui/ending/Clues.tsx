import type { ComponentChildren } from 'preact';
import { Icon, OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { greece, ui } from '../../content.ts';
import { CLUES, GIFT_CLUES } from '../../rules/constants.ts';
import './clues.css';

interface Props {
  /** Noticed in an earlier run: there from the start, darker */
  before: number;
  /** Lit so far, those of before included */
  lit: number;
  /** Unique item that all of them give */
  item: string | undefined;
}

/** The five eyes of a story episode, with what they earn above some of them */
export function Clues({ before, lit, item }: Props) {
  const Item = item && OBJECTS[item as ObjectId];
  const prize = (count: number): ComponentChildren => {
    if (count === CLUES && Item) return <Item />;
    return GIFT_CLUES.includes(count) && <Icon name="flask" />;
  };
  const state = (count: number) => {
    if (count <= before) return 'known';
    return count <= lit ? 'lit' : undefined;
  };
  return (
    <div class="clues">
      <p class="hidden">{ui('rewards.clues-found', { count: lit, all: CLUES })}</p>
      <ul>
        {Array.from({ length: CLUES }, (_, index) => index + 1).map((count) => (
          <li key={count} class={state(count)}>
            {prize(count) && (
              <span class="prize">
                <span class="hidden">
                  {ui('rewards.clue-prize', {
                    count,
                    prize:
                      count === CLUES && item
                        ? greece.text(`items.${item}.name`)
                        : ui('rewards.consumable'),
                  })}
                </span>
                {prize(count)}
              </span>
            )}
            <span class="clue">
              <Icon name="eye" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
