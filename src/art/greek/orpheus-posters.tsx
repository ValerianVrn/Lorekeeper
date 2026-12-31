// The poster of the Amours mythiques cycle, and the end of Orphée aux Enfers.
import { EurydiceShade, PaleHand } from './eurydice.tsx';
import { Lyre } from './lyre.tsx';
import { Cypress, Olive, Pine } from './trees.tsx';

const TUNNEL =
  'M-190 900V330C-214 150 -196 -40 -128 -130C-96 -182 -40 -172 -8 -196C40 -214 98 -186 134 -126C190 -40 212 140 190 330V900';
const DEPTHS = [
  [2.5, '#5a3320'],
  [1.86, '#4a2a1a'],
  [1.38, '#382014'],
  [1.02, '#26170f'],
] as const;

/** Eurydice goes back to the dark while Orphée, his lyre on his back, reaches for her. The middle of the drawing is at x = 600; it is 1200 wide, for computers */
export function OrpheusPoster() {
  return (
    <g>
      <defs>
        <radialGradient id="orpheus-poster-cold">
          <stop offset="0" stop-color="#bfe0e4" stop-opacity=".9" />
          <stop offset=".45" stop-color="#5f8a98" stop-opacity=".6" />
          <stop offset="1" stop-color="#2a4048" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="orpheus-poster-day" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stop-color="#ffb45e" stop-opacity=".42" />
          <stop offset=".5" stop-color="#ff9a55" stop-opacity=".08" />
          <stop offset="1" stop-color="#ff9a55" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="orpheus-poster-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".52" stop-color="#fff" />
          <stop offset=".9" stop-color="#000" />
        </linearGradient>
        <mask
          id="orpheus-poster-mask"
          maskUnits="userSpaceOnUse"
          x="-20"
          y="0"
          width="400"
          height="440"
        >
          <rect x="-20" width="400" height="440" fill="url(#orpheus-poster-fade)" />
        </mask>
        <linearGradient id="orpheus-poster-low" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0a0605" stop-opacity="0" />
          <stop offset="1" stop-color="#0a0605" />
        </linearGradient>
        <filter id="orpheus-poster-smoke" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="orpheus-poster-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="8" />
          <feColorMatrix values="0 0 0 0 .05 0 0 0 0 .03 0 0 0 0 .02 0 0 0 .5 -.12" />
        </filter>
      </defs>
      <rect y="-100" width="1200" height="1000" fill="#6d3f26" />
      {/* The tunnel, deeper and darker */}
      {DEPTHS.map(([scale, colour]) => (
        <path
          key={scale}
          d={TUNNEL}
          fill={colour}
          stroke="#c86f40"
          stroke-width={2.6 / scale}
          transform={`translate(600 236) scale(${scale})`}
        />
      ))}
      <path d={TUNNEL} fill="#0c1114" transform="translate(600 250) scale(.76)" />
      <ellipse class="glow" cx="600" cy="230" rx="250" ry="290" fill="url(#orpheus-poster-cold)" />
      {/* She is already going away */}
      <g fill="none" stroke-linecap="round" stroke="#cfe2e4" filter="url(#orpheus-poster-smoke)">
        <path
          d="M512 396C480 420 520 446 486 474S500 520 470 548M688 396C724 420 684 446 716 476S700 522 732 548"
          stroke-width="12"
          opacity=".5"
        />
        <path
          d="M560 420C540 450 566 470 546 500S560 540 540 566M640 420C662 450 634 470 656 500S640 540 662 566M600 430C590 460 612 484 598 516"
          stroke-width="16"
          opacity=".45"
        />
      </g>
      <g transform="translate(446 -42) scale(.96)">
        <g mask="url(#orpheus-poster-mask)">
          <EurydiceShade expression="worried" />
          <g transform="translate(262 200) rotate(12) scale(.96)">
            <PaleHand />
          </g>
        </g>
      </g>
      {/* Orphée, his back to us, the light of day on his shoulders */}
      <g transform="translate(600 556)">
        <path d="M-128 340C-126 170 -100 74 -50 40H50C100 74 126 170 128 340Z" fill="#17201e" />
        <path d="M-128 340C-126 170 -100 74 -50 40H-20C-60 110 -72 220 -70 340Z" fill="#2f5d58" />
        <path d="M46 78L104 16L112 -40L134 -36L130 30L84 112Z" fill="#c98b5e" />
        <path
          d="M112 -34C106 -50 96 -60 100 -66C104 -70 110 -66 114 -58L112 -86C112 -94 121 -94 122 -86L124 -62L130 -88C132 -96 141 -94 140 -86L136 -60L146 -76C150 -82 158 -78 155 -71L138 -34Z"
          fill="#d69a6c"
        />
        <path
          d="M130 30L134 -36L155 -71M84 112L130 30"
          fill="none"
          stroke="#ffcf8a"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          d="M-46 -24C-52 -62 -30 -92 0 -94C32 -92 54 -62 48 -24C54 6 48 40 34 56C20 66 -20 66 -34 56C-48 40 -52 6 -46 -24Z"
          fill="#1e120c"
        />
        <path
          d="M0 -86C-18 -72 -28 -30 -26 52M0 -86C-6 -50 -8 0 -6 56M0 -86C16 -66 26 -20 22 52"
          fill="none"
          stroke="#5b3b29"
          stroke-width="2.200"
        />
        {[-1, 1].map((side) => (
          <g key={side} fill="none" stroke-linecap="round">
            <path
              d={`M${side * 5} -64C${side * 22} -62 ${side * 40} -52 ${side * 50} -34`}
              stroke="#7f9a4c"
              stroke-width="4"
            />
            <path
              d={`M${side * 10} -64l${side * 6} -11M${side * 20} -61l${side * 8} -10M${side * 30} -55l${side * 10} -7M${side * 40} -46l${side * 11} -5M${side * 14} -62l${side * 8} 7M${side * 26} -56l${side * 6} 9M${side * 37} -48l${side * 4} 10`}
              stroke="#a9bd68"
              stroke-width="6"
            />
          </g>
        ))}
        <path
          d="M-52 40C-100 74 -126 170 -128 340M52 40C78 60 96 96 108 140"
          fill="none"
          stroke="#ffcf8a"
          stroke-width="3.500"
          stroke-linecap="round"
        />
        <path d="M-66 60L74 214" stroke="#7a4424" stroke-width="9" stroke-linecap="round" />
        <g transform="translate(-14 160) rotate(28) scale(.86)">
          <Lyre />
        </g>
      </g>
      <rect y="-100" width="1200" height="1000" fill="url(#orpheus-poster-day)" />
      <rect y="420" width="1200" height="500" fill="url(#orpheus-poster-low)" opacity=".8" />
      <rect y="-100" width="1200" height="1000" filter="url(#orpheus-poster-grain)" />
    </g>
  );
}

