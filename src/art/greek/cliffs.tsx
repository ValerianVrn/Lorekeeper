import { Grain, VaseBand, Waves } from './frame.tsx';

/** The rocks of Sciron: a ledge over the sea, a basin, and the turtle that waits below. Drawn in 760 by 600, and wider for computers */
export function Cliffs() {
  return (
    <g>
      <defs>
        <linearGradient id="cliffs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5a3440" />
          <stop offset=".6" stop-color="#c9764f" />
          <stop offset="1" stop-color="#f3c18a" />
        </linearGradient>
        <linearGradient id="cliffs-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7f8a86" />
          <stop offset=".4" stop-color="#2f525c" />
          <stop offset="1" stop-color="#142a33" />
        </linearGradient>
        <linearGradient id="cliffs-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#5d2c1d" />
          <stop offset="1" stop-color="#c47a4e" />
        </linearGradient>
        <linearGradient id="cliffs-ledge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d8935c" />
          <stop offset="1" stop-color="#5b2a1a" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="300" fill="url(#cliffs-sky)" />
      <path
        d="M250 116 h130 M300 134 h170 M520 96 h160 M560 114 h80 M820 120 h220 M900 140 h120"
        stroke="#f8d6a8"
        stroke-width="6"
        stroke-linecap="round"
        opacity=".45"
      />
      <path
        d="M560 270 C680 226 800 214 900 246 C1060 204 1280 220 1500 262 V290 H560 Z"
        fill="#8b4c44"
        opacity=".7"
      />
      <rect x="-600" y="276" width="2100" height="324" fill="url(#cliffs-sea)" />
      <Waves
        rows={[
          [290, 4, '#e6cfa8'],
          [312, 6, '#8a9a94'],
          [342, 9, '#55787c'],
          [380, 12, '#3d6570'],
          [426, 15, '#305763'],
        ]}
      />
      <g fill="none" stroke="#f3e3c6" stroke-width="4" stroke-linecap="round">
        <path d="M300 178 q10 -12 20 0 q10 -12 20 0 M360 150 q8 -9 16 0 q8 -9 16 0 M470 196 q9 -11 18 0 q9 -11 18 0 M880 190 q10 -12 20 0 q10 -12 20 0" />
      </g>
      {/* The turtle */}
      <g transform="translate(454 392)">
        <path d="M-74 10 C-66 -30 -24 -46 10 -40 C46 -34 66 -12 70 12 Z" fill="#5a6b3e" />
        <path
          d="M-50 4 L-34 -26 L-4 -14 L-14 8 Z M4 -14 L30 -30 L50 -4 L18 8 Z M-22 -34 L18 -36 L2 -18 Z"
          fill="#8a9a56"
        />
        <path d="M66 0 C80 -22 104 -20 108 -4 C110 10 90 16 70 12 Z" fill="#76854b" />
        <circle cx="96" cy="-6" r="3.500" fill="#140a06" />
        <path
          d="M-96 16 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0"
          fill="none"
          stroke="#d9e2cf"
          stroke-width="4"
          stroke-linecap="round"
        />
      </g>
      {/* The wall of rock on the left, the narrow road at its foot */}
      <path
        d="M-600 600 V36 H172 C150 84 196 118 176 168 C158 214 206 246 196 300 C190 340 214 372 220 420 L240 600 Z"
        fill="url(#cliffs-wall)"
      />
      <path
        d="M172 36 C150 84 196 118 176 168 C158 214 206 246 196 300 C190 340 214 372 220 420"
        fill="none"
        stroke="#f5c896"
        stroke-width="5"
      />
      <path
        d="M96 60 C70 120 120 168 90 230 C70 280 110 320 104 384 M0 50 C-30 130 24 190 -10 260 C-30 310 10 350 0 400 M-130 60 C-160 160 -100 220 -140 320 M-290 60 C-320 180 -250 240 -300 380 M-450 70 C-480 190 -420 260 -460 390 M90 230 L150 200 M-10 260 L60 240 M-140 320 L-60 290"
        fill="none"
        stroke="#4a2116"
        stroke-width="4"
        stroke-linecap="round"
        opacity=".7"
      />
      <path
        d="M-600 600 V446 C-360 430 -120 442 60 426 C200 416 300 430 380 448 C450 464 470 490 452 510 C430 530 470 556 440 600 Z"
        fill="url(#cliffs-ledge)"
      />
      <path
        d="M-600 446 C-360 430 -120 442 60 426 C200 416 300 430 380 448 C450 464 470 490 452 510"
        fill="none"
        stroke="#fbd9a6"
        stroke-width="5"
      />
      <path
        d="M452 510 C430 530 470 556 440 600 M400 520 C386 548 410 570 396 600 M330 540 L300 600 M150 500 l60 -8 M-20 520 l90 -12 M230 470 l50 6"
        fill="none"
        stroke="#4a2116"
        stroke-width="4"
        stroke-linecap="round"
      />
      {/* His seat, and the basin; the stone around it is wet */}
      <ellipse cx="322" cy="486" rx="92" ry="16" fill="#8b4a2c" />
      <path
        d="M262 484 q30 -8 60 0 t54 0"
        fill="none"
        stroke="#f3cd9a"
        stroke-width="3"
        opacity=".7"
      />
      <path d="M268 448 H380 C378 478 354 488 324 488 C294 488 270 478 268 448 Z" fill="#c4683a" />
      <path d="M348 448 H380 C378 478 354 488 324 488 C342 478 350 466 348 448 Z" fill="#8f4322" />
      <ellipse cx="324" cy="448" rx="56" ry="10" fill="#7fa9b8" />
      <path
        d="M290 447 q14 -5 30 0 M326 451 q14 -5 28 0"
        fill="none"
        stroke="#d6ecf0"
        stroke-width="2.600"
        stroke-linecap="round"
      />
      <path
        d="M278 464 q7 -9 14 0 t14 0 t14 0 t14 0 t14 0 t14 0"
        fill="none"
        stroke="#3b1a10"
        stroke-width="3"
      />
      <path
        d="M700 600 C706 560 730 548 752 520 C780 548 800 560 806 600 Z M900 600 C910 540 950 520 980 470 C1020 520 1050 552 1060 600 Z M1240 600 C1260 540 1300 510 1340 500 C1380 530 1400 560 1410 600 Z"
        fill="#5b2a1a"
      />
      <path
        d="M690 600 q20 -16 40 0 t40 0 t40 0 M890 600 q26 -20 52 0 t52 0 t52 0 t40 0"
        fill="none"
        stroke="#e6e0cc"
        stroke-width="5"
      />
      <VaseBand id="cliffs" />
      <Grain id="cliffs" />
    </g>
  );
}
