import { Icon } from '../art/icons.tsx';
import { ui } from '../content.ts';
import { DIFFICULTIES, type Difficulty } from '../rules/constants.ts';

/** Greek symbols of difficulty: one to three laurels, with its name */
export function Laurels({ difficulty }: { difficulty: Difficulty }) {
  const count = DIFFICULTIES.indexOf(difficulty) + 1;
  return (
    <span class={`laurels ${difficulty}`}>
      <span class="wreaths">
        {DIFFICULTIES.map((other, index) => (
          <span key={other} class={index < count ? '' : 'faded'}>
            <Icon name="laurel" />
          </span>
        ))}
      </span>
      {ui(`difficulty.${difficulty}`)}
    </span>
  );
}
