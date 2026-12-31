// Those who are there on the day Orphée marries: the god of weddings, a nymph of the springs, and a snake.
import type { FigureProps } from '../figure.ts';
import { Face, Fist, Head, Lashes, MAN } from './face.tsx';

const SKIN = { skin: '#dba878', shade: '#ba8456', line: '#96623a' };

/** Hyménée, god of weddings: a saffron cloak, roses in fair hair, and a torch that only smokes. Bust, drawn in 320 by 440 */
export function Hymenaeus({ expression, talking = false }: FigureProps) {
  return (
    <g>
      <g class="breathe">
        <path
          d="M96 150C84 190 86 222 98 238C108 228 112 216 114 200H206C208 216 212 228 222 238C234 222 236 190 224 150Z"
          fill="#a8702c"
        />
        <path d="M137 214H183L187 274H133Z" fill={SKIN.shade} />
        <path d="M44 440C48 348 76 298 132 270H188C244 298 272 348 276 440Z" fill="#fbf1da" />
        <path d="M132 270Q160 314 188 270Z" fill={SKIN.skin} />
        {/* The saffron cloak */}
        <path
          d="M132 268C78 294 42 350 40 440H150C146 372 158 322 196 282L188 268Q160 296 132 268Z"
          fill="#e89a2c"
        />
        <path d="M196 282C158 322 146 372 150 440H122C118 362 138 306 180 276Z" fill="#c4761a" />
        <path
          d="M66 440C68 392 80 350 104 320M94 440C94 400 102 366 122 338"
          fill="none"
          stroke="#f6c060"
          stroke-width="4"
          stroke-linecap="round"
        />
        <path d="M188 270C244 298 272 348 276 440H238C238 374 224 324 186 290Z" fill="#dccba4" />
        <g transform="translate(0 22)">
          <Head {...SKIN} />
          <path
            d="M98 142C90 94 116 58 160 58C204 58 230 94 222 142C218 126 210 116 200 110C190 120 178 116 170 106C160 118 144 118 136 106C128 118 116 118 110 112C104 120 100 130 98 142Z"
            fill="#c98a38"
          />
          <path
            d="M124 82C132 72 144 66 156 66M172 68C186 70 198 78 204 90"
            fill="none"
            stroke="#eab45c"
            stroke-width="3"
            stroke-linecap="round"
          />
          <path
            d="M104 106C120 78 200 78 216 106"
            fill="none"
            stroke="#6f8f4c"
            stroke-width="5"
            stroke-linecap="round"
          />
          {[
            [108, 98],
            [128, 86],
            [150, 80],
            [172, 80],
            [194, 87],
            [212, 99],
          ].map(([x = 0, y = 0]) => (
            <g key={x}>
              <circle cx={x} cy={y} r="8.500" fill="#d8596a" />
              <path
                d={`M${x - 4} ${y} q4 -6 8 0 q-4 6 -8 0`}
                fill="none"
                stroke="#ffc2c0"
                stroke-width="1.800"
              />
            </g>
          ))}
          <circle cx="127" cy="172" r="11" fill="#d9785a" opacity=".24" />
          <circle cx="193" cy="172" r="11" fill="#d9785a" opacity=".24" />
          <Face
            look={MAN[expression]}
            talking={talking}
            skin={SKIN.skin}
            line={SKIN.line}
            hair="#8a5a20"
            brow={5.5}
            iris="#7a5a2c"
          />
        </g>
      </g>
      {/* The torch: an ember, and smoke that never becomes a flame */}
      <path
        d="M262 440C268 400 266 366 258 338L286 330C300 364 304 404 300 440Z"
        fill={SKIN.skin}
      />
      <path d="M266 372L262 214H290L286 372Z" fill="#7a4a28" />
      <path d="M264 250H289M264 286H288M265 322H288" stroke="#c9a062" stroke-width="5" />
      <path d="M254 218L262 182H290L298 218C286 226 266 226 254 218Z" fill="#3a2418" />
      <path d="M262 186C268 176 284 176 290 186C284 194 268 194 262 186Z" fill="#c4481e" />
      <g fill="none" stroke-linecap="round" class="torchlight">
        <path
          d="M276 176C262 154 296 142 280 118C264 96 302 82 284 56C272 38 288 22 280 4"
          stroke="#cfc6ba"
          stroke-width="20"
          opacity=".42"
        />
        <path
          d="M268 172C250 146 278 132 262 104C250 82 274 64 260 38"
          stroke="#efe8dc"
          stroke-width="11"
          opacity=".4"
        />
        <path
          d="M286 172C302 150 290 130 302 108C314 84 298 68 308 44"
          stroke="#a89c90"
          stroke-width="12"
          opacity=".4"
        />
      </g>
      <Fist x={274} y={346} skin={SKIN.skin} line={SKIN.line} />
    </g>
  );
}

const WET = { skin: '#cfae92', shade: '#a98a72', line: '#8a6a52' };
const NAIAD = {
  ...MAN,
  neutral: { ...MAN.neutral, mouth: 'M150 189 Q160 194 170 189' },
  worried: { ...MAN.worried, mouth: 'M150 192 Q160 185 170 192' },
};

