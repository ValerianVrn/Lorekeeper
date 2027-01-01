import type { ComponentChildren } from 'preact';
import type { Move } from '../land.ts';
import './zeus-poster.css';

function Cloud({ x, y, scale, opacity }: Record<'x' | 'y' | 'scale' | 'opacity', number>) {
  return (
    <g class={x < 0 ? 'zeus-cloud' : 'zeus-cloud other'} opacity={opacity}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <path
          d="M-150 40 C-176 38 -178 4 -148 0 C-146 -34 -98 -44 -78 -20 C-62 -58 2 -60 14 -20 C36 -44 84 -34 86 -4 C124 -14 150 14 138 40 Z"
          fill="url(#z-cl)"
        />
        <path
          d="M-148 0 C-146 -34 -98 -44 -78 -20 C-62 -58 2 -60 14 -20 C36 -44 84 -34 86 -4"
          fill="none"
          stroke="#fff3cf"
          stroke-width="3"
        />
      </g>
    </g>
  );
}

/** The same drawing on both sides of the middle */
const Both = ({ children }: { children: ComponentChildren }) => (
  <>
    {children}
    <g transform="scale(-1 1)">{children}</g>
  </>
);

/** Lightning behind him, two at a time */
const BOLTS = [
  { d: 'M-140 -100 L-168 40 L-132 60 L-190 210 L-150 226 L-214 400', width: 5, halo: 20 },
  { d: 'M168 -100 L150 20 L186 44 L146 170 L178 186 L156 300', width: 4, halo: 16 },
  { d: 'M420 -100 L380 90 L430 120 L370 330', width: 5, halo: 20, late: true },
  { d: 'M-430 -100 L-400 120 L-450 150 L-410 340', width: 4, halo: 16, late: true },
];
/** Much bigger, on both sides of him, when « Entrer » is chosen */
const STRIKES = [
  { d: 'M-250 -110L-196 60L-262 96L-176 262L-236 286L-150 470', width: 13 },
  { d: 'M-262 96L-330 190L-312 214L-372 330', width: 6 },
  { d: 'M236 -110L190 80L258 110L176 290L236 312L160 480', width: 13, second: true },
  { d: 'M258 110L330 220L306 236L380 360', width: 6, second: true },
];

