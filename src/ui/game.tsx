import { type ComponentChildren, createContext } from 'preact';
import { useContext, useRef, useState } from 'preact/hooks';
import type { Save } from '../save/save.ts';
import { loadSave, storeSave } from '../save/storage.ts';
import { trialFrom } from '../save/trial.ts';

export interface Game {
  save: Save;
  /** Always from the latest save, and kept on the device at once */
  update: (change: (save: Save) => Save) => void;
}

const Context = createContext<Game | undefined>(undefined);

export function useGame(): Game {
  const game = useContext(Context);
  if (!game) throw new Error('Outside the game');
  return game;
}

export function GameProvider({ children }: { children: ComponentChildren }) {
  const [trial] = useState(() => trialFrom(location.search));
  const [save, setSave] = useState(() =>
    trial && !localStorage.getItem(trial.key)
      ? trial.save
      : loadSave(localStorage, trial?.key).save,
  );
  const latest = useRef(save);
  const update = (change: (save: Save) => Save) => {
    const next = change(latest.current);
    if (next === latest.current) return;
    latest.current = next;
    storeSave(localStorage, next, trial?.key);
    setSave(next);
  };
  return <Context.Provider value={{ save, update }}>{children}</Context.Provider>;
}
