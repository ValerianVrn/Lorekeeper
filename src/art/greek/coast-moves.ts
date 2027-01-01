// What moves on the coast of Greece when a destination is chosen. Only lights that fade in, lines that
// draw themselves, and the ship: nothing filters the picture, and nothing comes closer.
import type { LandChoice, Move } from '../land.ts';

type Steps = Keyframe[];
type Timing = KeyframeAnimationOptions;

/** Moves every part of that name. Each can start later than the one before */
const move = (
  root: Element,
  part: string,
  steps: Steps,
  options: Timing | ((place: number) => Timing),
) =>
  [...root.querySelectorAll(`.coast-${part}`)].map((element, place) =>
    element.animate(steps, {
      fill: 'both',
      easing: 'ease-in-out',
      ...(typeof options === 'function' ? options(place) : options),
    }),
  );

/** From nothing to this opacity, between two moments of the movement */
const light = (to: number, from = 0, until = 0.6): Steps => [
  { opacity: 0 },
  { opacity: 0, offset: from },
  { opacity: to, offset: until },
  { opacity: to },
];

/** The land darkens, the halos brighten, and the other real constellations draw themselves */
const sky: Move = {
  duration: 1700,
  veil: '#11143a',
  play: (root, duration) => [
    ...move(root, 'night', light(0.55), { duration }),
    ...move(root, 'halos', [{ opacity: 0.35 }, { opacity: 1, offset: 0.6 }, { opacity: 1 }], {
      duration,
    }),
    ...[...root.querySelectorAll('.coast-other')].flatMap((figure, place) => [
      figure.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 500,
        delay: 70 * place,
        fill: 'both',
      }),
      ...[...figure.querySelectorAll('path')].map((line, index) =>
        line.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
          duration: 420,
          delay: 180 + 70 * place + 90 * index,
          fill: 'both',
          easing: 'ease-in-out',
        }),
      ),
    ]),
  ],
};

/** The lamps light up between the columns, from the middle, then light falls on the steps */
const temple: Move = {
  duration: 1500,
  veil: '#1a0906',
  play: (root, duration) => [
    ...move(
      root,
      'lamp',
      [
        { opacity: 0 },
        { opacity: 1, offset: 0.35 },
        { opacity: 0.75, offset: 0.5 },
        { opacity: 1 },
      ],
      // Two by two, away from the middle
      (place) => ({ duration: 0.45 * duration, delay: 160 * place, easing: 'ease-out' }),
    ),
    ...move(
      root,
      'flame',
      [{ transform: 'none' }, { transform: 'scaleY(1.16) skewX(4deg)' }],
      (place) => ({
        duration: 550 + 40 * place,
        direction: 'alternate',
        iterations: Math.ceil(duration / 550),
      }),
    ),
    ...move(root, 'hall', light(0.85, 0.1, 0.75), { duration }),
    ...move(root, 'steps', light(0.55, 0.15, 0.75), { duration }),
  ],
};

/** Bright lava runs down to the cave, which lights up, with a glow on the water */
const forge: Move = {
  duration: 1700,
  veil: '#160605',
  play: (root, duration) => [
    ...move(
      root,
      'pour',
      [{ strokeDashoffset: 100 }, { strokeDashoffset: 0, offset: 0.6 }, { strokeDashoffset: 0 }],
      { duration },
    ),
    ...move(root, 'pours', light(1, 0, 0.02), { duration }),
    ...move(root, 'dusk', light(0.42, 0, 0.35), { duration }),
    ...move(root, 'flare', light(0.75, 0, 0.45), { duration }),
    ...move(root, 'mouth', light(1, 0.4, 0.65), { duration }),
    ...move(root, 'glare', light(0.55, 0.4, 0.7), { duration }),
  ],
};

/** The lanterns of the stall light up one after the other, then the windows of the houses */
const market: Move = {
  duration: 1100,
  veil: '#160605',
  play: (root, duration) => [
    ...move(
      root,
      'wick',
      [
        { opacity: 0.25 },
        { opacity: 1, offset: 0.4 },
        { opacity: 0.8, offset: 0.6 },
        { opacity: 1 },
      ],
      (place) => ({ duration: 0.45 * duration, delay: 130 * place, easing: 'ease-out' }),
    ),
    ...move(root, 'stall', [{ opacity: 0.25 }, { opacity: 0.95, offset: 0.5 }, { opacity: 1 }], {
      duration,
    }),
    ...move(
      root,
      'window',
      [
        { opacity: 0.35 },
        { opacity: 0.35, offset: 0.3 },
        { opacity: 1, offset: 0.6 },
        { opacity: 1 },
      ],
      { duration },
    ),
  ],
};

/** The ship leaves to the right, in front of the harbour */
const ship: Move = {
  duration: 1300,
  veil: '#170a1c',
  play: (root, duration) => [
    ...[...root.querySelectorAll<SVGElement>('.coast-ship')].map((element) =>
      element.animate(
        [
          { transform: 'none' },
          { transform: `translateX(${element.dataset.away}px) rotate(-1deg)` },
        ],
        { duration, fill: 'both', easing: 'cubic-bezier(.5, 0, .8, .6)' },
      ),
    ),
    ...move(root, 'waves', [{ transform: 'none' }, { transform: 'translateX(-130px)' }], {
      duration,
      easing: 'ease-in',
    }),
  ],
};

export const COAST_MOVES: Record<LandChoice, Move> = {
  constellations: sky,
  collection: temple,
  forge,
  market,
  tales: ship,
};
