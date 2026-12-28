import { Grain, VaseBand, Waves } from './frame.tsx';

const horn = (x: number, y: number, size: number) =>
  `M${x} ${y} C${x - 4 * size} ${y - 16 * size} ${x - 26 * size} ${y - 18 * size} ${x - 34 * size} ${y - 38 * size} C${x - 20 * size} ${y - 30 * size} ${x + 6 * size} ${y - 30 * size} ${x + 14 * size} ${y} Z`;

/** Dancers in single file, hand in hand: x, y, turned the other way */
const DANCERS = [
  [40, 470],
  [104, 456],
  [168, 448],
  [232, 444],
  [448, 444],
  [512, 448],
  [576, 456],
  [640, 470],
] as const;

function Dancer({ x, y, index }: { x: number; y: number; index: number }) {
  const colour = index % 2 ? '#2a120c' : '#3b1a10';
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-74" r="10" fill={colour} />
      <path
        d={
          index % 2
            ? 'M-9 -62 H9 L14 -26 L18 2 H-18 L-13 -26 Z M-10 0 L-16 24 H-9 L-2 2 Z M4 0 L14 22 H21 L12 0 Z'
            : 'M-9 -62 H9 L11 -24 H-11 Z M-10 -26 L-14 24 H-6 L0 -20 L10 2 L4 24 H12 L19 0 L10 -28 Z'
        }
        fill={colour}
      />
      <path
        d="M-8 -58 L-34 -40 M8 -58 L32 -44"
        stroke={colour}
        stroke-width="6"
        stroke-linecap="round"
      />
      <path d="M-9 -30 H9" stroke="#dd8d57" stroke-width="3" />
    </g>
  );
}

/** Délos at sunset: the altar of horns, and the young people dancing around it. Drawn in 760 by 600, and wider for computers */
export function Delos() {
  return (
    <g>
      <defs>
        <linearGradient id="delos-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7a2f24" />
          <stop offset=".6" stop-color="#e38a4e" />
          <stop offset="1" stop-color="#ffd896" />
        </linearGradient>
        <linearGradient id="delos-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#c97a45" />
          <stop offset="1" stop-color="#5a2a18" />
        </linearGradient>
        <radialGradient id="delos-sun">
          <stop offset="0" stop-color="#fff3cf" />
          <stop offset=".34" stop-color="#ffe0a0" />
          <stop offset=".36" stop-color="#ffd48c" stop-opacity=".6" />
          <stop offset="1" stop-color="#ffb36a" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="400" fill="url(#delos-sky)" />
      <circle cx="340" cy="250" r="270" fill="url(#delos-sun)" />
      <path
        d="M-600 350 C-430 300 -300 320 -190 344 L-60 352 M740 352 C860 318 1000 296 1180 330 L1500 346 V360 H-600 Z"
        fill="#b0593a"
      />
      <rect x="-600" y="346" width="2100" height="50" fill="#a5502f" />
      <Waves
        rows={[
          [356, 4, '#ffcf8f'],
          [372, 6, '#7d3826'],
        ]}
      />
      <path d="M-600 600 V396 C-200 372 860 372 1500 396 V600 Z" fill="url(#delos-ground)" />
      <g fill="none" stroke="#f0b679" stroke-width="5" opacity=".6">
        <ellipse cx="340" cy="478" rx="350" ry="62" />
        <ellipse cx="340" cy="486" rx="430" ry="88" />
      </g>
      {/* The palm tree under which Apollo was born */}
      <path
        d="M-104 470 C-96 380 -108 300 -92 206 H-78 C-92 300 -78 380 -84 470 Z"
        fill="#4a2114"
      />
      <g fill="#5a5a2c">
        <path d="M-86 210 C-130 170 -180 176 -214 214 C-170 204 -130 206 -86 210 Z M-86 210 C-120 140 -164 124 -204 134 C-160 150 -120 176 -86 210 Z M-86 210 C-92 140 -70 104 -30 92 C-54 124 -66 166 -86 210 Z M-86 210 C-40 156 6 154 46 186 C0 184 -40 192 -86 210 Z M-86 210 C-46 204 -10 224 6 262 C-26 236 -54 220 -86 210 Z" />
      </g>
      {DANCERS.slice(2, 6).map(([x, y], index) => (
        <Dancer key={x} x={x} y={y - 6} index={index} />
      ))}
      <path d="M232 520 V430 H448 V520 Z" fill="#7c3a21" />
      <path d="M216 430 H464 V414 H216 Z M216 536 H464 V518 H216 Z" fill="#dd8d57" />
      <path
        d={[
          [256, 516, 1.1],
          [306, 516, 1.1],
          [356, 516, 1.1],
          [406, 516, 1.1],
          [446, 516, 1.1],
          [276, 478, 1.1],
          [326, 478, 1.1],
          [376, 478, 1.1],
          [426, 478, 1.1],
        ]
          .map(([x = 0, y = 0, size = 1]) => horn(x, y, size))
          .join('')}
        fill="#efe0bd"
        stroke="#7a3a1e"
        stroke-width="2"
      />
      <path
        d={[250, 292, 334, 376, 418, 458].map((x) => horn(x, 414, 1.25)).join('')}
        fill="#f6ead0"
        stroke="#7a3a1e"
        stroke-width="2.5"
      />
      {[...DANCERS.slice(0, 2), ...DANCERS.slice(6)].map(([x, y], index) => (
        <g key={x} transform={`translate(${x} ${y + 34}) scale(1.3)`}>
          <Dancer x={0} y={0} index={index} />
        </g>
      ))}
      <VaseBand id="delos" />
      <Grain id="delos" />
    </g>
  );
}
