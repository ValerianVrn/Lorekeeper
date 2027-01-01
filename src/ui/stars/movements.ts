// The light of a star, once it is lit: it leaves the star beside it, runs along the line, then opens.
// With reduced motion, nothing of it moves.
import type { Constellation } from '../../../content/schema.ts';
import { beside } from '../../rules/stars.ts';
import { isCalm } from '../use.ts';

const RUN = 520;
const OPEN = 650;
const SVG = 'http://www.w3.org/2000/svg';

const move = (element: Element | null, steps: Keyframe[], options: KeyframeAnimationOptions) =>
  element?.animate(steps, { fill: 'backwards', easing: 'ease-out', ...options });

/** A light that lasts as long as its movement */
function spark(
  sky: Element,
  shape: Record<string, string>,
  steps: Keyframe[],
  options: KeyframeAnimationOptions,
) {
  const circle = document.createElementNS(SVG, 'circle');
  for (const [name, value] of Object.entries(shape)) circle.setAttribute(name, value);
  circle.classList.add('star-spark');
  sky.append(circle);
  const leave = () => circle.remove();
  const animation = circle.animate(steps, { fill: 'both', ...options });
  animation.addEventListener('finish', leave);
  animation.addEventListener('cancel', leave);
  return animation;
}

/** `onOpen` comes once, when the star opens. The result stops what is left */
export function showLight(
  sky: SVGSVGElement,
  constellation: Constellation,
  place: number,
  onOpen: () => void,
): () => void {
  const star = constellation.stars[place];
  const room = sky.querySelector(`[data-constellation="${constellation.id}"]`);
  if (!star || !room || isCalm()) {
    onOpen();
    return () => undefined;
  }
  const running: (Animation | undefined)[] = [];
  const lines = beside(constellation, place).flatMap((near) => {
    const line = room.querySelector(
      `[data-line="${near}-${place}"], [data-line="${place}-${near}"]`,
    );
    const from = constellation.stars[near];
    return line && from
      ? [{ line, from, forward: line.getAttribute('data-line') === `${near}-${place}` }]
      : [];
  });
  const run = lines.length > 0 ? RUN : 0;
  for (const { line, from, forward } of lines) {
    for (const path of line.children)
      running.push(
        move(
          path,
          [
            { strokeDasharray: '1 1', strokeDashoffset: forward ? 1 : -1 },
            { strokeDasharray: '1 1', strokeDashoffset: 0 },
          ],
          { duration: run, easing: 'ease-in-out' },
        ),
      );
    running.push(
      spark(
        sky,
        { r: '20', fill: 'url(#star-divine)' },
        [
          { transform: `translate(${from.x}px, ${from.y}px)` },
          { transform: `translate(${star.x}px, ${star.y}px)` },
        ],
        { duration: run, easing: 'ease-in-out' },
      ),
    );
  }
  running.push(
    move(
      room.querySelector(`[data-star="${place}"] .star-light`),
      [
        { transform: 'scale(0) rotate(-45deg)', opacity: 0 },
        { transform: 'scale(1.7)', opacity: 1, offset: 0.45 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: OPEN, delay: run },
    ),
  );
  for (const [radius, delay] of [
    [46, 0],
    [30, 110],
  ] as const)
    running.push(
      spark(
        sky,
        { cx: `${star.x}`, cy: `${star.y}`, r: `${radius}`, class: `stat-${star.stat} ring` },
        [
          { transform: 'scale(.1)', opacity: 0 },
          { opacity: 0.9, offset: 0.15 },
          { transform: 'scale(1)', opacity: 0 },
        ],
        { duration: 800, delay: run + delay },
      ),
    );
  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    onOpen();
  };
  const timer = setTimeout(open, run + 120);
  return () => {
    clearTimeout(timer);
    for (const animation of running) animation?.cancel();
  };
}

/** « Eau du Léthé »: the light of each star falls, one after the other */
export function showDark(
  sky: SVGSVGElement | null,
  constellation: Constellation,
  places: readonly number[],
) {
  if (!sky || isCalm()) return;
  for (const [index, place] of places.entries()) {
    const star = constellation.stars[place];
    if (!star) continue;
    const at = `translate(${star.x}px, `;
    spark(
      sky,
      { r: '22', fill: 'url(#star-divine)' },
      [
        { transform: `${at}${star.y}px)`, opacity: 1 },
        { transform: `${at}${star.y + 90}px)`, opacity: 0 },
      ],
      { duration: 900, delay: 90 * index, easing: 'ease-in' },
    );
  }
}

/** Each star of a whole constellation answers in turn, then its ability lights up */
export function showWhole(sky: SVGSVGElement | null, gift: HTMLElement | null) {
  if (isCalm()) return;
  const lights = sky?.querySelectorAll('.constellation:not(.away).whole .star-light') ?? [];
  for (const [index, light] of [...lights].entries())
    move(light, [{ transform: 'none' }, { transform: 'scale(1.6)' }, { transform: 'none' }], {
      duration: 500,
      delay: 300 + 70 * index,
    });
  move(
    gift,
    [{ filter: 'brightness(1)' }, { filter: 'brightness(2)' }, { filter: 'brightness(1)' }],
    { duration: 1100, delay: 500 },
  );
  move(
    gift?.querySelector('.star-sign') ?? null,
    [
      { transform: 'none' },
      { transform: 'scale(1.35) rotate(180deg)' },
      { transform: 'rotate(360deg)' },
    ],
    { duration: 900, delay: 500 },
  );
}
