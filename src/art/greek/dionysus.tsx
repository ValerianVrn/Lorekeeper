import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, Head, MAN } from './face.tsx';

const SKIN = { skin: '#d8a47c', shade: '#b27b5e', line: '#96603f' };
const LOOKS: Record<Expression, Look> = {
  ...MAN,
  neutral: { ...MAN.neutral, mouth: 'M145 186 Q160 197 175 185', eye: 8 },
};
/** Ivy around the head: x, y, turn */
const LEAVES = [
  [98, 124, -60],
  [104, 100, -40],
  [120, 80, -25],
  [140, 68, -10],
  [160, 64, 0],
  [180, 68, 12],
  [200, 80, 28],
  [216, 100, 42],
  [222, 124, 62],
] as const;

export function Leaf({
  x,
  y,
  turn,
  size = 1,
}: {
  x: number;
  y: number;
  turn: number;
  size?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path
        d="M0 14 C-6 8 -16 10 -18 2 C-14 0 -12 -4 -14 -10 C-8 -10 -4 -12 0 -20 C4 -12 8 -10 14 -10 C12 -4 14 0 18 2 C16 10 6 8 0 14 Z"
        fill="#4d7a45"
      />
      <path d="M0 14 V-14 M0 4 L-10 0 M0 4 L10 0" stroke="#a9c98a" stroke-width="1.8" fill="none" />
    </g>
  );
}

/** The god who takes Ariane: ivy, long hair, a light that is not of the night. Bust, drawn in 320 by 440 */
export function Dionysus({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <defs>
        <radialGradient id="dionysus-light">
          <stop offset="0" stop-color="#d9a6ff" stop-opacity=".6" />
          <stop offset=".55" stop-color="#a86bd6" stop-opacity=".22" />
          <stop offset="1" stop-color="#a86bd6" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle class="glow" cx="160" cy="200" r="290" fill="url(#dionysus-light)" />
      <path
        d="M88 130 C76 200 60 250 48 306 C84 326 106 310 118 280 L122 180 Z M232 130 C244 200 260 250 272 306 C236 326 214 310 202 280 L198 180 Z"
        fill="#2b1420"
      />
      <path d="M100 180 H220 V292 H100 Z" fill="#2b1420" />
      <path d="M136 214 H184 L190 274 H130 Z" fill="#a8734f" />
      <path d="M36 440 C38 346 68 296 130 270 H190 C252 296 282 346 284 440 Z" fill="#6b2f63" />
      <path d="M190 270 C252 296 282 346 284 440 H236 C238 372 222 322 182 292 Z" fill="#4f1f4a" />
      <path d="M130 270 Q160 322 190 270 Z" fill="#c48e68" />
      <path d="M124 270 Q160 332 196 270" fill="none" stroke="#d9a441" stroke-width="6" />
      <path
        d="M196 276 C166 306 116 340 66 440 H20 C36 356 70 304 128 272 C150 296 176 292 196 276 Z"
        fill="#d9a35c"
      />
      <g fill="#5a3214">
        <circle cx="98" cy="330" r="6" />
        <circle cx="122" cy="306" r="5" />
        <circle cx="74" cy="366" r="7" />
        <circle cx="100" cy="364" r="5" />
        <circle cx="56" cy="404" r="6" />
        <circle cx="82" cy="396" r="5" />
        <circle cx="148" cy="300" r="4" />
        <circle cx="62" cy="336" r="4" />
      </g>
      <g transform="translate(0 22)">
        <path
          d="M88 138 C80 84 112 48 160 46 C210 48 240 84 232 140 C234 176 232 200 226 220 L94 220 C86 200 86 176 88 138 Z"
          fill="#2b1420"
        />
        <Head {...SKIN} />
        <path
          d="M98 136 C90 88 120 54 160 54 C200 54 230 88 222 136 C216 112 196 100 160 94 C124 100 104 112 98 136 Z"
          fill="#2b1420"
        />
        <path
          d="M102 130 C94 160 98 186 108 204 M218 130 C226 160 222 186 212 204"
          fill="none"
          stroke="#2b1420"
          stroke-width="12"
          stroke-linecap="round"
        />
        <Face
          look={LOOKS[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          iris="#7b4aa0"
          brow={5}
          lips="#8f3548"
        />
        {LEAVES.map(([x, y, turn]) => (
          <Leaf key={x} x={x} y={y} turn={turn} size={0.95} />
        ))}
        <g fill="#8d4fb0">
          <circle cx="112" cy="116" r="6" />
          <circle cx="120" cy="108" r="6" />
          <circle cx="116" cy="124" r="5" />
          <circle cx="206" cy="116" r="6" />
          <circle cx="198" cy="108" r="6" />
          <circle cx="203" cy="125" r="5" />
        </g>
      </g>
    </g>
  );
}
