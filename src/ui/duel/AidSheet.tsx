import { useEffect, useRef } from 'preact/hooks';
import { OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { greece, ui } from '../../content.ts';

interface Props {
  id: string;
  canUse: boolean;
  /** An item worn makes this one take no time */
  swift: boolean;
  onUse: () => void;
  onClose: () => void;
}

/** What an object does, before it is used up */
export function AidSheet({ id, canUse, swift, onUse, onClose }: Props) {
  const sheet = useRef<HTMLDialogElement>(null);
  useEffect(() => sheet.current?.showModal(), []);
  const Shape = OBJECTS[id as ObjectId];
  const use = () => {
    if (!canUse) return;
    sheet.current?.close();
    onUse();
  };
  return (
    <dialog ref={sheet} class="sheet aid-sheet" aria-labelledby="aid-title" onClose={onClose}>
      <h2 id="aid-title">
        <Shape />
        {greece.text(`aids.${id}.name`)}
      </h2>
      <p>{greece.text(`aids.${id}.effect`)}.</p>
      <p class="muted">{ui(swift ? 'duel.once-swift' : 'duel.once')}</p>
      <button type="button" class="button main" aria-disabled={!canUse} onClick={use}>
        {ui('duel.use')}
      </button>
      <button type="button" class="button" onClick={() => sheet.current?.close()}>
        {ui('duel.keep')}
      </button>
    </dialog>
  );
}
