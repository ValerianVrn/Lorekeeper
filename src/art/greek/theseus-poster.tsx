// Position, size and delay of each spark
const SPARKS = [
  [-20, 407, 3, 5.9],
  [-412, 604, 1.2, 3.3],
  [-156, 589, 1.6, 0.3],
  [328, 544, 1.2, 2.2],
  [97, 547, 1.2, 7.4],
  [-307, 444, 1.2, 5.2],
  [18, 355, 1.6, 0.4],
  [-288, 478, 3, 1.3],
  [-125, 622, 2.2, 5],
  [-190, 382, 1.6, 3.4],
  [95, 362, 1.2, 5.6],
  [456, 602, 3, 7],
  [53, 629, 3, 3.3],
  [-52, 422, 1.6, 0.7],
  [-32, 598, 3, 7.9],
  [359, 477, 1.2, 1.1],
  [29, 414, 2.2, 1.4],
  [441, 545, 1.2, 8.7],
  [-146, 615, 2.2, 3.1],
  [157, 634, 3, 5.2],
  [48, 365, 1.2, 8.5],
  [410, 363, 1.2, 6.6],
  [-27, 625, 3, 2.6],
  [230, 507, 1.2, 8.5],
  [-4, 416, 1.2, 4.4],
  [-114, 477, 1.6, 6.6],
  [18, 530, 3, 0.7],
  [359, 535, 2.2, 8],
  [35, 611, 2.2, 6.4],
  [174, 524, 1.6, 1.4],
  [-95, 407, 1.6, 5.9],
  [-536, 578, 1.6, 2.4],
  [-183, 404, 3, 4.8],
  [92, 394, 1.2, 4.1],
  [163, 616, 3, 3.6],
  [247, 383, 3, 5.7],
  [-154, 427, 1.2, 8.9],
  [342, 413, 1.2, 3.1],
  [-159, 382, 1.2, 5.1],
  [538, 381, 2.2, 5.5],
  [-149, 436, 3, 1.3],
  [-44, 507, 2.2, 4.3],
  [-126, 579, 3, 4.3],
  [78, 373, 1.6, 0.9],
  [-10, 465, 3, 7.5],
  [-230, 594, 1.2, 1.8],
] as const;

