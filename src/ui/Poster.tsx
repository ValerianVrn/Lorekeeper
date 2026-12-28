import type { ComponentChildren } from 'preact';
import { POSTERS, type PosterArt } from '../art/registry.tsx';
import { useWide } from './use.ts';

interface PageProps {
  /** Id of a poster, or a drawing made for this screen */
  art: string | PosterArt;
  /** Greyed for a defeat, darkened for a locked cycle, the end of a story, or the first launch */
  kind?: 'dim' | 'shut' | 'ending' | 'first';
  /** Describes the picture, when it tells something */
  label?: string;
  /** Far from the screen, a drawing is left out */
  near?: boolean;
  children: ComponentChildren;
}

/** A drawing that fills its page, with calm space at the bottom for a title and buttons */
export function PosterPage({ art, kind, label, near = true, children }: PageProps) {
  const wide = useWide();
  const poster = typeof art === 'string' ? POSTERS[art] : art;
  if (!poster) throw new Error(`Unknown poster: ${String(art)}`);
  const { Drawing, phone } = poster;
  return (
    <div class={kind ? `poster ${kind}` : 'poster'}>
      <svg
        viewBox={wide ? poster.wide : phone}
        preserveAspectRatio={wide || !kind || kind === 'shut' ? 'xMidYMid slice' : 'xMidYMin slice'}
        role={label ? 'img' : 'presentation'}
        aria-label={label}
        aria-hidden={!label}
      >
        {near && <Drawing />}
      </svg>
      <div class="poster-low">{children}</div>
    </div>
  );
}

/** A poster alone on the screen */
export function Poster({ top, ...page }: PageProps & { top?: ComponentChildren }) {
  return (
    <main class="alone">
      {top && <div class="poster-top">{top}</div>}
      <PosterPage {...page} />
    </main>
  );
}
