import { Grain, VaseBand } from './frame.tsx';
import { Cypress, Olive } from './trees.tsx';

/** The grotto of the nymphs: a spring, soft green light, and three gifts on a stone. Drawn in 760 by 600, and wider for computers */
export function NymphGarden() {
  return (
    <g>
      <defs>
        <linearGradient id="nymph-garden-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4f7a70" />
          <stop offset="1" stop-color="#f3e3b0" />
        </linearGradient>
        <linearGradient id="nymph-garden-rock" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#3a2a20" />
          <stop offset="1" stop-color="#7d5a3e" />
        </linearGradient>
        <linearGradient id="nymph-garden-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#cfe6d8" />
          <stop offset="1" stop-color="#3f7a78" />
        </linearGradient>
        <radialGradient id="nymph-garden-light">
          <stop offset="0" stop-color="#fff6d0" stop-opacity=".8" />
          <stop offset="1" stop-color="#fff6d0" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="600" fill="url(#nymph-garden-sky)" />
      <circle cx="330" cy="250" r="280" fill="url(#nymph-garden-light)" />
      <path
        d="M-600 340 C-420 280 -260 320 -100 296 C60 276 200 320 340 312 C500 304 640 270 800 300 C1020 320 1280 280 1500 310 V460 H-600 Z"
        fill="#8fa06a"
      />
      <Cypress x={210} y={372} scale={0.62} tone="#5f7a48" shade="#3a5234" />
      <Cypress x={252} y={376} scale={0.5} tone="#5f7a48" shade="#3a5234" />
      <Cypress x={470} y={372} scale={0.66} tone="#5f7a48" shade="#3a5234" />
      <Olive x={410} y={380} scale={0.62} />
      <Olive x={300} y={376} scale={0.5} />
      <path
        d="M-600 420 C-300 396 0 410 300 400 C620 392 1000 410 1500 396 V600 H-600 Z"
        fill="#6f8f4c"
      />
      <path
        d="M-60 470 C60 440 240 430 360 440 C520 452 640 470 700 500 C640 560 420 580 280 570 C120 560 -40 520 -60 470 Z"
        fill="url(#nymph-garden-water)"
      />
      <path
        d="M80 480 H220 M280 466 H420 M160 510 H330 M420 500 H560 M240 540 H400"
        stroke="#f3fbf0"
        stroke-width="4"
        stroke-linecap="round"
        opacity=".7"
      />
      {/* The mouth of the grotto frames the garden */}
      <path
        d="M-600 0 H1500 V600 H760 C700 560 724 500 690 440 C660 380 690 320 650 250 C610 180 520 130 400 122 C280 108 160 130 90 196 C30 250 60 330 22 392 C-10 450 10 540 -60 600 H-600 Z"
        fill="url(#nymph-garden-rock)"
      />
      <path
        d="M760 600 C700 560 724 500 690 440 C660 380 690 320 650 250 C610 180 520 130 400 122 C280 108 160 130 90 196 C30 250 60 330 22 392 C-10 450 10 540 -60 600"
        fill="none"
        stroke="#d8b98a"
        stroke-width="6"
      />
      <path
        d="M-120 100 C-150 200 -90 280 -130 400 M-300 80 C-340 220 -270 320 -310 480 M860 110 C900 220 850 320 890 440 M1080 90 C1120 220 1060 340 1100 480 M1300 100 C1330 220 1280 330 1310 470 M-480 90 C-500 230 -450 330 -480 470"
        fill="none"
        stroke="#2a1d16"
        stroke-width="5"
        stroke-linecap="round"
        opacity=".7"
      />
      {/* Ivy */}
      <g fill="none" stroke="#5f7a48" stroke-width="5" stroke-linecap="round">
        <path d="M180 140 C176 180 190 200 182 236 M300 118 C296 150 308 168 300 190 M520 136 C524 180 510 206 520 244 M600 190 C604 230 592 250 600 290" />
      </g>
      <g fill="#7f9a52">
        {[
          [180, 170],
          [190, 200],
          [182, 232],
          [298, 146],
          [304, 172],
          [522, 170],
          [512, 204],
          [520, 240],
          [602, 226],
          [594, 256],
          [600, 286],
          [420, 124],
          [240, 126],
        ].map(([x, y]) => (
          <path
            key={`${x} ${y}`}
            d={`M${x} ${y} c-14 -4 -18 -16 -8 -20 c4 -8 14 -6 14 2 c10 2 6 16 -6 18 Z`}
          />
        ))}
      </g>
      {/* The spring */}
      <path
        d="M96 300 C120 330 110 390 128 470 M112 296 C136 330 128 390 148 472"
        fill="none"
        stroke="#e6f6ee"
        stroke-width="9"
        stroke-linecap="round"
        opacity=".85"
      />
      {/* Sandals, bag and cap, on a flat stone */}
      <path d="M262 520 C262 502 420 502 422 520 L414 560 H270 Z" fill="#a98a6a" />
      <ellipse cx="342" cy="514" rx="80" ry="13" fill="#d8bf9a" />
      <g>
        <path
          d="M280 506 c12 6 30 6 38 1 c5 -2 5 5 0 6 c-12 5 -30 4 -39 0 Z M292 504 c4 -12 8 -16 12 -20 c2 8 8 16 12 20"
          fill="none"
          stroke="#d9a441"
          stroke-width="4.500"
          stroke-linecap="round"
        />
        <path
          d="M304 486 C318 484 330 476 334 464 C324 466 314 468 306 476 Z"
          fill="#fff6e4"
          stroke="#c9a877"
          stroke-width="1.500"
        />
        <path d="M334 510 C328 488 338 472 352 472 C368 472 376 490 370 510 Z" fill="#cfd4da" />
        <path
          d="M340 480 C348 486 358 486 366 480 M352 472 q-2 -8 4 -12"
          fill="none"
          stroke="#d9a441"
          stroke-width="4"
          stroke-linecap="round"
        />
        <path d="M378 510 C376 484 390 470 402 472 C416 474 424 490 420 510 Z" fill="#2a2d3c" />
        <path d="M376 508 H422" stroke="#8a90b0" stroke-width="5" stroke-linecap="round" />
      </g>
      <g fill="#fff6e0">
        {[
          [160, 566],
          [196, 580],
          [470, 566],
          [520, 548],
          [560, 572],
          [110, 548],
        ].map(([x = 0, y = 0]) => (
          <g key={x}>
            <circle cx={x - 5} cy={y} r="5" />
            <circle cx={x + 5} cy={y} r="5" />
            <circle cx={x} cy={y - 6} r="5" />
            <circle cx={x} cy={y} r="3" fill="#d9a441" />
          </g>
        ))}
      </g>
      <VaseBand id="nymph-garden" />
      <Grain id="nymph-garden" />
    </g>
  );
}
