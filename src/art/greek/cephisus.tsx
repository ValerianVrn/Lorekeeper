import { Grain, VaseBand, Waves } from './frame.tsx';
import { Olive } from './trees.tsx';

/** The Céphise at dawn: clear water, a fig tree, a small altar, and Athens on its rock. Drawn in 760 by 600, and wider for computers */
export function Cephisus() {
  return (
    <g>
      <defs>
        <linearGradient id="cephisus-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8a5a62" />
          <stop offset=".55" stop-color="#e2a07a" />
          <stop offset="1" stop-color="#fdebc2" />
        </linearGradient>
        <linearGradient id="cephisus-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f3d7a6" />
          <stop offset=".4" stop-color="#8fb0ad" />
          <stop offset="1" stop-color="#3c6670" />
        </linearGradient>
        <linearGradient id="cephisus-bank" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#93955a" />
          <stop offset="1" stop-color="#4a4a28" />
        </linearGradient>
        <linearGradient id="cephisus-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff2d4" stop-opacity="0" />
          <stop offset=".5" stop-color="#fff2d4" stop-opacity=".55" />
          <stop offset="1" stop-color="#fff2d4" stop-opacity="0" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="400" fill="url(#cephisus-sky)" />
      <path
        d="M-600 316 C-460 262 -300 280 -160 262 C-20 238 80 268 190 290 H520 C640 256 780 240 920 268 C1100 232 1300 262 1500 290 V360 H-600 Z"
        fill="#b9785c"
        opacity=".7"
      />
      {/* Athens: walls of large stones on the rock, no marble temple yet */}
      <path d="M248 322 C262 282 270 256 296 244 H436 C462 256 474 286 492 322 Z" fill="#9a5a42" />
      <path
        d="M400 244 H436 C462 256 474 286 492 322 H430 C430 290 420 262 400 244 Z"
        fill="#7a4032"
      />
      <path d="M290 246 V222 H316 V230 H340 V204 H398 V230 H418 V222 H442 V246 Z" fill="#a9674a" />
      <path d="M286 222 H320 M336 204 H402 M414 222 H446" stroke="#fbdba6" stroke-width="5" />
      <path d="M356 246 V222 H378 V246 Z" fill="#5a2b20" />
      <path
        d="M-600 380 V330 C-420 316 -200 336 0 324 C220 312 420 334 640 322 C900 310 1200 336 1500 320 V380 Z"
        fill="#8b8450"
      />
      <rect x="-600" y="296" width="2100" height="70" fill="url(#cephisus-mist)" />
      <Olive x={600} y={356} scale={0.6} />
      <Olive x={160} y={350} scale={0.5} />
      <Olive x={-60} y={360} scale={0.7} />
      <Olive x={900} y={362} scale={0.8} />
      <Olive x={-330} y={370} scale={0.9} />
      <Olive x={1190} y={370} scale={0.9} />
      <path
        d="M-600 372 C-300 356 -40 366 200 360 C420 356 700 370 1500 356 V600 H-600 Z"
        fill="url(#cephisus-water)"
      />
      <Waves
        rows={[
          [382, 4, '#fff2d4'],
          [404, 6, '#c9dccb'],
          [432, 9, '#a9c8c2'],
          [466, 12, '#7da5a5'],
        ]}
      />
      <g stroke="#6f7a3e" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M500 420 q4 -40 -6 -74 M514 424 q0 -44 10 -84 M528 424 q6 -30 20 -56 M-150 420 q4 -40 -6 -74 M-136 424 q0 -44 10 -84 M940 420 q4 -40 -6 -74 M954 424 q0 -44 10 -84" />
      </g>
      <path
        d="M492 350 q-4 -16 2 -26 M524 344 q0 -16 6 -24 M-158 350 q-4 -16 2 -26 M932 350 q-4 -16 2 -26"
        stroke="#8a5a2b"
        stroke-width="8"
        stroke-linecap="round"
      />
      <path
        d="M-600 600 V470 C-380 440 -180 456 20 470 C160 480 250 506 360 516 C500 524 620 496 760 476 C1000 446 1260 462 1500 446 V600 Z"
        fill="url(#cephisus-bank)"
      />
      <path
        d="M-600 470 C-380 440 -180 456 20 470 C160 480 250 506 360 516 C500 524 620 496 760 476 C1000 446 1260 462 1500 446"
        fill="none"
        stroke="#d5d08c"
        stroke-width="5"
      />
      {/* The fig tree of Phytalos */}
      <Olive x={-10} y={492} scale={1.9} tone="#7f9a52" shade="#465a30" />
      <g fill="#6a3352">
        <path d="M-70 196 c-9 10 -8 22 2 22 c10 0 11 -12 -2 -22 Z M40 206 c-9 10 -8 22 2 22 c10 0 11 -12 -2 -22 Z M96 244 c-9 10 -8 22 2 22 c10 0 11 -12 -2 -22 Z M-20 268 c-9 10 -8 22 2 22 c10 0 11 -12 -2 -22 Z M126 196 c-9 10 -8 22 2 22 c10 0 11 -12 -2 -22 Z" />
      </g>
      {/* The altar of Zeus Meilichios */}
      <g>
        <path d="M296 520 V452 H372 V520 Z" fill="#c9a071" />
        <path d="M348 452 H372 V520 H348 Z" fill="#94653f" />
        <path d="M284 436 H384 V454 H284 Z M286 514 H382 V530 H286 Z" fill="#dcb585" />
        <path d="M296 476 H372 M322 454 V476 M340 476 V514" stroke="#7a4a2c" stroke-width="3" />
        <path
          d="M322 434 C312 424 318 410 328 398 C332 408 344 410 342 424 C341 432 334 436 322 434 Z"
          fill="#ff9a3d"
        />
        <path
          d="M334 394 C322 370 350 354 336 326 C330 306 350 296 344 274"
          fill="none"
          stroke="#fff2d4"
          stroke-width="7"
          stroke-linecap="round"
          opacity=".5"
        />
      </g>
      <path
        d="M180 540 q12 -16 20 0 M430 556 q12 -16 20 0 M560 530 q12 -16 20 0 M80 566 q12 -16 20 0 M680 556 q12 -16 20 0"
        fill="none"
        stroke="#c2c47a"
        stroke-width="4"
        stroke-linecap="round"
      />
      <VaseBand id="cephisus" />
      <Grain id="cephisus" />
    </g>
  );
}
