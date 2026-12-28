import { Grain, VaseBand, Waves } from './frame.tsx';
import { Ship } from './ship.tsx';

/** The port of Athens at sunset, the rock of the Acropolis behind. Drawn in 760 by 600, and wider for computers */
export function Harbour() {
  return (
    <g>
      <defs>
        <linearGradient id="harbour-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4a1a14" />
          <stop offset=".45" stop-color="#a5472a" />
          <stop offset=".8" stop-color="#e79a5a" />
          <stop offset="1" stop-color="#f6c98a" />
        </linearGradient>
        <linearGradient id="harbour-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b9603a" />
          <stop offset=".35" stop-color="#5c2a20" />
          <stop offset="1" stop-color="#1c0f0d" />
        </linearGradient>
        <radialGradient id="harbour-sun">
          <stop offset="0" stop-color="#fff0c8" />
          <stop offset=".3" stop-color="#ffd48c" stop-opacity=".8" />
          <stop offset="1" stop-color="#ffb36a" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="400" fill="url(#harbour-sky)" />
      <circle cx="470" cy="300" r="230" fill="url(#harbour-sun)" />
      <circle cx="470" cy="312" r="46" fill="#fff0c8" />
      <g fill="none" stroke="#ffcf9a" stroke-linecap="round" opacity=".5">
        <path
          d="M-120 130 H80 M20 150 H190 M560 110 H760 M640 132 H900 M300 92 H420"
          stroke-width="5"
        />
      </g>
      {/* The rock, with walls of large stones and a hall: no marble temple yet */}
      <path
        d="M-600 392 V300 C-420 286 -330 296 -240 262 L-196 196 L-150 178 H58 L96 200 L128 262 C200 290 262 300 330 372 V392 Z"
        fill="#6b2a1c"
      />
      <path
        d="M58 178 L96 200 L128 262 C200 290 262 300 330 372 H150 C120 300 92 250 58 178 Z"
        fill="#4c1c14"
      />
      <path d="M-170 178 V150 H-128 V160 H-60 V126 H20 V160 H64 V178 Z" fill="#8c3d25" />
      <path d="M-66 126 L-20 102 L26 126 Z" fill="#a5502f" />
      <path
        d="M-150 178 H58 M-160 190 H76 M-168 166 h20 m12 0 h22 m14 0 h18 m56 0 h20 m10 0 h18"
        stroke="#3c140e"
        stroke-width="2.5"
        fill="none"
      />
      <path
        d="M-44 160 V136 M-28 160 V136 M-12 160 V136 M4 160 V136"
        stroke="#3c140e"
        stroke-width="5"
      />
      <rect x="-600" y="372" width="2100" height="228" fill="url(#harbour-sea)" />
      <path
        d="M420 384 H520 M404 398 H540 M430 412 H512 M396 428 H552 M440 446 H500 M420 466 H530"
        stroke="#ffd48c"
        stroke-width="4"
        stroke-linecap="round"
        opacity=".8"
      />
      <Waves
        rows={[
          [404, 5, '#d98453'],
          [436, 8, '#8a4526'],
          [482, 11, '#6d3522'],
        ]}
      />
      <g transform="translate(560 418) scale(1.02)">
        <Ship sail="#1a0f10" />
      </g>
      <path d="M-600 600 V520 H330 L352 540 V600 Z" fill="#3b1c12" />
      <path d="M-600 520 H330 L352 540 H-600 Z" fill="#8a4a2c" />
      <path
        d="M-600 562 H352 M-520 540 V562 M-400 540 V562 M-280 540 V562 M-160 540 V562 M-40 540 V562 M80 540 V562 M200 540 V562 M300 540 V562 M-460 562 V600 M-340 562 V600 M-100 562 V600 M20 562 V600 M140 562 V600 M260 562 V600"
        stroke="#1f0d08"
        stroke-width="3"
        fill="none"
      />
      <path d="M296 520 V492 H314 V520 Z" fill="#6a3b24" />
      <path d="M314 502 C380 512 420 480 440 452" fill="none" stroke="#c9a877" stroke-width="4" />
      <VaseBand id="harbour" />
      <Grain id="harbour" />
    </g>
  );
}
