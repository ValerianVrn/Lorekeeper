import { Grain, VaseBand, Waves } from './frame.tsx';
import { Pine } from './trees.tsx';

/** The Isthmus at noon: a strip of land between two seas, and the pines that Sinis bends. Drawn in 760 by 600, and wider for computers */
export function Isthmus() {
  return (
    <g>
      <defs>
        <linearGradient id="isthmus-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#c0683f" />
          <stop offset="1" stop-color="#fbdfae" />
        </linearGradient>
        <linearGradient id="isthmus-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8fa8a0" />
          <stop offset="1" stop-color="#2f5560" />
        </linearGradient>
        <linearGradient id="isthmus-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#e3a767" />
          <stop offset="1" stop-color="#8b4a28" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="320" fill="url(#isthmus-sky)" />
      <path
        d="M180 120 h120 M220 138 h150 M430 100 h110 M-200 130 h170 M780 126 h190 M840 146 h90"
        stroke="#fdeccb"
        stroke-width="6"
        stroke-linecap="round"
        opacity=".6"
      />
      <path
        d="M-600 296 C-460 250 -380 262 -290 280 C-160 236 -60 250 40 286 H700 C800 244 900 232 1010 268 C1160 230 1320 250 1500 288 V320 H-600 Z"
        fill="#b9704a"
        opacity=".7"
      />
      <rect x="-600" y="296" width="2100" height="304" fill="url(#isthmus-sea)" />
      <Waves
        rows={[
          [312, 4, '#d9e2cf'],
          [336, 7, '#7d9c98'],
          [366, 10, '#56807f'],
          [402, 13, '#3f6a70'],
          [446, 15, '#35606a'],
        ]}
      />
      <path
        d="M96 326 h40 l-8 10 h-26 Z M116 324 v-28 l18 24 Z M590 340 h46 l-8 12 h-30 Z M612 338 v-32 l20 28 Z"
        fill="#5e2417"
      />
      {/* The land goes on between the two */}
      <path
        d="M330 300 H384 C388 330 372 344 404 372 C460 412 620 430 780 470 C1010 500 1260 500 1500 520 V600 H-600 V520 C-360 500 -120 496 60 462 C200 432 290 410 322 372 C344 344 330 326 330 300 Z"
        fill="url(#isthmus-land)"
      />
      <path
        d="M330 300 C330 326 344 344 322 372 C290 410 200 432 60 462 C-120 496 -360 500 -600 520 M384 300 C388 330 372 344 404 372 C460 412 620 430 780 470 C1010 500 1260 500 1500 520"
        fill="none"
        stroke="#fbe3b0"
        stroke-width="5"
      />
      <path
        d="M356 304 C360 340 356 372 362 410 C370 470 340 530 330 600"
        fill="none"
        stroke="#b4683a"
        stroke-width="22"
        opacity=".45"
      />
      {/* Two pines bent to the ground, their ropes cut */}
      <g fill="none" stroke-linecap="round">
        <path
          d="M196 520 C186 420 200 330 270 290 C322 262 372 292 384 350"
          stroke="#4a2314"
          stroke-width="17"
        />
        <path d="M196 520 C186 420 200 330 270 290" stroke="#7a3a1e" stroke-width="5" />
        <path d="M384 350 C392 384 384 408 390 436" stroke="#d8c08a" stroke-width="5" />
        <path
          d="M390 436 l-10 16 M390 436 l8 18 M390 436 l0 20"
          stroke="#d8c08a"
          stroke-width="3"
        />
      </g>
      <path
        d="M316 268 C340 240 384 250 392 280 C424 284 432 322 410 342 C414 372 380 384 364 364 C338 372 320 346 334 326 C306 316 300 284 316 268 Z"
        fill="#3f4a26"
      />
      <path
        d="M322 274 C342 252 376 258 384 284 C410 290 416 316 402 332 C384 316 366 320 358 336 C342 326 334 322 336 312 C316 304 312 286 322 274 Z"
        fill="#76824a"
      />
      <path
        d="M190 470 l14 -4 M190 486 l16 -4 M192 502 l16 -4"
        stroke="#d8c08a"
        stroke-width="5"
        stroke-linecap="round"
      />
      <Pine x={560} y={478} scale={1.25} />
      <Pine x={40} y={500} scale={1.1} />
      <Pine x={-240} y={530} scale={1.6} />
      <Pine x={860} y={520} scale={1.6} />
      <Pine x={-470} y={530} scale={1.3} />
      <Pine x={1170} y={530} scale={1.4} />
      <path
        d="M120 550 q12 -14 20 0 M460 520 q12 -14 20 0 M600 560 q12 -14 20 0 M260 576 q12 -14 20 0"
        fill="none"
        stroke="#6f7a3e"
        stroke-width="4"
        stroke-linecap="round"
      />
      <VaseBand id="isthmus" />
      <Grain id="isthmus" />
    </g>
  );
}
