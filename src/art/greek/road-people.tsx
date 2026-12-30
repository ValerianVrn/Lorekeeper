// People met on the road to Athens: one of the Phytalides, and a woman of the villages.
import type { FigureProps } from '../figure.ts';
import { Face, Head, Lashes, MAN } from './face.tsx';

const HOST = { skin: '#b97f54', shade: '#925d38', line: '#724326' };
const PEASANT = { skin: '#c88d5f', shade: '#a26a41', line: '#81502d' };
/** Fig leaves of his wreath: x, y, angle */
const LEAVES = [
  [104, 104, -62],
  [120, 82, -40],
  [142, 68, -16],
  [178, 68, 16],
  [200, 82, 40],
  [216, 104, 62],
];

/** Host of the Céphise: white hair, a wreath of fig leaves, a bowl of clear water. Bust, drawn in 320 by 440 */
export function Phytalid({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M136 214 H184 L190 276 H130 Z" fill="#8a5633" />
      <path d="M36 440 C40 348 72 298 128 270 H192 C248 298 280 348 284 440 Z" fill="#e2d2a8" />
      <path d="M192 270 C248 298 280 348 284 440 H236 C238 374 222 324 180 292 Z" fill="#c2ae7e" />
      <path d="M128 270 Q160 318 192 270 Z" fill="#b97f54" />
      <path d="M124 268 Q160 328 196 268" fill="none" stroke="#5c7a45" stroke-width="7" />
      <path
        d="M96 346 C94 380 96 412 100 440 M226 346 C230 380 230 412 228 440"
        fill="none"
        stroke="#a18c5c"
        stroke-width="3"
        stroke-linecap="round"
      />
      <g transform="translate(0 22)">
        <Head {...HOST} />
        <path
          d="M104 146 C108 172 122 176 138 174 L160 180 L182 174 C198 176 212 172 216 146 C224 186 212 218 190 234 C176 244 144 244 130 234 C108 218 96 186 104 146 Z"
          fill="#efe8da"
        />
        <path
          d="M130 206 q3 12 -1 22 M147 212 q4 12 1 24 M173 212 q-4 12 -1 24 M190 206 q-3 12 1 22"
          fill="none"
          stroke="#bdb2a0"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          d="M98 134 C92 88 120 54 160 54 C200 54 228 88 222 134 C216 112 200 96 160 92 C120 96 104 112 98 134 Z"
          fill="#efe8da"
        />
        <path d="M100 112 C128 78 192 78 220 112" fill="none" stroke="#3f5a30" stroke-width="5" />
        {LEAVES.map(([x, y, turn]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${turn}) scale(1.15)`}>
            <path
              d="M0 12 C-4 6 -16 10 -15 0 C-20 -4 -14 -12 -8 -8 C-10 -18 -3 -22 0 -22 C3 -22 10 -18 8 -8 C14 -12 20 -4 15 0 C16 10 4 6 0 12 Z"
              fill="#6f8f4c"
            />
            <path
              d="M0 10 V-16 M0 2 L-9 -3 M0 2 L9 -3"
              fill="none"
              stroke="#3f5a30"
              stroke-width="1.8"
            />
          </g>
        ))}
        <Face
          look={{
            ...MAN[expression],
            ...(expression === 'neutral' && { mouth: 'M146 187 Q160 197 174 187' }),
          }}
          talking={talking}
          skin={HOST.skin}
          line={HOST.line}
          hair="#d8cfbf"
          iris="#4a5a3a"
        />
        <path
          d="M132 182 C140 174 152 176 160 180 C168 176 180 174 188 182 Q160 185 132 182 Z"
          fill="#f7f2e8"
        />
        <path
          d="M114 154 l-8 -4 M113 161 l-8 2 M206 154 l8 -4 M207 161 l8 2"
          stroke={HOST.line}
          stroke-width="2.4"
          stroke-linecap="round"
        />
      </g>
      <g>
        <path
          d="M104 356 H216 C214 396 190 414 160 414 C130 414 106 396 104 356 Z"
          fill="#c4683a"
        />
        <path
          d="M184 356 H216 C214 396 190 414 160 414 C178 400 186 380 184 356 Z"
          fill="#8f4322"
        />
        <ellipse cx="160" cy="356" rx="56" ry="11" fill="#7fa9b8" />
        <path
          d="M124 355 q16 -6 34 0 M164 360 q14 -5 30 0"
          fill="none"
          stroke="#d6ecf0"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <path
          d="M112 376 q8 -10 16 0 t16 0 t16 0 t16 0 t16 0 t12 0"
          fill="none"
          stroke="#3b1a10"
          stroke-width="3"
        />
        <path
          d="M100 366 C88 372 86 394 98 402 C110 408 122 398 118 384 Z M220 366 C232 372 234 394 222 402 C210 408 198 398 202 384 Z"
          fill="#b97f54"
        />
      </g>
    </g>
  );
}

/** Peasant of the Isthmus: a scarf, a basket of green figs on her arm. Bust, drawn in 320 by 440 */
export function Villager({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M140 214 H180 L184 276 H136 Z" fill="#9b6540" />
      <path d="M46 440 C50 350 80 298 134 272 H186 C240 298 270 350 274 440 Z" fill="#a9703a" />
      <path d="M186 272 C240 298 270 350 274 440 H228 C230 374 212 324 176 292 Z" fill="#855426" />
      <path d="M134 270 Q160 310 186 270" fill="none" stroke="#efe3c8" stroke-width="6" />
      <path
        d="M112 346 C110 380 112 412 116 440 M200 346 C204 380 204 412 202 440"
        fill="none"
        stroke="#6d431d"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M98 240 C84 268 92 292 122 300 L160 292 L198 300 C228 292 236 268 222 240 L206 262 H114 Z"
        fill="#7b8f7a"
      />
      <g transform="translate(0 22)">
        <Head {...PEASANT} />
        <path
          d="M112 118 C120 92 140 82 160 84 C182 82 202 94 208 118 C190 102 172 98 160 106 C148 98 130 102 112 118 Z"
          fill="#2f1c13"
        />
        <path
          d="M92 176 C82 104 108 44 160 44 C212 44 238 104 228 176 C226 206 216 222 202 238 C214 206 220 168 214 132 C206 104 188 90 160 88 C132 90 114 104 106 132 C100 168 106 206 118 238 C104 222 94 206 92 176 Z"
          fill="#9fb09a"
        />
        <path
          d="M190 52 C222 72 236 122 228 176 C226 206 216 222 202 238 C214 206 220 168 214 132 C210 112 200 100 188 94 C196 82 198 66 190 52 Z"
          fill="#7b8f7a"
        />
        <path
          d="M106 132 C114 104 132 90 160 88 C188 90 206 104 214 132"
          fill="none"
          stroke="#efe3c8"
          stroke-width="4"
          stroke-dasharray="9 6"
        />
        <circle cx="126" cy="172" r="11" fill="#d9785a" opacity=".26" />
        <circle cx="194" cy="172" r="11" fill="#d9785a" opacity=".26" />
        <Face
          look={MAN[expression]}
          talking={talking}
          skin={PEASANT.skin}
          line={PEASANT.line}
          brow={5}
          hair="#2f1c13"
          lips="#8e3f30"
        />
        <Lashes />
      </g>
    </g>
  );
}
