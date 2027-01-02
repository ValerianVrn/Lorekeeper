// Puts together what a duel needs: the player's hero, the episode's numbers, and earlier choices.
import type { Duel } from '../content/schema.ts';
import type { LoadedBattle, Mythology } from './content.ts';
import {
  type ConstellationAbility,
  type Difficulty,
  RETRY_HEALTH,
  type Stats,
  type TechniqueId,
  type WeaponEffect,
} from './rules/constants.ts';
import type { DuelEffect, DuelSetup } from './rules/duel.ts';
import { opponentLevel, opponentStats, wear } from './rules/stats.ts';

/** What the player brings to an episode */
export interface Preparation {
  level: number;
  difficulty: Difficulty;
  /** The hero without items: the level, and the stars lit when the run began */
  stats: Stats;
  /** Of the constellations that were whole then */
  abilities: readonly ConstellationAbility[];
  /** By weapon, the effects chosen at the forge when the run began */
  forged?: Readonly<Record<string, readonly WeaponEffect[]>>;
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
  mythology: Pick<Mythology, 'heroes' | 'opponents' | 'items' | 'weapons' | 'aids'>,
  episode: Pick<LoadedBattle, 'hero'>,
  duel: Duel,
  preparation: Preparation,
  /** `recommended`: the level this difficulty asks for */
  extra: {
    seed: number;
    recommended: number;
    effects?: readonly DuelEffect[];
    defeats?: number;
    techniques?: readonly TechniqueId[];
    /** Id of the one carried. The first of the mythology when left out */
    weapon?: string;
  },
): DuelSetup {
  const { level, difficulty, stats, items, consumables } = preparation;
  const hero = pick(mythology.heroes, episode.hero);
  const opponent = pick(mythology.opponents, duel.opponent);
  const worn = items.map((id) => pick(mythology.items, id));
  const [first = ''] = Object.keys(mythology.weapons);
  const weapon = extra.weapon ?? first;
  const { traits } = pick(mythology.weapons, weapon);
  const retry = Math.min(RETRY_HEALTH.most, RETRY_HEALTH.perDefeat * (extra.defeats ?? 0));
  return {
    stats: wear(stats, level, worn),
    ability: hero.ability,
    opponent: opponentStats(
      opponent,
      opponentLevel(extra.recommended, level),
      duel.tuning[difficulty],
    ),
    difficulty,
    seed: extra.seed,
    effects: extra.effects ?? [],
    techniques: extra.techniques ?? [],
    itemEffects: worn.flatMap(({ effect }) => (effect ? [effect] : [])),
    weapon: { traits, effects: preparation.forged?.[weapon] ?? [] },
    aids: [...consumables, ...duel.aids].map((id) => ({
      id,
      effect: pick(mythology.aids, id).effect,
    })),
    bonusHealth: difficulty === 'easy' ? retry : 0,
  };
}
