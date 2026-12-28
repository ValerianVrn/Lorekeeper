import type { Duel } from '../../../content/schema.ts';
import { duelSetup, type Preparation } from '../../battle.ts';
import { greece, type LoadedEpisode, ui } from '../../content.ts';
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
import { mostPoints } from '../../rules/stats.ts';
import { decimal } from '../../texts.ts';

/** What each stat gives, read from the rules, never from a written text */
const MEASURES: Record<Stat, (state: DuelState) => string> = {
  health: ({ hero }) => String(hero.most),
  strength: (state) => String(Math.round(attackDamage(state))),
  defense: (state) => String(Math.round(blowTaken(state, 1))),
  cunning: (state) => decimal(trickMultiplier(state)),
  divine: (state) => decimal(abilityShare(state)),
  speed: (state) => decimal(secondsLeft(state).hero),
};

/** One line on a stat: what it does now, against this opponent, and with one point more */
export function statHelp(
  episode: LoadedEpisode,
  duel: Duel,
  preparation: Preparation,
  stat: Stat,
): { now: string; more?: string } {
  const measure = (points: number) => {
    const other = { ...preparation, points: { ...preparation.points, [stat]: points } };
    return MEASURES[stat](createDuel(duelSetup(greece, episode, duel, other, { seed: 1 })));
  };
  const placed = preparation.points[stat] ?? 0;
  const ability = greece.text(`heroes.${episode.hero}.ability`);
  const now = ui(`setup.help.${stat}`, { value: measure(placed), ability });
  if (placed >= mostPoints(preparation.level, stat)) return { now };
  const more = stat === 'cunning' || stat === 'divine' ? 'more-times' : 'more';
  return { now, more: ui(`setup.help.${more}`, { value: measure(placed + 1) }) };
}
