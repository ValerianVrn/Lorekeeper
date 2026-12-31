import { Grain, VaseBand } from './frame.tsx';

/** One of the dead: a pale form without a face. Its head is at 0, 24 */
export const Shade = ({ x, y, scale }: Record<'x' | 'y' | 'scale', number>) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path
      d="M-22 120C-26 60 -24 20 0 0C24 20 26 60 22 120C10 134 -10 134 -22 120Z"
      fill="#8398a0"
    />
    <circle cy="24" r="10" fill="#c6d4d6" />
  </g>
);

const CROWD = [
  [-420, 330, 0.9],
  [-330, 344, 1],
  [-250, 326, 0.8],
  [-150, 340, 0.95],
  [-60, 330, 0.8],
  [30, 344, 0.9],
  [92, 330, 0.7],
  [262, 334, 0.66],
  [316, 342, 0.74],
  [372, 332, 0.66],
  [640, 336, 0.8],
  [716, 344, 0.95],
  [830, 330, 0.85],
  [940, 344, 1],
  [1080, 332, 0.85],
  [1220, 344, 0.95],
] as const;

/** The bank of the dead: black water, reeds, the boat of Charon, and shades as many as birds in the leaves. Drawn in 760 by 600, and wider for computers */
export function Cocytus() {
  return (
    <g>
      <defs>
        <linearGradient id="cocytus-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0c1013" />
          <stop offset=".6" stop-color="#24343a" />
          <stop offset="1" stop-color="#14191b" />
        </linearGradient>
        <radialGradient id="cocytus-glow">
          <stop offset="0" stop-color="#8fb4b8" stop-opacity=".62" />
          <stop offset="1" stop-color="#6f8f9c" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="cocytus-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3f5f66" />
          <stop offset="1" stop-color="#0e1518" />
        </linearGradient>
        <radialGradient id="cocytus-lamp">
          <stop offset="0" stop-color="#ffd08a" stop-opacity=".9" />
          <stop offset="1" stop-color="#ff9a55" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="600" fill="url(#cocytus-dark)" />
      <ellipse class="glow" cx="330" cy="330" rx="430" ry="210" fill="url(#cocytus-glow)" />
      {/* The roof of the world of the dead */}
      <path
        d="M-600 0H1500V150L1430 230L1390 160L1300 200L1240 130L1150 260L1090 150L990 190L930 120L850 240L790 150L700 176L650 116L596 210L550 126L470 150L420 100L360 172L310 110L230 146L180 104L116 220L60 130L-30 180L-90 120L-170 250L-230 140L-330 190L-390 120L-470 240L-530 150L-600 200Z"
        fill="#0a0c0e"
      />
      <path
        d="M116 220L60 130M596 210L550 126M850 240L790 150M-170 250L-230 140M360 172L310 110"
        stroke="#4a6066"
        stroke-width="3"
        opacity=".7"
      />
      <g opacity=".62">
        {CROWD.map(([x, y, scale]) => (
          <Shade key={x} x={x} y={y} scale={scale} />
        ))}
      </g>
      <path
        d="M-600 430C-300 416 0 434 300 424S900 432 1500 420V540H-600Z"
        fill="url(#cocytus-water)"
      />
      <path
        d="M-520 456H-380M-260 474H-140M-40 452H60M120 486H250M300 458H380M560 476H700M760 454H900M1000 480H1160"
        stroke="#9fc0c2"
        stroke-width="3"
        stroke-linecap="round"
        opacity=".5"
      />
      {/* Charon has just let someone off */}
      <g>
        <circle class="torchlight" cx="216" cy="352" r="86" fill="url(#cocytus-lamp)" />
        <path
          d="M64 432C84 466 236 466 268 428L282 414C252 440 96 444 52 416Z"
          fill="#3a2418"
          stroke="#c86f40"
          stroke-width="2.500"
        />
        <path
          d="M206 424V340M206 340H222"
          stroke="#8a5a34"
          stroke-width="5"
          stroke-linecap="round"
        />
        <path d="M214 344H232V366H214Z" fill="#ffd08a" stroke="#3a2418" stroke-width="3" />
        <path d="M118 432C114 390 118 356 134 344C150 348 162 380 160 436Z" fill="#a9542f" />
        <path d="M120 372C126 328 148 322 156 340C160 352 156 362 148 366Z" fill="#7a3a1e" />
        <path
          d="M140 344C150 340 156 346 154 354L150 372C144 376 138 368 138 358Z"
          fill="#dd8d57"
        />
        <path d="M144 360C152 362 152 380 146 390C140 384 138 370 144 360Z" fill="#e8e0d0" />
        <circle cx="149" cy="352" r="1.800" fill="#1b0f0a" />
        <path d="M150 384L176 372" stroke="#dd8d57" stroke-width="8" stroke-linecap="round" />
        <path d="M192 300L162 470" stroke="#8a5a34" stroke-width="5" stroke-linecap="round" />
      </g>
      {/* Black mud, and ugly reeds */}
      <path
        d="M-600 520C-380 500 -160 524 80 508S480 520 720 506S1200 522 1500 506V600H-600Z"
        fill="#17130f"
      />
      <path
        d="M-600 520C-380 500 -160 524 80 508S480 520 720 506S1200 522 1500 506"
        fill="none"
        stroke="#56706e"
        stroke-width="3"
        opacity=".8"
      />
      <g fill="none" stroke="#4a5c3e" stroke-width="6" stroke-linecap="round">
        <path d="M22 560C26 500 14 460 20 420M44 566C42 510 56 480 52 444M4 570C0 520 -14 500 -16 470M330 566C334 520 326 494 330 466M350 570C350 530 362 508 360 484M664 560C660 500 672 470 668 430M688 566C690 516 702 490 704 456M-200 566C-196 510 -208 480 -204 440M-180 570C-180 520 -168 500 -170 466M860 566C864 510 852 480 856 440M1040 566C1036 516 1048 490 1044 456" />
      </g>
      <path
        d="M20 432V404M52 456V430M330 478V454M668 442V414M704 468V442M-204 452V424M856 452V424M1044 468V440"
        stroke="#6a4a2e"
        stroke-width="11"
        stroke-linecap="round"
      />
      <VaseBand id="cocytus" />
      <Grain id="cocytus" />
    </g>
  );
}
