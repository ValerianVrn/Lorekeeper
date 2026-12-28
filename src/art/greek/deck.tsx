import { Grain, VaseBand, Waves } from './frame.tsx';

/** On the deck, in open sea, under the black sail. Drawn in 760 by 600, and wider for computers */
export function Deck() {
  return (
    <g>
      <defs>
        <linearGradient id="deck-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2d3a55" />
          <stop offset=".6" stop-color="#a86a55" />
          <stop offset="1" stop-color="#f0b679" />
        </linearGradient>
        <linearGradient id="deck-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7c5a58" />
          <stop offset=".5" stop-color="#2c3a50" />
          <stop offset="1" stop-color="#1a2436" />
        </linearGradient>
        <linearGradient id="deck-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b06a3c" />
          <stop offset="1" stop-color="#5a2c18" />
        </linearGradient>
        <linearGradient id="deck-sail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2a1a1c" />
          <stop offset="1" stop-color="#0d0709" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="340" fill="url(#deck-sky)" />
      <path
        d="M-600 318 C-400 296 -240 300 -120 316 C40 300 140 306 240 320 M560 322 C700 290 860 300 1000 318 C1180 296 1340 306 1500 316 V340 H-600 Z"
        fill="#6e4a4c"
      />
      <rect x="-600" y="328" width="2100" height="180" fill="url(#deck-sea)" />
      <Waves
        rows={[
          [346, 5, '#d99a72'],
          [370, 8, '#5d6076'],
          [404, 11, '#445068'],
          [448, 14, '#33405a'],
        ]}
      />
      <g fill="none" stroke="#f0ddc8" stroke-width="3.5" stroke-linecap="round" opacity=".8">
        <path d="M80 150 q12 -12 22 0 q10 -12 22 0 M150 184 q8 -9 16 0 q8 -9 16 0 M600 128 q12 -12 22 0 q10 -12 22 0" />
      </g>
      <path
        d="M176 30 H640 C612 110 616 190 652 262 C520 292 300 292 164 262 C200 190 204 110 176 30 Z"
        fill="url(#deck-sail)"
      />
      <path
        d="M290 30 C304 120 300 200 284 282 M408 30 V286 M526 30 C512 120 516 200 532 282 M190 120 C320 142 500 142 626 120 M184 208 C320 232 500 232 634 208"
        fill="none"
        stroke="#5b3a3a"
        stroke-width="3"
      />
      <path d="M398 0 H420 L426 600 H392 Z" fill="#6a3b24" />
      <path d="M412 0 H420 L426 600 H412 Z" fill="#47230f" />
      <path d="M392 330 H426 M391 344 H427 M391 358 H427" stroke="#c9a877" stroke-width="6" />
      <path
        d="M164 262 L-60 470 M652 262 L872 470 M400 20 L-240 440 M416 20 L1060 440"
        stroke="#a98a5e"
        stroke-width="3.5"
      />
      <path d="M-600 452 C-200 486 960 486 1500 452 V600 H-600 Z" fill="url(#deck-wood)" />
      <path
        d="M-600 452 C-200 486 960 486 1500 452"
        fill="none"
        stroke="#dd8d57"
        stroke-width="9"
      />
      <path
        d="M-600 506 C-200 530 960 530 1500 506 M-600 552 C-200 572 960 572 1500 552 M-90 476 L-150 600 M150 478 L126 600 M640 478 L676 600 M880 474 L950 600"
        fill="none"
        stroke="#3f1c10"
        stroke-width="3"
        opacity=".7"
      />
      <VaseBand id="deck" />
      <Grain id="deck" />
    </g>
  );
}
