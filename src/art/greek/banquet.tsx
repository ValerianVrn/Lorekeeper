import { Grain, VaseBand } from './frame.tsx';

const COLUMNS = [-430, -150, 130, 530, 810, 1090, 1370];
const DANCERS = Array.from({ length: 24 }, (_, index) => -580 + index * 88);

/** The hall of Égée in the evening: painted walls, a round hearth, a table laid. Drawn in 760 by 600, and wider for computers */
export function Banquet() {
  return (
    <g>
      <defs>
        <linearGradient id="banquet-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3a1610" />
          <stop offset="1" stop-color="#9a4a2c" />
        </linearGradient>
        <linearGradient id="banquet-column" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#c05a38" />
          <stop offset=".45" stop-color="#96371f" />
          <stop offset="1" stop-color="#4a150d" />
        </linearGradient>
        <radialGradient id="banquet-light">
          <stop offset="0" stop-color="#ffcf7a" stop-opacity=".7" />
          <stop offset=".5" stop-color="#ff9a45" stop-opacity=".2" />
          <stop offset="1" stop-color="#ff9a45" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="banquet-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#a5603a" />
          <stop offset="1" stop-color="#3b1a10" />
        </linearGradient>
        <linearGradient id="banquet-table" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#a9703a" />
          <stop offset="1" stop-color="#54301a" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="440" fill="url(#banquet-wall)" />
      {/* Painted band: a hunt of deer between two lines */}
      <path d="M-600 196 H1500 V270 H-600 Z" fill="#e8c48c" />
      <path d="M-600 190 H1500 V200 H-600 Z M-600 266 H1500 V276 H-600 Z" fill="#2f4b7c" />
      <g fill="#7a2f1c">
        {DANCERS.map((x) => (
          <path
            key={x}
            d={`M${x} 252 l6 -20 c8 -8 26 -8 36 -4 l10 -14 l-4 -8 l8 4 l4 -6 l0 10 l10 6 l-12 4 l-8 14 l4 16 h-5 l-6 -12 l-24 0 l-10 14 h-5 l4 -14 Z`}
          />
        ))}
      </g>
      <path d="M-600 330 H1500 V440 H-600 Z" fill="#5a2217" />
      <path d="M-600 330 H1500" stroke="#d98a52" stroke-width="4" />
      <path
        d={Array.from({ length: 30 }, (_, index) => {
          const x = -590 + index * 70;
          return `M${x} 424 q30 -70 60 0`;
        }).join('')}
        fill="none"
        stroke="#8f4326"
        stroke-width="5"
      />
      {/* The king's seat, between the columns */}
      <path d="M282 432 V252 C282 226 378 226 378 252 V432 Z" fill="#6a2d1c" />
      <path d="M294 432 V258 C294 240 366 240 366 258 V432 Z" fill="#2f4b7c" />
      <path d="M282 252 C282 226 378 226 378 252" fill="none" stroke="#d9a441" stroke-width="7" />
      <path
        d="M306 300 l12 -14 l12 14 l12 -14 l12 14 M306 330 l12 -14 l12 14 l12 -14 l12 14"
        fill="none"
        stroke="#d9a441"
        stroke-width="4"
      />
      <path d="M-600 36 H1500 V92 H-600 Z" fill="#2a0f0a" />
      <path
        d={Array.from({ length: 38 }, (_, index) => {
          const x = -590 + index * 56;
          return `M${x} 64 a10 10 0 1 0 .1 0`;
        }).join('')}
        fill="#d98a52"
      />
      <path d="M-600 92 H1500" stroke="#d9a441" stroke-width="5" />
      {COLUMNS.map((x) => (
        <g key={x}>
          <path
            d={`M${x - 26} 118 H${x + 26} L${x + 20} 446 H${x - 20} Z`}
            fill="url(#banquet-column)"
          />
          <path d={`M${x - 40} 92 H${x + 40} V104 H${x - 40} Z`} fill="#170806" />
          <ellipse cx={x} cy="112" rx="34" ry="11" fill="#170806" />
          <path d={`M${x - 26} 130 H${x + 26}`} stroke="#d9a441" stroke-width="4" />
          <path d={`M${x - 28} 440 H${x + 28} V454 H${x - 28} Z`} fill="#170806" />
        </g>
      ))}
      <rect x="-600" y="440" width="2100" height="160" fill="url(#banquet-floor)" />
      <path
        d="M-600 480 H1500 M-600 536 H1500 M-420 440 L-560 600 M-200 440 L-280 600 M20 440 L-20 600 M640 440 L700 600 M860 440 L960 600 M1080 440 L1240 600"
        fill="none"
        stroke="#4a2114"
        stroke-width="3"
        opacity=".7"
      />
      {/* Lamps on tall feet */}
      {[232, 428, -290, 960].map((x) => (
        <g key={x} transform={`translate(${x} 250)`}>
          <circle class="torchlight" r="190" fill="url(#banquet-light)" />
          <path d="M-5 14 H5 L4 220 H-4 Z M-26 220 H26 L20 232 H-20 Z" fill="#3b1a10" />
          <path d="M-28 0 H28 C26 16 12 22 0 22 C-12 22 -26 16 -28 0 Z" fill="#d9a441" />
          <g class="flame">
            <path
              d="M0 4 C-18 -6 -14 -26 -2 -48 C4 -32 20 -20 14 -4 C10 4 6 4 0 4 Z"
              fill="#ff9a3d"
            />
            <path d="M0 2 C-9 -6 -7 -16 0 -28 C4 -18 11 -12 7 -3 C5 1 3 2 0 2 Z" fill="#ffe3a0" />
          </g>
        </g>
      ))}
      {/* The table: roast meat, bread, figs, cups */}
      <path d="M150 494 H520 V516 H150 Z" fill="url(#banquet-table)" />
      <path d="M150 494 H520" stroke="#e8b878" stroke-width="4" />
      <path d="M176 516 H196 L190 600 H178 Z M474 516 H494 L492 600 H480 Z" fill="#54301a" />
      <path d="M250 494 C246 458 288 444 330 452 C366 444 394 466 390 494 Z" fill="#8a3f22" />
      <path
        d="M262 484 C266 464 296 456 324 462"
        fill="none"
        stroke="#d98a52"
        stroke-width="6"
        stroke-linecap="round"
      />
      <path
        d="M384 468 l26 -14 M404 448 a7 7 0 1 1 8 8"
        fill="none"
        stroke="#efe3c8"
        stroke-width="8"
        stroke-linecap="round"
      />
      <path d="M236 494 H404 L396 502 H244 Z" fill="#d9a441" />
      <path d="M176 494 c-4 -20 44 -22 44 0 Z" fill="#d9a05e" />
      <path
        d="M186 484 l8 -5 M200 483 l8 -4"
        stroke="#8a5a2b"
        stroke-width="3"
        stroke-linecap="round"
      />
      <g fill="#6a3352">
        <circle cx="436" cy="486" r="8" />
        <circle cx="452" cy="486" r="8" />
        <circle cx="444" cy="474" r="8" />
      </g>
      <path
        d="M474 466 H504 C504 480 498 486 492 487 V494 H486 V487 C480 486 474 480 474 466 Z"
        fill="#c4683a"
      />
      <VaseBand id="banquet" />
      <Grain id="banquet" />
    </g>
  );
}