/** Zeus above his temple: the poster of Greece. Drawn in 1200 by 850, from y = -62 */
export function ZeusPoster() {
  return (
    <g>
      <defs>
        <radialGradient id="z-sky" gradientUnits="userSpaceOnUse" cx="0" cy="215" r="620">
          <stop offset="0" stop-color="#fff0c0" />
          <stop offset="0.2" stop-color="#ffc566" />
          <stop offset="0.48" stop-color="#d9743a" />
          <stop offset="0.76" stop-color="#6b2233" />
          <stop offset="1" stop-color="#1d0b1c" />
        </radialGradient>
        <linearGradient id="z-robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6a2a2c" />
          <stop offset="0.6" stop-color="#3a1220" />
          <stop offset="1" stop-color="#1d0914" />
        </linearGradient>
        <linearGradient id="z-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7b3a35" />
          <stop offset="1" stop-color="#190810" />
        </linearGradient>
        <linearGradient id="z-cl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffd694" />
          <stop offset="0.55" stop-color="#d98452" stop-opacity="0.9" />
          <stop offset="1" stop-color="#a8483a" stop-opacity="0" />
        </linearGradient>
        <radialGradient id="z-eye">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset="0.4" stop-color="#cfe4ff" stop-opacity="0.8" />
          <stop offset="1" stop-color="#8fb8ff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(600 0)">
        <rect x="-600" y="-100" width="1200" height="1000" fill="url(#z-sky)" />
        {/* The storm: out of sight on the posters of the cycles */}
        <rect class="zeus-dark" x="-600" y="-100" width="1200" height="1000" fill="#120a24" />
        <g class="zeus-strikes" fill="none" stroke-linejoin="round">
          {STRIKES.map(({ d, width, second }) => (
            <g key={d} class={second ? 'second' : undefined}>
              <path d={d} stroke="#9cc4ff" stroke-width={4.2 * width} opacity=".35" />
              <path d={d} stroke="#fff" stroke-width={width} />
            </g>
          ))}
        </g>
        <g class="glow zeus-bolts" fill="none" stroke-linejoin="round">
          {BOLTS.map(({ d, width, halo, late }) => (
            <g key={d} class={late ? 'late' : undefined}>
              <path d={d} stroke="#9cc4ff" stroke-width={halo} opacity=".3" />
              <path d={d} stroke="#fff" stroke-width={width} />
            </g>
          ))}
        </g>
        <Cloud x={-420} y={150} scale={1.3} opacity={0.55} />
        <Cloud x={430} y={200} scale={1.4} opacity={0.55} />
        <Both>
          <path d="M62 322 C150 334 262 372 330 500 V720 H0 V360 Z" fill="url(#z-robe)" />
          <path
            d="M62 322 C150 334 262 372 330 500 V720"
            fill="none"
            stroke="#ffd08a"
            stroke-width="3.500"
          />
          <path
            d="M92 340 C120 420 90 520 40 600 M150 352 C186 430 170 540 120 640 M214 384 C256 460 250 560 214 660"
            fill="none"
            stroke="#a34a3c"
            stroke-width="4"
            opacity=".6"
          />
        </Both>
        <Both>
          <path
            d="M0 104 C54 96 96 132 96 184 C108 214 92 238 100 264 C112 292 92 306 92 330 C86 384 48 424 0 462 Z"
            fill="#4c1a22"
          />
          <path
            d="M0 104 C54 96 96 132 96 184 C108 214 92 238 100 264 C112 292 92 306 92 330 C86 384 48 424 0 462"
            fill="none"
            stroke="#ffd08a"
            stroke-width="3"
          />
          <path d="M0 146 C38 146 56 170 56 206 C56 238 48 258 38 272 L0 280 Z" fill="#a85a3a" />
          <path d="M0 146 C14 146 22 150 28 154 L16 206 L18 246 L0 252 Z" fill="#cf7d4c" />
          <path
            d="M0 262 C20 252 40 256 52 246 C62 262 70 280 66 306 C60 350 30 392 0 420 Z"
            fill="#7c3530"
          />
          <path
            d="M8 272 C22 264 36 268 48 262 M6 300 C18 320 14 350 4 380 M22 290 C38 312 34 342 18 372 M44 282 C58 304 52 330 38 350 M72 206 C84 232 76 254 82 280 M80 180 C92 206 84 220 90 240"
            fill="none"
            stroke="#e09a64"
            stroke-width="3"
            stroke-linecap="round"
            opacity=".75"
          />
          <path d="M6 196 L50 178 L54 190 L16 206 Z" fill="#2a0c12" />
          <path d="M0 288 C8 284 16 286 22 290 C14 296 6 296 0 296 Z" fill="#2a0c12" />
        </Both>
        <Both>
          <circle class="zeus-eye" cx="33" cy="208" r="24" fill="url(#z-eye)" />
          <path d="M18 210 C26 200 40 200 48 206 C40 216 26 216 18 210 Z" fill="#fff" />
        </Both>
        <Both>
          <path
            transform="translate(2 128) rotate(-24)"
            d="M0 0 C8 -12 22 -12 30 0 C22 8 8 8 0 0 Z"
            fill="#f6c453"
            stroke="#7a3d12"
            stroke-width="1.5"
          />
          <path
            transform="translate(22 122) rotate(-12)"
            d="M0 0 C8 -12 22 -12 30 0 C22 8 8 8 0 0 Z"
            fill="#f6c453"
            stroke="#7a3d12"
            stroke-width="1.5"
          />
          <path
            transform="translate(42 126) rotate(14)"
            d="M0 0 C8 -12 22 -12 30 0 C22 8 8 8 0 0 Z"
            fill="#f6c453"
            stroke="#7a3d12"
            stroke-width="1.5"
          />
          <path
            transform="translate(58 138) rotate(38)"
            d="M0 0 C8 -12 22 -12 30 0 C22 8 8 8 0 0 Z"
            fill="#f6c453"
            stroke="#7a3d12"
            stroke-width="1.5"
          />
          <path
            transform="translate(68 154) rotate(58)"
            d="M0 0 C8 -12 22 -12 30 0 C22 8 8 8 0 0 Z"
            fill="#f6c453"
            stroke="#7a3d12"
            stroke-width="1.5"
          />
          <path
            transform="translate(12 140) rotate(-6)"
            d="M0 0 C8 -12 22 -12 30 0 C22 8 8 8 0 0 Z"
            fill="#f6c453"
            stroke="#7a3d12"
            stroke-width="1.5"
          />
          <path
            transform="translate(34 140) rotate(16)"
            d="M0 0 C8 -12 22 -12 30 0 C22 8 8 8 0 0 Z"
            fill="#f6c453"
            stroke="#7a3d12"
            stroke-width="1.5"
          />
          <path
            transform="translate(52 154) rotate(42)"
            d="M0 0 C8 -12 22 -12 30 0 C22 8 8 8 0 0 Z"
            fill="#f6c453"
            stroke="#7a3d12"
            stroke-width="1.5"
          />
        </Both>
        <Cloud x={-190} y={440} scale={1.05} opacity={0.95} />
        <Cloud x={200} y={452} scale={1.1} opacity={0.95} />
        <Cloud x={-440} y={470} scale={1.5} opacity={1} />
        <Cloud x={460} y={480} scale={1.5} opacity={1} />
        <path
          d="M-600 900 V690 L-430 640 L-330 668 L-220 600 L-150 610 L-118 566 H118 L160 606 L236 594 L330 660 L450 630 L600 700 V900 Z"
          fill="url(#z-rock)"
        />
        <path
          d="M-118 566 L-90 660 L-130 760 M-20 566 L-44 640 L-6 720 M118 566 L80 640 L120 740 M-220 600 L-250 720 M236 594 L270 720"
          fill="none"
          stroke="#ffb27a"
          stroke-width="2.500"
          opacity=".5"
        />
        <g transform="translate(0 6)">
          <path d="M-112 548 H112 V562 H-112 Z M-104 536 H104 V548 H-104 Z" fill="#ffe2a6" />
          <rect x="-92" y="462" width="184" height="74" fill="#ffb648" />
          <path d="M-96 462 H-80 L-81 536 H-95 Z" fill="#fff0cc" />
          <path d="M-86 462 H-80 L-81 536 H-86 Z" fill="#c9754a" />
          <path d="M-61 462 H-45 L-46 536 H-60 Z" fill="#fff0cc" />
          <path d="M-51 462 H-45 L-46 536 H-51 Z" fill="#c9754a" />
          <path d="M-26 462 H-10 L-11 536 H-25 Z" fill="#fff0cc" />
          <path d="M-16 462 H-10 L-11 536 H-16 Z" fill="#c9754a" />
          <path d="M9 462 H25 L24 536 H10 Z" fill="#fff0cc" />
          <path d="M19 462 H25 L24 536 H19 Z" fill="#c9754a" />
          <path d="M44 462 H60 L59 536 H45 Z" fill="#fff0cc" />
          <path d="M54 462 H60 L59 536 H54 Z" fill="#c9754a" />
          <path d="M79 462 H95 L94 536 H80 Z" fill="#fff0cc" />
          <path d="M89 462 H95 L94 536 H89 Z" fill="#c9754a" />
          <path d="M-104 448 H104 V462 H-104 Z" fill="#fff0cc" />
          <path d="M0 406 L112 448 H-112 Z" fill="#ffdc9a" />
          <path d="M0 416 L84 444 H-84 Z" fill="#b8603c" />
        </g>
        <Cloud x={-215} y={640} scale={0.95} opacity={0.9} />
        <Cloud x={225} y={652} scale={1} opacity={0.9} />
        <Cloud x={-20} y={730} scale={1.2} opacity={0.5} />
      </g>
    </g>
  );
}

