import { useEffect, useRef } from 'preact/hooks';
import { ui } from '../../content.ts';

interface Props {
  points: number;
  onStay: () => void;
  onBegin: () => void;
}

/** Asks before beginning with points still to place */
export function UnusedSheet({ points, onStay, onBegin }: Props) {
  const sheet = useRef<HTMLDialogElement>(null);
  useEffect(() => sheet.current?.showModal(), []);
  return (
    <dialog ref={sheet} class="sheet" aria-labelledby="unused-title" onClose={onStay}>
      <h2 id="unused-title" class="unused">
        <span class="gem" />
        {ui(points > 1 ? 'setup.unused' : 'setup.unused-one', { points })}
      </h2>
      <button type="button" class="button main" onClick={() => sheet.current?.close()}>
        {ui('setup.place')}
      </button>
      <button type="button" class="button" onClick={onBegin}>
        {ui('setup.begin-anyway')}
      </button>
    </dialog>
  );
}
