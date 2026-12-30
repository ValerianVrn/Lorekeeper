import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, Head, MAN } from './face.tsx';

const SKIN = { skin: '#d59a6a', shade: '#b4774a', line: '#965c36' };
const LOOKS: Record<Expression, Look> = {
  ...MAN,
  neutral: { ...MAN.neutral, mouth: 'M147 187 Q161 196 174 185', eye: 10 },
  determined: { ...MAN.determined, dx: 2, mouth: 'M146 189 Q160 190 174 184' },
};

/** Son of Danaé and Zeus: no beard, a blue cloak, the soft peaked cap of travellers. Bust, drawn in 320 by 440 */
export function Perseus({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M137 214 H183 L187 274 H133 Z" fill="#b4774a" />
      <path d="M44 440 C48 348 76 298 132 270 H188 C244 298 272 348 276 440 Z" fill="#efe3c8" />
      <path d="M188 270 C244 298 272 348 276 440 H232 C232 374 220 324 180 292 Z" fill="#d6c6a2" />
      <path d="M132 270 Q160 314 188 270 Z" fill="#d59a6a" />
      <path d="M126 268 Q160 324 194 268" fill="none" stroke="#2f5f8a" stroke-width="8" />
      <path
        d="M144 336 C142 372 144 410 148 440 M178 330 C182 368 184 404 184 440"
        fill="none"
        stroke="#c9b68c"
        stroke-width="3"
        stroke-linecap="round"
      />
      {/* The cloak, over both shoulders, closed by a star */}
      <path d="M132 268 C78 294 40 350 38 440 H92 C90 372 108 322 152 296 Z" fill="#2f5f8a" />
      <path d="M64 440 C66 380 82 332 118 300 L130 306 C100 340 90 388 90 440 Z" fill="#234866" />
      <path d="M190 268 C244 292 282 350 284 440 H254 C254 374 232 324 176 296 Z" fill="#234866" />
      <path
        d="M160 282 l5 12 l13 1 l-10 8 l3 13 l-11 -7 l-11 7 l3 -13 l-10 -8 l13 -1 Z"
        fill="#f2cf7a"
        stroke="#7a5418"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <g transform="translate(0 22)">
        <path
          d="M94 140 C84 172 84 200 96 218 C104 210 108 200 110 188 V140 Z M226 140 C236 172 236 200 224 218 C216 210 212 200 210 188 V140 Z"
          fill="#6d3d1e"
        />
        <Head {...SKIN} />
        <path
          d="M98 140 C92 96 118 62 160 62 C202 62 228 96 222 140 C218 124 208 112 198 108 C190 118 178 114 172 104 C160 114 146 114 138 104 C130 116 116 116 110 110 C104 118 100 128 98 140 Z"
          fill="#7f4a26"
        />
        <path
          d="M104 168 q-10 12 -4 28 M216 168 q10 12 4 28 M126 100 q8 8 16 4 M176 104 q10 6 18 0"
          fill="none"
          stroke="#a86a3a"
          stroke-width="3"
          stroke-linecap="round"
        />
        <circle cx="127" cy="172" r="11" fill="#d9785a" opacity=".22" />
        <circle cx="193" cy="172" r="11" fill="#d9785a" opacity=".22" />
        <path
          d="M92 104 C94 58 122 26 156 18 C176 12 196 20 200 38 C194 36 188 38 184 42 C210 52 226 76 228 104 C186 88 134 88 92 104 Z"
          fill="#b5532e"
        />
        <path
          d="M184 42 C210 52 226 76 228 104 C216 99 204 96 192 94 C200 74 196 56 184 42 Z"
          fill="#8a3a1e"
        />
        <path
          d="M92 104 C134 88 186 88 228 104"
          fill="none"
          stroke="#efe3c8"
          stroke-width="8"
          stroke-linecap="round"
        />
        <path
          d="M112 82 C118 62 132 46 148 38"
          fill="none"
          stroke="#d98453"
          stroke-width="4"
          stroke-linecap="round"
        />
        <Face
          look={LOOKS[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          hair="#5a3218"
          brow={6}
          iris="#3f6a86"
        />
      </g>
    </g>
  );
}
