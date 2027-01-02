import { type ComponentChildren, createContext } from 'preact';
import { useContext, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { ui } from '../content.ts';
import { newSave, type Save } from '../save/save.ts';
import { loadSave, storeSave } from '../save/storage.ts';
import { trialFrom } from '../save/trial.ts';
import { Sheet } from './Sheet.tsx';
import { GuideLayer } from './settings/GuideLayer.tsx';
import type { GuideTab } from './settings/guide.ts';
import { SettingsLayer } from './settings/SettingsLayer.tsx';

type LayerName = 'settings' | 'guide';

export interface Game {
  save: Save;
  /** Always from the latest save, and kept on the device at once */
  update: (change: (save: Save) => Save) => void;
  /** A screen over the one being played. The guide can start on one of its tabs */
  open: (layer: LayerName, tab?: GuideTab) => void;
  /** Something is open over the game: a duel waits */
  covered: boolean;
  /** Back to the first launch */
  erase: () => void;
}

const Context = createContext<Game | undefined>(undefined);

export function useGame(): Game {
  const game = useContext(Context);
  if (!game) throw new Error('Outside the game');
  return game;
}

export function GameProvider({ children }: { children: ComponentChildren }) {
  const [trial] = useState(() => trialFrom(location.search));
  const [loaded] = useState(() => {
    const lent = trial && { save: trial.save, unreadable: false };
    if (lent && !localStorage.getItem(trial.key)) return lent;
    const found = loadSave(localStorage, trial?.key);
    // A lent player of another version is lent again
    return lent && found.unreadable ? lent : found;
  });
  const [save, setSave] = useState(loaded.save);
  /** Told once: a save set aside, or a device that keeps nothing */
  const [notice, notify] = useState<'unreadable' | 'refused' | undefined>(
    loaded.unreadable ? 'unreadable' : undefined,
  );
  const refused = useRef(false);
  const latest = useRef(save);
  const update = (change: (save: Save) => Save) => {
    const next = change(latest.current);
    if (next === latest.current) return;
    latest.current = next;
    if (!storeSave(localStorage, next, trial?.key) && !refused.current) {
      refused.current = true;
      notify('refused');
    }
    setSave(next);
  };
  const erase = () => {
    storeSave(localStorage, newSave(), trial?.key);
    location.reload();
  };

  /** The last one opened is on top: the guide can be opened from the settings */
  const [layers, setLayers] = useState<{ layer: LayerName; tab: GuideTab }[]>([]);
  const open = (layer: LayerName, tab: GuideTab = 'stats') =>
    setLayers([...layers, { layer, tab }]);
  const close = () => setLayers(layers.slice(0, -1));

  const { calm, text } = save.settings;
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('calm', calm);
    document.documentElement.dataset.text = text;
  }, [calm, text]);

  return (
    <Context.Provider value={{ save, update, open, covered: layers.length > 0, erase }}>
      {children}
      {layers.map(({ layer, tab }) =>
        layer === 'settings' ? (
          <SettingsLayer key={layer} onClose={close} />
        ) : (
          <GuideLayer key={layer} tab={tab} onClose={close} />
        ),
      )}
      {notice && (
        <Sheet title={ui(`notice.${notice}.title`)} onClose={() => notify(undefined)}>
          {(shut) => (
            <>
              <p>{ui(`notice.${notice}.text`)}</p>
              <button type="button" class="button main" onClick={shut}>
                {ui('scene.continue')}
              </button>
            </>
          )}
        </Sheet>
      )}
    </Context.Provider>
  );
}
