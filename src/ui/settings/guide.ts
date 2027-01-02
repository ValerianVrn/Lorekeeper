// What « Comment jouer » explains. A test checks that every icon of the game is here.
import type { IconName, ObjectId } from '../../art/icons.tsx';
import {
  type ConstellationAbility,
  TECHNIQUE_IDS,
  WEAPON_EFFECTS,
  WEAPON_TRAITS,
  type WeaponEffect,
  type WeaponTrait,
} from '../../rules/constants.ts';

export const GUIDE_TABS = ['stats', 'duel', 'symbols'] as const;
export type GuideTab = (typeof GUIDE_TABS)[number];

export interface Entry {
  /** Its texts are under `guide.<tab>.<id>`, or those of the object or of the hero */
  id: string;
  icon?: IconName;
  object?: ObjectId;
  /** Drawn by the guide itself, as on the screens */
  /** The power of the hero of that id, with the words of its own page */
  hero?: true;
  /** Given by a whole constellation: hidden until that one is open */
  ability?: ConstellationAbility;
  /** Hidden until it is learned */
  technique?: true;
  /** Hidden until a weapon that has it is owned */
  trait?: WeaponTrait;
  /** Hidden until it is opened at the forge */
  effect?: WeaponEffect;
  shape?:
    | 'star'
    | 'constellation'
    | 'power'
    | 'weapon'
    | 'health'
    | 'energy'
    | 'words'
    | 'laurels'
    | 'rarities'
    | 'pause';
}

export const GUIDE: Record<GuideTab, Entry[]> = {
  stats: [
    { id: 'health', icon: 'health' },
    { id: 'strength', icon: 'strength' },
    { id: 'defense', icon: 'defense' },
    { id: 'cunning', icon: 'cunning' },
    { id: 'divine', icon: 'divine' },
    { id: 'speed', icon: 'speed' },
    { id: 'star', shape: 'star' },
    { id: 'constellation', shape: 'constellation' },
    { id: 'choose-again', icon: 'u-turn', ability: 'choose-again' },
    { id: 'undo', icon: 'undo' },
    { id: 'lethe', icon: 'lethe' },
  ],
  duel: [
    { id: 'life', shape: 'health' },
    { id: 'energy', shape: 'energy' },
    { id: 'attack', shape: 'weapon' },
    ...(Object.keys(WEAPON_TRAITS) as WeaponTrait[]).map((id) => ({ id, icon: id, trait: id })),
    ...(Object.keys(WEAPON_EFFECTS) as WeaponEffect[]).map((id) => ({
      id,
      icon: id,
      effect: id,
    })),
    { id: 'steps', icon: 'steps' },
    { id: 'trick', icon: 'cunning' },
    { id: 'protect', icon: 'defense' },
    { id: 'power', shape: 'power' },
    { id: 'theseus', icon: 'juste-retour', hero: true },
    { id: 'perseus', icon: 'winged-sandals', hero: true },
    ...TECHNIQUE_IDS.map((id) => ({ id, icon: id, technique: true as const })),
    { id: 'big-blow', icon: 'big-blow' },
    { id: 'hint', shape: 'words' },
    { id: 'eye', icon: 'eye' },
    { id: 'thread', object: 'ariadne-thread' },
    { id: 'mirror', object: 'bronze-mirror' },
  ],
  symbols: [
    { id: 'laurels', icon: 'laurel', shape: 'laurels' },
    { id: 'book', icon: 'book' },
    { id: 'cards', icon: 'cards' },
    { id: 'play', icon: 'play' },
    { id: 'bronze', icon: 'bronze' },
    { id: 'anvil', icon: 'anvil' },
    { id: 'check', icon: 'check' },
    { id: 'stall', icon: 'stall' },
    { id: 'path', icon: 'path' },
    { id: 'cup', icon: 'cup' },
    { id: 'crown', icon: 'crown' },
    { id: 'flask', icon: 'flask' },
    { id: 'lock', icon: 'lock' },
    { id: 'rarities', shape: 'rarities' },
    { id: 'aegeus-sword', object: 'aegeus-sword' },
    { id: 'periphetes-club', object: 'periphetes-club' },
    { id: 'adamant-harpe', object: 'adamant-harpe' },
    { id: 'ambrosia', object: 'ambrosia' },
    { id: 'maron-wine', object: 'maron-wine' },
    { id: 'moly', object: 'moly' },
    { id: 'aegeus-sandals', object: 'aegeus-sandals' },
    { id: 'ariadne-crown', object: 'ariadne-crown' },
    { id: 'keraton-horn', object: 'keraton-horn' },
    { id: 'turtle-shell', object: 'turtle-shell' },
    { id: 'sciron-basin', object: 'sciron-basin' },
    { id: 'sinis-pine', object: 'sinis-pine' },
    { id: 'kibisis', object: 'kibisis' },
    { id: 'hades-cap', object: 'hades-cap' },
    { id: 'mirror-shield', object: 'mirror-shield' },
    { id: 'orpheus-lyre', object: 'orpheus-lyre' },
    { id: 'add', icon: 'add' },
    { id: 'pause', shape: 'pause' },
    { id: 'settings', icon: 'settings' },
    { id: 'techniques', icon: 'techniques' },
    { id: 'up', icon: 'up' },
    { id: 'cross', icon: 'cross' },
    { id: 'help', icon: 'help' },
    { id: 'expand', icon: 'expand' },
    { id: 'shrink', icon: 'shrink' },
    { id: 'arrow', icon: 'arrow' },
    { id: 'left', icon: 'left' },
    { id: 'right', icon: 'right' },
    { id: 'flag', icon: 'flag' },
  ],
};
