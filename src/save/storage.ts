// Where the save lives on the device.
import { newSave, parseSave, type Save } from './save.ts';

const KEY = 'lorekeeper';
/** Unreadable saves are kept beside, never erased */
const ASIDE = `${KEY}-unreadable-`;

export interface Loaded {
  save: Save;
  /** A save was there, but could not be read: it was set aside */
  unreadable: boolean;
}

export function loadSave(storage: Storage, now = Date.now()): Loaded {
  let text: string | null = null;
  try {
    text = storage.getItem(KEY);
    if (text === null) return { save: newSave(), unreadable: false };
    return { save: parseSave(text), unreadable: false };
  } catch {
    try {
      if (text !== null) storage.setItem(`${ASIDE}${now}`, text);
    } catch {
      // No room to keep a second copy: the first one stays until the next change
    }
    return { save: newSave(), unreadable: text !== null };
  }
}

/** Says whether the progress was kept: a private window or a full device can refuse */
export function storeSave(storage: Storage, save: Save): boolean {
  try {
    storage.setItem(KEY, JSON.stringify(save));
    return true;
  } catch {
    return false;
  }
}

export const eraseSave = (storage: Storage) => storage.removeItem(KEY);
