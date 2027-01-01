import type { ComponentChildren } from 'preact';
import { useEffect, useId, useRef } from 'preact/hooks';
import { ui } from '../content.ts';

interface Props {
  title: string;
  class?: string;
  /** The title is only for a screen reader: the sheet already shows it */
  quiet?: boolean;
  /** With a button to close it, beside the title */
  closable?: boolean;
  onClose: () => void;
  /** Receives what closes the sheet */
  children: (close: () => void) => ComponentChildren;
}

/** A sheet that rises over the screen, which stays visible behind it. Escape closes it */
export function Sheet({
  title,
  class: name = '',
  quiet = false,
  closable = false,
  onClose,
  children,
}: Props) {
  const sheet = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => sheet.current?.showModal(), []);
  return (
    <dialog ref={sheet} class={`sheet ${name}`} aria-labelledby={id} onClose={onClose}>
      {closable ? (
        <div class="sheet-top">
          <h2 id={id}>{title}</h2>
          <button type="button" class="plain" onClick={() => sheet.current?.close()}>
            {ui('close')}
          </button>
        </div>
      ) : (
        <h2 id={id} class={quiet ? 'hidden' : undefined}>
          {title}
        </h2>
      )}
      {children(() => sheet.current?.close())}
    </dialog>
  );
}
