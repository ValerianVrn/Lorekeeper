import { Grain, VaseBand, Waves } from './frame.tsx';

/** The deck off Naxos, one night, lit by a god. Drawn in 760 by 600, and wider for computers */
export function Naxos() {
  return (
    <g>
      <defs>
        <linearGradient id="naxos-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#140f26" />
          <stop offset="1" stop-color="#5a3560" />
        </linearGradient>
        <radialGradient id="naxos-light" gradientUnits="userSpaceOnUse" cx="400" cy="250" r="430">
          <stop offset="0" stop-color="#e2b3ff" stop-opacity=".5" />
          <stop offset=".5" stop-color="#a86bd6" stop-opacity=".18" />
          <stop offset="1" stop-color="#a86bd6" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="600" fill="url(#naxos-sky)" />
      <g fill="#f3e3f6">
        {[-420, -260, -130, -10, 90, 210, 300, 500, 610, 690, 830, 960, 1100].map((x, index) => (
          <circle key={x} cx={x} cy={70 + ((index * 53) % 130)} r={index % 3 ? 1.8 : 3} />
        ))}
      </g>
      {/* The island, close, with its pale shore */}
      <path
        d="M-600 356 V250 C-480 214 -380 226 -300 196 C-210 160 -120 170 -40 214 C40 180 120 188 200 236 C270 268 330 262 400 290 C480 318 560 330 660 340 L1500 350 V356 Z"
        fill="#120a1c"
      />
      <path
        d="M-600 356 V292 C-440 262 -300 280 -180 258 C-60 240 60 262 160 288 C260 312 360 320 470 334 L700 348 V356 Z"
        fill="#1f1230"
      />
      <path
        d="M-600 338 C-360 326 -120 330 120 334 C300 338 460 342 640 350 V358 H-600 Z"
        fill="#b79ab8"
        opacity=".55"
      />
      <path
        d="M-40 214 C40 180 120 188 200 236 C270 268 330 262 400 290 C480 318 560 330 660 340"
        fill="none"
        stroke="#d9a6ff"
        stroke-width="3"
        opacity=".5"
      />
      <rect x="-600" y="344" width="2100" height="150" fill="#1d1a36" />
      <Waves
        rows={[
          [358, 5, '#8c6ba3'],
          [382, 8, '#4c4070'],
          [416, 11, '#3a335c'],
          [452, 13, '#332c52'],
        ]}
      />
      <path
        d="M330 364 H470 M300 380 H440 M350 398 H520 M310 418 H470 M360 440 H500"
        stroke="#e2b3ff"
        stroke-width="4"
        stroke-linecap="round"
        opacity=".55"
      />
      <rect class="glow" x="-600" width="2100" height="600" fill="url(#naxos-light)" />
      <path d="M396 0 H422 L428 600 H390 Z" fill="#51302b" />
      <path d="M412 0 H422 L428 600 H412 Z" fill="#331b1c" />
      <path d="M404 30 L-240 420 M414 30 L1060 420" stroke="#6b5148" stroke-width="4" />
      {/* At rest: the black sail is rolled up on its yard */}
      <path d="M120 76 L700 60 L702 72 L122 88 Z" fill="#6b4336" />
      <path
        d="M140 84 C220 74 300 96 400 82 C500 70 600 92 684 70 C692 92 676 104 640 104 C560 116 500 100 410 112 C320 122 230 108 170 114 C142 114 132 100 140 84 Z"
        fill="#1a1016"
      />
      <path
        d="M176 82 V114 M250 84 V114 M330 88 V118 M490 78 V108 M566 80 V110 M640 76 V104"
        stroke="#a98a5e"
        stroke-width="5"
        stroke-linecap="round"
      />
      <path d="M-600 462 C-200 496 960 496 1500 462 V600 H-600 Z" fill="#4a2a28" />
      <path
        d="M-600 462 C-200 496 960 496 1500 462"
        fill="none"
        stroke="#9c6a5c"
        stroke-width="8"
      />
      <path
        d="M-600 514 C-200 538 960 538 1500 514 M-600 558 C-200 578 960 578 1500 558 M-90 486 L-150 600 M150 488 L126 600 M640 488 L676 600 M880 484 L950 600"
        fill="none"
        stroke="#2a1518"
        stroke-width="3"
      />
      <VaseBand id="naxos" />
      <Grain id="naxos" />
    </g>
  );
}
