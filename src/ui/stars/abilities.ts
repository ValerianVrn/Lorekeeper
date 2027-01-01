import type { IconName } from '../../art/icons.tsx';
import { greece } from '../../content.ts';
import type { ConstellationAbility } from '../../rules/constants.ts';

/** What a whole constellation gives has one icon: on the map, in the rewards and where it is used */
export const ABILITY_ICONS: Record<ConstellationAbility, IconName> = {
  'extra-item': 'add',
  'choose-again': 'u-turn',
  'third-technique': 'techniques',
  'known-styles': 'eye',
};

/** Its name, or what it does in a few words, from the constellation that gives it */
export const abilityText = (ability: ConstellationAbility, key: 'ability' | 'effect') => {
  const giver = greece.constellations.find((each) => each.ability === ability);
  return greece.text(`constellations.${giver?.id}.${key}`);
};
