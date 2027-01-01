import type { IconName } from '../../art/icons.tsx';
import type { LoadedEpisode } from '../../content.ts';
import { type Goal, LESS_HEALTH, MORE_HEALTH } from '../../rules/constants.ts';
import type { DuelEffect, Side } from '../../rules/duel.ts';
import { answeredSinceDuel, type Run } from '../../run.ts';

/** Recalls what an earlier choice changed, beside the fighter it changed */
export interface Label {
  who: Side;
  icon: IconName;
  text: string;
  /** Good for the hero */
  good: boolean;
}

const ICONS: Record<DuelEffect['kind'], IconName> = {
  'full-bar': 'speed',
  'less-energy': 'speed',
  'more-health': 'health',
  'less-health': 'health',
  'less-defense': 'defense',
  'plain-hints': 'eye',
  enraged: 'strength',
};

export function duelLabels(episode: LoadedEpisode, run: Run, goal: Goal = 'beat'): Label[] {
  return answeredSinceDuel(episode, run).flatMap(({ scene, choice }) =>
    (choice.effects ?? []).map((effect, index) => {
      const who = 'who' in effect ? effect.who : 'opponent';
      const gain = effect.kind === 'full-bar' || effect.kind === 'more-health';
      const good = effect.kind === 'plain-hints' || gain === (who === 'hero');
      return {
        who,
        // Less health is less way to walk
        icon: goal === 'reach' && effect.kind === 'less-health' ? 'steps' : ICONS[effect.kind],
        text: episode.text(`${scene}.${choice.id}.labels.${index}`, {
          health: Math.round(100 * (gain ? MORE_HEALTH : LESS_HEALTH)),
        }),
        good: effect.kind !== 'enraged' && good,
      };
    }),
  );
}