/** Orphée sings alone on a bare hill at nightfall, and the trees come to give him shade. Drawn in 440 by 800, and wider for computers */
export function OrpheusHill() {
  return (
    <g>
      <defs>
        <linearGradient id="orpheus-hill-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#14172c" />
          <stop offset=".55" stop-color="#4a3a5c" />
          <stop offset="1" stop-color="#d88a5a" />
        </linearGradient>
        <radialGradient id="orpheus-hill-light">
          <stop offset="0" stop-color="#ffd89a" stop-opacity=".85" />
          <stop offset="1" stop-color="#ffb06a" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="orpheus-hill-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3a3a2c" />
          <stop offset=".35" stop-color="#1a1612" />
          <stop offset="1" stop-color="#0a0706" />
        </linearGradient>
      </defs>
      <rect x="-900" y="-60" width="1900" height="560" fill="url(#orpheus-hill-sky)" />
      <circle cx="196" cy="404" r="230" fill="url(#orpheus-hill-light)" />
      <g fill="#fff6dc" opacity=".8">
        {[
          [40, 150],
          [92, 216],
          [316, 140],
          [372, 206],
          [280, 236],
          [-60, 190],
          [-150, 130],
          [-240, 220],
          [-340, 120],
          [-430, 200],
          [-540, 110],
          [120, 130],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="2.200" />
        ))}
      </g>
      <path
        d="M-900 430L-700 350L-560 410L-420 340L-260 408L-110 352L20 400L150 366L280 404L400 356L560 410L760 360L1000 420V560H-900Z"
        fill="#4a3444"
      />
      <path
        d="M-900 500C-500 480 -160 470 20 446C120 432 280 432 380 446C560 470 800 480 1000 500V1100H-900Z"
        fill="url(#orpheus-hill-ground)"
      />
      <path
        d="M-160 470C-60 462 -20 452 20 446C120 432 280 432 380 446C440 454 500 462 560 468"
        fill="none"
        stroke="#ffbf7a"
        stroke-width="3"
        opacity=".7"
      />
      {/* The trees have walked here, and lean over him */}
      {[
        ['pine', 40, 470, 1.02, 11],
        ['olive', 356, 470, 1.16, -10],
        ['cypress', -30, 474, 0.9, 9],
        ['pine', -150, 486, 1.1, 8],
        ['olive', -270, 490, 1.2, 7],
        ['cypress', -370, 492, 1.1, 5],
        ['pine', -500, 498, 1.2, 4],
        ['cypress', 440, 480, 1, -8],
      ].map(([kind, x, y, scale, turn]) => {
        const Tree = kind === 'pine' ? Pine : kind === 'olive' ? Olive : Cypress;
        return (
          <g key={String(x)} transform={`rotate(${turn} ${x} ${y})`}>
            <Tree
              x={Number(x)}
              y={Number(y)}
              scale={Number(scale)}
              tone="#4a4c34"
              shade="#1d2018"
              trunk="#1c100b"
            />
          </g>
        );
      })}
      {/* He sits on a stone, and plays */}
      <g>
        <path d="M150 462C146 436 168 424 196 424C228 424 250 436 246 462Z" fill="#1c1512" />
        <path
          d="M168 430C164 386 172 352 188 340H214C232 352 238 384 236 412L272 424C280 430 280 440 272 444L268 470H250L250 446L206 444C186 446 170 442 168 430Z"
          fill="#17100d"
        />
        <path
          d="M206 342C226 350 238 382 236 412L206 440C180 440 172 436 168 430C196 416 210 380 206 342Z"
          fill="#2f5d58"
        />
        <path
          d="M190 342C178 328 176 306 190 296C202 288 220 292 224 306L228 318L223 320L224 328C220 336 212 334 208 334L210 344Z"
          fill="#17100d"
        />
        <path d="M184 300C178 320 176 340 184 356C192 348 194 336 194 322Z" fill="#17100d" />
        <path
          d="M190 306C198 296 212 294 222 302"
          fill="none"
          stroke="#a9bd68"
          stroke-width="5"
          stroke-linecap="round"
        />
        <path
          d="M188 296l-3 -7M198 292l0 -8M208 291l4 -7M217 295l6 -5"
          stroke="#a9bd68"
          stroke-width="4"
          stroke-linecap="round"
        />
        <g transform="translate(256 390) rotate(8) scale(.46)">
          <Lyre />
        </g>
        <path
          d="M204 358C214 378 228 388 246 386"
          fill="none"
          stroke="#17100d"
          stroke-width="12"
          stroke-linecap="round"
        />
        <path
          d="M224 306L228 318L223 320M210 344C228 354 238 380 236 410L272 424"
          fill="none"
          stroke="#ffcf8a"
          stroke-width="2.500"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      {/* A doe, a hare and a bird listen */}
      <g fill="#17100d">
        <path d="M66 466C62 446 80 438 98 440C108 440 114 436 114 426L110 412L104 408L113 406C114 398 120 396 126 400L138 406C138 412 132 414 128 414C128 430 130 448 118 460C104 468 76 474 66 466Z" />
        <path d="M306 466C302 450 310 440 318 440C316 434 318 430 320 428L318 408C322 406 326 412 326 428L330 408C334 408 334 416 332 430C338 434 338 440 332 444C336 454 332 464 328 468Z" />
        <path d="M286 296q10 -10 20 0q10 -10 20 0q-10 -2 -20 8q-10 -10 -20 -8Z" />
      </g>
      <path
        d="M114 412L126 400L138 406M318 408L320 428"
        fill="none"
        stroke="#ffcf8a"
        stroke-width="2"
        opacity=".8"
      />
    </g>
  );
}
