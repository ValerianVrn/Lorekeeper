// The people of Sériphos: Danaé, whom the sea brought there in a chest, and the king who wants to marry her.
import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, Head, Lashes, MAN } from './face.tsx';

const MOTHER = { skin: '#e0ac82', shade: '#c08860', line: '#a26c46' };
const KING = { skin: '#bd8152', shade: '#955d36', line: '#724226' };
/** Drops of gold on her dress: x, y */
const GOLD = [
  [96, 352],
  [118, 388],
  [90, 420],
  [146, 372],
  [168, 410],
  [190, 356],
  [214, 392],
  [232, 424],
] as const;
/** The king smiles with one corner of his mouth */
const KING_LOOKS: Record<Expression, Look> = {
  ...MAN,
  neutral: {
    ...MAN.neutral,
    browR: 'M168 115 Q184 106 200 117',
    mouth: 'M146 190 Q162 194 176 183',
    eye: 8,
  },
};

/** Bust, drawn in 320 by 440 */
export function Danae({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M92 150 C78 220 66 276 84 330 H236 C254 276 242 220 228 150 Z" fill="#8a4a1e" />
      <path d="M141 214 H179 L183 274 H137 Z" fill="#c08860" />
      <path d="M50 440 C54 350 84 298 136 272 H184 C236 298 266 350 270 440 Z" fill="#35557a" />
      <path d="M184 272 C236 298 266 350 270 440 H226 C228 374 210 324 174 292 Z" fill="#27405e" />
      <path d="M132 270 Q160 308 188 270" fill="none" stroke="#d9a441" stroke-width="7" />
      <g fill="#f2cf7a">
        {GOLD.map(([x, y]) => (
          <path
            key={x}
            d={`M${x} ${y - 9} C${x + 6} ${y} ${x + 5} ${y + 7} ${x} ${y + 7} C${x - 5} ${y + 7} ${x - 6} ${y} ${x} ${y - 9} Z`}
          />
        ))}
      </g>
      <g transform="translate(0 22)">
        <Head {...MOTHER} />
        <path
          d="M98 146 C90 88 118 48 160 48 C202 48 230 88 222 146 C218 114 198 94 160 84 C122 94 102 114 98 146 Z"
          fill="#a45c26"
        />
        {/* Two long plaits, tied with gold */}
        <path
          d="M102 132 C92 180 94 230 100 292 M218 132 C228 180 226 230 220 292"
          fill="none"
          stroke="#a45c26"
          stroke-width="21"
          stroke-linecap="round"
        />
        <path
          d="M92 170 l16 12 l-16 12 l16 12 l-15 12 l16 12 l-15 12 l16 12 M228 170 l-16 12 l16 12 l-16 12 l15 12 l-16 12 l15 12 l-16 12 M126 74 C138 64 150 60 160 60 M194 74 C184 66 176 62 168 60"
          fill="none"
          stroke="#cf8440"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          d="M90 280 h20 M210 280 h20"
          stroke="#d9a441"
          stroke-width="7"
          stroke-linecap="round"
        />
        <path
          d="M104 112 C128 82 192 82 216 112"
          fill="none"
          stroke="#d9a441"
          stroke-width="6"
          stroke-linecap="round"
        />
        <circle cx="160" cy="90" r="6" fill="#f6dc93" />
        <circle cx="126" cy="172" r="10" fill="#e07a5f" opacity=".26" />
        <circle cx="194" cy="172" r="10" fill="#e07a5f" opacity=".26" />
        <Face
          look={MAN[expression]}
          talking={talking}
          skin={MOTHER.skin}
          line={MOTHER.line}
          brow={4.5}
          hair="#6d3a16"
          lips="#a8453a"
          iris="#4f6a4a"
        />
        <Lashes />
      </g>
    </g>
  );
}

/** Bust, drawn in 320 by 440 */
export function Polydectes({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M130 214 H190 L198 280 H122 Z" fill="#8d5732" />
      <path d="M2 440 C8 344 52 290 124 266 H196 C268 290 312 344 318 440 Z" fill="#8f2f24" />
      <path d="M196 266 C268 290 312 344 318 440 H252 C252 368 232 316 182 288 Z" fill="#6b1f19" />
      {/* A collar of fur, and a heavy chain */}
      <path
        d="M96 276 C116 258 204 258 224 276 L240 306 L222 304 L214 324 L198 312 L186 334 L172 318 L160 340 L148 318 L134 334 L122 312 L106 324 L98 304 L80 306 Z"
        fill="#5a4632"
      />
      <path
        d="M110 288 l-6 14 M134 296 l-4 16 M160 300 V318 M186 296 l4 16 M210 288 l6 14"
        stroke="#8f7450"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M92 322 C120 372 200 372 228 322"
        fill="none"
        stroke="#d9a441"
        stroke-width="8"
        stroke-dasharray="13 5"
      />
      <path d="M144 356 H176 L160 392 Z" fill="#d9a441" stroke="#7a5418" stroke-width="2" />
      <circle cx="160" cy="368" r="6" fill="#9c3b26" />
      <g transform="translate(0 22)">
        <path
          d="M92 138 C84 86 114 48 160 46 C206 48 236 86 228 138 C232 168 230 190 222 206 L98 206 C90 190 88 168 92 138 Z"
          fill="#231712"
        />
        <Head {...KING} />
        <path
          d="M104 142 C104 172 120 178 136 176 L160 182 L184 176 C200 178 216 172 216 142 C228 186 220 220 200 236 C186 250 172 254 160 262 C148 254 134 250 120 236 C100 220 92 186 104 142 Z"
          fill="#2c1d16"
        />
        <path
          d="M126 208 C130 220 136 228 142 236 M194 208 C190 220 184 228 178 236 M160 214 V246"
          fill="none"
          stroke="#5a4030"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          d="M98 126 C94 84 122 54 160 54 C198 54 226 84 222 126 C214 106 200 96 184 92 C168 98 152 98 136 92 C120 96 106 106 98 126 Z"
          fill="#2c1d16"
        />
        <path
          d="M98 104 C128 86 192 86 222 104 L220 82 L202 90 L192 66 L176 82 L160 58 L144 82 L128 66 L118 90 L100 82 Z"
          fill="#d9a441"
          stroke="#7a5418"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <circle cx="160" cy="82" r="5" fill="#9c3b26" />
        <Face
          look={KING_LOOKS[expression]}
          talking={talking}
          skin={KING.skin}
          line={KING.line}
          brow={9}
          iris="#5a4a1c"
          lips="#8a3a2a"
        />
        <path
          d="M130 182 C140 173 152 175 160 180 C168 175 180 173 190 182 C180 184 170 183 160 182 C150 183 140 184 130 182 Z"
          fill="#3d2a20"
        />
      </g>
    </g>
  );
}
