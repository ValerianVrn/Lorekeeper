/** The outline of the volcano */
export const VOLCANO =
  'M-300 160V34C-214 -28 -124 -150 -66 -246C-44 -238 -30 -246 -8 -240C14 -234 40 -246 64 -250C112 -160 206 -34 330 30C420 70 560 96 800 110V160Z';

/** Smoke at rest: where each puff is, how large, and whether it is lit from under */
const PUFFS = [
  { x: 6, y: -14, size: 0.7, lit: true },
  { x: 24, y: -62, size: 0.95 },
  { x: 2, y: -104, size: 1.15 },
  { x: 40, y: -132, size: 1.3, lit: true },
  { x: 62, y: -182, size: 1.5 },
  { x: 34, y: -226, size: 1.7 },
];
const SPARKS = [
  ...[
    [-41, -12, 1.7],
    [-22, -44, 2.2],
    [-6, -18, 1.3],
    [8, -70, 1.7],
    [20, -30, 2.2],
    [37, -52, 1.7],
  ],
  ...[
    [46, -96, 1.3],
    [-34, -84, 1.3],
    [14, -112, 1.7],
    [30, -14, 1.3],
  ],
];
const LAVA = [
  { d: 'M-6 -238C-34 -190 18 -152 -10 -102C-26 -64 6 -46 0 -18', width: 7 },
  { d: 'M-36 -243C-62 -200 -56 -164 -92 -122C-114 -94 -122 -58 -164 -18', width: 5 },
  { d: 'M32 -242C58 -202 52 -164 88 -124C112 -96 122 -52 172 -8', width: 5 },
  { d: 'M-10 -102C-34 -78 -40 -50 -74 -22', width: 3.5 },
  { d: 'M70 -142C66 -104 84 -84 76 -48', width: 3.5 },
];

/**
 * The glow that goes down the lava: pieces that light up one after the other, on two sets of streams. A
 * piece that really moved would draw the volcano again at each frame
 */
const GLOWS = [
  LAVA.filter((_, place) => place % 3 === 0),
  LAVA.filter((_, place) => place % 3),
].flatMap((lava, set) =>
  Array.from({ length: 6 }, (_, step) => ({ lava, step, turn: 6 * set + step })),
);

/** The volcano and the cave of the forge at its foot, with the anvil in front of the fire */
export const Volcano = () => (
  <>
    <defs>
      <radialGradient id="coast-smoke">
        <stop offset="0" stop-color="#6b3658" stop-opacity=".8" />
        <stop offset="1" stop-color="#3a2050" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="coast-smoke-lit">
        <stop offset="0" stop-color="#d9643a" stop-opacity=".6" />
        <stop offset="1" stop-color="#7a3050" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g transform="translate(0 -245)">
      <circle class="coast-blaze" r="190" fill="url(#coast-glow)" opacity=".7" />
      <circle class="coast-flare" r="260" fill="url(#coast-glow)" />
    </g>
    <g transform="translate(0 -262)">
      {PUFFS.map(({ x, y, size, lit }, turn) => (
        <ellipse
          key={y}
          class="coast-puff"
          style={{ '--turn': turn, '--drift': `${30 + 1.4 * ((37 * turn) % 53)}px` }}
          rx="74"
          ry="46"
          transform={`translate(${x} ${y}) scale(${size})`}
          fill={lit ? 'url(#coast-smoke-lit)' : 'url(#coast-smoke)'}
          opacity={1 + y / 320}
        />
      ))}
    </g>
    <path d={VOLCANO} fill="#3b1420" />
    <path
      d="M64 -250C112 -160 206 -34 330 30C420 70 560 96 800 110V160H120C140 20 92 -60 60 -130C40 -176 36 -210 20 -238C40 -242 50 -248 64 -250Z"
      fill="#260c18"
    />
    <path
      d="M-66 -246C-124 -150 -214 -28 -300 34C-224 6 -170 -50 -130 -104C-104 -142 -80 -200 -66 -246Z"
      fill="#5a2230"
    />
    <path
      d="M-66 -246C-44 -238 -30 -246 -8 -240C14 -234 40 -246 64 -250C44 -262 -46 -262 -66 -246Z"
      fill="#ffc25a"
    />
    <g fill="none" stroke-linecap="round">
      <g stroke="#8a2c1a">
        {LAVA.map(({ d, width }) => (
          <path key={d} d={d} stroke-width={width} />
        ))}
      </g>
      <g stroke="#ff9a3c">
        {GLOWS.map(({ lava, step, turn }) => (
          <g key={turn} class="coast-creep" style={{ '--turn': turn }}>
            {lava.map(({ d, width }) => (
              <path
                key={d}
                pathLength={100}
                stroke-dasharray="26 200"
                stroke-dashoffset={-15 * step}
                d={d}
                stroke-width={0.6 * width}
              />
            ))}
          </g>
        ))}
      </g>
      <g class="coast-pours">
        <g stroke="#ff7a2a" opacity=".4">
          {LAVA.map(({ d, width }) => (
            <path key={d} class="coast-pour" pathLength={100} d={d} stroke-width={4 * width} />
          ))}
        </g>
        <g stroke="#ffd27a">
          {LAVA.map(({ d, width }) => (
            <path key={d} class="coast-pour" pathLength={100} d={d} stroke-width={0.92 * width} />
          ))}
        </g>
      </g>
    </g>
    <g transform="translate(0 -250)" fill="#ffe0a0" opacity=".7">
      {SPARKS.map(([x = 0, y = 0, size], turn) => (
        <circle
          key={x}
          class="coast-spark"
          style={{ '--turn': turn, '--drift': `${((29 * turn) % 110) - 40}px` }}
          cx={x}
          transform={`translate(0 ${y})`}
          r={size}
        />
      ))}
    </g>
    <path d="M-62 60V10C-62 -40 62 -40 62 10V60Z" fill="#170608" />
    <ellipse class="coast-mouth" cy="40" rx="150" ry="90" fill="url(#coast-glow)" />
    <path d="M-46 60V14C-46 -22 46 -22 46 14V60Z" fill="#ff9a35" />
    <path d="M-26 60V24C-26 4 26 4 26 24V60Z" fill="#ffe08a" />
    <path
      d="M-20 34H24C24 44 16 48 8 48V54H16V60H-12V54H-4V48C-14 48 -20 44 -20 34Z"
      fill="#2a0c08"
    />
  </>
);
