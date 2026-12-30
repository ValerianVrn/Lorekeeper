import type { FigureProps } from '../figure.ts';
import { Face, Fist, Head, MAN, Rage } from './face.tsx';

const SKIN = { skin: '#b0693d', shade: '#8a4c2a', line: '#683519' };
/** Nails of the club, along its head */
const NAILS = [
  [262, 176],
  [288, 170],
  [272, 206],
  [298, 202],
  [266, 236],
  [292, 234],
];

/** Son of Héphaïstos: a smith's apron, a red mane, and the iron club he leans on. Bust, drawn in 320 by 440 */
export function Periphetes({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <Rage wide />
      <path
        d="M-28 440 C-28 336 14 286 96 260 L122 214 H198 L224 260 C306 286 346 336 348 440 Z"
        fill="#b0693d"
      />
      <path
        d="M198 214 L224 260 C306 286 346 336 348 440 H288 C290 360 260 306 194 282 Z"
        fill="#8a4c2a"
      />
      <path
        d="M34 366 C28 392 28 418 32 440 M292 372 C296 396 296 420 292 440"
        fill="none"
        stroke="#6b371d"
        stroke-width="4"
        stroke-linecap="round"
      />
      {/* Leather apron, burnt by the forge */}
      <path
        d="M94 440 C90 380 92 336 104 306 C140 318 180 318 216 306 C228 336 230 380 226 440 Z"
        fill="#5b3620"
      />
      <path d="M216 306 C228 336 230 380 226 440 H192 C196 390 196 346 190 314 Z" fill="#432514" />
      <path
        d="M106 308 L88 256 M214 308 L232 258"
        fill="none"
        stroke="#432514"
        stroke-width="11"
        stroke-linecap="round"
      />
      <path
        d="M104 306 C140 318 180 318 216 306"
        fill="none"
        stroke="#8f5a2c"
        stroke-width="5"
        stroke-dasharray="7 6"
      />
      <g fill="#24120a" opacity=".6">
        <circle cx="122" cy="356" r="6" />
        <circle cx="148" cy="392" r="4" />
        <circle cx="176" cy="350" r="5" />
      </g>
      <g transform="translate(0 22)">
        <path
          d="M84 214 C70 160 72 98 100 66 C120 38 200 36 222 66 C250 98 252 160 236 214 L214 226 H106 Z"
          fill="#6b2413"
        />
        <Head {...SKIN} />
        <path
          d="M102 142 C102 172 118 176 134 176 L160 184 L186 176 C202 176 218 172 218 142 C236 184 228 222 208 236 L196 228 L186 250 L172 236 L160 258 L148 236 L134 250 L124 228 L112 236 C92 222 84 184 102 142 Z"
          fill="#8a3318"
        />
        <path
          d="M118 198 C120 212 124 220 130 230 M142 212 C142 224 144 232 148 238 M178 212 C178 224 176 232 172 238 M202 198 C200 212 196 220 190 230"
          fill="none"
          stroke="#c25a2e"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          d="M92 136 L82 108 L96 108 L90 76 L112 84 L114 54 L136 70 L150 42 L164 66 L188 46 L192 72 L216 60 L214 88 L234 84 L226 110 L240 114 L228 138 C222 116 210 104 196 98 L180 108 L160 98 L140 108 L124 98 C110 104 98 116 92 136 Z"
          fill="#7a2b15"
        />
        <path
          d="M108 96 L120 84 M142 84 L150 66 M176 82 L184 66 M204 94 L212 82"
          stroke="#c25a2e"
          stroke-width="3"
          stroke-linecap="round"
        />
        <Face
          look={MAN[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          hair="#4d1a0c"
          brow={10}
          iris="#6a4a1c"
          lips="#6a2a1c"
        />
        <path
          d="M128 182 C138 172 152 174 160 180 C168 174 182 172 192 182 C180 186 170 186 160 184 C150 186 140 186 128 182 Z"
          fill="#a8431f"
        />
        <path
          d="M194 160 l12 8 M118 158 l-6 10"
          stroke="#3d1d10"
          stroke-width="5"
          opacity=".5"
          stroke-linecap="round"
        />
      </g>
      <g>
        <path d="M262 440 L274 250 H296 L290 440 Z" fill="#6d3f22" />
        <path
          d="M254 262 C244 214 246 170 262 150 C274 138 296 138 306 152 C320 174 320 218 310 264 C294 274 270 274 254 262 Z"
          fill="#4d5157"
        />
        <path
          d="M290 142 C298 144 304 148 306 152 C320 174 320 218 310 264 C304 268 296 270 288 270 C300 226 302 180 290 142 Z"
          fill="#33363b"
        />
        <g fill="#8d939b">
          {NAILS.map(([x, y]) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r="5.500" />
          ))}
        </g>
        <path d="M258 252 C272 260 294 260 308 252" fill="none" stroke="#8d939b" stroke-width="4" />
        <Fist x={280} y={350} skin="#b87043" line={SKIN.line} />
      </g>
    </g>
  );
}
