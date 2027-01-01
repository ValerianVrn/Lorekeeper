// From a picture to the next screen: what is over the picture fades, the picture moves, then the next
// screen appears through a veil. A tap, a click or a key goes straight there. With reduced motion, the
// next screen is there at once.
import type { Move } from '../art/land.ts';
import { isCalm } from './use.ts';
import './pass.css';

const OPENING = 350;

/**
 * `root` holds the picture, and what is marked `data-fades` over it. Without a next screen, everything
 * comes back as it was
 */
export function passBy(root: Element, { duration, veil: colour, play }: Move, next?: () => void) {
  if (isCalm()) return next?.();
  const veil = document.createElement('div');
  veil.className = 'veil';
  veil.style.background = colour;
  document.body.append(veil);
  const moving = [
    ...[...root.querySelectorAll('[data-fades]')].map((each) =>
      each.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 0.2 * duration,
        fill: 'forwards',
      }),
    ),
    ...play(root, duration),
  ];
  const shut = veil.animate([{ opacity: 0 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }], {
    duration,
    fill: 'forwards',
  });
  const skip = () => shut.finish();
  // Not the key that has just chosen, still held down
  const press = (event: KeyboardEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) skip();
  };
  veil.addEventListener('click', skip);
  window.addEventListener('keydown', press, true);
  shut.addEventListener('finish', () => {
    window.removeEventListener('keydown', press, true);
    veil.style.pointerEvents = 'none';
    if (next) next();
    else for (const animation of moving) animation.cancel();
    veil
      .animate([{ opacity: 1 }, { opacity: 0 }], { duration: OPENING, fill: 'forwards' })
      .addEventListener('finish', () => veil.remove());
  });
}
