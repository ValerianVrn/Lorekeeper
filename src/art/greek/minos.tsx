import type { FigureProps } from '../figure.ts';
import { Face, Head, MAN } from './face.tsx';

const SKIN = { skin: '#b9784c', shade: '#985c37', line: '#7a4526' };

/** King of Crete: crown of lilies and feathers, long locks, gold collar. Bust, drawn in 320 by 440 */
export function Minos({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path
        d="M92 176 C84 230 72 270 62 300 L108 306 L120 200 Z M228 176 C236 230 248 270 258 300 L212 306 L200 200 Z"
        fill="#17100e"
      />
      <path d="M132 214 H188 L196 276 H124 Z" fill="#8f5431" />
      <path d="M14 440 C18 344 58 294 124 268 H196 C262 294 302 344 306 440 Z" fill="#5a2348" />
      <path d="M196 268 C262 294 302 344 306 440 H262 C262 372 240 318 190 288 Z" fill="#411734" />
      <path d="M124 270 L160 392 L196 270 Z" fill="#b9784c" />
      <path d="M176 270 L160 392 L196 270 Z" fill="#985c37" />
      <path
        d="M118 270 L158 400 V440 M202 270 L162 400 V440"
        fill="none"
        stroke="#d9a441"
        stroke-width="7"
      />
      <path
        d="M40 420 q10 -12 20 0 t20 0 t20 0 t20 0 M200 420 q10 -12 20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke="#d9a441"
        stroke-width="3"
      />
      <path
        d="M112 272 C126 316 194 316 208 272 L196 262 C186 290 134 290 124 262 Z"
        fill="#d9a441"
      />
      <path
        d="M118 274 C132 306 188 306 202 274"
        fill="none"
        stroke="#8a5e14"
        stroke-width="2"
        stroke-dasharray="2 7"
        stroke-linecap="round"
      />
      <g fill="#c33b2a">
        <circle cx="139" cy="296" r="4" />
        <circle cx="160" cy="301" r="4.5" />
        <circle cx="181" cy="296" r="4" />
      </g>
      <g transform="translate(0 22)">
        <path
          d="M90 134 C82 84 112 48 160 46 C210 48 240 84 230 136 C230 170 228 190 222 204 L98 204 C92 190 90 170 90 134 Z"
          fill="#17100e"
        />
        <Head {...SKIN} />
        <path
          d="M104 150 C110 172 124 176 138 172 L160 176 L182 172 C196 176 210 172 216 150 C222 186 206 218 186 236 L160 254 L134 236 C114 218 98 186 104 150 Z"
          fill="#241815"
        />
        <path
          d="M128 200 q6 10 0 20 M144 206 q6 12 0 26 M160 208 q6 14 0 32 M176 206 q6 12 0 26 M192 200 q6 10 0 20"
          fill="none"
          stroke="#4a342c"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          d="M98 130 C92 86 120 54 160 54 C200 54 228 86 222 130 C216 112 206 104 192 100 H128 C114 104 104 112 98 130 Z"
          fill="#17100e"
        />
        <path d="M96 116 C126 98 194 98 224 116 L222 92 C194 76 126 76 98 92 Z" fill="#d9a441" />
        <path d="M98 94 C126 78 194 78 222 94" fill="none" stroke="#f6dc93" stroke-width="2.5" />
        <g fill="none" stroke="#8a5e14" stroke-width="2.4">
          <path d="M112 102 a6 6 0 1 1 10 -3 M136 96 a6 6 0 1 1 10 -2 M176 94 a6 6 0 1 1 10 2 M200 99 a6 6 0 1 1 10 3" />
        </g>
        <circle cx="160" cy="92" r="7" fill="#c33b2a" stroke="#8a5e14" stroke-width="2" />
        <path d="M168 78 C176 40 204 14 244 8 C232 24 230 48 196 78 Z" fill="#2f4b7c" />
        <path d="M172 78 C182 48 204 26 236 14" fill="none" stroke="#8ba5cf" stroke-width="3" />
        <path d="M156 78 C156 40 172 10 204 -6 C196 14 200 44 182 78 Z" fill="#b5532e" />
        <path d="M164 78 C166 46 178 20 198 2" fill="none" stroke="#efa977" stroke-width="3" />
        <path d="M144 78 C136 44 144 18 162 -4 C164 18 174 46 168 78 Z" fill="#e8d8b4" />
        <path d="M156 78 C152 50 154 26 160 8" fill="none" stroke="#b9a583" stroke-width="3" />
        <Face
          look={MAN[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          iris="#3b2418"
          brow={8}
          lips="#8a3a2a"
        />
        <path
          d="M130 182 C138 172 152 174 160 179 C168 174 182 172 190 182 C180 181 170 183 160 182 C150 183 140 181 130 182 Z"
          fill="#17100e"
        />
      </g>
    </g>
  );
}
