import { newSave, newWorld, type Save, type World } from '../src/save/save.ts';

/** A player who has this in Greece, and nothing else unless told */
export const player = (greek: Partial<World>, more: Partial<Save> = {}): Save => ({
  ...newSave(),
  worlds: { greek: { ...newWorld(), ...greek } },
  ...more,
});
