import type { ComponentChildren } from 'preact';
import { POSTERS, type PosterArt } from '../art/registry.tsx';
import { useWide } from './use.ts';

interface Props {
  /** Id of a poster, or a drawing made for this screen */
  art: string | PosterArt;
  /** Greyed for a defeat, or without a top bar for the end of a story */
  kind?: 'dim' | 'ending';
  /** Describes the picture, when it tells something */
  label?: string;
  top?: ComponentChildren;
  children: ComponentChildren;
}

/** A drawing that fills the screen, with calm space at the bottom for a title and buttons */
export function Poster({ art, kind, label, top, children }: Props) {
  const wide = useWide();
  const poster = typeof art === 'string' ? POSTERS[art] : art;
  if (!poster) throw new Error(`Unknown poster: ${String(art)}`);
  const { Drawing, phone } = poster;
  return (
    <main class={kind ? `poster ${kind}` : 'poster'}>
      <svg
        viewBox={wide ? poster.wide : phone}
        preserveAspectRatio={wide || !kind ? 'xMidYMid slice' : 'xMidYMin slice'}
        role={label ? 'img' : 'presentation'}
        aria-label={label}
        aria-hidden={!label}
      >
        <Drawing />
      </svg>
      {top && <div class="poster-top">{top}</div>}
      <div class="poster-low">{children}</div>
    </main>
  );
}
