import type { FigureProps } from '../figure.ts';
import { Face, Head, MAN } from './face.tsx';

const SKIN = { skin: '#c08256', shade: '#9d633c', line: '#7c4829' };
/** Rows of boar's tusks: y, and where the row starts */
const TUSKS = [
  [84, 100],
  [60, 108],
  [38, 122],
] as const;

/** Son of Minos: helmet of boar's tusks and tall shield, as in Bronze Age Crete. Bust, drawn in 320 by 440 */
export function Deucalion({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <g class="rage">
        <path
          d="M10 440 C12 320 50 262 104 244 C80 130 106 20 160 6 C214 20 240 130 216 244 C270 262 312 320 312 440 Z"
          fill="#ff7a35"
          opacity=".34"
        />
      </g>
      <path d="M134 214 H186 L192 276 H128 Z" fill="#935a35" />
      <path d="M30 440 C32 344 66 294 128 268 H192 C254 294 288 344 290 440 Z" fill="#8a5a2b" />
      <path d="M192 268 C254 294 288 344 290 440 H244 C246 370 230 320 184 290 Z" fill="#6b431d" />
      <path
        d="M52 366 C104 390 216 390 268 366 M42 402 C104 428 216 428 278 402"
        fill="none"
        stroke="#d9a441"
        stroke-width="6"
      />
      <path
        d="M60 342 C62 318 86 300 116 292 L122 316 C100 322 84 334 82 352 Z M260 342 C258 318 234 300 204 292 L198 316 C220 322 236 334 238 352 Z"
        fill="#c08a3a"
      />
      <path d="M124 268 C134 300 186 300 196 268 L190 256 H130 Z" fill="#c08a3a" />
      <path d="M128 272 C140 292 180 292 192 272" fill="none" stroke="#f0cd86" stroke-width="3" />
      <g transform="translate(0 22)">
        <path
          d="M98 128 C92 178 88 214 82 236 L112 240 V150 Z M222 128 C228 178 232 214 238 236 L208 240 V150 Z"
          fill="#1e1512"
        />
        <Head {...SKIN} />
        <path
          d="M96 118 C92 58 122 18 160 14 C198 18 228 58 224 118 C186 100 134 100 96 118 Z"
          fill="#4a2c1a"
        />
        <g fill="#eee1c6" stroke="#8d7751" stroke-width="1.6">
          {TUSKS.map(([y, left]) =>
            Array.from({ length: Math.floor((320 - 2 * left) / 14) }, (_, index) => {
              const x = left + 2 + index * ((320 - 2 * left) / Math.floor((320 - 2 * left) / 14));
              return (
                <path
                  key={`${y} ${x}`}
                  d={`M${x} ${y + 20} C${x - 2} ${y + 8} ${x + 2} ${y} ${x + 9} ${y - 2} C${x + 11} ${y + 8} ${x + 10} ${y + 16} ${x + 8} ${y + 20} Z`}
                />
              );
            }),
          )}
        </g>
        <path
          d="M96 118 C134 100 186 100 224 118"
          fill="none"
          stroke="#c08a3a"
          stroke-width="8"
          stroke-linecap="round"
        />
        <path d="M150 16 C150 2 170 2 170 16 Z" fill="#c08a3a" />
        <path d="M160 4 C176 -26 214 -30 246 -6 C226 -10 200 0 176 14 Z" fill="#9c3b26" />
        <path d="M166 4 C184 -16 210 -20 236 -10" fill="none" stroke="#e08e5b" stroke-width="3" />
        <path
          d="M100 118 C98 150 102 178 112 200 L120 196 C112 172 110 146 112 118 Z M220 118 C222 150 218 178 208 200 L200 196 C208 172 210 146 208 118 Z"
          fill="#6b431d"
        />
        <Face
          look={MAN[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          iris="#46301c"
        />
        <path d="M146 204 Q160 212 174 204 Q160 220 146 204 Z" fill="#9d633c" opacity=".7" />
      </g>
      <g>
        <path
          d="M-22 440 C-30 400 -20 366 14 352 C44 340 78 352 84 384 C90 408 82 426 78 440 Z"
          fill="#e8d8b4"
        />
        <path
          d="M-22 440 C-30 400 -20 366 14 352 C44 340 78 352 84 384 C90 408 82 426 78 440"
          fill="none"
          stroke="#7a3a1e"
          stroke-width="9"
        />
        <g fill="#7a3a1e">
          <path d="M10 376 C18 368 30 372 28 384 C24 392 10 390 10 376 Z M46 388 C56 382 66 390 60 400 C52 406 42 398 46 388 Z M2 412 C12 406 24 414 18 424 C8 430 -4 422 2 412 Z M38 420 C48 414 58 420 54 430 C46 436 34 430 38 420 Z" />
        </g>
      </g>
    </g>
  );
}
