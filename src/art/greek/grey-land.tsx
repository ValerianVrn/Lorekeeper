import { Grain, VaseBand } from './frame.tsx';

/** Bare trees of a land without sun: x, y, scale */
const TREES = [
  [-460, 440, 1.3],
  [-250, 420, 1],
  [-60, 430, 1.25],
  [150, 392, 0.7],
  [470, 390, 0.72],
  [690, 432, 1.3],
  [900, 420, 1.05],
  [1120, 444, 1.35],
  [1360, 430, 1.1],
] as const;

/** The land of the Grées, where neither sun nor moon shines: mist, bare trees, a black lake. Drawn in 760 by 600, and wider for computers */
export function GreyLand() {
  return (
    <g>
      <defs>
        <linearGradient id="grey-land-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#23262c" />
          <stop offset=".7" stop-color="#6d6f74" />
          <stop offset="1" stop-color="#a3a19c" />
        </linearGradient>
        <linearGradient id="grey-land-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8a8c8e" />
          <stop offset="1" stop-color="#1b1e24" />
        </linearGradient>
        <linearGradient id="grey-land-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d8d6d0" stop-opacity="0" />
          <stop offset=".5" stop-color="#d8d6d0" stop-opacity=".6" />
          <stop offset="1" stop-color="#d8d6d0" stop-opacity="0" />
        </linearGradient>
        <radialGradient id="grey-land-glow">
          <stop offset="0" stop-color="#e8f0f4" stop-opacity=".55" />
          <stop offset="1" stop-color="#e8f0f4" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="440" fill="url(#grey-land-sky)" />
      <path
        d="M-600 120 C-400 96 -260 150 -80 122 C120 92 260 146 440 118 C640 90 820 146 1000 120 C1200 96 1360 140 1500 116 V60 H-600 Z"
        fill="#1b1e24"
        opacity=".6"
      />
      <path
        d="M-600 330 C-460 250 -400 300 -300 240 C-220 200 -180 290 -80 280 C0 230 60 250 130 310 C200 330 260 250 330 240 C400 250 440 320 520 300 C600 240 660 220 740 290 C840 310 900 220 1000 240 C1100 270 1160 320 1260 280 C1360 240 1420 280 1500 300 V420 H-600 Z"
        fill="#4e5158"
      />
      <ellipse cx="330" cy="360" rx="300" ry="130" fill="url(#grey-land-glow)" />
      <rect x="-600" y="300" width="2100" height="110" fill="url(#grey-land-mist)" />
      <rect x="-600" y="384" width="2100" height="120" fill="url(#grey-land-lake)" />
      <path
        d="M60 404 H240 M300 398 H470 M120 424 H360 M430 420 H600 M-300 410 H-80 M760 408 H1000 M200 446 H440 M-420 436 H-160 M860 440 H1120"
        stroke="#c9cacb"
        stroke-width="4"
        stroke-linecap="round"
        opacity=".55"
      />
      {TREES.map(([x, y, scale]) => (
        <g
          key={x}
          transform={`translate(${x} ${y}) scale(${scale})`}
          fill="none"
          stroke="#25262b"
          stroke-linecap="round"
        >
          <path d="M0 0 C-8 -50 6 -90 -4 -150" stroke-width="15" />
          <path
            d="M-2 -70 C-26 -96 -52 -96 -70 -130 M-2 -100 C22 -124 46 -124 62 -160 M-4 -146 C-16 -176 -34 -184 -40 -212 M-4 -146 C8 -176 22 -186 24 -218"
            stroke-width="8"
          />
          <path
            d="M-46 -108 C-62 -106 -78 -112 -88 -108 M-62 -122 C-62 -140 -72 -152 -74 -166 M42 -136 C58 -134 74 -142 84 -138 M54 -148 C54 -166 62 -178 60 -192 M-30 -188 l-16 -8 M16 -190 l16 -10"
            stroke-width="4"
          />
        </g>
      ))}
      <path
        d="M-600 600 V470 C-420 450 -260 476 -90 462 C80 448 220 484 340 480 C480 476 620 450 780 464 C1000 480 1260 456 1500 468 V600 Z"
        fill="#33343a"
      />
      <path
        d="M-600 470 C-420 450 -260 476 -90 462 C80 448 220 484 340 480 C480 476 620 450 780 464 C1000 480 1260 456 1500 468"
        fill="none"
        stroke="#a3a19c"
        stroke-width="4"
      />
      <path
        d="M232 520 C236 492 268 484 296 490 C330 482 352 500 350 524 C320 536 262 536 232 520 Z M400 540 C404 520 424 514 444 520 C462 520 470 532 466 546 C446 552 418 552 400 540 Z M120 550 C122 534 138 528 152 534 C166 534 172 544 168 554 C152 560 134 558 120 550 Z"
        fill="#5a5c62"
      />
      <path
        d="M244 506 C256 494 276 490 292 494 M408 530 C418 520 432 520 442 524"
        fill="none"
        stroke="#c9cacb"
        stroke-width="3.500"
        stroke-linecap="round"
      />
      <rect x="-600" y="430" width="2100" height="120" fill="url(#grey-land-mist)" opacity=".7" />
      <path
        d="M40 540 q4 -34 -4 -52 M52 542 q2 -30 10 -46 M590 540 q4 -34 -4 -52 M602 542 q2 -30 10 -46 M-200 540 q4 -34 -4 -52 M940 540 q4 -34 -4 -52"
        fill="none"
        stroke="#7a7c80"
        stroke-width="5"
        stroke-linecap="round"
      />
      <VaseBand id="grey-land" />
      <Grain id="grey-land" />
    </g>
  );
}
