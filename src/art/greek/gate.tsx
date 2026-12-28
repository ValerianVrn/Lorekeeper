import { Grain, VaseBand, Waves } from './frame.tsx';
import { Ship } from './ship.tsx';

const STARS = [
  [-420, 90],
  [-300, 140],
  [-210, 74],
  [-90, 120],
  [-20, 66],
  [60, 150],
  [150, 84],
  [240, 126],
  [330, 70],
  [420, 112],
  [520, 78],
  [610, 148],
  [700, 90],
  [820, 130],
  [930, 70],
  [1080, 118],
] as const;

/** Outside the Labyrinth at night: its gate on the left, the Cretan ships below. Drawn in 760 by 600, and wider for computers */
export function Gate() {
  return (
    <g>
      <defs>
        <linearGradient id="gate-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0c0f1f" />
          <stop offset="1" stop-color="#3b2836" />
        </linearGradient>
        <linearGradient id="gate-stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#5a2a1a" />
          <stop offset="1" stop-color="#8f4a2b" />
        </linearGradient>
        <radialGradient id="gate-fire">
          <stop offset="0" stop-color="#ffb45e" stop-opacity=".6" />
          <stop offset=".5" stop-color="#ff8a3d" stop-opacity=".18" />
          <stop offset="1" stop-color="#ff8a3d" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="600" fill="url(#gate-sky)" />
      <g fill="#f3e3c4">
        {STARS.map(([x, y], index) => (
          <circle key={x} cx={x} cy={y} r={index % 3 ? 1.8 : 3} />
        ))}
      </g>
      <circle cx="560" cy="126" r="34" fill="#f1dfb8" />
      <circle cx="546" cy="118" r="31" fill="#191a2c" />
      <rect x="-600" y="306" width="2100" height="130" fill="#1a2134" />
      <Waves
        rows={[
          [322, 5, '#5c5a6c'],
          [346, 8, '#343c54'],
          [378, 11, '#2b334a'],
        ]}
      />
      <path
        d="M530 316 H596 M518 330 H606 M540 344 H584"
        stroke="#f1dfb8"
        stroke-width="4"
        stroke-linecap="round"
        opacity=".7"
      />
      <g transform="translate(395 350) scale(.42)">
        <Ship sail="#4c2c2c" hull="#120b0d" edge="#a5643f" />
      </g>
      <g transform="translate(610 372) scale(.56)">
        <Ship sail="#5a3030" hull="#120b0d" edge="#b06a42" />
      </g>
      <g transform="translate(-250 356) scale(.48)">
        <Ship sail="#4c2c2c" hull="#120b0d" edge="#a5643f" />
      </g>
      <g transform="translate(960 362) scale(.5)">
        <Ship sail="#4c2c2c" hull="#120b0d" edge="#a5643f" />
      </g>
      <path
        d="M-600 600 V446 C-300 424 -40 430 180 420 C420 408 560 440 720 430 C980 416 1240 436 1500 424 V600 Z"
        fill="#33180f"
      />
      <path
        d="M-600 446 C-300 424 -40 430 180 420 C420 408 560 440 720 430 C980 416 1240 436 1500 424"
        fill="none"
        stroke="#a5562f"
        stroke-width="4"
      />
      <path
        d="M230 470 L470 452 L640 500 L360 530 Z M-120 520 L160 506 L250 566 L-60 590 Z M660 540 L880 516 L1010 566 L760 600 Z"
        fill="none"
        stroke="#5e2d1b"
        stroke-width="3"
      />
      {/* The gate: large stones, a lintel, the thread still tied to it */}
      <path d="M-600 600 V96 H8 V130 H192 V96 H236 V560 L222 600 Z" fill="url(#gate-stone)" />
      <path
        d="M-600 190 H-34 M-600 282 H-34 M-600 374 H-34 M-600 466 H-34 M-480 96 V190 M-340 96 V190 M-190 96 V190 M-410 190 V282 M-260 190 V282 M-110 190 V282 M-480 282 V374 M-330 282 V374 M-170 282 V374 M-400 374 V466 M-240 374 V466 M-100 374 V466 M-470 466 V600 M-310 466 V600 M-160 466 V600 M192 240 H236 M192 340 H236 M192 440 H236"
        fill="none"
        stroke="#33160d"
        stroke-width="4"
      />
      <path d="M-46 152 H214 L200 196 H-32 Z" fill="#dd8d57" />
      <path
        d="M-24 162 h16 v16 h-16 Z M16 162 h16 v16 h-16 Z M56 162 h16 v16 h-16 Z M96 162 h16 v16 h-16 Z M136 162 h16 v16 h-16 Z M176 162 h16 v16 h-16 Z"
        fill="#2a120b"
      />
      <path d="M-16 196 H184 L192 600 H-24 Z" fill="#070403" />
      <path d="M-16 196 L-24 600 M184 196 L192 600" stroke="#dd8d57" stroke-width="7" />
      <path
        d="M184 420 C150 452 172 500 128 524 C92 544 96 578 84 600 M184 414 h12 M184 424 h12"
        fill="none"
        stroke="#ffe3b0"
        stroke-width="3.5"
        stroke-linecap="round"
      />
      <g transform="translate(262 300)">
        <circle class="torchlight" r="230" fill="url(#gate-fire)" />
        <path d="M-7 0 H7 L4 86 H-4 Z" fill="#6a3b24" />
        <g class="flame">
          <path
            d="M0 4 C-20 -8 -18 -30 -4 -58 C4 -40 24 -22 16 -6 C12 2 6 4 0 4 Z"
            fill="#ff9a3d"
          />
          <path d="M0 2 C-10 -6 -8 -18 0 -34 C4 -22 12 -14 8 -4 C6 0 4 2 0 2 Z" fill="#ffe3a0" />
        </g>
      </g>
      <VaseBand id="gate" />
      <Grain id="gate" />
    </g>
  );
}
