// The poster of the Persée cycle, and the end of Méduse.

/** Small scales of light around the shield */
const RAYS = Array.from({ length: 40 }, (_, index) => (index * 360) / 40);
const HAIR = [
  ['M-60 -96 C-110 -150 -150 -110 -176 -160', -180, -166, 210],
  ['M-84 -56 C-150 -76 -170 -20 -216 -44', -222, -48, 190],
  ['M-90 -6 C-150 0 -160 50 -206 44', -212, 44, 178],
  ['M-80 48 C-130 70 -130 116 -172 126', -178, 128, 160],
  ['M-24 -112 C-50 -170 -86 -160 -88 -204', -88, -210, 262],
  ['M24 -112 C50 -170 86 -160 88 -204', 88, -210, 278],
  ['M60 -96 C110 -150 150 -110 176 -160', 180, -166, -30],
  ['M84 -56 C150 -76 170 -20 216 -44', 222, -48, -10],
  ['M90 -6 C150 0 160 50 206 44', 212, 44, 2],
  ['M80 48 C130 70 130 116 172 126', 178, 128, 20],
] as const;

/** Méduse as Persée sees her: in the bronze of the shield. The middle of the drawing is at x = 600; it is 1200 wide, for computers */
export function PerseusPoster() {
  return (
    <g>
      <defs>
        <radialGradient
          id="perseus-poster-night"
          gradientUnits="userSpaceOnUse"
          cx="600"
          cy="230"
          r="720"
        >
          <stop offset="0" stop-color="#5a6a4a" />
          <stop offset=".35" stop-color="#2a3a44" />
          <stop offset=".7" stop-color="#121826" />
          <stop offset="1" stop-color="#07080f" />
        </radialGradient>
        <radialGradient id="perseus-poster-bronze" cx=".38" cy=".3" r=".85">
          <stop offset="0" stop-color="#ffe7a8" />
          <stop offset=".4" stop-color="#d99a45" />
          <stop offset=".8" stop-color="#8a4f1c" />
          <stop offset="1" stop-color="#4a250c" />
        </radialGradient>
        <radialGradient id="perseus-poster-mirror" cx=".4" cy=".32" r=".8">
          <stop offset="0" stop-color="#e8b868" />
          <stop offset=".6" stop-color="#a9682a" />
          <stop offset="1" stop-color="#5e3010" />
        </radialGradient>
        <radialGradient id="perseus-poster-eye">
          <stop offset="0" stop-color="#f4ffc8" stop-opacity=".95" />
          <stop offset="1" stop-color="#a8d060" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="perseus-poster-low" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#07080f" stop-opacity="0" />
          <stop offset="1" stop-color="#07080f" />
        </linearGradient>
        <filter id="perseus-poster-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="5" />
          <feColorMatrix values="0 0 0 0 .04 0 0 0 0 .04 0 0 0 0 .05 0 0 0 .5 -.12" />
        </filter>
      </defs>
      <rect y="-100" width="1200" height="1000" fill="url(#perseus-poster-night)" />
      {/* Rocks, and those who looked at her */}
      <path
        d="M0 640 V210 L70 120 L120 250 L190 90 L250 300 L300 220 L340 420 L380 640 Z M1200 640 V210 L1130 120 L1080 250 L1010 90 L950 300 L900 220 L860 420 L820 640 Z"
        fill="#0b0e18"
      />
      <path
        d="M0 210 L70 120 L120 250 L190 90 L250 300 L300 220 L340 420 M1200 210 L1130 120 L1080 250 L1010 90 L950 300 L900 220 L860 420"
        fill="none"
        stroke="#7d9a6a"
        stroke-width="3"
        opacity=".6"
      />
      <g fill="#6d7468">
        <path d="M250 640 C246 560 248 520 256 490 H300 C308 520 310 560 306 640 Z M268 494 V424 H288 V494 Z M278 430 a24 24 0 1 1 .1 0 Z M298 500 L330 470 L312 436 L322 430 L346 472 L306 520 Z" />
        <path d="M950 640 C946 560 948 520 956 490 H1000 C1008 520 1010 560 1006 640 Z M968 494 V424 H988 V494 Z M978 430 a24 24 0 1 1 .1 0 Z M958 500 L926 470 L944 436 L934 430 L910 472 L950 520 Z" />
      </g>
      <g transform="translate(600 222) scale(.86)">
        <g class="glow">
          {RAYS.map((turn) => (
            <path
              key={turn}
              d="M-3 -272 L0 -318 L3 -272 Z"
              fill="#e8b868"
              opacity=".5"
              transform={`rotate(${turn})`}
            />
          ))}
        </g>
        <circle r="266" fill="url(#perseus-poster-bronze)" />
        <circle r="266" fill="none" stroke="#2f1706" stroke-width="5" />
        <circle r="240" fill="none" stroke="#5e3010" stroke-width="3" />
        <g fill="none" stroke="#5e3010" stroke-width="5">
          {RAYS.filter((_, index) => index % 2 === 0).map((turn) => (
            <path key={turn} d="M-15 -246 V-260 H12 V-250 H-2" transform={`rotate(${turn})`} />
          ))}
        </g>
        <circle r="232" fill="url(#perseus-poster-mirror)" stroke="#2f1706" stroke-width="4" />
        {/* Her reflection */}
        <g transform="translate(0 16) scale(.94)">
          {HAIR.map(([path, x, y, turn]) => (
            <g key={path}>
              <path
                d={path}
                fill="none"
                stroke="#1c2410"
                stroke-width="31"
                stroke-linecap="round"
              />
              <path
                d={path}
                fill="none"
                stroke="#5f7f3c"
                stroke-width="23"
                stroke-linecap="round"
              />
              <path
                d={path}
                fill="none"
                stroke="#b8c86a"
                stroke-width="8"
                stroke-dasharray="3 12"
                stroke-linecap="round"
              />
              <g transform={`translate(${x} ${y}) rotate(${turn})`}>
                <path
                  d="M24 0 H40 M40 0 l9 -6 M40 0 l9 6"
                  fill="none"
                  stroke="#d8452a"
                  stroke-width="3.500"
                  stroke-linecap="round"
                />
                <path
                  d="M-14 -13 C0 -22 22 -17 28 -3 C28 10 12 19 -14 13 Z"
                  fill="#5f7f3c"
                  stroke="#1c2410"
                  stroke-width="4"
                />
                <circle cx="9" cy="-6" r="4.500" fill="#ffe08a" stroke="#1c2410" stroke-width="2" />
              </g>
            </g>
          ))}
          <path
            d="M-98 6 C-102 -72 -58 -122 0 -122 C58 -122 102 -72 98 6 C100 92 54 152 0 154 C-54 152 -100 92 -98 6 Z"
            fill="#a9a56a"
            stroke="#1c2410"
            stroke-width="5"
          />
          <path
            d="M64 -84 C96 -20 80 92 0 154 C54 152 100 92 98 6 C96 -30 84 -62 64 -84 Z"
            fill="#74763f"
          />
          <path
            d="M-86 -44 Q-46 -46 -14 -16 M86 -44 Q46 -46 14 -16"
            fill="none"
            stroke="#1c2410"
            stroke-width="13"
            stroke-linecap="round"
          />
          {[-44, 44].map((x) => (
            <g key={x}>
              <circle cx={x} cy="8" r="62" fill="url(#perseus-poster-eye)" />
              <path
                d={`M${x - 32} 8 Q${x} -22 ${x + 32} 8 Q${x} 36 ${x - 32} 8 Z`}
                fill="#fbffe6"
                stroke="#1c2410"
                stroke-width="5"
              />
              <circle cx={x} cy="8" r="15" fill="#7fae3a" />
              <path d={`M${x} -7 q7 15 0 30 q-7 -15 0 -30 Z`} fill="#0b0e18" />
            </g>
          ))}
          <path
            d="M-16 44 C-34 62 -16 74 0 68 C16 74 34 62 16 44 M0 14 V40"
            fill="none"
            stroke="#1c2410"
            stroke-width="5"
            stroke-linecap="round"
          />
          <path
            d="M-66 90 C-34 102 34 102 66 90 C62 132 32 144 0 144 C-32 144 -62 132 -66 90 Z"
            fill="#4a1410"
            stroke="#1c2410"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path
            d="M-56 95 C-26 105 26 105 56 95 L52 107 C24 115 -24 115 -52 107 Z"
            fill="#f6ecd2"
          />
          <path
            d="M-46 97 l9 32 l12 -28 Z M46 97 l-9 32 l-12 -28 Z"
            fill="#fffaf0"
            stroke="#1c2410"
            stroke-width="2.500"
            stroke-linejoin="round"
          />
        </g>
        {/* Light sliding on the bronze */}
        <path
          d="M-196 -96 C-160 -170 -90 -212 -10 -216 C-90 -190 -150 -140 -176 -72 Z M-208 -40 C-212 0 -206 40 -194 70 C-196 30 -196 -4 -192 -38 Z"
          fill="#fff6d8"
          opacity=".4"
        />
      </g>
      {/* Persée, his back to her, eyes on the bronze */}
      <g transform="translate(600 580)">
        <path d="M-130 290 C-128 150 -100 60 -52 26 H52 C100 60 128 150 130 290 Z" fill="#0a0d16" />
        <path d="M-118 290 C-116 170 -92 84 -48 44 C-70 120 -76 200 -76 290 Z" fill="#24466a" />
        <path
          d="M-44 -10 C-48 -54 -24 -76 2 -78 C30 -78 50 -54 44 -10 C40 18 22 34 0 34 C-22 34 -40 18 -44 -10 Z"
          fill="#0a0d16"
        />
        <path
          d="M-46 -30 C-44 -76 -18 -104 12 -108 C26 -110 36 -102 36 -92 C46 -80 48 -56 48 -30 C20 -42 -18 -42 -46 -30 Z"
          fill="#8a3a1e"
        />
        <path
          d="M-46 -30 C-18 -42 20 -42 48 -30 M-52 26 C-100 60 -128 150 -130 290 M52 26 C100 60 128 150 130 290"
          fill="none"
          stroke="#e8b868"
          stroke-width="3.500"
          stroke-linecap="round"
        />
        <path d="M74 60 L122 -10 L140 -22 L150 -8 L98 78 Z" fill="#0a0d16" />
        <path
          d="M128 -14 L150 -72 C154 -118 200 -142 238 -116 C206 -120 184 -100 180 -66 L146 2 Z"
          fill="#cfd8dc"
        />
        <path
          d="M150 -72 C154 -118 200 -142 238 -116"
          fill="none"
          stroke="#fff"
          stroke-width="3.500"
        />
      </g>
      <rect y="380" width="1200" height="620" fill="url(#perseus-poster-low)" opacity=".75" />
      <rect y="-100" width="1200" height="1000" filter="url(#perseus-poster-grain)" />
    </g>
  );
}

