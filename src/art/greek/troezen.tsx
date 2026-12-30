import { Grain, VaseBand, Waves } from './frame.tsx';
import { Cypress, Olive } from './trees.tsx';

/** Above Trézène, early in the morning: the rock that Égée placed, pushed aside. Drawn in 760 by 600, and wider for computers */
export function Troezen() {
  return (
    <g>
      <defs>
        <linearGradient id="troezen-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7d3a2a" />
          <stop offset=".5" stop-color="#dd8d57" />
          <stop offset="1" stop-color="#f9dca2" />
        </linearGradient>
        <radialGradient id="troezen-sun">
          <stop offset="0" stop-color="#fff4d2" />
          <stop offset=".25" stop-color="#ffe0a0" stop-opacity=".8" />
          <stop offset="1" stop-color="#ffc77a" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="troezen-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b4683a" />
          <stop offset="1" stop-color="#4c2115" />
        </linearGradient>
        <linearGradient id="troezen-rock" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d9a273" />
          <stop offset=".5" stop-color="#99593a" />
          <stop offset="1" stop-color="#4b2318" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="420" fill="url(#troezen-sky)" />
      <circle cx="350" cy="236" r="260" fill="url(#troezen-sun)" />
      <circle cx="350" cy="240" r="40" fill="#fff4d2" />
      <path
        d="M-600 300 C-480 226 -390 250 -300 200 C-210 156 -140 196 -70 236 C40 216 120 250 196 292 C300 300 420 302 520 268 C620 222 700 190 800 214 C920 170 1060 196 1180 246 C1300 226 1400 250 1500 286 V400 H-600 Z"
        fill="#b9704a"
        opacity=".6"
      />
      {/* The gulf, with the sea road he refuses */}
      <path d="M-600 296 H1500 V350 H-600 Z" fill="#e7a66c" />
      <Waves
        rows={[
          [310, 3, '#fbe3b0'],
          [324, 5, '#c57a4c'],
          [340, 6, '#a85f3b'],
        ]}
      />
      <path d="M392 312 h34 l-6 8 h-22 Z M408 311 v-22 l14 18 Z" fill="#5e2417" />
      <path
        d="M-600 380 V330 C-440 290 -300 330 -160 316 C-40 304 60 330 170 340 C300 352 420 352 540 334 C700 306 860 330 1000 316 C1180 300 1340 330 1500 318 V420 H-600 Z"
        fill="#8f4a2c"
      />
      {/* The walls of Trézène on their hill */}
      <path
        d="M560 330 V296 H584 V286 H604 V296 H640 V268 H684 V296 H716 V286 H736 V296 H764 V330 Z M-250 322 V294 H-222 V278 H-190 V294 H-150 V322 Z"
        fill="#6a2d1c"
      />
      <path d="M560 296 H764 M640 268 H684" stroke="#f2b980" stroke-width="3" opacity=".7" />
      <Cypress x={530} y={352} scale={0.42} />
      <Cypress x={556} y={360} scale={0.34} />
      <Cypress x={790} y={356} scale={0.5} />
      <Cypress x={-90} y={350} scale={0.5} />
      <Cypress x={-130} y={350} scale={0.4} />
      <path
        d="M-600 600 V404 C-420 372 -240 396 -60 380 C120 366 240 392 400 384 C560 376 760 392 920 376 C1140 364 1320 392 1500 378 V600 Z"
        fill="url(#troezen-ground)"
      />
      <Olive x={-60} y={432} scale={1.25} />
      <Olive x={690} y={424} scale={1.3} />
      <Olive x={-370} y={452} scale={1.5} />
      <Olive x={1010} y={446} scale={1.5} />
      {/* The hollow, and the great rock beside it */}
      <ellipse cx="316" cy="452" rx="122" ry="26" fill="#260e09" />
      <path d="M196 448 C230 424 400 424 438 448" fill="none" stroke="#e7a66c" stroke-width="4" />
      <path d="M262 456 l60 -9 4 7 -60 9 Z" fill="#f6dc93" />
      <path d="M322 440 l12 22" stroke="#d9a441" stroke-width="5" stroke-linecap="round" />
      <path d="M322 451 l20 -4" stroke="#fff0d6" stroke-width="5" stroke-linecap="round" />
      <path
        d="M352 458 c12 -6 26 -5 32 0 M358 464 c12 -5 24 -4 30 1"
        fill="none"
        stroke="#c98b5e"
        stroke-width="5"
        stroke-linecap="round"
      />
      <path
        d="M400 474 C376 430 380 372 420 336 C462 304 530 312 562 350 C592 390 590 446 566 480 C520 496 440 494 400 474 Z"
        fill="url(#troezen-rock)"
      />
      <path
        d="M420 336 C452 344 470 366 474 400 M474 400 C500 404 530 398 562 350 M474 400 C468 432 476 462 492 488"
        fill="none"
        stroke="#4b2318"
        stroke-width="4"
        stroke-linecap="round"
        opacity=".7"
      />
      <path
        d="M404 372 C416 350 434 338 456 334"
        fill="none"
        stroke="#fbdba6"
        stroke-width="5"
        stroke-linecap="round"
      />
      <path
        d="M90 500 q10 -14 16 0 M110 506 q8 -16 18 -2 M596 520 q10 -16 18 0 M620 514 q8 -14 16 0 M250 540 q8 -14 16 0 M-180 520 q10 -16 18 0 M860 516 q10 -16 18 0"
        fill="none"
        stroke="#6f7a3e"
        stroke-width="4"
        stroke-linecap="round"
      />
      <VaseBand id="troezen" />
      <Grain id="troezen" />
    </g>
  );
}
