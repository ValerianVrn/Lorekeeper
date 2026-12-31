import type { Expression, FigureProps } from '../figure.ts';

const FUR = '#4a3a3c';
const DARK = '#2c2226';
const LIGHT = '#6f5a58';

/** What a head does: it growls, listens with its mouth open, or falls asleep */
type Mood = 'growl' | 'gape' | 'calm';

/** One head, seen from the front. Its middle is at 0, 0; about 150 wide */
function Hound({ mood }: { mood: Mood }) {
  const calm = mood === 'calm';
  return (
    <>
      <path
        d={
          mood === 'growl'
            ? 'M-52 -44L-92 -78L-86 -22L-60 -4ZM52 -44L92 -78L86 -22L60 -4Z'
            : 'M-46 -48L-74 -110L-90 -46L-62 -10ZM46 -48L74 -110L90 -46L62 -10Z'
        }
        fill={DARK}
      />
      <path
        d={
          mood === 'growl'
            ? 'M-58 -40L-82 -62L-78 -26ZM58 -40L82 -62L78 -26Z'
            : 'M-54 -50L-70 -86L-78 -46ZM54 -50L70 -86L78 -46Z'
        }
        fill="#8a5a52"
      />
      <path
        d="M-66 -10C-70 -54 -38 -72 0 -72C38 -72 70 -54 66 -10C66 20 50 34 40 52C32 84 -32 84 -40 52C-50 34 -66 20 -66 -10Z"
        fill={FUR}
      />
      <path
        d="M0 -72C38 -72 70 -54 66 -10C66 20 50 34 40 52C36 68 20 78 0 78C26 50 34 -20 0 -72Z"
        fill={DARK}
        opacity=".5"
      />
      <path
        d="M-14 -66C-8 -36 -10 -10 -22 12C-40 24 -42 48 -34 60C-20 74 20 74 34 60C42 48 40 24 22 12C10 -10 8 -36 14 -66Z"
        fill={LIGHT}
      />
      {[-34, 34].map((x) =>
        calm ? (
          <path
            key={x}
            d={`M${x - 14} -14 Q${x} 0 ${x + 14} -14`}
            fill="none"
            stroke="#170f10"
            stroke-width="5"
            stroke-linecap="round"
          />
        ) : (
          <g key={x}>
            <ellipse cx={x} cy="-14" rx="14" ry={mood === 'gape' ? 14 : 10} fill="#ffe9b0" />
            <circle cx={x} cy="-13" r="7.500" fill="#c8481e" />
            <circle cx={x} cy="-13" r="3.600" fill="#120b08" />
            <circle cx={x + 3} cy="-17" r="2.200" fill="#fff" />
          </g>
        ),
      )}
      <path
        d={
          mood === 'growl'
            ? 'M-54 -36L-18 -20M54 -36L18 -20'
            : 'M-50 -36Q-36 -46 -20 -38M50 -36Q36 -46 20 -38'
        }
        fill="none"
        stroke="#170f10"
        stroke-width="7"
        stroke-linecap="round"
      />
      {mood === 'growl' && (
        <>
          <path
            d="M-32 40C-16 32 16 32 32 40C30 62 14 68 0 68C-14 68 -30 62 -32 40Z"
            fill="#4a1410"
          />
          <path
            d="M-30 41l7 17l8 -20ZM30 41l-7 17l-8 -20ZM-12 37l5 9l6 -10ZM12 37l-5 9l-6 -10ZM-20 62l5 -11l6 14ZM20 62l-5 -11l-6 14Z"
            fill="#fff6e4"
          />
          <path
            d="M-24 22L-34 30M24 22L34 30M-16 26L-22 34M16 26L22 34"
            stroke="#3a2c2e"
            stroke-width="3"
            stroke-linecap="round"
          />
        </>
      )}
      {mood === 'gape' && (
        <>
          <path
            d="M-24 40C-10 34 10 34 24 40C26 74 14 92 0 92C-14 92 -26 74 -24 40Z"
            fill="#4a1410"
          />
          <path d="M-14 74C-8 62 8 62 14 74C12 88 6 92 0 92C-6 92 -12 88 -14 74Z" fill="#c8685a" />
          <path d="M-22 41l5 13l6 -15ZM22 41l-5 13l-6 -15Z" fill="#fff6e4" />
        </>
      )}
      {calm && (
        <path
          d="M-24 48Q-10 58 0 46Q10 58 24 48"
          fill="none"
          stroke="#170f10"
          stroke-width="4"
          stroke-linecap="round"
        />
      )}
      <path d="M-16 16C-10 8 10 8 16 16C14 28 6 32 0 32C-6 32 -14 28 -16 16Z" fill="#170f10" />
      <path
        d="M-7 16Q0 12 6 15"
        fill="none"
        stroke="#8d7a7a"
        stroke-width="2.600"
        stroke-linecap="round"
      />
    </>
  );
}

