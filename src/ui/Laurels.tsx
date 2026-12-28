import { Icon } from '../art/icons.tsx';
import { ui } from '../content.ts';
import { DIFFICULTIES, type Difficulty } from '../rules/constants.ts';

interface Props {
  difficulty: Difficulty;
  /** Without its name, which a screen reader still reads */
  silent?: boolean;
}

/** Greek symbols of difficulty: one to three laurels, with its name */
export function Laurels({ difficulty, silent }: Props) {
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
      <span class={silent ? 'hidden' : ''}>{ui(`difficulty.${difficulty}`)}</span>
    </span>
  );
}
