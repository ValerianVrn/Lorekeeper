import type { FigureProps } from '../figure.ts';
import { Face, Head, MAN } from './face.tsx';

const SKIN = { skin: '#cf935f', shade: '#aa6e42', line: '#83502c' };

/** Wrestler of Éleusis: shaven head, ears under leather, chest white with dust. Bust, drawn in 320 by 440 */
export function Cercyon({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path
        d="M-22 440 C-22 338 20 288 100 262 L116 206 H204 L220 262 C300 288 342 338 342 440 Z"
        fill="#cf935f"
      />
      <path
        d="M204 206 L220 262 C300 288 342 338 342 440 H282 C284 360 252 304 192 280 Z"
        fill="#aa6e42"
      />
      <path d="M118 214 H202 L206 262 C190 280 130 280 114 262 Z" fill="#b87c4e" />
      <path
        d="M160 296 V440 M76 344 C104 370 138 368 158 348 M244 344 C216 370 182 368 162 348 M34 372 C30 398 32 420 36 440 M286 372 C290 398 288 420 284 440"
        fill="none"
        stroke="#935d36"
        stroke-width="4"
        stroke-linecap="round"
      />
      {/* Dust of the ring */}
      <g fill="#f0dcb4" opacity=".34">
        <path d="M60 306 C92 288 124 300 118 324 C104 344 62 342 60 306 Z M190 330 C222 316 262 326 252 352 C232 370 192 360 190 330 Z M-6 400 C16 384 44 392 40 416 C22 432 -8 426 -6 400 Z" />
      </g>
      {/* Straps of a wrestler */}
      <path
        d="M-22 420 C0 408 26 408 44 418 M-22 436 C0 424 26 424 42 434 M342 420 C320 408 296 408 278 418 M342 436 C320 424 296 424 280 434"
        fill="none"
        stroke="#6b3d20"
        stroke-width="8"
      />
      <g transform="translate(0 22)">
        <Head {...SKIN} />
        <path
          d="M104 116 C104 74 130 54 160 54 C190 54 216 74 216 116 C196 96 124 96 104 116 Z"
          fill="#c08552"
        />
        <path
          d="M130 74 Q144 62 160 62"
          fill="none"
          stroke="#edbd8b"
          stroke-width="6"
          stroke-linecap="round"
          opacity=".7"
        />
        <path
          d="M108 166 C112 190 128 204 146 206 L160 202 L174 206 C192 204 208 190 212 166 C218 200 194 230 160 232 C126 230 102 200 108 166 Z"
          fill="#33211a"
        />
        {/* Leather over the ears, tied over the head and under the chin */}
        <path
          d="M106 126 C108 84 126 57 160 56 C194 57 212 84 214 126"
          fill="none"
          stroke="#6b3d20"
          stroke-width="8"
        />
        <path
          d="M108 164 C122 200 140 224 160 232 C180 224 198 200 212 164"
          fill="none"
          stroke="#6b3d20"
          stroke-width="6"
        />
        <ellipse cx="104" cy="146" rx="15" ry="22" fill="#7f4c29" />
        <ellipse cx="216" cy="146" rx="15" ry="22" fill="#643718" />
        <circle cx="104" cy="146" r="5" fill="#d9a441" />
        <circle cx="216" cy="146" r="5" fill="#d9a441" />
        <Face
          look={MAN[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          hair="#33211a"
          brow={8}
          iris="#4a3a20"
          lips="#8a4032"
        />
        {/* Broken more than once */}
        <path d="M150 156 L172 152" stroke="#9a5d35" stroke-width="4" stroke-linecap="round" />
        <path
          d="M120 100 l14 6 M126 98 l-2 10"
          stroke="#a0633a"
          stroke-width="3"
          stroke-linecap="round"
        />
      </g>
    </g>
  );
}
