import type { FigureProps } from '../figure.ts';
import { Face, Head, MAN } from './face.tsx';

const SKIN = { skin: '#c69370', shade: '#a87452', line: '#8a5a3a' };

/** Old king of Athens: white beard, gold band, sceptre. Bust, drawn in 320 by 440 */
export function Aegeus({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M134 214 H186 L192 276 H128 Z" fill="#a06c4c" />
      <path d="M22 440 C26 346 62 296 128 270 H192 C258 296 294 346 298 440 Z" fill="#e8d8b4" />
      <path
        d="M150 330 C148 370 150 410 154 440 M182 326 C186 366 188 404 188 440"
        fill="none"
        stroke="#cdb88e"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path d="M192 270 C258 296 294 346 298 440 H206 C216 372 204 320 166 292 Z" fill="#7a4a24" />
      <path d="M240 304 C268 336 280 382 282 440 H262 C262 384 252 340 224 308 Z" fill="#5f3719" />
      <path d="M22 440 C26 346 62 296 128 270 L150 288 C104 316 86 366 88 440 Z" fill="#8f5a2c" />
      <path d="M42 440 C46 378 66 330 104 298 L114 306 C84 338 70 386 70 440 Z" fill="#6f421e" />
      <path
        d="M128 270 L150 288 C104 316 86 366 88 440 M192 270 L166 292 C204 320 216 372 206 440"
        fill="none"
        stroke="#d9a441"
        stroke-width="6"
      />
      <path d="M150 288 L158 300 L166 292" fill="none" stroke="#d9a441" stroke-width="6" />
      <g>
        <path d="M44 440 L58 246 H66 L60 440 Z" fill="#6a3b24" />
        <path d="M62 246 H66 L60 440 H54 Z" fill="#4a2716" />
        <circle cx="62" cy="236" r="13" fill="#d9a441" />
        <circle cx="58" cy="232" r="5" fill="#f6dc93" />
        <path d="M53 250 H72" stroke="#d9a441" stroke-width="6" stroke-linecap="round" />
        <path
          d="M34 356 C32 340 44 334 58 334 C76 334 84 342 82 356 L78 384 C74 396 42 396 38 384 Z"
          fill="#c69370"
        />
        <path
          d="M46 350 H80 M46 364 H79 M46 377 H77"
          fill="none"
          stroke="#8a5a3a"
          stroke-width="2.4"
          stroke-linecap="round"
        />
      </g>
      <g transform="translate(0 22)">
        <path
          d="M92 132 C84 84 112 48 160 46 C210 48 238 84 230 134 C232 170 230 196 222 214 L98 214 C90 196 88 170 92 132 Z"
          fill="#cfc7bb"
        />
        <Head {...SKIN} />
        <path
          d="M124 104 Q160 96 196 104 M130 92 Q160 86 190 92"
          fill="none"
          stroke="#a87452"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <path
          d="M118 158 Q124 162 130 160 M202 158 Q196 162 190 160"
          fill="none"
          stroke="#a87452"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <path
          d="M104 146 C108 172 122 178 136 172 C146 166 152 174 160 176 C168 174 174 166 184 172 C198 178 212 172 216 146 C224 186 214 226 196 246 C186 262 172 280 160 292 C148 280 134 262 124 246 C106 226 96 186 104 146 Z"
          fill="#e9e3d8"
        />
        <path
          d="M216 146 C224 186 214 226 196 246 C186 262 172 280 160 292 C182 246 206 214 200 170 C208 166 214 158 216 146 Z"
          fill="#c9c0b2"
        />
        <path
          d="M128 206 C130 226 138 244 146 256 M160 208 V270 M192 206 C190 226 182 244 174 256 M114 188 C114 206 118 220 124 232"
          fill="none"
          stroke="#b5ab9c"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          d="M98 128 C92 84 120 52 160 52 C200 52 228 84 222 128 C216 108 206 96 190 90 C170 98 146 98 130 90 C114 96 104 108 98 128 Z"
          fill="#e3dccf"
        />
        <path
          d="M118 74 C126 66 138 62 146 62 M174 62 C186 62 198 68 206 78 M106 96 C108 88 112 82 116 80"
          fill="none"
          stroke="#b5ab9c"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          d="M100 110 C128 94 192 94 220 110"
          fill="none"
          stroke="#d9a441"
          stroke-width="9"
          stroke-linecap="round"
        />
        <path
          d="M102 107 C130 92 190 92 218 107"
          fill="none"
          stroke="#f6dc93"
          stroke-width="2"
          stroke-linecap="round"
        />
        <Face
          look={MAN[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          hair="#d8d0c3"
          iris="#4d5b58"
        />
        <path
          d="M130 182 C138 170 152 172 160 178 C168 172 182 170 190 182 C180 184 170 184 160 182 C150 184 140 184 130 182 Z"
          fill="#f3eee5"
        />
      </g>
    </g>
  );
}
