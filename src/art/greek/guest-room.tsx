import { Grain, VaseBand } from './frame.tsx';

/** One bed of Procuste, seen from the side. Straps hang from its frame */
const Bed = ({ x, y, width, height }: Record<'x' | 'y' | 'width' | 'height', number>) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={`M0 ${-height} H16 V${height * 0.7} H0 Z M${width - 16} ${-height * 0.6} H${width} V${height * 0.7} H${width - 16} Z`}
      fill="#6d3f22"
    />
    <path
      d={`M12 ${-height} H16 V${height * 0.7} H12 Z M${width - 4} ${-height * 0.6} H${width} V${height * 0.7} H${width - 4} Z`}
      fill="#432514"
    />
    <circle cx="8" cy={-height - 5} r="10" fill="#c4683a" />
    <circle cx={width - 8} cy={-height * 0.6 - 5} r="10" fill="#c4683a" />
    <path
      d={`M10 -14 C${width * 0.3} -24 ${width * 0.7} -20 ${width - 10} -12 V12 H10 Z`}
      fill="#d8c08a"
    />
    <path d={`M10 -2 H${width - 10} V12 H10 Z`} fill="#a98d57" />
    <path d={`M0 8 H${width} V24 H0 Z`} fill="#8a5a2b" />
    <path d={`M0 20 H${width} V26 H0 Z`} fill="#54331a" />
    <path
      d={`M18 -16 C22 -34 ${width * 0.26} -34 ${width * 0.28} -18 L${width * 0.27} -8 H20 Z`}
      fill="#efe3c8"
    />
    <path
      d={`M${width * 0.42} -20 V24 l-7 22 M${width * 0.68} -18 V24 l8 24`}
      fill="none"
      stroke="#3b1f12"
      stroke-width="7"
      stroke-linecap="round"
    />
  </g>
);

/** The house of Procuste at night: a good fire, and two beds, one too short, one too long. Drawn in 760 by 600, and wider for computers */
export function GuestRoom() {
  return (
    <g>
      <defs>
        <radialGradient
          id="guest-room-wall"
          gradientUnits="userSpaceOnUse"
          cx="330"
          cy="330"
          r="760"
        >
          <stop offset="0" stop-color="#8a4a2a" />
          <stop offset=".5" stop-color="#3f1d12" />
          <stop offset="1" stop-color="#170a07" />
        </radialGradient>
        <radialGradient id="guest-room-fire">
          <stop offset="0" stop-color="#ffc46a" stop-opacity=".75" />
          <stop offset=".5" stop-color="#ff8a3d" stop-opacity=".2" />
          <stop offset="1" stop-color="#ff8a3d" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="guest-room-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7a4426" />
          <stop offset="1" stop-color="#24110b" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="600" fill="url(#guest-room-wall)" />
      <g stroke="#2a120b" stroke-width="3" opacity=".7">
        <path
          d="M-600 150 H1500 M-600 236 H1500 M-600 322 H1500 M-480 150 V236 M-300 150 V236 M-120 150 V236 M60 150 V236 M240 150 V236 M430 150 V236 M610 150 V236 M800 150 V236 M990 150 V236 M1180 150 V236 M-390 236 V322 M-210 236 V322 M-30 236 V322 M150 236 V322 M520 236 V322 M700 236 V322 M890 236 V322 M1080 236 V322 M1290 236 V322"
          fill="none"
        />
      </g>
      {/* Beams of the roof */}
      <path d="M-600 36 H1500 V76 H-600 Z" fill="#2a150c" />
      <path
        d={[-520, -340, -160, 20, 200, 380, 560, 740, 920, 1100, 1280]
          .map((x) => `M${x} 44 H${x + 38} V104 H${x} Z`)
          .join('')}
        fill="#54301a"
      />
      <path
        d={[-520, -340, -160, 20, 200, 380, 560, 740, 920, 1100, 1280]
          .map((x) => `M${x} 100 H${x + 38}`)
          .join('')}
        stroke="#a5663a"
        stroke-width="4"
      />
      {/* The door, open on the night */}
      <path d="M500 160 H616 V424 H500 Z" fill="#0d1222" />
      <path
        d="M486 146 H630 V164 H486 Z M486 164 H502 V426 H486 Z M614 164 H630 V426 H614 Z"
        fill="#6d3f22"
      />
      <path d="M486 148 H630" stroke="#c98a52" stroke-width="4" />
      <g fill="#f3e3c4">
        <circle cx="528" cy="200" r="2.500" />
        <circle cx="574" cy="188" r="2" />
        <circle cx="592" cy="236" r="2.500" />
        <circle cx="544" cy="252" r="1.800" />
      </g>
      <path d="M502 424 C520 360 560 330 614 322 V424 Z" fill="#1b2340" />
      {/* Things of other travellers, on pegs: hats, a stick, a bag */}
      <g>
        <path d="M34 206 H214" stroke="#54301a" stroke-width="9" stroke-linecap="round" />
        <path
          d="M40 222 C44 202 84 202 90 222 C104 224 104 232 64 232 C26 232 26 224 40 222 Z"
          fill="#a9703a"
        />
        <path
          d="M106 210 C98 246 100 270 116 278 C136 280 146 268 142 246 L132 210 Z"
          fill="#7b8f7a"
        />
        <path d="M108 238 H142" stroke="#4d5f4d" stroke-width="4" />
        <path d="M160 206 L172 330" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round" />
        <path
          d="M184 220 C186 202 218 202 222 220 C234 222 232 230 204 230 C174 230 174 222 184 220 Z"
          fill="#8f3d2c"
        />
      </g>
      <rect x="-600" y="420" width="2100" height="180" fill="url(#guest-room-floor)" />
      <path d="M-600 420 H1500" stroke="#c07a48" stroke-width="4" opacity=".7" />
      <path
        d="M-400 470 H-180 M-120 456 H60 M700 466 H960 M1040 480 H1300 M-300 540 H20 M480 580 H800 M900 556 H1200"
        stroke="#2a120b"
        stroke-width="3"
        opacity=".7"
      />
      {/* The fire, on its round of stones */}
      <circle class="torchlight" cx="336" cy="420" r="300" fill="url(#guest-room-fire)" />
      <ellipse cx="336" cy="468" rx="78" ry="18" fill="#54301a" />
      <ellipse cx="336" cy="462" rx="78" ry="18" fill="#a5663a" />
      <ellipse cx="336" cy="462" rx="58" ry="12" fill="#2a0f08" />
      <path
        d="M296 466 L372 450 M302 450 L378 466"
        stroke="#3b1a10"
        stroke-width="10"
        stroke-linecap="round"
      />
      <g class="flame">
        <path
          d="M336 462 C294 446 302 404 326 362 C334 388 352 382 350 350 C380 384 386 436 352 458 C346 462 340 462 336 462 Z"
          fill="#ff9a3d"
        />
        <path
          d="M336 460 C314 448 320 420 334 398 C342 414 354 412 352 396 C366 424 364 448 346 458 Z"
          fill="#ffe3a0"
        />
      </g>
      <Bed x={64} y={500} width={136} height={56} />
      <Bed x={430} y={510} width={330} height={74} />
      <Bed x={-330} y={500} width={150} height={56} />
      <VaseBand id="guest-room" />
      <Grain id="guest-room" />
    </g>
  );
}
