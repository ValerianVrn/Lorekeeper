import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { OBJECTS, type ObjectId } from '../../art/icons.tsx';
import { ui } from '../../content.ts';

export interface Pick {
  id: string;
  name: string;
  /** What it gives, in a few words */
  gives: string;
  effect?: string | undefined;
  /** At the end of the line: a rarity or a number */
  end: string;
  /** Rarity, for its colour */
  tone?: string | undefined;
}

interface Props {
  title: string;
  picks: Pick[];
  /** What is in the slot now */
  current: string | undefined;
  /** What the chosen one changes, shown before it is taken */
  preview?: (id: string) => ComponentChildren;
  onTake: (id: string | undefined) => void;
  onClose: () => void;
}

/** Choosing what goes in a slot: tap one to see what it changes, then take it */
export function PickSheet({ title, picks, current, preview, onTake, onClose }: Props) {
  const sheet = useRef<HTMLDialogElement>(null);
  useEffect(() => sheet.current?.showModal(), []);
  const [chosen, choose] = useState(current ?? picks[0]?.id);
  const take = (id: string | undefined) => {
    onTake(id);
    sheet.current?.close();
  };
  return (
    <dialog ref={sheet} class="sheet picks" aria-labelledby="picks-title" onClose={onClose}>
      <div class="sheet-top">
        <h2 id="picks-title">{title}</h2>
        <button type="button" class="plain" onClick={() => sheet.current?.close()}>
          {ui('close')}
        </button>
      </div>
      {preview && chosen && (
        <p class="picks-change" role="status">
          {preview(chosen)}
        </p>
      )}
      {picks.map(({ id, name, gives, effect, end, tone }) => {
        const Shape = OBJECTS[id as ObjectId];
        return (
          <button
            key={id}
            type="button"
            class={`thing rarity ${tone ?? ''}`}
            aria-pressed={id === chosen}
            onClick={() => choose(id)}
          >
            <Shape />
            <span>
              {name}
              <small>{gives}</small>
              {effect && <small>{effect}</small>}
            </span>
            <em>{end}</em>
          </button>
        );
      })}
      {chosen && chosen !== current && (
        <button type="button" class="button main" onClick={() => take(chosen)}>
          {ui('setup.take')}
        </button>
      )}
      {current && (
        <button type="button" class="button" onClick={() => take(undefined)}>
          {ui('setup.put-back')}
        </button>
      )}
    </dialog>
  );
}
