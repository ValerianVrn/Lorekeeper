// Athéna and Hermès, guides of Persée: a light behind them tells the gods from the others.
import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, Fist, Head, Lashes, MAN } from './face.tsx';

const GODDESS = { skin: '#e3b48a', shade: '#c49066', line: '#a5744c' };
const GOD = { skin: '#d9a070', shade: '#b87d4e', line: '#99623a' };
const CALM: Record<Expression, Look> = {
  ...MAN,
  neutral: { ...MAN.neutral, mouth: 'M148 188 Q160 193 172 188', eye: 9 },
};
const MERRY: Record<Expression, Look> = {
  ...MAN,
  neutral: {
    ...MAN.neutral,
    browL: 'M120 114 Q136 105 152 114',
    browR: 'M168 114 Q184 105 200 114',
    mouth: 'M144 184 Q160 200 176 184',
  },
};

const Halo = ({ id, colour }: { id: string; colour: string }) => (
  <>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stop-color={colour} stop-opacity=".65" />
        <stop offset=".6" stop-color={colour} stop-opacity=".16" />
        <stop offset="1" stop-color={colour} stop-opacity="0" />
      </radialGradient>
    </defs>
    <circle class="glow" cx="160" cy="170" r="230" fill={`url(#${id})`} />
  </>
);

/** Crested helmet pushed back, spear, and an aegis edged with snakes, still without the Gorgon's head. Bust, drawn in 320 by 440 */
export function Athena({ expression, talking = false }: FigureProps) {
  return (
    <g>
      <Halo id="athena-halo" colour="#cfe0f0" />
      <g class="breathe">
        <path d="M264 440 L272 40 H280 L284 440 Z" fill="#7d4c29" />
        <path d="M276 -34 C290 -6 292 16 276 44 C260 16 262 -6 276 -34 Z" fill="#d7dce0" />
        <path d="M276 -34 C290 -6 292 16 276 44 Z" fill="#9aa3aa" />
        <path d="M98 160 C88 220 86 262 96 306 H224 C234 262 232 220 222 160 Z" fill="#4a2a1a" />
        <path d="M139 214 H181 L186 276 H134 Z" fill="#c49066" />
        <path d="M42 440 C46 348 76 298 132 270 H188 C244 298 274 348 278 440 Z" fill="#e9e0cc" />
        <path
          d="M188 270 C244 298 274 348 278 440 H230 C232 374 216 324 180 292 Z"
          fill="#cbbf9f"
        />
        {/* The aegis: scales of gold, small snakes along its edge */}
        <path
          d="M94 286 C120 262 200 262 226 286 C256 312 262 348 250 372 C226 392 196 372 160 396 C124 372 94 392 70 372 C58 348 64 312 94 286 Z"
          fill="#c08a3a"
        />
        <path
          d="M84 316 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 M76 340 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 M88 364 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0"
          fill="none"
          stroke="#8a5a1c"
          stroke-width="3"
        />
        <path
          d="M70 372 q-14 4 -10 18 M98 384 q-10 10 2 20 M130 380 q-8 14 6 20 M160 396 q-6 14 4 20 M190 380 q8 14 -6 20 M222 384 q10 10 -2 20 M250 372 q14 4 10 18"
          fill="none"
          stroke="#5f7f3c"
          stroke-width="6"
          stroke-linecap="round"
        />
        <path d="M134 268 Q160 296 186 268" fill="none" stroke="#f0cd86" stroke-width="7" />
        <g transform="translate(0 22)">
          <Head {...GODDESS} />
          <path
            d="M100 144 C96 112 112 96 132 92 C142 100 152 102 160 98 C168 102 178 100 188 92 C208 96 224 112 220 144 C216 124 204 112 190 110 C176 118 144 118 130 110 C116 112 104 124 100 144 Z"
            fill="#6a3f24"
          />
          <path
            d="M96 116 C90 62 118 22 160 20 C202 22 230 62 224 116 C214 98 192 88 160 88 C128 88 106 98 96 116 Z"
            fill="#c9a24e"
          />
          <path
            d="M160 20 C202 22 230 62 224 116 C218 104 208 96 196 92 C202 62 188 34 160 20 Z"
            fill="#96702a"
          />
          <path
            d="M124 88 C126 68 142 58 156 70 L160 88 L164 70 C178 58 194 68 196 88"
            fill="none"
            stroke="#7a5418"
            stroke-width="4"
          />
          <path
            d="M96 116 C106 98 128 88 160 88 C192 88 214 98 224 116"
            fill="none"
            stroke="#f0cd86"
            stroke-width="6"
            stroke-linecap="round"
          />
          {/* The crest */}
          <path
            d="M76 66 C80 14 118 -16 162 -14 C210 -12 246 24 248 86 C238 60 222 40 200 30 L160 16 L118 28 C100 36 86 48 76 66 Z"
            fill="#9c3b26"
          />
          <path
            d="M94 42 l10 12 M116 18 l8 16 M142 4 l4 18 M170 2 l0 18 M198 10 l-6 18 M222 30 l-10 14 M238 56 l-12 10"
            stroke="#d98453"
            stroke-width="4"
            stroke-linecap="round"
          />
          <circle cx="127" cy="172" r="10" fill="#e07a5f" opacity=".2" />
          <circle cx="193" cy="172" r="10" fill="#e07a5f" opacity=".2" />
          <Face
            look={CALM[expression]}
            talking={talking}
            skin={GODDESS.skin}
            line={GODDESS.line}
            brow={5}
            hair="#4a2a1a"
            iris="#7d97a8"
            lips="#a04a3c"
          />
          <Lashes />
        </g>
      </g>
    </g>
  );
}

