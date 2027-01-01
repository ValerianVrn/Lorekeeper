// What part of the map is on the screen, in the units of the map. Pure: a place for every window.
import type { Constellation, Constellations } from '../../../content/schema.ts';

export type View = [x: number, y: number, width: number, height: number];
export interface Size {
  width: number;
  height: number;
  /** What the name of a constellation covers at the top, which follows the size of the text */
  name?: number;
}

interface Edges {
  left: number;
  top: number;
  right: number;
  bottom: number;
}
export function edgesOf(stars: Constellation['stars']): Edges {
  const [xs, ys] = [stars.map(({ x }) => x), stars.map(({ y }) => y)];
  return {
    left: Math.min(...xs),
    top: Math.min(...ys),
    right: Math.max(...xs),
    bottom: Math.max(...ys),
  };
}

/** The smallest view with the shape of the window that holds all this, in its middle */
function around({ left, top, right, bottom }: Edges, { width, height }: Size): View {
  const across = Math.max(right - left, ((bottom - top) * width) / height);
  const down = (across * height) / width;
  return [(left + right - across) / 2, (top + bottom - down) / 2, across, down];
}

/** One constellation, under its name. Never so close that it looks empty on a computer */
export function closeView({ stars }: Constellation, size: Size): View {
  const edges = edgesOf(stars);
  const [left, right, bottom] = [edges.left - 62, edges.right + 72, edges.bottom + 52];
  const { width, height, name = 0 } = size;
  // The same height in the units of the map, when the view is as tall as the window, then as wide
  const tall = (name * (bottom - edges.top)) / Math.max(1, height - name);
  const wide = (name * (right - left)) / width;
  return around({ left, top: edges.top - Math.max(150, tall, wide), right, bottom }, size);
}

/** The whole map, with the name under each constellation */
export function wholeView(map: Constellations, size: Size): View {
  const { left, top, right, bottom } = edgesOf(map.flatMap(({ stars }) => stars));
  return around(
    {
      // A long name under the first figure is wider than it
      left: left - 85,
      top: top - (size.width > size.height ? 110 : 170),
      right: right + 60,
      bottom: bottom + 80,
    },
    size,
  );
}

/** Slow, fast, slow */
export const ease = (part: number) => (part < 0.5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2);

export const between = (from: View, to: View, part: number): View =>
  from.map((start, index) => start + ((to[index] as number) - start) * part) as View;
