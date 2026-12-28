import { Leaf } from './dionysus.tsx';
import { Grain, VaseBand, Waves } from './frame.tsx';

function Grapes({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#7b3f9c">
      {[
        [-14, 0],
        [0, -3],
        [14, 0],
        [-8, 13],
        [7, 13],
        [0, 26],
      ].map(([cx, cy]) => (
        <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r="9" stroke="#4f2368" stroke-width="1.5" />
      ))}
      <g fill="#cfa3e6">
        <circle cx="-17" cy="-3" r="2.4" />
        <circle cx="-3" cy="-6" r="2.4" />
        <circle cx="11" cy="-3" r="2.4" />
      </g>
    </g>
  );
}

/** Leaves along the mast and the ropes: x, y, turn, size */
const LEAVES = [
  [404, 120, 20, 1.7],
  [430, 160, -30, 1.5],
  [388, 204, 40, 1.8],
  [432, 246, -20, 1.6],
  [390, 292, 30, 1.7],
  [434, 336, -40, 1.6],
  [388, 380, 20, 1.9],
  [432, 424, -20, 1.7],
  [300, 88, -10, 1.4],
  [240, 106, 30, 1.5],
  [180, 132, -30, 1.6],
  [120, 164, 20, 1.5],
  [66, 200, -10, 1.7],
  [10, 240, 25, 1.6],
  [520, 88, 10, 1.4],
  [580, 108, -30, 1.5],
  [640, 134, 30, 1.6],
  [700, 168, -20, 1.6],
  [760, 206, 10, 1.7],
  [-60, 290, -20, 1.7],
  [-130, 340, 20, 1.6],
  [830, 256, 24, 1.7],
  [900, 304, -14, 1.6],
  [40, 470, 60, 1.8],
  [150, 482, -50, 1.6],
  [260, 488, 40, 1.8],
  [560, 488, -40, 1.7],
  [680, 482, 50, 1.8],
  [800, 472, -30, 1.7],
  [-80, 460, 10, 1.7],
] as const;

/** The deck off Naxos, one night, when vines grew over it. Drawn in 760 by 600, and wider for computers */
export function Naxos() {
  return (
    <g>
      <defs>
        <linearGradient id="naxos-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#140f26" />
          <stop offset="1" stop-color="#5a3560" />
        </linearGradient>
        <radialGradient id="naxos-light" gradientUnits="userSpaceOnUse" cx="400" cy="250" r="430">
          <stop offset="0" stop-color="#e2b3ff" stop-opacity=".5" />
          <stop offset=".5" stop-color="#a86bd6" stop-opacity=".18" />
          <stop offset="1" stop-color="#a86bd6" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="600" fill="url(#naxos-sky)" />
      <g fill="#f3e3f6">
        {[-420, -260, -130, -10, 90, 210, 300, 500, 610, 690, 830, 960, 1100].map((x, index) => (
          <circle key={x} cx={x} cy={70 + ((index * 53) % 130)} r={index % 3 ? 1.8 : 3} />
        ))}
      </g>
      <path
        d="M-600 356 V320 C-420 270 -300 300 -190 268 C-60 220 40 250 130 300 C220 330 300 340 380 344 L1500 350 V356 Z"
        fill="#291a38"
      />
      <rect x="-600" y="344" width="2100" height="150" fill="#1d1a36" />
      <Waves
        rows={[
          [358, 5, '#8c6ba3'],
          [382, 8, '#4c4070'],
          [416, 11, '#3a335c'],
          [452, 13, '#332c52'],
        ]}
      />
      <rect class="glow" x="-600" width="2100" height="600" fill="url(#naxos-light)" />
      <path d="M396 0 H422 L428 600 H390 Z" fill="#51302b" />
      <path d="M412 0 H422 L428 600 H412 Z" fill="#331b1c" />
      <path d="M404 30 L-240 420 M414 30 L1060 420" stroke="#6b5148" stroke-width="4" />
      <path
        d="M398 600 C440 540 374 500 420 450 C458 400 366 366 412 312 C452 262 370 226 412 172 C440 130 392 96 408 40 M404 40 C300 60 170 130 60 210 C-20 268 -120 330 -220 402 M414 40 C520 60 650 130 760 210 C850 272 930 330 1040 402 M-160 474 C20 440 100 510 240 480 C340 458 480 510 600 480 C740 450 820 506 980 464"
        fill="none"
        stroke="#5e4a2c"
        stroke-width="8"
        stroke-linecap="round"
      />
      <path d="M-600 462 C-200 496 960 496 1500 462 V600 H-600 Z" fill="#4a2a28" />
      <path
        d="M-600 462 C-200 496 960 496 1500 462"
        fill="none"
        stroke="#9c6a5c"
        stroke-width="8"
      />
      <path
        d="M-600 514 C-200 538 960 538 1500 514 M-600 558 C-200 578 960 578 1500 558 M-90 486 L-150 600 M150 488 L126 600 M640 488 L676 600 M880 484 L950 600"
        fill="none"
        stroke="#2a1518"
        stroke-width="3"
      />
      {LEAVES.map(([x, y, turn, size]) => (
        <Leaf key={`${x} ${y}`} x={x} y={y} turn={turn} size={size} />
      ))}
      <Grapes x={352} y={222} />
      <Grapes x={456} y={286} scale={1.1} />
      <Grapes x={150} y={182} scale={0.9} />
      <Grapes x={672} y={186} scale={0.95} />
      <Grapes x={-20} y={286} />
      <Grapes x={824} y={292} />
      <Grapes x={210} y={510} scale={1.1} />
      <Grapes x={620} y={512} />
      <VaseBand id="naxos" />
      <Grain id="naxos" />
    </g>
  );
}
