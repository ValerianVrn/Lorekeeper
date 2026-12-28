import type { ComponentChildren } from 'preact';
import { useEffect, useId, useRef } from 'preact/hooks';
import { ui } from '../content.ts';

interface Props {
  title: string;
  onClose: () => void;
  children: ComponentChildren;
}

/** A whole screen over the one being played, which waits behind it. Escape closes it */
export function Layer({ title, onClose, children }: Props) {
  const layer = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => layer.current?.showModal(), []);
  return (
    <dialog ref={layer} class="layer" aria-labelledby={id} onClose={onClose}>
      <div class="column">
        <header class="bar">
          <h1 id={id}>{title}</h1>
          <button type="button" class="plain" onClick={() => layer.current?.close()}>
            {ui('close')}
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
