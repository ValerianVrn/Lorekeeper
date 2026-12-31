import { useEffect, useRef, useState } from 'preact/hooks';
import { Icon, PauseIcon } from '../art/icons.tsx';
import { greece, ui } from '../content.ts';
import { useGame } from './game.tsx';
import { PowerPage } from './power/PowerPage.tsx';
import { FullScreenButton } from './Tools.tsx';

export function PauseButton({ onPause }: { onPause: () => void }) {
  return (
    <button type="button" class="tool" aria-label={ui('pause.open')} onClick={onPause}>
      <span>
        <PauseIcon />
      </span>
    </button>
  );
}

interface Props {
  /** Where the player will come back after leaving */
  within: 'scene' | 'duel';
  /** In a duel: the one whose power can be read again */
  hero?: string | undefined;
  onResume: () => void;
  onQuit: () => void;
}

/** A sheet over the scene or the duel, which stays visible behind it */
export function PauseSheet({ within, hero, onResume, onQuit }: Props) {
  const { open } = useGame();
  const [reading, read] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  useEffect(() => sheet.current?.showModal(), []);
  return (
    <dialog ref={sheet} class="sheet" aria-labelledby="pause-title" onClose={onResume}>
      <div class="sheet-top">
        <h2 id="pause-title">{ui('pause.title')}</h2>
        <FullScreenButton />
      </div>
      <button type="button" class="button main" onClick={() => sheet.current?.close()}>
        {ui('pause.resume')}
      </button>
      {hero && (
        <button type="button" class="button power-button" onClick={() => read(true)}>
          <Icon name={greece.heroes[hero]?.ability ?? 'divine'} />{' '}
          {greece.text(`heroes.${hero}.power.title`)}
          <small>{greece.text(`heroes.${hero}.ability`)}</small>
        </button>
      )}
      <button type="button" class="button" onClick={() => open('settings')}>
        {ui('pause.settings')}
      </button>
      <button
        type="button"
        class="button"
        onClick={() => open('guide', within === 'duel' ? 'duel' : 'symbols')}
      >
        {ui('settings.guide')}
      </button>
      <button type="button" class="button" disabled>
        <Icon name="flag" /> {ui('pause.report')}
        <small>{ui('soon')}</small>
      </button>
      <button type="button" class="button" onClick={onQuit}>
        {ui('pause.quit')}
        <small>{ui(`pause.back-to-${within}`)}</small>
      </button>
      {reading && hero && <PowerPage hero={hero} onClose={() => read(false)} />}
    </dialog>
  );
}
