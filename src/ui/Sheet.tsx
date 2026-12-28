import type { ComponentChildren } from 'preact';
import { useEffect, useId, useRef } from 'preact/hooks';

interface Props {
  title: string;
  class?: string;
  onClose: () => void;
  /** Receives what closes the sheet */
  children: (close: () => void) => ComponentChildren;
}

/** A sheet that rises over the screen, which stays visible behind it. Escape closes it */
export function Sheet({ title, class: name = '', onClose, children }: Props) {
  const sheet = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => sheet.current?.showModal(), []);
  return (
    <dialog ref={sheet} class={`sheet ${name}`} aria-labelledby={id} onClose={onClose}>
      <h2 id={id}>{title}</h2>
      {children(() => sheet.current?.close())}
    </dialog>
  );
}
