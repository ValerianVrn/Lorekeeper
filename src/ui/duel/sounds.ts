import type { DuelEvent } from '../../rules/duel.ts';
import type { Sound } from '../../sound.ts';

/** What is heard at the start of a movement, then when it lands */
export function soundsOf(event: DuelEvent): { first?: Sound; landing?: Sound } {
  switch (event.type) {
    case 'blow':
      if (event.softened) return { landing: 'blocked' };
      if (event.kind === 'big') return { landing: 'big' };
      if (event.kind === 'ability') return { landing: 'ability' };
      return { first: 'swing', landing: 'hit' };
    case 'trick':
      return { first: 'trick' };
    case 'protect':
      return { first: 'guard' };
    case 'prepare':
      return { first: 'charge' };
    case 'aid':
      return { landing: event.effect === 'cancel' ? 'trick' : 'heal' };
    case 'end':
      return { first: event.winner === 'hero' ? 'won' : 'lost' };
  }
}