/** Left, right, then the one in the middle, in front */
const MOODS: Record<Expression, [Mood, Mood, Mood]> = {
  determined: ['growl', 'growl', 'growl'],
  // One of them has heard the lyre
  worried: ['calm', 'growl', 'growl'],
  surprised: ['gape', 'gape', 'gape'],
  neutral: ['calm', 'calm', 'gape'],
};
const SNAKES = [
  ['M60 236C30 210 40 176 8 168', 8, 168, 200],
  ['M44 280C12 276 8 246 -18 250', -18, 250, 176],
  ['M112 130C96 92 122 74 104 44', 104, 44, 250],
  ['M160 112C152 78 176 60 162 26', 162, 26, 262],
  ['M208 130C224 92 198 74 216 44', 216, 44, 290],
  ['M260 236C290 210 280 176 312 168', 312, 168, -20],
  ['M276 280C308 276 312 246 338 250', 338, 250, 4],
] as const;

/** Cerbère, the dog of the Underworld: three heads, and snakes for a mane. Drawn in 320 by 440 */
export function Cerberus({ expression }: FigureProps) {
  const [left, right, middle] = MOODS[expression];
  return (
    <g class="breathe">
      {SNAKES.map(([path, x, y, turn]) => (
        <g key={path}>
          <path d={path} fill="none" stroke="#141a10" stroke-width="19" stroke-linecap="round" />
          <path d={path} fill="none" stroke="#56683a" stroke-width="13" stroke-linecap="round" />
          <path
            d={path}
            fill="none"
            stroke="#a8b468"
            stroke-width="4"
            stroke-dasharray="3 9"
            stroke-linecap="round"
          />
          <g transform={`translate(${x} ${y}) rotate(${turn})`}>
            <path
              d="M-8 -9C4 -15 18 -10 22 0C18 10 4 15 -8 9Z"
              fill="#56683a"
              stroke="#141a10"
              stroke-width="3"
            />
            <circle cx="8" cy="-4" r="2.800" fill="#ffe08a" />
            <path d="M22 0H32" stroke="#d8452a" stroke-width="2.600" stroke-linecap="round" />
          </g>
        </g>
      ))}
      <path
        d="M-6 440C-4 352 34 292 92 262C120 244 200 244 228 262C286 292 324 352 326 440Z"
        fill={FUR}
      />
      <path d="M228 262C286 292 324 352 326 440H262C262 366 246 306 206 262Z" fill={DARK} />
      <path
        d="M112 440C108 380 122 336 160 320C198 336 212 380 208 440Z"
        fill={LIGHT}
        opacity=".7"
      />
      <path
        d="M34 372l14 -22l8 26M66 404l14 -22l8 26M246 372l12 -22l10 26M280 408l10 -20l10 22M146 356l14 -20l12 22M132 396l12 -20l12 22M172 398l12 -20l10 22"
        fill="none"
        stroke={DARK}
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <g transform="translate(62 252) rotate(-14) scale(.92)">
        <Hound mood={left} />
      </g>
      <g transform="translate(258 252) rotate(14) scale(.92)">
        <Hound mood={right} />
      </g>
      <g transform="translate(160 184) scale(1.08)">
        <Hound mood={middle} />
      </g>
    </g>
  );
}
