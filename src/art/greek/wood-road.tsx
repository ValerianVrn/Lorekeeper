import { Grain, VaseBand } from './frame.tsx';
import { Cypress, Pine } from './trees.tsx';

const TRUNKS = [
  -560, -450, -350, -240, -130, -40, 40, 120, 200, 290, 372, 460, 540, 630, 730, 850, 960, 1080,
  1200, 1330, 1440,
];

/** The road near Épidaure: a deep wood, one shaft of light, the stone where a brigand waits. Drawn in 760 by 600, and wider for computers */
export function WoodRoad() {
  return (
    <g>
      <defs>
        <linearGradient id="wood-road-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d1a10" />
          <stop offset=".7" stop-color="#5f5a2c" />
          <stop offset="1" stop-color="#c08a48" />
        </linearGradient>
        <linearGradient id="wood-road-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7b5a2c" />
          <stop offset="1" stop-color="#2a170d" />
        </linearGradient>
        <linearGradient id="wood-road-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffe7a8" stop-opacity=".55" />
          <stop offset="1" stop-color="#ffe7a8" stop-opacity="0" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="600" fill="url(#wood-road-back)" />
      {TRUNKS.map((x, index) => (
        <path
          key={x}
          d={`M${x - 9} 400 L${x - 5} 30 H${x + 7} L${x + 11} 400 Z`}
          fill={index % 2 ? '#3a3319' : '#2c2714'}
        />
      ))}
      <path
        d="M-600 36 H1500 V120 C1400 150 1330 118 1250 146 C1160 172 1090 124 1000 150 C900 178 840 128 760 150 C690 172 630 128 560 142 C500 156 460 112 400 122 C350 130 320 104 270 124 C200 150 150 122 80 150 C10 176 -60 128 -140 152 C-240 178 -300 126 -390 150 C-470 172 -530 130 -600 150 Z"
        fill="#23240f"
      />
      <path
        d="M-600 36 H1500 V84 C1380 120 1300 84 1200 108 C1080 132 1000 88 900 108 C780 132 700 88 610 104 C530 116 470 78 390 88 C310 98 240 84 170 108 C80 134 0 92 -110 112 C-230 134 -320 88 -420 110 C-500 124 -560 100 -600 110 Z"
        fill="#3f4a26"
      />
      <path d="M322 36 L438 36 L560 470 H170 Z" fill="url(#wood-road-ray)" />
      <Pine x={-20} y={420} scale={1.35} shade="#2f3a1c" tone="#58632f" />
      <Pine x={660} y={424} scale={1.45} shade="#2f3a1c" tone="#58632f" />
      <Cypress x={-330} y={440} scale={1.4} />
      <Cypress x={1010} y={440} scale={1.45} />
      <Pine x={-500} y={450} scale={1.5} shade="#2f3a1c" />
      <Pine x={1290} y={450} scale={1.5} shade="#2f3a1c" />
      <path
        d="M-600 600 V408 C-420 388 -240 408 -60 396 C80 388 180 398 300 394 C440 390 560 402 720 394 C940 384 1200 408 1500 392 V600 Z"
        fill="url(#wood-road-ground)"
      />
      {/* The road, coming from far away */}
      <path
        d="M352 394 H396 C400 420 380 436 420 470 C470 512 560 550 620 600 H120 C190 548 270 520 310 478 C346 440 350 420 352 394 Z"
        fill="#d79a56"
      />
      <path
        d="M362 396 C364 426 356 448 322 486 C284 526 220 556 180 600 M388 396 C392 424 384 440 412 470 C452 510 520 550 560 600"
        fill="none"
        stroke="#8f5a2c"
        stroke-width="4"
        opacity=".7"
      />
      <path
        d="M300 540 q14 -7 28 0 M420 560 q16 -7 30 0 M346 500 q10 -5 20 0"
        fill="none"
        stroke="#8f5a2c"
        stroke-width="3.5"
        stroke-linecap="round"
      />
      {/* The stone where he sits */}
      <path
        d="M456 470 C452 430 480 412 520 414 C566 414 590 440 586 476 C550 490 490 488 456 470 Z"
        fill="#8a6a4a"
      />
      <path
        d="M540 416 C574 422 590 446 586 476 C570 482 552 484 536 484 C552 460 554 436 540 416 Z"
        fill="#54402c"
      />
      <path
        d="M466 440 C478 424 498 418 520 418"
        fill="none"
        stroke="#e8c48c"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="M30 470 c-20 -40 20 -56 34 -24 c20 -30 50 0 28 26 Z M640 500 c-24 -44 22 -62 38 -28 c22 -32 56 0 32 30 Z M-230 500 c-24 -44 22 -62 38 -28 c22 -32 56 0 32 30 Z M900 510 c-24 -44 22 -62 38 -28 c22 -32 56 0 32 30 Z"
        fill="#3f4a26"
      />
      <path
        d="M44 446 q6 -12 14 -4 M656 470 q8 -14 18 -4 M-214 470 q8 -14 18 -4 M916 480 q8 -14 18 -4"
        fill="none"
        stroke="#8d9650"
        stroke-width="4"
        stroke-linecap="round"
      />
      <g fill="#ffe7a8" opacity=".8">
        <circle cx="330" cy="260" r="3" />
        <circle cx="398" cy="320" r="2.500" />
        <circle cx="362" cy="190" r="2" />
        <circle cx="440" cy="300" r="2" />
        <circle cx="290" cy="350" r="2.500" />
      </g>
      <VaseBand id="wood-road" />
      <Grain id="wood-road" />
    </g>
  );
}