/** Persée flies away at dawn, the bag closed, while two winged shadows look for him. Drawn in 440 by 800, and wider for computers */
export function PerseusDawn() {
  return (
    <g>
      <defs>
        <linearGradient id="perseus-dawn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1a1c3c" />
          <stop offset=".5" stop-color="#7a4a78" />
          <stop offset="1" stop-color="#ffc07a" />
        </linearGradient>
        <linearGradient id="perseus-dawn-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e08a6a" />
          <stop offset=".2" stop-color="#4a2f58" />
          <stop offset=".6" stop-color="#0e0a18" />
        </linearGradient>
        <radialGradient id="perseus-dawn-sun">
          <stop offset="0" stop-color="#fff0c8" />
          <stop offset=".4" stop-color="#ffcf8a" stop-opacity=".7" />
          <stop offset="1" stop-color="#ffb06a" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-900" y="-60" width="1900" height="480" fill="url(#perseus-dawn-sky)" />
      <circle cx="196" cy="396" r="230" fill="url(#perseus-dawn-sun)" />
      <circle cx="196" cy="400" r="64" fill="#fff0c8" />
      <rect x="-900" y="400" width="1900" height="740" fill="url(#perseus-dawn-sea)" />
      <path
        d="M124 412H268M146 426H240M98 440H214M160 456H292M120 474H190"
        stroke="#ffe3a8"
        stroke-width="3"
        stroke-linecap="round"
        opacity=".75"
      />
      <path
        d="M-900 150 H-560 M-700 170 H-420 M-300 120 H-60 M-180 140 H40 M330 130 H470 M560 150 H820 M640 172 H900"
        stroke="#ffb890"
        stroke-width="6"
        stroke-linecap="round"
        opacity=".35"
      />
      {/* The black rocks, and the two sisters above them */}
      <path
        d="M104 420 L82 340 L60 366 L38 290 L4 370 L-36 300 L-86 390 L-300 420 Z"
        fill="#120d20"
      />
      <path
        d="M104 420 L82 340 L60 366 L38 290 L4 370 L-36 300 L-86 390"
        fill="none"
        stroke="#ff9d78"
        stroke-width="2"
      />
      {[
        [40, 262, 0.56],
        [104, 206, 0.4],
      ].map(([x, y, scale]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`} fill="#1c1428">
          <path d="M-10 4 C-34 -4 -52 -26 -58 -52 C-62 -70 -80 -70 -82 -56 C-83 -48 -74 -46 -72 -52 C-76 -40 -84 -30 -96 -26 C-88 -18 -76 -16 -66 -20 C-74 -10 -82 -6 -90 -6 C-80 4 -62 6 -50 0 C-54 8 -60 12 -66 14 C-50 24 -28 24 -12 18 Z M10 4 C34 -4 52 -26 58 -52 C62 -70 80 -70 82 -56 C83 -48 74 -46 72 -52 C76 -40 84 -30 96 -26 C88 -18 76 -16 66 -20 C74 -10 82 -6 90 -6 C80 4 62 6 50 0 C54 8 60 12 66 14 C50 24 28 24 12 18 Z" />
          <path d="M-14 0 H14 L22 48 L8 82 L-2 50 L-20 74 L-26 66 L-16 40 Z" />
          <circle cy="-16" r="15" />
          <path
            d="M-12 -24 C-24 -34 -28 -26 -36 -36 M-4 -30 C-8 -44 -16 -42 -18 -52 M6 -30 C8 -44 16 -44 18 -54 M13 -24 C24 -34 28 -26 36 -36"
            fill="none"
            stroke="#1c1428"
            stroke-width="6"
            stroke-linecap="round"
          />
          <circle cx="-5" cy="-17" r="2.600" fill="#ffd35c" />
          <circle cx="5" cy="-17" r="2.600" fill="#ffd35c" />
        </g>
      ))}
      {/* Persée */}
      <g class="sway">
        <g transform="translate(258 232) rotate(-16) scale(.84)">
          <path
            d="M-10 -10 C-44 -22 -96 -10 -140 26 C-112 20 -96 26 -84 34 C-58 22 -30 24 -4 30 Z"
            fill="#2f5f8a"
          />
          <path
            d="M-10 -10 C-44 -22 -96 -10 -140 26"
            fill="none"
            stroke="#ffcf8a"
            stroke-width="2.500"
          />
          <path
            d="M-14 -14 C10 -26 40 -20 52 -8 C56 6 48 20 34 26 L-6 32 C-22 22 -24 0 -14 -14 Z"
            fill="#140d1e"
          />
          {/* The bronze shield, on his back */}
          <ellipse
            cx="14"
            cy="-20"
            rx="35"
            ry="17"
            transform="rotate(8 14 -20)"
            fill="#c98a3c"
            stroke="#6b3f1c"
            stroke-width="3"
          />
          <ellipse
            cx="13"
            cy="-23"
            rx="23"
            ry="9"
            transform="rotate(8 13 -23)"
            fill="#ffd98a"
            opacity=".8"
          />
          <path
            d="M-4 22 L-46 44 L-92 40 M2 28 L-30 64 L-74 74"
            fill="none"
            stroke="#140d1e"
            stroke-width="14"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          {/* Wings at his heels */}
          <path
            d="M-92 36 C-104 22 -122 18 -134 4 C-120 8 -112 6 -106 4 C-100 14 -90 22 -86 34 Z M-74 70 C-88 60 -106 60 -120 50 C-106 50 -98 46 -92 42 C-86 50 -74 56 -68 66 Z"
            fill="#fff0d6"
          />
          <circle cx="68" cy="-22" r="17" fill="#140d1e" />
          <path
            d="M50 -28 C52 -48 70 -58 84 -50 C90 -46 92 -38 88 -30 C76 -36 62 -34 50 -28 Z"
            fill="#c8583a"
          />
          <path d="M84 -26 L90 -20 L84 -17" fill="#140d1e" />
          <path
            d="M44 0 L78 14 L104 2"
            fill="none"
            stroke="#140d1e"
            stroke-width="12"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M102 2 L118 -8 C120 -28 140 -36 156 -24 C142 -26 134 -18 132 -4 L108 10 Z"
            fill="#dfe6ea"
          />
          {/* The kibisis, closed */}
          <path
            d="M8 24 C-2 40 0 64 20 68 C42 70 50 48 40 26 Z"
            fill="#cfd4da"
            stroke="#7a7f88"
            stroke-width="2"
          />
          <path
            d="M8 26 C18 32 30 32 40 27 M18 68 l-3 9 M26 69 l1 9 M33 66 l5 8"
            fill="none"
            stroke="#d9a441"
            stroke-width="4"
            stroke-linecap="round"
          />
          <path
            d="M-14 -14 C10 -26 40 -20 52 -8 M50 -28 C52 -48 70 -58 84 -50 M44 0 L78 9 L100 -2"
            fill="none"
            stroke="#ffcf8a"
            stroke-width="2.500"
            stroke-linecap="round"
          />
        </g>
      </g>
    </g>
  );
}