/** Winged hat, short cloak, the staff with two snakes. Bust, drawn in 320 by 440 */
export function Hermes({ expression, talking = false }: FigureProps) {
  return (
    <g>
      <Halo id="hermes-halo" colour="#ffe0a0" />
      <g class="breathe">
        <path d="M138 214 H182 L187 274 H133 Z" fill="#b87d4e" />
        <path d="M46 440 C50 348 78 298 134 270 H186 C242 298 270 348 274 440 Z" fill="#d9a070" />
        <path
          d="M186 270 C242 298 270 348 274 440 H232 C232 374 216 324 176 292 Z"
          fill="#b87d4e"
        />
        <path d="M134 268 C80 292 44 350 42 440 H232 C214 380 190 340 128 306 Z" fill="#c7662f" />
        <path d="M70 440 C72 384 88 336 122 304 L136 312 C108 342 98 390 98 440 Z" fill="#9a4a1e" />
        <path
          d="M150 440 C146 396 134 356 116 330"
          fill="none"
          stroke="#9a4a1e"
          stroke-width="4"
          stroke-linecap="round"
        />
        <circle cx="136" cy="290" r="11" fill="#f2cf7a" stroke="#7a5418" stroke-width="2" />
        <path
          d="M196 330 C190 350 188 368 190 386"
          fill="none"
          stroke="#99623a"
          stroke-width="4"
          stroke-linecap="round"
        />
        <g transform="translate(0 22)">
          <Head {...GOD} />
          <g fill="#c98a3a">
            <circle cx="106" cy="122" r="13" />
            <circle cx="112" cy="104" r="13" />
            <circle cx="214" cy="122" r="13" />
            <circle cx="208" cy="104" r="13" />
            <circle cx="130" cy="98" r="13" />
            <circle cx="150" cy="96" r="13" />
            <circle cx="171" cy="96" r="13" />
            <circle cx="190" cy="98" r="13" />
          </g>
          <path
            d="M102 118 a6 6 0 1 1 8 6 M124 94 a6 6 0 1 1 8 6 M164 92 a6 6 0 1 1 8 6 M206 100 a6 6 0 1 1 8 6"
            fill="none"
            stroke="#f0c070"
            stroke-width="2.500"
          />
          <path d="M44 92 C84 70 236 70 276 92 C236 108 84 108 44 92 Z" fill="#8a5a2b" />
          <path
            d="M104 84 C106 44 130 28 160 28 C190 28 214 44 216 84 C184 92 136 92 104 84 Z"
            fill="#a9743c"
          />
          <path
            d="M184 34 C204 44 214 60 216 84 C206 87 196 88 186 89 C194 68 194 50 184 34 Z"
            fill="#8a5a2b"
          />
          {[1, -1].map((side) => (
            <g key={side} transform={side === 1 ? undefined : 'translate(320 0) scale(-1 1)'}>
              <path
                d="M108 76 C84 74 52 60 40 26 C56 40 66 42 74 40 C64 30 58 20 58 8 C74 26 92 30 102 44 C110 54 112 66 108 76 Z"
                fill="#fff0d6"
                stroke="#c9a877"
                stroke-width="2.500"
                stroke-linejoin="round"
              />
            </g>
          ))}
          <Face
            look={MERRY[expression]}
            talking={talking}
            skin={GOD.skin}
            line={GOD.line}
            brow={5.5}
            hair="#8a5a20"
            iris="#4f7a4a"
          />
        </g>
        {/* The herald's staff */}
        <g>
          <path d="M248 440 V250" stroke="#d9a441" stroke-width="8" stroke-linecap="round" />
          <path
            d="M248 330 C214 318 214 296 248 286 C278 276 278 254 250 246 M248 330 C282 318 282 296 248 286 C218 276 218 254 246 246"
            fill="none"
            stroke="#5f7f3c"
            stroke-width="6"
            stroke-linecap="round"
          />
          <circle cx="248" cy="240" r="8" fill="#f2cf7a" />
          <Fist x={248} y={382} skin={GOD.skin} line={GOD.line} />
        </g>
      </g>
    </g>
  );
}
