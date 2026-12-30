import { Grain, VaseBand } from './frame.tsx';
import { Cypress, Olive } from './trees.tsx';

const EARS = Array.from({ length: 120 }, (_, index) => ({
  x: -590 + index * 17.6,
  y: 366 + ((index * 29) % 17),
  lean: ((index * 13) % 9) - 4,
}));
const CROWD = [
  40, 78, 118, 158, 200, 420, 460, 502, 540, 580, 622, -20, -64, 670, 716, -110, 764, 812, -160,
];

/** Éleusis at sunset: ripe wheat, a threshing floor where people gather to watch. Drawn in 760 by 600, and wider for computers */
export function Eleusis() {
  return (
    <g>
      <defs>
        <linearGradient id="eleusis-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5b2230" />
          <stop offset=".5" stop-color="#c9583a" />
          <stop offset="1" stop-color="#fbc07a" />
        </linearGradient>
        <radialGradient id="eleusis-sun">
          <stop offset="0" stop-color="#fff0c8" />
          <stop offset=".3" stop-color="#ffcf86" stop-opacity=".8" />
          <stop offset="1" stop-color="#ff9a55" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="eleusis-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e8a94e" />
          <stop offset="1" stop-color="#8d4f24" />
        </linearGradient>
        <linearGradient id="eleusis-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e9b67c" />
          <stop offset="1" stop-color="#96552f" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="400" fill="url(#eleusis-sky)" />
      <circle cx="310" cy="276" r="250" fill="url(#eleusis-sun)" />
      <circle cx="310" cy="282" r="52" fill="#fff0c8" />
      <path
        d="M-120 120 H60 M10 140 H150 M430 104 H640 M520 124 H720 M900 130 H1150 M-420 110 H-260"
        stroke="#ffc99a"
        stroke-width="6"
        stroke-linecap="round"
        opacity=".5"
      />
      <path
        d="M-600 320 C-440 262 -320 286 -200 300 C-60 262 80 290 200 312 C330 326 430 312 540 290 C680 254 820 280 940 300 C1120 258 1320 286 1500 306 V380 H-600 Z"
        fill="#7c3228"
      />
      {/* Low houses of clay, flat roofs: no temple yet */}
      <path
        d="M456 326 V288 H520 V272 H584 V326 Z M600 326 V296 H664 V326 Z M-90 330 V294 H-30 V278 H34 V330 Z M860 330 V290 H930 V330 Z M-330 334 V298 H-250 V334 Z"
        fill="#a4573a"
      />
      <path
        d="M450 288 H526 M514 272 H590 M594 296 H670 M-96 294 H-24 M-36 278 H40 M854 290 H936 M-336 298 H-244"
        stroke="#f5c896"
        stroke-width="5"
      />
      <path
        d="M480 326 V304 H496 V326 Z M548 326 V300 H564 V326 Z M624 326 V308 H638 V326 Z M-4 330 V304 H12 V330 Z M-64 330 V308 H-50 V330 Z"
        fill="#3b1510"
      />
      <Cypress x={420} y={336} scale={0.5} />
      <Cypress x={74} y={338} scale={0.46} />
      <Cypress x={-140} y={340} scale={0.6} />
      <Olive x={760} y={352} scale={0.8} />
      <rect x="-600" y="332" width="2100" height="268" fill="url(#eleusis-field)" />
      <g fill="none" stroke="#fbd98a" stroke-width="3" stroke-linecap="round">
        {EARS.map(({ x, y, lean }) => (
          <path
            key={x}
            d={`M${x} ${y + 20} q0 -20 ${lean} -36 M${x + lean} ${y - 16} l4 -7 M${x + lean} ${y - 10} l-5 -7`}
          />
        ))}
      </g>
      <g>
        {CROWD.map((x, index) => {
          const y = 368 + ((index * 7) % 9);
          return (
            <g key={x} fill={index % 3 ? '#7a3a24' : '#93492c'}>
              <circle cx={x} cy={y} r="13" />
              <path
                d={`M${x - 21} ${y + 60} C${x - 20} ${y + 28} ${x - 12} ${y + 16} ${x} ${y + 16} C${x + 12} ${y + 16} ${x + 20} ${y + 28} ${x + 21} ${y + 60} Z`}
              />
            </g>
          );
        })}
      </g>
      <ellipse cx="330" cy="520" rx="470" ry="112" fill="url(#eleusis-floor)" />
      <ellipse
        cx="330"
        cy="520"
        rx="470"
        ry="112"
        fill="none"
        stroke="#7a3f24"
        stroke-width="16"
        stroke-dasharray="46 7"
      />
      <ellipse cx="330" cy="514" rx="470" ry="112" fill="none" stroke="#f3cd90" stroke-width="4" />
      <path
        d="M170 500 q20 -7 40 0 M400 476 q18 -6 36 0 M470 540 q24 -8 48 0 M250 560 q22 -7 44 0 M80 540 q20 -7 40 0"
        fill="none"
        stroke="#8d4f2c"
        stroke-width="3.500"
        stroke-linecap="round"
        opacity=".7"
      />
      <VaseBand id="eleusis" />
      <Grain id="eleusis" />
    </g>
  );
}
