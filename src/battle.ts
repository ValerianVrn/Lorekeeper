// Puts together what a duel needs: the player's hero, the episode's numbers, and earlier choices.
import type { Duel } from '../content/schema.ts';
import type { LoadedEpisode, Mythology } from './content.ts';
import { type Difficulty, RETRY_HEALTH } from './rules/constants.ts';
import type { DuelEffect, DuelSetup } from './rules/duel.ts';
import {
  heroStats,
  opponentLevel,
  opponentStats,
  type Points,
  recommendedLevel,
  taleLevel,
} from './rules/stats.ts';

/** What the player brings to an episode */
export interface Preparation {
  level: number;
  difficulty: Difficulty;
  points: Points;
  /** Ids of the items worn, then of the consumables carried */
  items: readonly string[];
  consumables: readonly string[];
}

const pick = <Entry>(table: Record<string, Entry>, id: string): Entry => {
  const entry = table[id];
  if (!entry) throw new Error(`Unknown id: ${id}`);
  return entry;
};

export function duelSetup(
  mythology: Pick<Mythology, 'heroes' | 'opponents' | 'items' | 'aids'>,
  episode: Pick<LoadedEpisode, 'hero' | 'episodesBefore'>,
  duel: Duel,
  preparation: Preparation,
  extra: { seed: number; effects?: readonly DuelEffect[]; defeats?: number },
): DuelSetup {
  const { level, difficulty, points, items, consumables } = preparation;
  const hero = pick(mythology.heroes, episode.hero);
  const opponent = pick(mythology.opponents, duel.opponent);
  const recommended = recommendedLevel(taleLevel(episode.episodesBefore), difficulty);
  const worn = items.map((id) => pick(mythology.items, id));
  const retry = Math.min(RETRY_HEALTH.most, RETRY_HEALTH.perDefeat * (extra.defeats ?? 0));
  return {
    stats: heroStats(hero.profile, level, points, worn),
    ability: hero.ability,
    opponent: opponentStats(opponent, opponentLevel(recommended, level), duel.tuning[difficulty]),
    hard: difficulty === 'hard',
    seed: extra.seed,
    effects: extra.effects ?? [],
    itemEffects: worn.flatMap(({ effect }) => (effect ? [effect] : [])),
    aids: [...consumables, ...duel.aids].map((id) => ({
      id,
      effect: pick(mythology.aids, id).effect,
    })),
    bonusHealth: difficulty === 'easy' ? retry : 0,
  };
}
