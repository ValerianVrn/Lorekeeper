import { Grain, VaseBand } from './frame.tsx';

/** Red columns, wider at the top, as in the palace of Cnossos */
const COLUMNS = [-470, -290, -110, 70, 250, 430, 610, 790, 970, 1150];
const HEADS = Array.from({ length: 74 }, (_, index) => ({
  x: -590 + index * 28.4,
  y: 262 + ((index * 37) % 11),
  row: index % 2,
}));

/** The court of the palace of Cnossos on the day of the games. Drawn in 760 by 600, and wider for computers */
export function Games() {
  return (
    <g>
      <defs>
        <linearGradient id="games-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#c9623a" />
          <stop offset="1" stop-color="#f7cf93" />
        </linearGradient>
        <linearGradient id="games-column" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#c8452c" />
          <stop offset=".45" stop-color="#a93322" />
          <stop offset="1" stop-color="#5e170f" />
        </linearGradient>
        <linearGradient id="games-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e3a767" />
          <stop offset="1" stop-color="#9a5a30" />
        </linearGradient>
        <radialGradient id="games-light" gradientUnits="userSpaceOnUse" cx="330" cy="430" r="520">
          <stop offset="0" stop-color="#ffe2a6" stop-opacity=".5" />
          <stop offset="1" stop-color="#ffe2a6" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="420" fill="url(#games-sky)" />
      <path
        d="M-600 190 C-460 120 -330 150 -220 176 C-90 92 60 60 170 130 C280 78 420 96 520 160 C680 100 860 110 980 168 C1180 110 1340 130 1500 180 V300 H-600 Z"
        fill="#c4744a"
        opacity=".75"
      />
      {/* The gallery, with the horns of consecration on its roof */}
      <rect x="-600" y="152" width="2100" height="220" fill="#3a1710" />
      <path d="M-600 152 H1500 V174 H-600 Z" fill="#efd9ab" />
      <path d="M-600 174 H1500 V190 H-600 Z" fill="#2f4b7c" />
      <path
        d={Array.from(
          { length: 60 },
          (_, index) => `M${-582 + index * 35} 182 a5 5 0 1 0 .1 0`,
        ).join('')}
        fill="#efd9ab"
      />
      {[-380, -200, -20, 160, 340, 520, 700, 880, 1060].map((x) => (
        <path
          key={x}
          d={`M${x - 26} 152 C${x - 32} 134 ${x - 30} 118 ${x - 22} 106 C${x - 16} 124 ${x - 8} 132 ${x} 132 C${x + 8} 132 ${x + 16} 124 ${x + 22} 106 C${x + 30} 118 ${x + 32} 134 ${x + 26} 152 Z`}
          fill="#efd9ab"
        />
      ))}
      {HEADS.map(({ x, y, row }) => (
        <g key={x} fill={row ? '#7a3a24' : '#93492c'}>
          <circle cx={x} cy={y} r="11" />
          <path
            d={`M${x - 19} ${y + 46} C${x - 18} ${y + 22} ${x - 10} ${y + 14} ${x} ${y + 14} C${x + 10} ${y + 14} ${x + 18} ${y + 22} ${x + 19} ${y + 46} Z`}
          />
        </g>
      ))}
      {COLUMNS.map((x) => (
        <g key={x}>
          <path
            d={`M${x - 20} 206 H${x + 20} L${x + 14} 372 H${x - 14} Z`}
            fill="url(#games-column)"
          />
          <path d={`M${x - 28} 190 H${x + 28} V198 H${x - 28} Z`} fill="#1d0d0a" />
          <ellipse cx={x} cy="203" rx="25" ry="8" fill="#1d0d0a" />
          <path d={`M${x - 20} 214 H${x + 20}`} stroke="#efd9ab" stroke-width="3" />
        </g>
      ))}
      <path d="M-600 316 H1500 V372 H-600 Z" fill="#d78c52" />
      <path d="M-600 316 H1500" stroke="#f4d39a" stroke-width="5" />
      <path
        d={Array.from({ length: 36 }, (_, index) => {
          const x = -590 + index * 58;
          return `M${x} 360 V330 H${x + 38} V352 H${x + 14} V341 H${x + 26}`;
        }).join('')}
        fill="none"
        stroke="#7a3a1e"
        stroke-width="3.5"
      />
      <rect x="-600" y="372" width="2100" height="228" fill="url(#games-sand)" />
      <path d="M-600 372 H1500 V386 H-600 Z" fill="#6d3a1f" opacity=".55" />
      <ellipse
        cx="345"
        cy="520"
        rx="420"
        ry="78"
        fill="none"
        stroke="#f3cd90"
        stroke-width="7"
        opacity=".8"
      />
      <path
        d="M-80 440 q20 -6 40 0 M640 436 q24 -7 48 0 M160 450 q18 -5 36 0 M470 580 q24 -7 48 0 M20 574 q18 -5 36 0"
        fill="none"
        stroke="#7d4524"
        stroke-width="3"
        stroke-linecap="round"
        opacity=".6"
      />
      <rect x="-600" width="2100" height="600" fill="url(#games-light)" />
      <VaseBand id="games" />
      <Grain id="games" />
    </g>
  );
}