/** The Minotaur over Thésée. The middle of the drawing is at x = 600; it is 1200 wide, for computers */
export function TheseusPoster() {
  return (
    <g>
      <defs>
        <linearGradient id="theseus-poster-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#43170d" />
          <stop offset="0.45" stop-color="#230b07" />
          <stop offset="1" stop-color="#0f0403" />
        </linearGradient>
        <linearGradient id="theseus-poster-cloak">
          <stop offset="0" stop-color="#d8452a" />
          <stop offset="1" stop-color="#7a1a10" />
        </linearGradient>
        <linearGradient id="theseus-poster-col">
          <stop offset="0" stop-color="#7a2413" />
          <stop offset="0.5" stop-color="#a53a1e" />
          <stop offset="1" stop-color="#4a150c" />
        </linearGradient>
        <radialGradient id="theseus-poster-eye">
          <stop offset="0" stop-color="#ffb52e" stop-opacity="0.95" />
          <stop offset="1" stop-color="#ff5a1f" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="theseus-poster-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d2652f" />
          <stop offset="0.35" stop-color="#6d2412" />
          <stop offset="1" stop-color="#140605" />
        </linearGradient>
        <filter id="theseus-poster-gr" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 .1 0 0 0 0 .03 0 0 0 0 .02 0 0 0 .5 -.12" />
        </filter>
        <linearGradient id="theseus-poster-horn" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff0cf" />
          <stop offset="0.55" stop-color="#d79a5c" />
          <stop offset="1" stop-color="#5e2a15" />
        </linearGradient>
        <radialGradient id="theseus-poster-mist">
          <stop offset="0" stop-color="#ffb164" stop-opacity="0.75" />
          <stop offset="1" stop-color="#ff8a45" stop-opacity="0" />
        </radialGradient>
        <radialGradient
          id="theseus-poster-sky"
          gradientUnits="userSpaceOnUse"
          cx="0"
          cy="205"
          r="560"
        >
          <stop offset="0" stop-color="#ffcf86" />
          <stop offset="0.22" stop-color="#f28a43" />
          <stop offset="0.5" stop-color="#a8371c" />
          <stop offset="0.78" stop-color="#48130d" />
          <stop offset="1" stop-color="#180706" />
        </radialGradient>
        <radialGradient id="theseus-poster-sun">
          <stop offset="0" stop-color="#fff3cf" />
          <stop offset="0.7" stop-color="#ffd48c" />
          <stop offset="1" stop-color="#ffae5e" />
        </radialGradient>
        <linearGradient id="theseus-poster-wall">
          <stop offset="0" stop-color="#7d3018" />
          <stop offset="1" stop-color="#2a0e09" />
        </linearGradient>
      </defs>
      <g transform="translate(600 0)">
        <rect x="-600" y="-100" width="1200" height="1000" fill="url(#theseus-poster-sky)" />
        <circle cx="0" cy="205" r="178" fill="url(#theseus-poster-sun)" />
        <g opacity="0.75">
          <path d="M214.04 150 H285.96 L274.36 640 H225.64 Z" fill="url(#theseus-poster-col)" />
          <path d="M200.7 118 H299.3 V136 L284.8 154 H215.2 L200.7 136 Z" fill="#240c08" />
        </g>
        <g opacity="0.85">
          <path d="M329.12 150 H420.88 L406.08 640 H343.92 Z" fill="url(#theseus-poster-col)" />
          <path d="M312.1 118 H437.9 V136 L419.4 154 H330.6 L312.1 136 Z" fill="#240c08" />
        </g>
        <g opacity="0.95">
          <path d="M470.48 150 H589.52 L570.32 640 H489.68 Z" fill="url(#theseus-poster-col)" />
          <path d="M448.4 118 H611.6 V136 L587.6 154 H472.4 L448.4 136 Z" fill="#240c08" />
        </g>
        <path d="M190 84 H640 V118 H190 Z" fill="#240c08" opacity=".9" />
        <path d="M190 118 H640" stroke="#ff9a55" stroke-width="2" opacity=".6" />
        <g transform="scale(-1 1)">
          <g opacity="0.75">
            <path d="M214.04 150 H285.96 L274.36 640 H225.64 Z" fill="url(#theseus-poster-col)" />
            <path d="M200.7 118 H299.3 V136 L284.8 154 H215.2 L200.7 136 Z" fill="#240c08" />
          </g>
          <g opacity="0.85">
            <path d="M329.12 150 H420.88 L406.08 640 H343.92 Z" fill="url(#theseus-poster-col)" />
            <path d="M312.1 118 H437.9 V136 L419.4 154 H330.6 L312.1 136 Z" fill="#240c08" />
          </g>
          <g opacity="0.95">
            <path d="M470.48 150 H589.52 L570.32 640 H489.68 Z" fill="url(#theseus-poster-col)" />
            <path d="M448.4 118 H611.6 V136 L587.6 154 H472.4 L448.4 136 Z" fill="#240c08" />
          </g>
          <path d="M190 84 H640 V118 H190 Z" fill="#240c08" opacity=".9" />
          <path d="M190 118 H640" stroke="#ff9a55" stroke-width="2" opacity=".6" />
        </g>
        <rect
          x="-600"
          y="-100"
          width="1200"
          height="1000"
          filter="url(#theseus-poster-gr)"
          opacity=".55"
        />
        <path
          d="M0 178 C62 166 92 214 102 284 C112 330 132 346 166 360 C246 382 306 430 330 640 H0 Z"
          fill="url(#theseus-poster-body)"
        />
        <path
          d="M96 262 C106 322 126 344 166 360 C246 382 306 430 330 640"
          fill="none"
          stroke="#ff9d57"
          stroke-width="3.5"
          opacity=".85"
        />
        <path
          d="M58 330 C74 372 60 420 20 446 M120 372 C160 400 190 440 196 500 M94 300 L84 346 L104 330 L98 380 L122 352"
          fill="none"
          stroke="#7a2a17"
          stroke-width="3"
          opacity=".7"
          stroke-linecap="round"
        />
        <g transform="scale(-1 1)">
          <path
            d="M0 178 C62 166 92 214 102 284 C112 330 132 346 166 360 C246 382 306 430 330 640 H0 Z"
            fill="url(#theseus-poster-body)"
          />
          <path
            d="M96 262 C106 322 126 344 166 360 C246 382 306 430 330 640"
            fill="none"
            stroke="#ff9d57"
            stroke-width="3.5"
            opacity=".85"
          />
          <path
            d="M58 330 C74 372 60 420 20 446 M120 372 C160 400 190 440 196 500 M94 300 L84 346 L104 330 L98 380 L122 352"
            fill="none"
            stroke="#7a2a17"
            stroke-width="3"
            opacity=".7"
            stroke-linecap="round"
          />
        </g>
        <path
          d="M44 160 C96 170 152 152 170 76 C175 52 170 34 158 14 C158 66 136 106 98 118 C76 125 56 128 42 138 Z"
          fill="url(#theseus-poster-horn)"
        />
        <path
          d="M158 14 C170 34 175 52 170 76 C152 152 96 170 44 160"
          fill="none"
          stroke="#fff0cf"
          stroke-width="2.5"
          opacity=".9"
        />
        <path
          d="M62 130 C66 142 66 152 62 162 M82 124 C88 138 88 150 84 162 M103 116 C111 130 112 142 108 154"
          fill="none"
          stroke="#6b3418"
          stroke-width="2"
          opacity=".55"
        />
        <g transform="scale(-1 1)">
          <path
            d="M44 160 C96 170 152 152 170 76 C175 52 170 34 158 14 C158 66 136 106 98 118 C76 125 56 128 42 138 Z"
            fill="url(#theseus-poster-horn)"
          />
          <path
            d="M158 14 C170 34 175 52 170 76 C152 152 96 170 44 160"
            fill="none"
            stroke="#fff0cf"
            stroke-width="2.5"
            opacity=".9"
          />
          <path
            d="M62 130 C66 142 66 152 62 162 M82 124 C88 138 88 150 84 162 M103 116 C111 130 112 142 108 154"
            fill="none"
            stroke="#6b3418"
            stroke-width="2"
            opacity=".55"
          />
        </g>
        <path d="M56 180 C86 166 118 176 134 200 C108 216 76 210 58 200 Z" fill="#2a0e09" />
        <path d="M58 182 C86 170 114 178 134 200" fill="none" stroke="#ff9d57" stroke-width="2.5" />
        <path
          d="M0 142 C26 138 50 148 60 170 C66 200 56 236 47 268 C42 288 52 300 48 322 C42 346 22 356 0 357 Z"
          fill="#35120b"
        />
        <path d="M0 142 C16 140 30 143 40 150 L26 206 L20 280 L0 290 Z" fill="#5a2013" />
        <path
          d="M40 150 C52 156 60 166 60 176 C65 204 55 238 47 268 L38 262 C46 226 50 190 40 150 Z"
          fill="#8a3a1f"
        />
        <path d="M0 276 C24 274 42 284 48 306 C48 338 26 356 0 357 Z" fill="#6b2917" />
        <path d="M0 276 C24 274 40 282 46 298 C30 292 16 292 0 294 Z" fill="#a34f2c" />
        <path d="M9 306 C16 298 30 300 32 310 C28 320 14 322 9 306 Z" fill="#120504" />
        <path
          d="M0 333 C12 333 24 337 35 347"
          fill="none"
          stroke="#1a0705"
          stroke-width="3.5"
          stroke-linecap="round"
        />
        <path d="M4 226 L56 192 L58 208 L14 238 Z" fill="#160605" />
        <g transform="scale(-1 1)">
          <path d="M56 180 C86 166 118 176 134 200 C108 216 76 210 58 200 Z" fill="#2a0e09" />
          <path
            d="M58 182 C86 170 114 178 134 200"
            fill="none"
            stroke="#ff9d57"
            stroke-width="2.5"
          />
          <path
            d="M0 142 C26 138 50 148 60 170 C66 200 56 236 47 268 C42 288 52 300 48 322 C42 346 22 356 0 357 Z"
            fill="#35120b"
          />
          <path d="M0 142 C16 140 30 143 40 150 L26 206 L20 280 L0 290 Z" fill="#5a2013" />
          <path
            d="M40 150 C52 156 60 166 60 176 C65 204 55 238 47 268 L38 262 C46 226 50 190 40 150 Z"
            fill="#8a3a1f"
          />
          <path d="M0 276 C24 274 42 284 48 306 C48 338 26 356 0 357 Z" fill="#6b2917" />
          <path d="M0 276 C24 274 40 282 46 298 C30 292 16 292 0 294 Z" fill="#a34f2c" />
          <path d="M9 306 C16 298 30 300 32 310 C28 320 14 322 9 306 Z" fill="#120504" />
          <path
            d="M0 333 C12 333 24 337 35 347"
            fill="none"
            stroke="#1a0705"
            stroke-width="3.5"
            stroke-linecap="round"
          />
          <path d="M4 226 L56 192 L58 208 L14 238 Z" fill="#160605" />
        </g>
        <path
          d="M-40 150 C-30 128 30 128 40 150 L28 172 L20 156 L10 190 L0 160 L-10 190 L-20 156 L-28 172 Z"
          fill="#1d0906"
        />
        <g class="glow">
          <circle cx="33" cy="226" r="26" fill="url(#theseus-poster-eye)" />
          <path d="M16 236 L50 214 C50 228 38 238 16 236 Z" fill="#ffe9a6" />
          <g transform="scale(-1 1)">
            <circle cx="33" cy="226" r="26" fill="url(#theseus-poster-eye)" />
            <path d="M16 236 L50 214 C50 228 38 238 16 236 Z" fill="#ffe9a6" />
          </g>
        </g>
        <g transform="translate(0 -84)">
          <path d="M-190 622 H190 L560 900 H-560 Z" fill="url(#theseus-poster-floor)" />
          <path
            d="M-60 622 L-190 900 M60 622 L190 900 M-128 622 L-400 900 M128 622 L400 900 M-216 650 H216 M-262 690 H262 M-330 750 H330"
            stroke="#3a140b"
            stroke-width="2"
            opacity=".7"
          />
          <path d="M-26 646 H30 L96 900 H-90 Z" fill="#0b0302" opacity=".6" />
          <path d="M128 520 L178 498 V640 L128 622 Z" fill="#54200f" />
          <path d="M166 486 L262 440 V730 L166 656 Z" fill="url(#theseus-poster-wall)" />
          <path d="M240 420 L640 230 V900 H470 L240 724 Z" fill="#160706" />
          <path
            d="M128 520 L178 498 M166 486 L262 440 M240 420 L640 230"
            stroke="#ffab66"
            stroke-width="3"
            opacity=".85"
          />
          <path
            d="M176 512 l14 -7 v20 l-8 4 v-9 M202 500 l16 -8 v24 l-9 5 v-11 M230 487 l18 -9 v28 l-10 5 v-13"
            fill="none"
            stroke="#d86f3a"
            stroke-width="2"
            opacity=".8"
          />
          <path
            d="M262 452 l40 -19 v54 l-22 11 v-26 M326 422 l52 -25 v68 l-28 14 v-32 M404 385 l66 -31 v86 l-36 18 v-41 M500 340 l84 -40 v108 l-46 23 v-52"
            fill="none"
            stroke="#6b2a16"
            stroke-width="4"
          />
          <g transform="scale(-1 1)">
            <path d="M128 520 L178 498 V640 L128 622 Z" fill="#54200f" />
            <path d="M166 486 L262 440 V730 L166 656 Z" fill="url(#theseus-poster-wall)" />
            <path d="M240 420 L640 230 V900 H470 L240 724 Z" fill="#160706" />
            <path
              d="M128 520 L178 498 M166 486 L262 440 M240 420 L640 230"
              stroke="#ffab66"
              stroke-width="3"
              opacity=".85"
            />
            <path
              d="M176 512 l14 -7 v20 l-8 4 v-9 M202 500 l16 -8 v24 l-9 5 v-11 M230 487 l18 -9 v28 l-10 5 v-13"
              fill="none"
              stroke="#d86f3a"
              stroke-width="2"
              opacity=".8"
            />
            <path
              d="M262 452 l40 -19 v54 l-22 11 v-26 M326 422 l52 -25 v68 l-28 14 v-32 M404 385 l66 -31 v86 l-36 18 v-41 M500 340 l84 -40 v108 l-46 23 v-52"
              fill="none"
              stroke="#6b2a16"
              stroke-width="4"
            />
          </g>
          <g fill="none" stroke-linecap="round">
            <path
              d="M-56 570 C-96 616 -120 640 -70 662 C-20 684 60 676 50 706 C40 734 -70 722 -96 762 C-112 790 -60 820 -20 900"
              stroke="#ff4a2a"
              stroke-width="9"
              opacity=".32"
            />
            <path
              d="M-56 570 C-96 616 -120 640 -70 662 C-20 684 60 676 50 706 C40 734 -70 722 -96 762 C-112 790 -60 820 -20 900"
              stroke="#ffe0a8"
              stroke-width="2.8"
            />
          </g>
          <ellipse cx="6" cy="600" rx="150" ry="78" fill="url(#theseus-poster-mist)" />
          <path
            d="M-14 570 L-32 612 L-37 646 L-46 652 H-20 L-15 616 L4 584 Z M10 570 L26 608 L36 645 L56 652 H22 L10 616 L-2 584 Z"
            fill="#6b3820"
          />
          <path d="M-32 612 L-37 646 M26 608 L36 645" stroke="#ffc48a" stroke-width="2.5" />
          <path
            d="M-31 497 C-46 512 -58 536 -62 562 L-50 567 C-44 546 -34 532 -22 522 Z M31 497 C48 510 62 530 70 552 L59 560 C50 542 38 530 22 522 Z"
            fill="#7d4527"
          />
          <path
            d="M-31 497 C-46 512 -58 536 -62 562 M31 497 C48 510 62 530 70 552"
            fill="none"
            stroke="#ffc48a"
            stroke-width="2.5"
          />
          <circle cx="-56" cy="567" r="8" fill="#8f5230" />
          <circle cx="65" cy="559" r="8" fill="#8f5230" />
          <path
            d="M-26 514 H26 L33 586 L18 580 L6 590 L-8 581 L-20 589 L-32 582 Z"
            fill="#d8b98c"
          />
          <path
            d="M-32 498 C-14 488 14 488 32 498 C58 540 104 556 156 528 C142 574 104 606 58 616 C26 622 -6 612 -26 596 C-20 560 -26 530 -32 498 Z"
            fill="url(#theseus-poster-cloak)"
          />
          <path
            d="M-32 498 C-14 488 14 488 32 498 C58 540 104 556 156 528"
            fill="none"
            stroke="#ffc48a"
            stroke-width="2.5"
          />
          <path
            d="M-10 500 C-4 540 0 580 14 612 M10 500 C24 550 50 580 84 602 M24 506 C46 552 84 574 124 572"
            fill="none"
            stroke="#5a130b"
            stroke-width="3"
            opacity=".8"
          />
          <path d="M-8 474 H8 V496 H-8 Z" fill="#7d4527" />
          <ellipse cx="0" cy="464" rx="14" ry="17" fill="#160a07" />
          <g fill="#160a07">
            <circle cx="-11" cy="456" r="6" />
            <circle cx="-4" cy="449" r="7" />
            <circle cx="6" cy="449" r="7" />
            <circle cx="12" cy="457" r="6" />
            <circle cx="-12" cy="468" r="5" />
            <circle cx="12" cy="469" r="5" />
          </g>
          <path
            d="M-16 462 C-17 448 -8 441 1 441 C11 441 17 449 16 462"
            fill="none"
            stroke="#ffc48a"
            stroke-width="2.2"
          />
          <path d="M-14 465 C-6 470 6 470 14 465" fill="none" stroke="#e0633a" stroke-width="3.5" />
        </g>
      </g>
      <g transform="translate(600 0)">
        {SPARKS.map(([cx, cy, r, delay]) => (
          <circle
            key={`${cx} ${cy}`}
            class="spark"
            cx={cx}
            cy={cy}
            r={r}
            style={{ animationDelay: `-${delay}s` }}
          />
        ))}
      </g>
    </g>
  );
}
