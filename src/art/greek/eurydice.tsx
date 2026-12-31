import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, Lashes } from './face.tsx';

const LOOKS: Record<Expression, Look> = {
  neutral: {
    browL: 'M122 121 Q136 116 151 119',
    browR: 'M169 119 Q184 116 198 121',
    mouth: 'M150 189 Q160 194 170 189',
    eye: 9,
    dx: -2,
  },
  worried: {
    browL: 'M122 122 Q136 117 151 110',
    browR: 'M169 110 Q184 117 198 122',
    mouth: 'M150 190 Q160 195 170 190',
    eye: 10.5,
    dx: 0,
  },
  determined: {
    browL: 'M121 115 Q137 114 152 121',
    browR: 'M168 121 Q183 114 199 115',
    mouth: 'M148 190 Q160 191 172 189',
    eye: 8.5,
    dx: 0,
  },
  surprised: {
    browL: 'M122 112 Q136 102 151 109',
    browR: 'M169 109 Q184 102 198 112',
    mouth: 'M153 188 Q160 180 167 188 Q160 199 153 188 Z',
    mouthFill: '#5a2e1e',
    eye: 12,
    dx: 0,
  },
};

/** Alive on her wedding day, or pale among the dead: the same drawing, with other colours */
const ALIVE = {
  behind: '#e8c878',
  shade: '#c99a4c',
  hair: '#4a2a18',
  neck: '#b9825a',
  dress: '#f6ecd6',
  fold: '#dccaa2',
  crease: '#cbb588',
  skin: '#dca77e',
  dark: '#c08860',
  line: '#96613c',
  veil: '#f4dc9c',
  edge: '#fff6dc',
  flowers: '#fffaf0',
  iris: '#5f7a3c',
  lips: '#a8493c',
};
const DEAD: typeof ALIVE = {
  behind: '#aebfc4',
  shade: '#8398a0',
  hair: '#3b3a44',
  neck: '#a9b9ba',
  dress: '#dfe8e6',
  fold: '#b9c9cb',
  crease: '#a5b8bc',
  skin: '#cfdad8',
  dark: '#aebfc0',
  line: '#83989c',
  veil: '#c6d4d6',
  edge: '#eef5f3',
  flowers: '#eef3ea',
  iris: '#4d6670',
  lips: '#77747f',
};

function Bride({ expression, talking = false, colours }: FigureProps & { colours: typeof ALIVE }) {
  const c = colours;
  const alive = c === ALIVE;
  return (
    <g class={alive ? 'breathe' : undefined}>
      <path d="M74 440C62 300 66 60 160 44C254 60 258 300 246 440Z" fill={c.behind} />
      <path d="M210 78C250 150 254 320 246 440H214C222 320 226 160 210 78Z" fill={c.shade} />
      <path d="M96 170C88 96 118 70 160 68C202 70 232 96 224 170L220 262H100Z" fill={c.hair} />
      <path d="M140 212H180L184 280H136Z" fill={c.neck} />
      <path d="M66 440C70 346 92 298 138 272H182C228 298 250 346 254 440Z" fill={c.dress} />
      <path d="M182 272C228 298 250 346 254 440H216C214 372 204 320 172 290Z" fill={c.fold} />
      <path
        d="M130 340C126 372 126 408 130 440M160 320C162 360 160 400 160 440M188 344C192 376 190 410 188 440"
        fill="none"
        stroke={c.crease}
        stroke-width="3"
        stroke-linecap="round"
      />
      <path d="M136 270Q160 306 184 270Z" fill={c.neck} />
      {alive && (
        <>
          <path d="M130 270Q160 316 190 270" fill="none" stroke="#b5532e" stroke-width="6" />
          <path
            d="M84 396q10 -9 20 0t20 0t20 0t20 0t20 0t20 0t20 0"
            fill="none"
            stroke="#b5532e"
            stroke-width="4"
          />
        </>
      )}
      <path
        d="M108 126C108 88 132 74 160 74C188 74 212 88 212 126V152C212 188 190 214 160 217C130 214 108 188 108 152Z"
        fill={c.skin}
      />
      <path d="M196 134C202 178 188 204 160 213C182 196 192 172 192 134Z" fill={c.dark} />
      {alive && (
        <>
          <circle cx="127" cy="172" r="11" fill="#e0705a" opacity=".26" />
          <circle cx="191" cy="172" r="11" fill="#e0705a" opacity=".26" />
        </>
      )}
      <path
        d="M104 152C96 104 122 70 160 70C198 70 224 104 216 152C210 124 192 104 160 92C128 104 110 124 104 152Z"
        fill={c.hair}
      />
      <path
        d="M66 440C52 300 58 58 160 42C262 58 268 300 254 440H232C240 300 240 96 160 68C80 96 80 300 88 440Z"
        fill={c.veil}
      />
      <path
        d="M78 400C70 280 80 110 150 62"
        fill="none"
        stroke={c.edge}
        stroke-width="3"
        stroke-linecap="round"
        opacity=".8"
      />
      <g fill={c.flowers}>
        {[
          [124, 94, 6],
          [140, 84, 6],
          [160, 80, 7],
          [180, 84, 6],
          [196, 94, 6],
        ].map(([x = 0, y = 0, r]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={r} />
            {alive && (
              <>
                <circle cx={x - 5} cy={y + 4} r="4.500" />
                <circle cx={x + 5} cy={y + 4} r="4.500" />
                <circle cx={x} cy={y + 1} r="2.600" fill="#d9a441" />
              </>
            )}
          </g>
        ))}
      </g>
      <Face
        look={LOOKS[expression]}
        talking={talking}
        skin={c.skin}
        line={c.line}
        hair={c.hair}
        brow={4.5}
        iris={c.iris}
        lips={c.lips}
      />
      {alive && <Lashes />}
    </g>
  );
}

/** The bride of Orphée: a saffron veil, white flowers. Bust, drawn in 320 by 440 */
export const Eurydice = (props: FigureProps) => <Bride {...props} colours={ALIVE} />;
/** Her shade, in the Underworld. She does not breathe */
export const EurydiceShade = (props: FigureProps) => <Bride {...props} colours={DEAD} />;

/** Her raised hand, open. Its wrist is around 0, 150 */
export const PaleHand = () => (
  <>
    <path d="M-34 200C-36 150 -30 116 -20 96L14 92C32 120 36 160 36 200Z" fill="#dfe8e6" />
    <path d="M-26 150C-22 90 -14 60 -10 34L18 34C22 62 26 96 26 150Z" fill="#cfdad8" />
    <path d="M8 34H18C22 62 26 96 26 150H12C14 100 12 60 8 34Z" fill="#aebfc0" />
    <path
      d="M-12 40C-16 24 -26 14 -32 4C-34 -3 -26 -6 -21 1L-11 13L-14 -26C-14 -34 -5 -34 -4 -27L-1 2L1 -33C2 -41 10 -40 10 -33L9 3L15 -24C17 -31 25 -29 24 -22L18 10C18 24 20 32 17 42Z"
      fill="#dbe5e2"
    />
    <path d="M-34 200C-36 150 -30 112 -21 88Q-2 98 17 86C32 120 36 160 36 200Z" fill="#dfe8e6" />
  </>
);
