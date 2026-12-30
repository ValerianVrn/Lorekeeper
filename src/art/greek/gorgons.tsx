// The Gorgons: a round face always turned to us, as on the oldest vases, golden wings, snakes for hair.
import type { Expression, FigureProps, Look } from '../figure.ts';

interface Snake {
  /** From the scalp to the neck of the snake */
  path: string;
  head: readonly [x: number, y: number, turn: number];
  /** Still on watch. The others sleep, their head down */
  awake: boolean;
  /** In front of the face */
  front?: boolean;
}

const SNAKES: Snake[] = [
  { path: 'M126 92 C96 60 60 74 40 52', head: [36, 48, 205], awake: true },
  { path: 'M112 112 C70 104 58 136 32 124', head: [28, 120, 200], awake: true },
  { path: 'M106 138 C70 142 74 178 44 180', head: [40, 182, 165], awake: false },
  { path: 'M106 166 C80 180 92 210 66 226', head: [62, 230, 120], awake: false },
  { path: 'M142 82 C128 48 92 56 92 36', head: [92, 34, 262], awake: true },
  { path: 'M160 80 C150 58 172 50 160 36', head: [160, 34, 268], awake: false },
  { path: 'M178 82 C192 48 228 56 228 36', head: [228, 34, 278], awake: true },
  { path: 'M194 92 C224 60 260 74 280 52', head: [284, 48, -25], awake: false },
  { path: 'M208 112 C250 104 262 136 288 124', head: [292, 120, -20], awake: true },
  { path: 'M214 138 C250 142 246 178 276 180', head: [280, 182, 15], awake: true },
  { path: 'M214 166 C240 180 228 210 254 226', head: [258, 230, 60], awake: false },
  { path: 'M140 82 C122 80 108 88 106 102', head: [105, 106, 98], awake: false, front: true },
  { path: 'M180 82 C198 80 212 88 214 102', head: [215, 106, 82], awake: false, front: true },
];

interface Palette {
  skin: string;
  shade: string;
  line: string;
  snake: string;
  belly: string;
  wing: string;
  feather: string;
  robe: string;
  fold: string;
}

function Snakes({
  front = false,
  watch,
  colours,
}: {
  front?: boolean;
  watch: boolean;
  colours: Palette;
}) {
  return (
    <>
      {SNAKES.filter((snake) => Boolean(snake.front) === front).map(({ path, head, awake }) => {
        const [x, y, turn] = head;
        const open = awake || watch;
        return (
          <g key={path}>
            <path
              d={path}
              fill="none"
              stroke={colours.line}
              stroke-width="19"
              stroke-linecap="round"
            />
            <path
              d={path}
              fill="none"
              stroke={colours.snake}
              stroke-width="14"
              stroke-linecap="round"
            />
            <path
              d={path}
              fill="none"
              stroke={colours.belly}
              stroke-width="5"
              stroke-dasharray="2 8"
              stroke-linecap="round"
            />
            <g transform={`translate(${x} ${y}) rotate(${turn})`}>
              {open && (
                <path
                  d="M16 0 H27 M27 0 l6 -4 M27 0 l6 4"
                  stroke="#c8452c"
                  stroke-width="2.400"
                  fill="none"
                  stroke-linecap="round"
                />
              )}
              <path
                d="M-9 -8 C0 -14 14 -11 18 -2 C18 6 8 12 -9 8 Z"
                fill={colours.snake}
                stroke={colours.line}
                stroke-width="2.500"
              />
              {open ? (
                <circle
                  cx="6"
                  cy="-4"
                  r="3"
                  fill="#ffe08a"
                  stroke={colours.line}
                  stroke-width="1.500"
                />
              ) : (
                <path
                  d="M2 -4 q4 3 8 0"
                  fill="none"
                  stroke={colours.line}
                  stroke-width="2.200"
                  stroke-linecap="round"
                />
              )}
            </g>
          </g>
        );
      })}
    </>
  );
}

const BROWS: Record<Expression, string> = {
  neutral: 'M116 128 Q134 118 150 128 M170 128 Q186 118 204 128',
  worried: 'M116 132 Q134 124 150 118 M170 118 Q186 124 204 132',
  determined: 'M114 120 Q134 122 151 134 M169 134 Q186 122 206 120',
  surprised: 'M114 116 Q134 102 150 112 M170 112 Q186 102 206 116',
};
const EYES: Record<Expression, Pick<Look, 'eye' | 'dx'>> = {
  neutral: { eye: 10, dx: 0 },
  worried: { eye: 11, dx: 3 },
  determined: { eye: 8, dx: -3 },
  surprised: { eye: 13, dx: 0 },
};

