import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon } from '../../art/icons.tsx';
import { ui } from '../../content.ts';
import { isCalm } from '../use.ts';
import './library.css';

interface Props {
  /** One screen each: its id and what it shows */
  pages: { id: string; page: (near: boolean, here: boolean) => ComponentChildren }[];
  /** Where to open it */
  at: string | undefined;
  onMove: (id: string) => void;
  label: string;
}

/** Large posters side by side: swipe, arrows or arrow keys. The browser does the sliding */
export function Shelf({ pages, at, onMove, label }: Props) {
  const row = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(() =>
    Math.max(
      0,
      pages.findIndex(({ id }) => id === at),
    ),
  );
  const first = () => (row.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1;
  const go = (index: number) => {
    if (!pages[index]) return;
    row.current?.scrollTo({ left: index * first(), behavior: isCalm() ? 'auto' : 'smooth' });
  };

  useLayoutEffect(() => {
    if (row.current) row.current.scrollLeft = current * first();
  }, []);

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      const { key, target } = event;
      if (document.querySelector('dialog[open]') || target instanceof HTMLInputElement) return;
      if (key !== 'ArrowRight' && key !== 'ArrowLeft') return;
      // The browser would slide it too, by a few pixels
      event.preventDefault();
      go(current + (key === 'ArrowRight' ? 1 : -1));
    };
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  }, [current]);

  const settle = () => {
    // A last scroll can be told after the screen has closed: it says nothing any more
    if (!row.current) return;
    const index = Math.round(row.current.scrollLeft / first());
    if (index === current || !pages[index]) return;
    setCurrent(index);
    onMove(pages[index].id);
  };

  return (
    <>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: what scrolls must be reached by the keyboard */}
      <section class="shelf" ref={row} onScroll={settle} tabIndex={0} aria-label={label}>
        {pages.map(({ id, page }, index) => (
          <div key={id} inert={index !== current}>
            {page(Math.abs(index - current) < 2, index === current)}
          </div>
        ))}
      </section>
      {current > 0 && (
        <button type="button" class="turn before" data-fades onClick={() => go(current - 1)}>
          <Icon name="left" />
          <span class="hidden">{ui('library.before')}</span>
        </button>
      )}
      {current < pages.length - 1 && (
        <button type="button" class="turn after" data-fades onClick={() => go(current + 1)}>
          <Icon name="right" />
          <span class="hidden">{ui('library.after')}</span>
        </button>
      )}
      <p class="dots" data-fades>
        {pages.map(({ id }, index) => (
          <i key={id} class={index === current ? 'here' : ''} />
        ))}
        <span class="hidden" role="status">
          {ui('library.place', { place: current + 1, places: pages.length })}
        </span>
      </p>
    </>
  );
}
