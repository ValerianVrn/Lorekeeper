import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, Head, Lashes, MAN } from './face.tsx';

const SKIN = { skin: '#d59c70', shade: '#b4794f', line: '#99633d' };
const LOOKS: Record<Expression, Look> = {
  ...MAN,
  neutral: { ...MAN.neutral, mouth: 'M148 187 Q160 195 172 187', eye: 9.5 },
};

/** Mother of Thésée, daughter of the king of Trézène: a veil over her hair, ears of corn on the hem. Bust, drawn in 320 by 440 */
export function Aethra({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path
        d="M84 172 C76 96 112 46 162 46 C214 46 246 98 238 172 C240 224 254 262 274 300 L46 300 C66 262 80 224 84 172 Z"
        fill="#c9ad74"
      />
      <path d="M140 214 H180 L184 276 H136 Z" fill="#ac7249" />
      <path d="M44 440 C48 346 78 294 134 270 H186 C242 294 272 346 276 440 Z" fill="#8f3d2c" />
      <path d="M186 270 C242 294 272 346 276 440 H226 C228 372 212 322 176 292 Z" fill="#6f2b20" />
      <path d="M132 268 Q160 306 188 268" fill="none" stroke="#d9a441" stroke-width="7" />
      <path
        d="M118 346 C116 380 118 412 122 440 M158 330 V440 M196 346 C200 380 200 412 198 440"
        fill="none"
        stroke="#5a2118"
        stroke-width="3"
        stroke-linecap="round"
      />
      {/* The veil falls on both shoulders */}
      <path
        d="M84 172 C80 226 62 262 40 300 C24 330 18 384 18 440 H76 C76 376 88 326 116 290 C100 260 94 220 96 178 Z"
        fill="#e6cf9c"
      />
      <path
        d="M236 172 C240 226 258 262 280 300 C296 330 302 384 302 440 H248 C248 376 234 326 206 290 C222 260 228 220 226 178 Z"
        fill="#cbb07c"
      />
      <path
        d="M52 440 C54 376 66 326 94 288 M36 440 C38 392 46 344 66 306 M270 440 C270 380 258 330 232 292"
        fill="none"
        stroke="#a98d57"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M76 440 C76 376 88 326 116 290 M248 440 C248 376 234 326 206 290"
        fill="none"
        stroke="#b5532e"
        stroke-width="5"
      />
      <g transform="translate(0 22)">
        <path
          d="M96 150 C90 92 118 56 160 56 C202 56 230 92 224 150 C218 118 200 96 160 86 C120 96 102 118 96 150 Z"
          fill="#4a2a1a"
        />
        <Head {...SKIN} />
        <path
          d="M98 142 C92 88 118 54 160 54 C202 54 228 88 222 142 C218 112 196 92 160 86 C124 92 102 112 98 142 Z"
          fill="#4a2a1a"
        />
        <path
          d="M160 58 C140 66 120 82 108 112 M160 58 C182 66 200 82 212 112 M160 60 V84"
          fill="none"
          stroke="#7a4a2c"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          d="M84 150 C76 74 112 24 162 24 C214 24 246 76 238 150 C232 96 208 60 160 58 C114 60 90 96 84 150 Z"
          fill="#e6cf9c"
        />
        <path
          d="M200 38 C228 60 242 100 238 150 C232 96 208 60 160 58 C176 54 192 48 200 38 Z"
          fill="#cbb07c"
        />
        <path
          d="M90 134 C96 88 120 62 160 60 C202 62 226 90 232 134"
          fill="none"
          stroke="#b5532e"
          stroke-width="5"
        />
        <circle cx="126" cy="172" r="10" fill="#e07a5f" opacity=".24" />
        <circle cx="194" cy="172" r="10" fill="#e07a5f" opacity=".24" />
        <Face
          look={LOOKS[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          brow={4.5}
          hair="#3a2116"
          lips="#9c3f34"
          iris="#4b3a22"
        />
        <Lashes />
        <path
          d="M116 158 Q122 162 128 161 M204 158 Q198 162 192 161"
          fill="none"
          stroke="#b4794f"
          stroke-width="2"
          stroke-linecap="round"
        />
        <circle cx="102" cy="170" r="5" fill="#d9a441" />
        <circle cx="218" cy="170" r="5" fill="#d9a441" />
      </g>
    </g>
  );
}
