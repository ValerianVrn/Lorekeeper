// Where the save lives on the device.
import { newSave, parseSave, type Save } from './save.ts';

export const KEY = 'lorekeeper';

export interface Loaded {
  save: Save;
  /** A save was there, but could not be read: it was set aside */
  unreadable: boolean;
}

export function loadSave(storage: Storage, key = KEY, now = Date.now()): Loaded {
  let text: string | null = null;
  try {
    text = storage.getItem(key);
    if (text === null) return { save: newSave(), unreadable: false };
    return { save: parseSave(text), unreadable: false };
  } catch {
    try {
      // Kept beside, never erased
      if (text !== null) storage.setItem(`${key}-unreadable-${now}`, text);
    } catch {
      // No room to keep a second copy: the first one stays until the next change
    }
    return { save: newSave(), unreadable: text !== null };
  }
}

/** Says whether the progress was kept: a private window or a full device can refuse */
export function storeSave(storage: Storage, save: Save, key = KEY): boolean {
  try {
    storage.setItem(key, JSON.stringify(save));
    return true;
  } catch {
    return false;
  }
}

export const eraseSave = (storage: Storage, key = KEY) => storage.removeItem(key);