/** The grain of the paint, over the whole poster. It stays apart from what moves, or it is made again each time */
export const ZeusGrain = () => (
  <>
    <filter id="z-gr" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="7" />
      <feColorMatrix values="0 0 0 0 .1 0 0 0 0 .04 0 0 0 0 .04 0 0 0 .6 -.14" />
    </filter>
    <rect x="0" y="-100" width="1200" height="1000" filter="url(#z-gr)" opacity=".4" />
  </>
);

/** « Entrer »: the sky goes darker, lightning falls on both sides, his eyes flare and he comes closer */
export const ZEUS_ENTER: Move = {
  duration: 1100,
  // Dark: a light one would be a flash over the whole screen
  veil: '#120a24',
  play: (root, duration) => {
    const move = (part: string, steps: Keyframe[], delay = 0) =>
      [...root.querySelectorAll(`.poster.live ${part}`)].map((element) =>
        element.animate(steps, {
          duration: duration - delay,
          delay,
          fill: 'both',
          easing: 'ease-in-out',
        }),
      );
    /** Two flashes in all: the small lightning goes first */
    const strike = [
      { opacity: 0 },
      { opacity: 1, offset: 0.05 },
      { opacity: 0.75, offset: 0.35 },
      { opacity: 1 },
    ];
    return [
      ...move('.zeus-bolts', [{ opacity: 1 }, { opacity: 0, offset: 0.12 }, { opacity: 0 }]),
      ...move('.zeus-dark', [{ opacity: 0.55 }, { opacity: 0.92, offset: 0.2 }, { opacity: 0.92 }]),
      ...move('.zeus-strikes > :not(.second)', strike, 0.2 * duration),
      ...move('.zeus-strikes > .second', strike, 0.5 * duration),
      ...move('.zeus-eye', [
        { opacity: 0.8, transform: 'none' },
        { opacity: 1, transform: 'scale(1.25)', offset: 0.5 },
        { opacity: 1, transform: 'scale(2.7)' },
      ]),
      ...move('> svg', [
        { transform: 'none' },
        { transform: 'scale(1.04)', offset: 0.5 },
        { transform: 'scale(1.18)' },
      ]),
    ];
  },
};
