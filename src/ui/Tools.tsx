import { useEffect, useState } from 'preact/hooks';
import { Icon } from '../art/icons.tsx';
import { ui } from '../content.ts';
import { useGame } from './game.tsx';
import type { GuideTab } from './settings/guide.ts';

/** Missing where the browser does not allow it: on iPhone, installing the game does the same */
export function FullScreenButton() {
  const [full, setFull] = useState(Boolean(document.fullscreenElement));
  useEffect(() => {
    // Escape, or the browser itself, can leave it too
    const update = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);
  if (!document.fullscreenEnabled) return null;

  const toggle = () => {
    const change = full ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    // Refused by the browser: the game goes on in its window
    change.catch(() => undefined);
  };
  const name = ui(full ? 'full-screen.leave' : 'full-screen.enter');
  return (
    <button type="button" class="tool" aria-label={name} title={name} onClick={toggle}>
      <span>
        <Icon name={full ? 'shrink' : 'expand'} />
      </span>
    </button>
  );
}

/** The cards, the items and the consumables: the same button on every menu page and the hero setup */
export const CollectionButton = ({ onOpen }: { onOpen: () => void }) => (
  <button type="button" class="pill collection-button" onClick={onOpen}>
    <Icon name="cards" />
    {ui('collection.title')}
  </button>
);

/** Opens a screen over this one: the settings, or the guide */
export function LayerButton({ layer, tab }: { layer: 'settings' | 'guide'; tab?: GuideTab }) {
  const { open } = useGame();
  const name = ui(`${layer}.title`);
  return (
    <button
      type="button"
      class="tool"
      aria-label={name}
      title={name}
      onClick={() => open(layer, tab)}
    >
      <span>
        <Icon name={layer === 'settings' ? 'settings' : 'help'} />
      </span>
    </button>
  );
}
