import type { ComponentChildren } from 'preact';
import { TheseusPoster } from '../art/greek/theseus-poster.tsx';
import { useWide } from './use.ts';

interface Props {
  /** Greyed, for a defeat */
  dim?: boolean;
  top?: ComponentChildren;
  children: ComponentChildren;
}

/** A drawing that fills the screen, with calm space at the bottom for a title and buttons */
export function Poster({ dim, top, children }: Props) {
  const wide = useWide();
  const phoneBox = dim ? '330 90 540 600' : '0 -62 1200 850';
  return (
    <main class={dim ? 'poster dim' : 'poster'}>
      <svg
        viewBox={wide ? '0 -14 1200 675' : phoneBox}
        preserveAspectRatio={wide || !dim ? 'xMidYMid slice' : 'xMidYMin slice'}
        aria-hidden="true"
      >
        <TheseusPoster />
      </svg>
      {top && <div class="poster-top">{top}</div>}
      <div class="poster-low">{children}</div>
    </main>
  );
}
