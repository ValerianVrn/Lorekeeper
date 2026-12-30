import { Grain, VaseBand, Waves } from './frame.tsx';

const STARS = [
  [-520, 96],
  [-430, 150],
  [-320, 80],
  [-250, 170],
  [-140, 110],
  [-40, 70],
  [60, 140],
  [130, 84],
  [216, 176],
  [300, 74],
  [372, 130],
  [470, 88],
  [560, 160],
  [640, 74],
  [720, 126],
  [830, 82],
  [930, 160],
  [1040, 96],
  [1180, 140],
] as const;

/** The rocky shore of Sériphos at night: a fisherman's hut, his nets, and the old chest on the beach. Drawn in 760 by 600, and wider for computers */
export function Seriphos() {
  return (
    <g>
      <defs>
        <linearGradient id="seriphos-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0d1226" />
          <stop offset=".6" stop-color="#2f3a5c" />
          <stop offset="1" stop-color="#7a6a78" />
        </linearGradient>
        <linearGradient id="seriphos-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5c6a86" />
          <stop offset="1" stop-color="#141c30" />
        </linearGradient>
        <linearGradient id="seriphos-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8d7462" />
          <stop offset="1" stop-color="#33241f" />
        </linearGradient>
        <radialGradient id="seriphos-moon">
          <stop offset="0" stop-color="#fdf3d8" stop-opacity=".7" />
          <stop offset="1" stop-color="#fdf3d8" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="360" fill="url(#seriphos-sky)" />
      <g fill="#f3e3c4">
        {STARS.map(([x, y], index) => (
          <circle key={x} cx={x} cy={y} r={index % 3 ? 1.8 : 3} />
        ))}
      </g>
      <circle cx="330" cy="150" r="170" fill="url(#seriphos-moon)" />
      <circle cx="330" cy="150" r="38" fill="#fdf3d8" />
      <rect x="-600" y="318" width="2100" height="170" fill="url(#seriphos-sea)" />
      <Waves
        rows={[
          [330, 4, '#c9cfd8'],
          [354, 7, '#76839c'],
          [384, 10, '#4a5674'],
          [416, 12, '#3a4664'],
        ]}
      />
      <path
        d="M296 326 H364 M284 342 H380 M302 358 H352 M290 376 H372"
        stroke="#fdf3d8"
        stroke-width="5"
        stroke-linecap="round"
        opacity=".75"
      />
      {/* Bare rocks on both sides, a few lights in the town above */}
      <path
        d="M-600 440 V200 C-480 176 -420 214 -340 190 C-260 160 -210 214 -140 230 C-90 250 -70 300 -10 316 C40 330 60 380 90 420 V460 H-600 Z"
        fill="#2a2630"
      />
      <path
        d="M-600 200 C-480 176 -420 214 -340 190 C-260 160 -210 214 -140 230 C-90 250 -70 300 -10 316 C40 330 60 380 90 420"
        fill="none"
        stroke="#8d8494"
        stroke-width="4"
      />
      <path
        d="M-300 192 V168 H-262 V178 H-232 V160 H-190 V206 Z M-440 206 V186 H-396 V206 Z"
        fill="#4a4048"
      />
      <path
        d="M-254 190 h8 v10 h-8 Z M-216 176 h8 v10 h-8 Z M-424 192 h8 v9 h-8 Z M-286 180 h8 v9 h-8 Z"
        fill="#ffc46a"
      />
      <path
        d="M1500 460 V230 C1360 190 1240 250 1120 220 C1010 200 930 262 850 282 C770 300 720 340 660 372 C610 392 590 420 560 446 V470 H1500 Z"
        fill="#2a2630"
      />
      <path
        d="M1500 230 C1360 190 1240 250 1120 220 C1010 200 930 262 850 282 C770 300 720 340 660 372 C610 392 590 420 560 446"
        fill="none"
        stroke="#8d8494"
        stroke-width="4"
      />
      <path
        d="M-600 600 V446 C-420 430 -240 456 -40 440 C140 428 280 470 420 462 C560 454 700 436 860 444 C1080 452 1300 434 1500 446 V600 Z"
        fill="url(#seriphos-sand)"
      />
      <path
        d="M-600 446 C-420 430 -240 456 -40 440 C140 428 280 470 420 462 C560 454 700 436 860 444 C1080 452 1300 434 1500 446"
        fill="none"
        stroke="#e6e0cc"
        stroke-width="6"
      />
      {/* The hut of Dictys, a lamp in its door */}
      <path d="M560 450 V352 H704 V450 Z" fill="#54423a" />
      <path d="M540 358 L632 296 L724 358 Z" fill="#6d5a44" />
      <path
        d="M552 350 L632 298 L712 350 M578 340 h108 M600 324 h64"
        stroke="#3a2c24"
        stroke-width="4"
        fill="none"
      />
      <path d="M612 450 V382 H654 V450 Z" fill="#ffb45e" />
      <path d="M612 450 V382 H654 V450" fill="none" stroke="#2f221c" stroke-width="6" />
      {/* Nets drying on poles */}
      <path
        d="M452 470 V368 M548 466 V372"
        stroke="#6d4a30"
        stroke-width="8"
        stroke-linecap="round"
      />
      <path
        d="M452 376 C478 404 522 404 548 380 V436 C520 452 480 454 452 440 Z"
        fill="none"
        stroke="#c9b48a"
        stroke-width="3"
      />
      <path
        d="M466 388 V446 M484 396 V450 M502 398 V450 M520 396 V448 M536 388 V442 M452 398 C478 422 522 422 548 400 M452 418 C478 440 522 440 548 420"
        fill="none"
        stroke="#c9b48a"
        stroke-width="2"
      />
      {/* The chest that brought them, half in the sand */}
      <g transform="translate(300 500) rotate(-7)">
        <path d="M-78 -8 C-78 -46 78 -46 78 -8 V46 H-78 Z" fill="#7a4a2a" />
        <path d="M-78 -8 C-78 -46 78 -46 78 -8 Z" fill="#96602f" />
        <path d="M-78 -8 H78 M-46 -34 V46 M46 -34 V46" stroke="#d9a441" stroke-width="7" />
        <path d="M-12 -14 H12 V10 H-12 Z" fill="#d9a441" />
        <circle cy="-3" r="4" fill="#3a1f10" />
        <path
          d="M-104 38 C-60 22 -20 40 20 32 C60 26 90 34 112 44 C70 66 -60 64 -104 38 Z"
          fill="#6d574a"
        />
      </g>
      <path
        d="M120 540 q10 -8 20 0 M470 540 q12 -9 24 0 M40 510 q9 -7 18 0 M600 520 q12 -9 24 0"
        fill="none"
        stroke="#c9b9a4"
        stroke-width="4"
        stroke-linecap="round"
      />
      <VaseBand id="seriphos" />
      <Grain id="seriphos" />
    </g>
  );
}