/** A Naïade, nymph of the springs: hair like running water, a crown of reeds. Bust, drawn in 320 by 440 */
export function Naiad({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path
        d="M96 150C64 220 74 300 58 372C92 396 116 380 124 350H196C204 380 228 396 262 372C246 300 256 220 224 150Z"
        fill="#2c5568"
      />
      <path d="M142 214H178L182 274H138Z" fill={WET.shade} />
      <path d="M52 440C56 352 86 300 138 274H182C234 300 264 352 268 440Z" fill="#7fb0bc" />
      <path d="M182 274C234 300 264 352 268 440H224C226 376 208 326 172 294Z" fill="#5a8c9c" />
      <path d="M134 272Q160 308 186 272" fill="none" stroke="#e8f2ee" stroke-width="6" />
      <path
        d="M96 372C108 396 104 420 112 440M150 352C156 384 150 412 154 440M196 366C190 396 198 420 194 440"
        fill="none"
        stroke="#d8ecec"
        stroke-width="3.500"
        stroke-linecap="round"
        opacity=".7"
      />
      <g transform="translate(0 22)">
        <Head {...WET} />
        <path
          d="M100 154C84 200 92 262 74 322M112 158C98 210 112 260 98 330M220 154C236 200 228 262 246 322M208 158C222 210 208 260 222 330"
          fill="none"
          stroke="#3d7288"
          stroke-width="13"
          stroke-linecap="round"
        />
        <path
          d="M97 156C86 96 116 52 160 52C204 52 234 96 223 156C218 124 198 100 168 90C156 112 118 116 97 156Z"
          fill="#3d7288"
        />
        <path
          d="M104 118C112 88 132 70 156 64M180 68C200 78 212 98 216 122M88 200C94 238 84 280 80 306M232 200C226 238 236 280 240 306"
          fill="none"
          stroke="#8cc0cc"
          stroke-width="3"
          stroke-linecap="round"
        />
        {/* Reeds */}
        <path
          d="M100 104C122 74 198 74 220 104"
          fill="none"
          stroke="#5f7a48"
          stroke-width="6"
          stroke-linecap="round"
        />
        <path
          d="M112 92L98 50M132 80L124 34M160 76V26M188 80L196 34M208 92L222 50"
          fill="none"
          stroke="#7f9a52"
          stroke-width="4.500"
          stroke-linecap="round"
        />
        <path
          d="M101 60L96 42M126 46L122 26M160 38V18M194 46L198 26M219 60L224 42"
          fill="none"
          stroke="#8a5a34"
          stroke-width="8.500"
          stroke-linecap="round"
        />
        <circle cx="127" cy="172" r="11" fill="#d9785a" opacity=".18" />
        <circle cx="193" cy="172" r="11" fill="#d9785a" opacity=".18" />
        <Face
          look={NAIAD[expression]}
          talking={talking}
          skin={WET.skin}
          line={WET.line}
          hair="#24485a"
          brow={5}
          iris="#3f7f8c"
          lips="#8a4a44"
        />
        <Lashes />
        {expression === 'worried' && (
          <path
            d="M132 156c-5 8 -5 14 0 14c5 0 5 -6 0 -14ZM190 158c-5 8 -5 14 0 14c5 0 5 -6 0 -14Z"
            fill="#e4f6fb"
          />
        )}
      </g>
    </g>
  );
}

/** A snake that slips away through the grass. Drawn in 320 by 120, whatever the expression */
export const GrassSnake = () => (
  <g>
    <path
      d="M10 84C40 50 70 50 96 78S150 106 176 76S226 46 256 62"
      fill="none"
      stroke="#2c2417"
      stroke-width="22"
      stroke-linecap="round"
    />
    <path
      d="M10 84C40 50 70 50 96 78S150 106 176 76S226 46 256 62"
      fill="none"
      stroke="#8a7a3c"
      stroke-width="16"
      stroke-linecap="round"
    />
    <path
      d="M10 84C40 50 70 50 96 78S150 106 176 76S226 46 256 62"
      fill="none"
      stroke="#3f3518"
      stroke-width="7"
      stroke-dasharray="9 11"
    />
    <path
      d="M248 48C266 42 288 50 292 62C288 76 264 80 248 74Z"
      fill="#8a7a3c"
      stroke="#2c2417"
      stroke-width="3"
    />
    <circle cx="272" cy="57" r="3.600" fill="#ffe08a" stroke="#2c2417" stroke-width="1.500" />
    <path
      d="M292 63H306M306 63l8 -5M306 63l8 5"
      fill="none"
      stroke="#d8452a"
      stroke-width="2.600"
      stroke-linecap="round"
    />
    {/* Blades of grass over it */}
    <path
      d="M24 104C28 80 22 66 14 52M52 108C54 80 62 64 74 50M118 112C116 88 122 70 134 58M150 112C152 90 146 74 138 62M206 106C206 82 214 66 226 54M232 108C230 90 224 76 214 66"
      fill="none"
      stroke="#8fae5c"
      stroke-width="5"
      stroke-linecap="round"
    />
  </g>
);
