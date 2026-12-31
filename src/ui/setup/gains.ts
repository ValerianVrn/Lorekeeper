import type { Duel } from '../../../content/schema.ts';
import { duelSetup, type Preparation } from '../../battle.ts';
import { greece, type LoadedBattle } from '../../content.ts';
import type { Stat } from '../../rules/constants.ts';
import {
  abilityShare,
  attackDamage,
  blowTaken,
  createDuel,
  type DuelState,
  secondsLeft,
  trickMultiplier,
} from '../../rules/duel.ts';

/** What each stat changes, read from the rules. Only compared with itself: the opponent never counts */
const MEASURES: Record<Stat, (state: DuelState) => number> = {
  health: ({ hero }) => hero.most,
  strength: attackDamage,
  defense: (state) => blowTaken(state, 1),
  cunning: (state) => trickMultiplier(state) - 1,
  divine: abilityShare,
  speed: (state) => secondsLeft(state).hero,
};

export interface Gains {
  points: number;
  items: number;
}

/** How much the points, then the items, change what a stat does for the hero, in percent */
export function statGains(
  episode: LoadedBattle,
  duel: Duel,
  preparation: Preparation,
  stat: Stat,
): Gains {
  const measure = (change: Partial<Preparation>) => {
    const setup = duelSetup(
      greece,
      episode,
      duel,
      { ...preparation, ...change },
      { seed: 1, recommended: preparation.level },
    );
    return MEASURES[stat](createDuel(setup));
  };
  const percent = (now: number, before: number) => Math.round(100 * (now / before - 1));
  const withItems = measure({ points: {} });
  return {
    points: percent(measure({}), withItems),
    items: percent(withItems, measure({ points: {}, items: [] })),
  };
}
