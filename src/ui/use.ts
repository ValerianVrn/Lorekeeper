import { useEffect, useRef, useState } from 'preact/hooks';

/** Follows a media query, such as the width of the window */
export function useMedia(query: string): boolean {
  const [matches, setMatches] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const list = matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return matches;
}

/** Picture on the left, text on the right (spec.md, section 6) */
export const useWide = () => useMedia('(min-width: 900px)');

/**
 * A new screen opens at its top, with the keyboard and the screen reader on its title. `on` changes
 * with what the screen shows, and is left out while something covers it
 */
export function useTitleFocus(on: string | undefined = 'screen') {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (on === undefined) return;
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  }, [on]);
  return title;
}

/** Less movement: the setting of the device, or the one of the game */
export const isCalm = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches ||
  document.documentElement.classList.contains('calm');
