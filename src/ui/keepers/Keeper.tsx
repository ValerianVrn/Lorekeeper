import type { ComponentChildren, FunctionComponent, Ref } from 'preact';
import { Icon } from '../../art/icons.tsx';
import { type Mythology, ui } from '../../content.ts';
import { worldOf } from '../../game.ts';
import { thousands } from '../../texts.ts';
import { useGame } from '../game.tsx';
import './keepers.css';

interface Props {
  content: Mythology;
  /** Who works there, from the registry */
  Drawing: FunctionComponent;
  /** The drawing, for its movements */
  picture?: Ref<SVGSVGElement>;
  onBack: () => void;
  children: ComponentChildren;
}

/**
 * The market and the forge: their keeper, large, and what is done there beside them, or under them on a
 * phone. Each mythology has its own keepers: these screens know none
 */
export function Keeper({ content, Drawing, picture, onBack, children }: Props) {
  const { bronze } = worldOf(useGame().save, content);
  return (
    <main class="keeper">
      <svg
        ref={picture}
        class="keeper-art"
        viewBox="0 0 800 700"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <Drawing />
      </svg>
      <header class="keeper-top">
        <button type="button" class="pill back" onClick={onBack}>
          <Icon name="left" />
          {ui('setup.back')}
        </button>
        <p class="purse">
          <span class="hidden">{content.text('bronze')}</span> {thousands(bronze)}
          <Icon name="bronze" />
        </p>
      </header>
      <div class="keeper-panel">{children}</div>
    </main>
  );
}

/** A price, red when it is more than what the player has */
export const Price = ({ of, short }: { of: number; short?: boolean }) => (
  <span class={short ? 'price short' : 'price'}>
    {thousands(of)}
    <Icon name="bronze" />
    {short && <span class="hidden"> ({ui('market.short')})</span>}
  </span>
);
