import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, Head, MAN, Rage } from './face.tsx';

const SKIN = { skin: '#c2895a', shade: '#99643c', line: '#7a4a28' };
/** One corner of the mouth always goes up */
const LOOKS: Record<Expression, Look> = {
  ...MAN,
  neutral: {
    ...MAN.neutral,
    browR: 'M168 114 Q184 105 200 116',
    mouth: 'M146 190 Q162 194 178 182',
    eye: 8,
  },
  determined: { ...MAN.determined, mouth: 'M144 188 Q162 194 180 181' },
};

/** Brigand of the cliffs: dry, burnt by the salt, a wide hat and a necklace of shells. Bust, drawn in 320 by 440 */
export function Sciron({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <Rage />
      <path d="M100 160 C92 210 86 246 70 282 L250 282 C234 246 228 210 220 160 Z" fill="#3d3a33" />
      <path d="M138 214 H182 L188 280 H132 Z" fill="#8f5c36" />
      <path d="M40 440 C44 352 72 300 130 274 H190 C248 300 276 352 280 440 Z" fill="#3e6a66" />
      <path d="M190 274 C248 300 276 352 280 440 H230 C232 378 216 326 178 294 Z" fill="#2c4f4d" />
      <path d="M130 274 L160 336 L190 274 Z" fill="#c2895a" />
      <path d="M160 336 L190 274 L176 272 Z" fill="#99643c" />
      <path
        d="M128 272 L160 340 L192 272"
        fill="none"
        stroke="#c9b48a"
        stroke-width="6"
        stroke-linejoin="round"
      />
      <path
        d="M96 344 C94 378 96 412 100 440 M222 344 C226 378 226 412 224 440"
        fill="none"
        stroke="#234240"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path d="M40 404 C112 380 208 380 280 404" fill="none" stroke="#8a6b3a" stroke-width="13" />
      <path
        d="M40 404 C112 380 208 380 280 404"
        fill="none"
        stroke="#5f4722"
        stroke-width="13"
        stroke-dasharray="3 11"
      />
      <path d="M124 280 C138 306 182 306 196 280" fill="none" stroke="#6b4a2a" stroke-width="3" />
      <g fill="#f0e2c4" stroke="#a98a5e" stroke-width="1.6">
        <path d="M126 284 c-7 6 -4 16 4 16 c8 0 9 -12 -4 -16 Z M144 296 c-8 6 -5 17 4 17 c8 0 9 -13 -4 -17 Z M172 297 c-10 4 -7 17 1 17 c9 0 11 -12 -1 -17 Z M190 286 c-10 3 -8 16 0 16 c8 0 11 -11 0 -16 Z" />
      </g>
      <g transform="translate(0 22)">
        <path
          d="M98 120 C90 162 92 206 100 238 M222 120 C230 162 228 206 220 238 M106 130 C98 176 104 214 112 246 M214 130 C222 176 216 214 208 246"
          fill="none"
          stroke="#57524a"
          stroke-width="11"
          stroke-linecap="round"
        />
        <Head {...SKIN} />
        <path
          d="M134 166 C126 178 126 196 138 204 L150 226 L160 236 L170 226 L182 204 C194 196 194 178 186 166 L160 176 Z"
          fill="#57524a"
        />
        <path
          d="M150 208 L156 226 M170 208 L164 226"
          stroke="#8b857a"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          d="M104 122 C108 92 130 84 160 84 C190 84 212 92 216 122 C200 104 120 104 104 122 Z"
          fill="#57524a"
        />
        {/* The traveller's hat, taken from someone else */}
        <g transform="translate(0 -15)">
          <path d="M22 116 C70 84 250 84 298 116 C250 130 70 130 22 116 Z" fill="#7b4f28" />
          <path
            d="M298 116 C250 130 70 130 22 116 C40 112 60 110 80 110 C130 118 200 118 240 108 C264 108 284 111 298 116 Z"
            fill="#54331a"
          />
          <path
            d="M94 104 C98 50 124 30 160 30 C198 30 222 50 226 104 C186 112 134 112 94 104 Z"
            fill="#9a683a"
          />
          <path
            d="M186 34 C210 44 224 66 226 104 C216 107 204 108 192 109 C202 82 200 54 186 34 Z"
            fill="#7b4f28"
          />
          <path d="M95 94 C134 104 186 104 225 94" fill="none" stroke="#9c3b26" stroke-width="8" />
        </g>
        <Face
          look={LOOKS[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          hair="#3d3a33"
          brow={6}
          iris="#3f6f63"
          lips="#6a3324"
        />
        <path
          d="M114 152 l-7 7 M118 158 l-6 9 M206 152 l7 7 M202 158 l6 9 M112 128 l-6 -3"
          stroke={SKIN.line}
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <circle cx="102" cy="170" r="7" fill="none" stroke="#d9a441" stroke-width="3.500" />
      </g>
    </g>
  );
}
