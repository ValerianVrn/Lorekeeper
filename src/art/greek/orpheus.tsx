import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, MAN } from './face.tsx';
import { Lyre } from './lyre.tsx';

const SKIN = '#c98b5e';
const HAIR = '#2b1a12';
const LOOKS: Record<Expression, Look> = {
  ...MAN,
  neutral: {
    browL: 'M120 118 Q136 111 152 117',
    browR: 'M168 117 Q184 111 200 118',
    mouth: 'M147 187 Q160 193 173 187',
    eye: 10,
    dx: -1,
  },
  worried: { ...MAN.worried, mouth: 'M149 191 Q160 185 171 191' },
};

/** Laurel over the hair: pairs of leaves, from the middle of the forehead to the ears */
const Laurel = ({ y }: { y: number }) => (
  <>
    {[
      [152, 0],
      [142, 1],
      [132, 4],
      [122, 9],
      [112, 17],
      [102, 26],
    ].flatMap(([x = 0, down = 0], index) =>
      [x, 320 - x].flatMap((at, side) =>
        [35, 89].map((turn) => (
          <path
            key={`${at} ${turn}`}
            d="M0 0C5 -6 5 -15 0 -21C-5 -15 -5 -6 0 0Z"
            fill={(turn === 35) === (side === 0) ? '#a9bd68' : '#7f9a4c'}
            transform={`translate(${at} ${y + down}) rotate(${(side ? 1 : -1) * (turn + 7 * index)})`}
          />
        )),
      ),
    )}
  </>
);

/** Singer of Thrace: long dark hair under a laurel, a green cloak with Thracian zigzags, his lyre always in hand. Bust, drawn in 320 by 440 */
export function Orpheus({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path
        d="M88 172C76 108 110 68 160 66C210 68 244 108 232 172C240 208 238 240 224 268C214 260 206 248 204 232L116 232C114 248 106 260 96 268C82 240 80 208 88 172Z"
        fill={HAIR}
      />
      <path d="M136 214H184L188 272H132Z" fill="#a86d45" />
      <path d="M40 440C42 342 70 294 130 270H190C250 294 278 342 280 440Z" fill="#efe3c8" />
      <path d="M134 268Q160 312 186 268Z" fill="#a86d45" />
      <path d="M126 268Q160 322 194 268" fill="none" stroke="#d9a441" stroke-width="6" />
      <path d="M190 268C252 288 288 340 292 440H206C208 380 196 320 168 292Z" fill="#2f5d58" />
      <path d="M222 290C258 322 272 370 274 440H292C288 340 258 296 214 276Z" fill="#234844" />
      <path
        d="M214 440l10 -13l10 13l10 -13l10 13l10 -13l10 13l10 -13M210 404l10 -13l10 13l10 -13l10 13l10 -13l10 13l9 -12M202 352l9 -12l10 12l10 -12l10 12l10 -12l10 12"
        fill="none"
        stroke="#e6cf9a"
        stroke-width="4"
        stroke-linejoin="round"
      />
      <path d="M170 294C196 322 207 380 206 440" fill="none" stroke="#b5532e" stroke-width="6" />
      <circle cx="190" cy="282" r="11" fill="#d9a441" stroke="#5a3a12" stroke-width="2" />
      <circle cx="190" cy="282" r="5" fill="#f2cf7a" />
      <g transform="translate(74 352) rotate(-8)">
        <Lyre />
      </g>
      <path d="M150 440C152 400 138 372 112 352L98 372C112 392 118 416 118 440Z" fill={SKIN} />
      <path d="M150 440C152 400 138 372 112 352L108 358C130 378 138 408 137 440Z" fill="#b07648" />
      <path
        d="M118 350C106 336 92 330 80 334C73 337 76 344 83 345C74 346 70 353 77 357C72 361 76 367 83 367C82 373 88 377 95 374C106 380 116 374 121 364Z"
        fill="#d69a6c"
      />
      <path
        d="M83 345L99 349M77 357L96 359M83 367L98 367"
        stroke="#8e5a36"
        stroke-width="2.200"
        stroke-linecap="round"
      />
      <g transform="translate(0 22)">
        <ellipse cx="104" cy="146" rx="9" ry="14" fill="#b57a4e" />
        <ellipse cx="216" cy="146" rx="9" ry="14" fill="#b57a4e" />
        <path
          d="M106 114C106 80 130 62 160 62C190 62 214 80 214 114V150C214 186 190 215 160 218C130 215 106 186 106 150Z"
          fill={SKIN}
        />
        <path d="M198 134C204 178 190 206 160 214C184 198 194 172 194 134Z" fill="#b07648" />
        <circle cx="126" cy="172" r="11" fill="#d9785a" opacity=".2" />
        <circle cx="192" cy="172" r="11" fill="#d9785a" opacity=".2" />
        <path
          d="M98 160C88 100 112 50 160 48C208 50 232 100 222 160C216 140 212 120 198 104C184 116 158 112 146 96C138 112 122 118 112 122C106 134 102 146 98 160ZM100 130C88 164 100 184 92 214C104 206 114 190 110 166ZM220 130C232 164 220 184 228 214C216 206 206 190 210 166Z"
          fill={HAIR}
        />
        <path
          d="M146 62C124 70 112 88 108 106M172 60C196 66 210 84 214 104M94 150C90 172 98 188 95 204M226 150C230 172 222 188 225 204"
          fill="none"
          stroke="#5b3b29"
          stroke-width="2.400"
          stroke-linecap="round"
        />
        <Laurel y={88} />
        <Face look={LOOKS[expression]} talking={talking} skin={SKIN} line="#8e5a36" brow={6} />
      </g>
    </g>
  );
}

/** The same, seen from behind: he has turned round */
export const OrpheusBack = () => (
  <>
    <path d="M28 440C30 340 66 290 130 268H190C254 290 290 340 292 440Z" fill="#2f5d58" />
    <path d="M190 268C254 290 290 340 292 440H232C232 372 220 312 176 280Z" fill="#234844" />
    <path
      d="M36 418l13 -16l13 16l13 -16l13 16l13 -16l13 16l13 -16l13 16l13 -16l13 16l13 -16l13 16l13 -16l13 16l13 -16l13 16l13 -16l13 16l13 -16l6 8M62 350l12 -14l12 14l12 -14l12 14l12 -14l12 14l12 -14l12 14l12 -14l12 14l12 -14l12 14l12 -14l12 14l12 -14l8 10"
      fill="none"
      stroke="#e6cf9a"
      stroke-width="4"
      stroke-linejoin="round"
      opacity=".85"
    />
    <g transform="translate(0 22)">
      <path
        d="M88 150C76 86 110 46 160 44C210 46 244 86 232 150C240 190 236 230 214 262C196 274 124 274 106 262C84 230 80 190 88 150Z"
        fill={HAIR}
      />
      <path
        d="M160 56C126 74 108 130 112 238M160 56C142 90 134 150 138 252M160 56C172 96 180 150 172 254M160 56C198 78 214 130 206 238"
        fill="none"
        stroke="#5b3b29"
        stroke-width="2.600"
        stroke-linecap="round"
      />
      <Laurel y={92} />
    </g>
  </>
);
