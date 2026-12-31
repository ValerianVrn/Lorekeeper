import { useEffect, useState } from 'preact/hooks';
import { Icon } from '../art/icons.tsx';
import { cardText } from '../cards.ts';
import { ui } from '../content.ts';
import { MythCard } from './MythCard.tsx';
import './gains.css';

/** What an answer gives, at the end of the tale */
interface Given {
  card?: string | undefined;
  xp?: number | undefined;
  /** A clue already noticed in an earlier run, which pays no more */
  known?: boolean | undefined;
}
interface Shown extends Given {
  leaving?: boolean;
}

/** Milliseconds it stays, then takes to leave */
const STAY = 3000;
const LEAVE = 400;

/** What the last answer gave, for a moment. Nothing waits for it */
export function useGains(): [Shown, (given: Given) => void] {
  const [shown, show] = useState<Shown>({});
  useEffect(() => {
    if (!shown.card && !shown.xp && !shown.known) return;
    const next = () => show(shown.leaving ? {} : { ...shown, leaving: true });
    const timer = setTimeout(next, shown.leaving ? LEAVE : STAY);
    return () => clearTimeout(timer);
  }, [shown]);
  return [shown, show];
}

interface Props extends Shown {
  /** Slides in. The other one, over a black screen, takes its place without moving */
  first?: boolean;
}

/** A small sign over the picture: the card with its name, or an eye with the XP */
export function Gains({ card, xp, known, leaving, first }: Props) {
  return (
    <div class={leaving ? 'gains leaving' : 'gains'} aria-live="polite">
      {card && (
        <p class={first ? 'gain first' : 'gain'} key={card}>
          <MythCard id={card} bare />
          <span class="hidden">{ui('scene.card-won')}</span>
          {cardText(card, 'name')}
        </p>
      )}
      {(xp || known) && (
        <p class={first ? 'gain first' : 'gain'}>
          <Icon name="eye" />
          {xp ? ui('rewards.xp', { xp }) : ui('scene.known')}
        </p>
      )}
    </div>
  );
}
