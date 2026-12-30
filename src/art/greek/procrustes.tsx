import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, Fist, Head, MAN, Rage } from './face.tsx';

const SKIN = { skin: '#d3a47c', shade: '#ab7c57', line: '#87593a' };
/** The smile of a host, too wide */
const LOOKS: Record<Expression, Look> = {
  ...MAN,
  neutral: {
    ...MAN.neutral,
    browL: 'M120 112 Q136 102 152 112',
    browR: 'M168 112 Q184 102 200 112',
    mouth: 'M140 182 Q160 204 180 182',
    eye: 8,
  },
  determined: { ...MAN.determined, mouth: 'M142 186 Q160 196 178 186' },
};

/** The host with two beds: thin, carefully combed, his hammer in hand. Bust, drawn in 320 by 440 */
export function Procrustes({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <Rage />
      <path d="M140 210 H180 L184 280 H136 Z" fill="#9f714c" />
      <path d="M52 440 C56 346 84 300 136 272 H184 C236 300 264 346 268 440 Z" fill="#5a2f4a" />
      <path d="M184 272 C236 300 264 346 268 440 H220 C222 378 206 326 172 294 Z" fill="#412036" />
      <path
        d="M134 270 L160 348 L186 270"
        fill="none"
        stroke="#d9a441"
        stroke-width="8"
        stroke-linejoin="round"
      />
      <path d="M138 276 L160 342 L182 276 Z" fill="#e8d8b4" />
      <path
        d="M104 340 C102 376 104 410 108 440 M212 340 C216 376 216 410 214 440"
        fill="none"
        stroke="#351829"
        stroke-width="3"
        stroke-linecap="round"
      />
      {/* A cord with knots, to measure his guests */}
      <path
        d="M78 330 C112 352 208 352 242 330"
        fill="none"
        stroke="#d8c08a"
        stroke-width="6"
        stroke-linecap="round"
      />
      <g fill="#a98d57">
        {[98, 122, 146, 174, 198, 222].map((x) => (
          <circle key={x} cx={x} cy={345 - Math.abs(160 - x) / 9} r="5" />
        ))}
      </g>
      <g transform="translate(0 22)">
        <path
          d="M98 134 C90 86 116 48 160 46 C204 48 230 86 222 134 C228 160 226 182 218 196 L212 150 H108 L102 196 C94 182 92 160 98 134 Z"
          fill="#4b443d"
        />
        <Head {...SKIN} />
        <path
          d="M100 128 C96 82 122 50 160 50 C198 50 224 82 220 128 C214 104 204 84 184 74 C168 80 152 80 136 74 C116 84 106 104 100 128 Z"
          fill="#5d554c"
        />
        <path
          d="M112 100 C118 82 130 70 144 64 M126 88 C132 76 142 68 152 64 M208 100 C202 82 190 70 176 64 M194 88 C188 76 178 68 168 64"
          fill="none"
          stroke="#9b9186"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <path
          d="M130 98 Q160 90 190 98"
          fill="none"
          stroke="#ab7c57"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <path d="M144 202 C150 210 170 210 176 202 L168 244 L160 262 L152 244 Z" fill="#5d554c" />
        <path
          d="M157 214 L160 248 M165 214 L163 236"
          stroke="#9b9186"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <Face
          look={LOOKS[expression]}
          talking={talking}
          skin={SKIN.skin}
          line={SKIN.line}
          hair="#3f3932"
          brow={4.5}
          iris="#7a6a3a"
          lips="#7a3324"
        />
        <path
          d="M136 178 C144 170 154 172 160 176 C166 172 176 170 184 178 C176 180 168 180 160 178 C152 180 144 180 136 178 Z"
          fill="#4b443d"
        />
        <path
          d="M118 160 Q126 166 134 162 M202 160 Q194 166 186 162 M130 184 q-4 8 0 14 M190 184 q4 8 0 14"
          fill="none"
          stroke="#ab7c57"
          stroke-width="2.4"
          stroke-linecap="round"
        />
      </g>
      <g>
        <path d="M46 440 L56 292 H70 L66 440 Z" fill="#7d4c29" />
        <path
          d="M12 246 H92 C102 246 106 256 106 268 C106 282 102 292 92 292 H12 C4 280 4 258 12 246 Z"
          fill="#6a6f76"
        />
        <path d="M8 272 H106 C106 284 102 292 92 292 H12 C9 286 8 280 8 272 Z" fill="#474b51" />
        <path d="M50 242 H76 V296 H50 Z" fill="#8f5a2c" />
        <path d="M18 254 H44" stroke="#a9afb6" stroke-width="4" stroke-linecap="round" />
        <Fist x={60} y={372} skin={SKIN.skin} line={SKIN.line} />
      </g>
    </g>
  );
}
