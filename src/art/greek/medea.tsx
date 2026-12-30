import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, Head, Lashes, MAN } from './face.tsx';

const SKIN = { skin: '#cf9a72', shade: '#a97450', line: '#8b5a39' };
const LOOKS: Record<Expression, Look> = {
  ...MAN,
  neutral: {
    ...MAN.neutral,
    browL: 'M118 114 Q136 107 152 118',
    browR: 'M168 118 Q184 107 202 114',
    mouth: 'M148 189 Q160 192 172 187',
    eye: 8.5,
  },
  determined: { ...MAN.determined, mouth: 'M147 189 Q160 194 173 187' },
};

/** Sorceress of Colchis: the pointed cap and patterned dress of the East, and the cup. Bust, drawn in 320 by 440 */
export function Medea({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M92 160 C80 230 60 290 70 360 L250 360 C260 290 240 230 228 160 Z" fill="#17101a" />
      <path d="M142 212 H178 L182 278 H138 Z" fill="#a06c4a" />
      <path d="M46 440 C50 350 80 298 136 272 H184 C240 298 270 350 274 440 Z" fill="#1f4a4d" />
      <path d="M184 272 C240 298 270 350 274 440 H226 C228 376 212 326 174 294 Z" fill="#143436" />
      <path d="M130 270 Q160 318 190 270 L198 284 Q160 342 122 284 Z" fill="#d9a441" />
      <path
        d="M130 284 Q160 326 190 284"
        fill="none"
        stroke="#7a2f1c"
        stroke-width="4"
        stroke-dasharray="6 5"
      />
      <g fill="#d9a441">
        {[
          [84, 366],
          [118, 392],
          [80, 418],
          [206, 372],
          [240, 396],
          [210, 422],
          [150, 424],
        ].map(([x, y]) => (
          <path
            key={`${x} ${y}`}
            d="M0 -9L2.500 -2.500L9 0L2.500 2.500L0 9L-2.500 2.500L-9 0L-2.500 -2.500Z"
            transform={`translate(${x} ${y})`}
          />
        ))}
      </g>
      <g transform="translate(0 22)">
        <Head {...SKIN} />
        <path
          d="M98 140 C96 104 124 88 160 88 C196 88 224 104 222 140 C228 190 232 230 246 268 L222 262 L214 288 C206 240 214 180 208 134 C200 116 184 106 160 104 C136 106 120 116 112 134 C106 180 114 240 106 288 L98 262 L74 268 C88 230 92 190 98 140 Z"
          fill="#1f1622"
        />
        <path
          d="M100 160 C98 200 94 230 86 254 M220 160 C222 200 226 230 234 254"
          fill="none"
          stroke="#4b3a52"
          stroke-width="3"
          stroke-linecap="round"
        />
        {/* Cap of the East, its point bent forward */}
        <path
          d="M96 112 C94 62 116 24 158 10 C178 4 200 12 206 30 C196 26 188 28 184 34 C208 50 224 78 224 112 C186 96 134 96 96 112 Z"
          fill="#8f3324"
        />
        <path
          d="M184 34 C208 50 224 78 224 112 C214 108 202 104 190 102 C200 78 198 54 184 34 Z"
          fill="#6b2118"
        />
        <path d="M96 112 C134 96 186 96 224 112" fill="none" stroke="#d9a441" stroke-width="10" />
        <path
          d="M100 109 C136 95 184 95 220 109"
          fill="none"
          stroke="#7a2f1c"
          stroke-width="3"
          stroke-dasharray="3 7"
        />
        <g fill="#d9a441">
          <circle cx="136" cy="70" r="5" />
          <circle cx="160" cy="48" r="5" />
          <circle cx="176" cy="78" r="5" />
          <circle cx="116" cy="88" r="3.500" />
          <circle cx="206" cy="88" r="3.500" />
        </g>
        <path
          d="M120 142 Q136 154 152 142 M168 142 Q184 154 200 142"
          fill="none"
          stroke="#2a3c3a"
          stroke-width="5"
          opacity=".5"
        />
        <Face
          look={LOOKS[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          brow={4.5}
          iris="#4f8a5a"
          lips="#8c2f33"
        />
        <Lashes />
        <path d="M102 164 v16 M218 164 v16" stroke="#d9a441" stroke-width="3" />
        <path d="M102 180 l-6 12 h12 Z M218 180 l-6 12 h12 Z" fill="#d9a441" />
      </g>
      {/* The cup she offers */}
      <g>
        <path
          d="M34 330 H112 C112 366 98 382 82 386 V404 H98 V414 H48 V404 H64 V386 C48 382 34 366 34 330 Z"
          fill="#d9a441"
        />
        <path
          d="M90 330 H112 C112 366 98 382 82 386 V404 H98 V414 H78 V386 C90 374 92 352 90 330 Z"
          fill="#a8721f"
        />
        <ellipse cx="73" cy="330" rx="39" ry="8" fill="#3b1420" />
        <path
          d="M34 340 C16 338 16 362 40 364 M112 340 C130 338 130 362 106 364"
          fill="none"
          stroke="#d9a441"
          stroke-width="6"
        />
        <path
          d="M60 314 C48 298 70 288 60 270 M84 316 C98 300 76 288 88 268"
          fill="none"
          stroke="#8fc18a"
          stroke-width="4"
          stroke-linecap="round"
          opacity=".55"
        />
        <path
          d="M50 398 C40 384 50 366 64 366 C82 366 102 372 100 388 C100 402 60 410 50 398 Z"
          fill="#cf9a72"
        />
        <path
          d="M62 378 H96 M62 389 H95"
          stroke={SKIN.line}
          stroke-width="2.4"
          stroke-linecap="round"
        />
      </g>
    </g>
  );
}
