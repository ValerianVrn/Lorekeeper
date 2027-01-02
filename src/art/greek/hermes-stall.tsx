import type { ComponentChildren } from 'preact';
import { Hermes } from './gods.tsx';

const RED = '#c9452f';
const CREAM = '#fff0d0';

/** The stall of Hermès at the harbour, at sunset: he watches over the market and trade (Orphic Hymn 28) */
export function HermesStall() {
  return (
    <>
      <defs>
        <linearGradient id="stall-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3a2a66" />
          <stop offset=".45" stop-color="#b85038" />
          <stop offset=".72" stop-color="#f5b058" />
        </linearGradient>
        <radialGradient id="stall-light">
          <stop offset="0" stop-color="#ffd778" stop-opacity=".7" />
          <stop offset="1" stop-color="#ffb04a" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="stall-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#160605" stop-opacity="0" />
          <stop offset="1" stop-color="#160605" />
        </linearGradient>
      </defs>
      <rect x="-900" width="2600" height="700" fill="url(#stall-sky)" />
      <path
        d="M-900 420L-500 350L-200 410L60 340L240 420L470 360L720 410L900 350L1700 420V470H-900Z"
        fill="#8c3a3a"
        opacity=".7"
      />
      <rect x="-900" y="446" width="2600" height="260" fill="#a8452f" />
      <path
        class="keeper-waves"
        d="M40 470H150M640 484H760M90 506H180M600 520H690"
        stroke="#ffc98a"
        stroke-width="2.5"
        opacity=".5"
      />
      <Ship x={140} y={448} size={1} sail="#d9a878" />
      <Ship x={666} y={452} size={0.78} sail="#c98a68" />
      {[62, 714].map((x) => (
        <g key={x}>
          <rect x={x} y="60" width="24" height="640" fill="#5a2f18" />
          <rect x={x + 16} y="60" width="8" height="640" fill="#3d1f10" />
        </g>
      ))}
      <g transform="translate(200 92) scale(1.25)">
        <Hermes expression="neutral" />
      </g>
      <Counter />
      <Ware id="ambrosia" x={186}>
        <Jar body="#f0bd58" shade="#c98a30" band="#fff0c8" />
      </Ware>
      <Ware id="moly" x={288}>
        <Moly />
      </Ware>
      <Ware id="maron-wine" x={612}>
        <Jar body="#a8453a" shade="#742a2a" band="#e8b06a" />
      </Ware>
      <rect x="10" y="40" width="780" height="22" fill="#8c2f22" />
      {Array.from({ length: 13 }, (_, index) => (
        <path
          key={index}
          d={`M${10 + 60 * index} 62h60v42a30 30 0 0 1 -60 0Z`}
          fill={index % 2 ? RED : CREAM}
        />
      ))}
      <Lantern x={180} />
      <Lantern x={620} />
      <rect x="-900" y="560" width="2600" height="140" fill="url(#stall-dark)" />
    </>
  );
}

/** At anchor, its sail half filled */
const Ship = ({ x, y, size, sail }: { x: number; y: number; size: number; sail: string }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} fill="#5a2230">
    <path d="M-70 0H70L56 22H-48ZM-3 0V-148H3V0ZM-48 -136H50V-130H-48Z" />
    <path d="M-42 -130H44C54 -88 50 -58 38 -30H-36C-48 -58 -50 -88 -42 -130Z" fill={sail} />
  </g>
);

const Counter = () => (
  <>
    <rect x="-900" y="566" width="2600" height="134" fill="#4a2512" />
    <rect x="-900" y="566" width="2600" height="26" fill="#c9803f" />
    <rect x="-900" y="592" width="2600" height="12" fill="#3a1b0d" />
    <path
      d="M20 604V700M150 604V700M280 604V700M410 604V700M540 604V700M670 604V700M800 604V700"
      stroke="#34190c"
      stroke-width="4"
    />
  </>
);

/** What is sold once used: it is lifted from the counter when one is bought */
const Ware = ({ id, x, children }: { id: string; x: number; children: ComponentChildren }) => (
  <g transform={`translate(${x} 566)`}>
    <g class="ware" data-ware={id}>
      {children}
    </g>
  </g>
);

const Jar = ({ body, shade, band }: { body: string; shade: string; band: string }) => (
  <>
    <path
      d="M-15 -118H15V-104C15 -98 11 -94 11 -88C38 -78 44 -48 32 -24C26 -12 16 -6 14 0H-14C-16 -6 -26 -12 -32 -24C-44 -48 -38 -78 -11 -88C-11 -94 -15 -98 -15 -104Z"
      fill={body}
    />
    <path
      d="M4 -118H15V-104C15 -98 11 -94 11 -88C38 -78 44 -48 32 -24C26 -12 16 -6 14 0H2C22 -30 24 -70 4 -92Z"
      fill={shade}
    />
    <path
      d="M-13 -106C-38 -108 -42 -84 -26 -74M13 -106C38 -108 42 -84 26 -74"
      fill="none"
      stroke={shade}
      stroke-width="6"
      stroke-linecap="round"
    />
    <path d="M-37 -58H37L36 -44H-36Z" fill={band} />
    <path
      d="M-32 -51l6 -5 6 5 6 -5 6 5 6 -5 6 5 6 -5 6 5 6 -5 6 5"
      fill="none"
      stroke={shade}
      stroke-width="2.5"
    />
  </>
);

/** White as milk, in its pot (Odyssey 10.302) */
const Moly = () => (
  <>
    <path d="M-24 0L-30 -34H30L24 0Z" fill="#b5653a" />
    <path d="M8 0L12 -34H30L24 0Z" fill="#8c4726" />
    <path d="M-34 -42H34V-32H-34Z" fill="#cf7d4c" />
    <path
      d="M0 -42C-4 -70 2 -90 0 -112M0 -60C-16 -66 -26 -82 -28 -98C-10 -94 0 -80 0 -60ZM0 -52C18 -58 28 -72 30 -90C12 -86 2 -72 0 -52Z"
      fill="#6f9a4e"
      stroke="#4f7a38"
      stroke-width="4"
    />
    <g fill="#fffaf0" stroke="#d9cbb0" stroke-width="1.5">
      {[0, 72, 144, 216, 288].map((turn) => (
        <ellipse
          key={turn}
          cy="-15"
          rx="9"
          ry="14"
          transform={`translate(0 -119) rotate(${turn})`}
        />
      ))}
    </g>
    <circle cy="-119" r="6" fill="#f2c14e" />
  </>
);

const Lantern = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 176)`}>
    <circle class="keeper-glow" cy="34" r="80" fill="url(#stall-light)" />
    <path d="M0 -72V10" stroke="#4a2212" stroke-width="3" />
    <path d="M-16 14H16L20 50H-20Z" fill="#ffd778" />
    <path d="M-20 8H20V16H-20ZM-22 48H22V56H-22Z" fill="#6b3a1c" />
    <path d="M-8 16V48M8 16V48" stroke="#6b3a1c" stroke-width="3" />
  </g>
);