/** `asleep`: her eyes only open for her look, which `stage.ts` plays */
function Gorgon({
  expression,
  asleep,
  colours,
}: {
  expression: Expression;
  asleep: boolean;
  colours: Palette;
}) {
  const { skin, shade, line, wing, feather, robe, fold } = colours;
  const { eye, dx } = EYES[expression];
  return (
    <g class="breathe">
      {/* Wings, curled at their tip */}
      {[1, -1].map((side) => (
        <g key={side} transform={side === 1 ? undefined : 'translate(320 0) scale(-1 1)'}>
          {/* Three long feathers under the curled edge */}
          <path
            d="M112 300 C70 346 14 352 -28 318 C-14 320 -4 318 4 312 C-20 306 -36 290 -40 268 C-28 276 -16 280 -6 278 C-24 262 -32 240 -28 216 C0 256 52 270 112 276 Z"
            fill={feather}
            stroke={line}
            stroke-width="3"
            stroke-linejoin="round"
          />
          <path
            d="M4 312 C36 314 70 304 98 286 M-6 278 C24 288 62 288 98 278"
            fill="none"
            stroke={line}
            stroke-width="3"
            stroke-linecap="round"
          />
          <path
            d="M108 300 C48 292 -6 246 -20 190 C-28 150 0 128 18 146 C30 160 16 176 4 168 C14 214 52 246 116 258 Z"
            fill={wing}
            stroke={line}
            stroke-width="3"
            stroke-linejoin="round"
          />
          <path
            d="M2 200 C22 240 62 266 108 274"
            fill="none"
            stroke={feather}
            stroke-width="4"
            stroke-dasharray="10 9"
            stroke-linecap="round"
          />
        </g>
      ))}
      <path d="M34 440 C38 350 72 296 126 266 H194 C248 296 282 350 286 440 Z" fill={robe} />
      <path d="M194 266 C248 296 282 350 286 440 H238 C240 372 224 322 182 290 Z" fill={fold} />
      <path d="M126 232 H194 L200 280 C184 300 136 300 120 280 Z" fill={shade} />
      <path
        d="M62 336 h30 v18 h-30 Z M108 336 h30 v18 h-30 Z M182 336 h30 v18 h-30 Z M228 336 h30 v18 h-30 Z"
        fill={feather}
        opacity=".7"
      />
      {/* Two snakes tied as a belt */}
      <path
        d="M52 410 C90 392 126 398 150 414 M268 410 C230 392 194 398 170 414"
        fill="none"
        stroke={line}
        stroke-width="17"
        stroke-linecap="round"
      />
      <path
        d="M52 410 C90 392 126 398 150 414 M268 410 C230 392 194 398 170 414"
        fill="none"
        stroke={colours.snake}
        stroke-width="12"
        stroke-linecap="round"
      />
      {/* Within the box that the announcement of a duel shows */}
      <g transform="translate(160 150) scale(.93) translate(-160 -142)">
        <Snakes watch={!asleep} colours={colours} />
      </g>
      <path
        d="M100 146 C98 100 124 76 160 76 C196 76 222 100 220 146 C222 198 196 240 160 242 C124 240 98 198 100 146 Z"
        fill={skin}
        stroke={line}
        stroke-width="2.500"
      />
      <path
        d="M206 116 C220 170 200 226 160 242 C196 240 222 198 220 146 C219 134 214 124 206 116 Z"
        fill={shade}
      />
      <circle cx="120" cy="190" r="12" fill="#c8583a" opacity=".22" />
      <circle cx="200" cy="190" r="12" fill="#c8583a" opacity=".22" />
      <path
        d={BROWS[expression]}
        fill="none"
        stroke={line}
        stroke-width="6.500"
        stroke-linecap="round"
      />
      {asleep ? (
        <>
          {[134, 186].map((x) => (
            <g key={x}>
              <path
                d={`M${x - 18} 150 Q${x} 134 ${x + 18} 150 Q${x} 166 ${x - 18} 150 Z`}
                fill={shade}
              />
              <path
                d={`M${x - 19} 151 Q${x} 167 ${x + 19} 151 M${x - 13} 158 l-4 7 M${x - 4} 161 l-1 8 M${x + 5} 161 l2 8 M${x + 13} 158 l5 7`}
                fill="none"
                stroke={line}
                stroke-width="3"
                stroke-linecap="round"
              />
            </g>
          ))}
          {/* The lids part a little while the look is coming, and open with it */}
          <g class="rage">
            {[134, 186].map((x) => (
              <g key={x}>
                <circle cx={x} cy="152" r="28" fill="#e8ffb0" opacity=".4" />
                <path
                  d={`M${x - 19} 151 Q${x} 145 ${x + 19} 151 Q${x} 166 ${x - 19} 151 Z`}
                  fill="#fdffe6"
                  stroke={line}
                  stroke-width="3"
                  stroke-linejoin="round"
                />
                <path
                  d={`M${x - 7} 149 Q${x} 147 ${x + 7} 149 Q${x + 6} 157 ${x} 158 Q${x - 6} 157 ${x - 7} 149 Z`}
                  fill="#7fae3a"
                />
                <path d={`M${x} 148 v9`} stroke="#140a06" stroke-width="3.500" />
              </g>
            ))}
          </g>
          <g class="open-eyes" opacity="0">
            {[134, 186].map((x) => (
              <g key={x}>
                <circle cx={x} cy="150" r="32" fill="#e8ffb0" opacity=".5" />
                <ellipse
                  cx={x}
                  cy="150"
                  rx="19"
                  ry="14"
                  fill="#fdffe6"
                  stroke={line}
                  stroke-width="3"
                />
                <circle cx={x} cy="150" r="8.500" fill="#7fae3a" />
                <path d={`M${x} 142 q4 8 0 16 q-4 -8 0 -16 Z`} fill="#140a06" />
              </g>
            ))}
          </g>
        </>
      ) : (
        [134, 186].map((x) => (
          <g key={x}>
            <ellipse
              cx={x}
              cy="150"
              rx="17"
              ry={eye}
              fill="#fbf4d8"
              stroke={line}
              stroke-width="2.500"
            />
            <circle cx={x + dx} cy="150" r={Math.min(7, eye - 1)} fill="#a9852c" />
            <path
              d={`M${x + dx} ${151 - Math.min(6, eye - 2)} q3 6 0 ${2 * Math.min(6, eye - 2) - 1} q-3 -6 0 -${2 * Math.min(6, eye - 2) - 1} Z`}
              fill="#140a06"
            />
          </g>
        ))
      )}
      {/* A flat nose, and the wide grin of the vases */}
      <path
        d="M150 176 C142 186 150 192 160 189 C170 192 178 186 170 176 M160 158 V172"
        fill="none"
        stroke={line}
        stroke-width="3"
        stroke-linecap="round"
      />
      {expression === 'worried' ? (
        <>
          {/* She weeps for her sister */}
          <path
            d="M128 226 C138 200 182 200 192 226 C180 232 140 232 128 226 Z"
            fill="#5a1d16"
            stroke={line}
            stroke-width="3"
            stroke-linejoin="round"
          />
          <path
            d="M138 210 l3 -10 l8 5 Z M182 210 l-3 -10 l-8 5 Z M134 224 l4 -12 l6 13 Z M186 224 l-4 -12 l-6 13 Z"
            fill="#fffaf0"
            stroke={line}
            stroke-width="1.500"
            stroke-linejoin="round"
          />
          <path
            d="M122 166 c-7 12 -7 20 0 20 c7 0 7 -8 0 -20 Z M198 166 c-7 12 -7 20 0 20 c7 0 7 -8 0 -20 Z"
            fill="#cfe6f2"
          />
        </>
      ) : (
        <>
          <path
            d="M124 200 C140 206 180 206 196 200 C194 222 178 230 160 230 C142 230 126 222 124 200 Z"
            fill="#5a1d16"
            stroke={line}
            stroke-width="3"
            stroke-linejoin="round"
          />
          <path
            d="M130 203 C146 208 174 208 190 203 L188 209 C172 213 148 213 132 209 Z"
            fill="#f6ecd2"
          />
          <path
            d="M134 204 l5 17 l6 -15 Z M186 204 l-5 17 l-6 -15 Z"
            fill="#fffaf0"
            stroke={line}
            stroke-width="1.500"
            stroke-linejoin="round"
          />
          {!asleep && (
            <path d="M150 216 C148 236 152 244 160 244 C168 244 172 236 170 216 Z" fill="#c8452c" />
          )}
        </>
      )}
      <Snakes front watch={!asleep} colours={colours} />
    </g>
  );
}

/** Asleep, while some of her snakes keep watch. Bust, drawn in 320 by 440 */
export const Medusa = ({ expression }: FigureProps) => (
  <Gorgon
    expression={expression}
    asleep
    colours={{
      skin: '#b9b57e',
      shade: '#8f8f5a',
      line: '#2c2a16',
      snake: '#5f7f3c',
      belly: '#c4cc7a',
      wing: '#d9a441',
      feather: '#a8721f',
      robe: '#6b2a34',
      fold: '#4a1a24',
    }}
  />
);

/** Sthéno or Euryale, awake: hands of bronze, eyes wide open. Bust, drawn in 320 by 440 */
export const GorgonSister = ({ expression }: FigureProps) => (
  <Gorgon
    expression={expression}
    asleep={false}
    colours={{
      skin: '#c08a4e',
      shade: '#96622f',
      line: '#33190c',
      snake: '#8a4a2a',
      belly: '#e0a45c',
      wing: '#c98a3a',
      feather: '#8a5420',
      robe: '#2f4b5c',
      fold: '#1f3442',
    }}
  />
);
