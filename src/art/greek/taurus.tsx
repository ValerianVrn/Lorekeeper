import type { FigureProps } from '../figure.ts';
import { Face, Head, MAN } from './face.tsx';

const SKIN = { skin: '#b8733f', shade: '#955630', line: '#6f3c1f' };

/** General of Minos and wrestler: a wall of shoulders. Bust, drawn in 320 by 440 */
export function Taurus({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <g class="rage">
        <path
          d="M-54 440 C-52 320 -8 262 88 238 C70 120 110 60 160 60 C210 60 250 120 232 238 C328 262 372 320 374 440 Z"
          fill="#ff7a35"
          opacity=".32"
        />
      </g>
      <path
        d="M-34 440 C-34 330 6 276 92 254 L120 214 H200 L228 254 C314 276 354 330 354 440 Z"
        fill="#b8733f"
      />
      <path
        d="M200 214 L228 254 C314 276 354 330 354 440 H290 C294 356 262 300 196 276 Z"
        fill="#955630"
      />
      <path d="M118 214 H202 L206 262 C190 280 130 280 114 262 Z" fill="#9f5f36" />
      <path
        d="M160 286 V440 M70 332 C100 362 136 362 158 344 M250 332 C220 362 184 362 162 344 M118 252 C130 268 146 274 156 276 M202 252 C190 268 174 274 164 276 M36 372 C30 396 30 420 34 440 M284 372 C290 396 290 420 286 440"
        fill="none"
        stroke="#7a4424"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="M-32 398 C-8 386 22 386 40 396 L38 424 C18 414 -10 414 -34 424 Z M352 398 C328 386 298 386 280 396 L282 424 C302 414 330 414 354 424 Z"
        fill="#d9a441"
      />
      <path
        d="M-32 404 C-8 392 22 392 40 402 M352 404 C328 392 298 392 280 402"
        fill="none"
        stroke="#f6dc93"
        stroke-width="3"
      />
      <path d="M96 262 C120 330 200 330 224 262" fill="none" stroke="#5a2f1a" stroke-width="4" />
      <path d="M142 306 C140 330 150 344 160 352 C170 344 180 330 178 306 Z" fill="#d9a441" />
      <path
        d="M146 316 C138 312 136 304 138 298 M174 316 C182 312 184 304 182 298"
        fill="none"
        stroke="#d9a441"
        stroke-width="5"
        stroke-linecap="round"
      />
      <circle cx="154" cy="324" r="2.4" fill="#5a3a12" />
      <circle cx="166" cy="324" r="2.4" fill="#5a3a12" />
      <g transform="translate(0 22)">
        <Head {...SKIN} />
        <path
          d="M106 148 C108 176 122 170 138 176 L160 180 L182 176 C198 170 212 176 214 148 C220 188 202 216 182 222 H138 C118 216 100 188 106 148 Z"
          fill="#2a1913"
        />
        <path
          d="M146 204 Q160 210 174 204"
          fill="none"
          stroke="#4a3026"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          d="M100 124 C94 82 122 52 160 52 C198 52 226 82 220 124 C214 104 204 94 190 90 L176 98 L160 90 L144 98 L130 90 C116 94 106 104 100 124 Z"
          fill="#1e1512"
        />
        <path
          d="M118 82 L128 70 M140 70 L146 60 M174 60 L180 70 M194 70 L204 82"
          stroke="#4a3428"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <Face
          look={MAN[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          brow={9}
          iris="#3b2418"
          lips="#7a3324"
        />
        <path d="M152 160 L170 156" stroke="#8a4b2b" stroke-width="3" stroke-linecap="round" />
        <path d="M196 108 L206 126" stroke="#d9a07a" stroke-width="3.5" stroke-linecap="round" />
      </g>
    </g>
  );
}
