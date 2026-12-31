import { Grain, VaseBand, Waves } from './frame.tsx';

/** The mist that a cold cave breathes out in summer */
const COLD = [
  'M446 446C420 430 398 446 372 436S326 444 300 434',
  'M450 470C420 462 392 478 360 466S300 476 268 464',
  'M452 494C426 490 396 504 366 494S318 504 286 496',
];

/** Cape Ténare: the sea, a temple like a cave with Poséidon in front of it, and among the cracks one that breathes cold. Drawn in 760 by 600, and wider for computers */
export function Taenarum() {
  return (
    <g>
      <defs>
        <linearGradient id="taenarum-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4f86a8" />
          <stop offset="1" stop-color="#f3dcae" />
        </linearGradient>
        <linearGradient id="taenarum-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4c8a9c" />
          <stop offset="1" stop-color="#1f4a66" />
        </linearGradient>
        <linearGradient id="taenarum-rock" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#d8a878" />
          <stop offset="1" stop-color="#8a5638" />
        </linearGradient>
        <radialGradient id="taenarum-sun">
          <stop offset="0" stop-color="#fffbe2" />
          <stop offset=".25" stop-color="#fff0b8" stop-opacity=".9" />
          <stop offset="1" stop-color="#ffe49a" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="taenarum-crack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0c1418" />
          <stop offset="1" stop-color="#2f5260" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="600" fill="url(#taenarum-sky)" />
      <circle cx="96" cy="150" r="150" fill="url(#taenarum-sun)" />
      <rect x="-600" y="318" width="2100" height="200" fill="url(#taenarum-sea)" />
      <Waves
        rows={[
          [338, 5, '#9fd0d4'],
          [366, 7, '#7ab4c0'],
          [400, 9, '#5c9cb0'],
        ]}
        to={330}
      />
      {/* The cape */}
      <path
        d="M196 600C204 500 232 470 250 420C262 372 258 320 284 280C306 244 340 236 352 200C366 160 410 150 452 158C492 116 560 120 600 148C660 120 740 140 800 190C900 170 1010 200 1100 180C1240 160 1380 200 1500 180V600Z"
        fill="url(#taenarum-rock)"
      />
      <path
        d="M284 280C306 244 340 236 352 200C366 160 410 150 452 158C492 116 560 120 600 148C660 120 740 140 800 190"
        fill="none"
        stroke="#f0cd9c"
        stroke-width="5"
        stroke-linecap="round"
      />
      {/* Close to the middle, whole on a phone */}
      <g transform="translate(-54 0)">
        {/* The temple like a cave */}
        <path d="M470 440V262L574 206L678 262V440Z" fill="#c48a5c" />
        <path d="M448 268L574 198L700 268Z" fill="#e4bb8a" />
        <path d="M476 262L574 208L672 262Z" fill="#a8683e" />
        <path d="M452 268H696V284H452Z" fill="#f0d2a4" />
        <path
          d="M520 440V336C522 304 546 290 574 290C602 290 626 304 628 336V440Z"
          fill="#1f1512"
        />
        {[480, 636].map((x) => (
          <g key={x}>
            <path d={`M${x} 284H${x + 34}V296H${x}ZM${x} 428H${x + 34}V442H${x}Z`} fill="#f0d2a4" />
            <path d={`M${x + 5} 296H${x + 29}L${x + 31} 428H${x + 3}Z`} fill="#dba878" />
            <path d={`M${x + 12} 300V426M${x + 21} 300V426`} stroke="#a8683e" stroke-width="3" />
          </g>
        ))}
        {/* Poséidon, in stone, on his pedestal */}
        <g>
          <path d="M534 470H614V430H534ZM526 470H622V482H526Z" fill="#b9ae9c" />
          <path d="M534 430H614V440H534Z" fill="#e4dac6" />
          <path
            d="M554 430C552 400 552 380 558 362C548 356 544 344 548 330C554 316 594 316 600 330C604 344 600 356 592 362C598 380 598 400 594 430Z"
            fill="#d8cdb8"
          />
          <path
            d="M584 430C590 400 590 380 582 362C596 356 600 344 598 330C604 344 600 356 592 362C598 380 598 400 594 430Z"
            fill="#a89c88"
          />
          <path d="M596 334L630 308" stroke="#d8cdb8" stroke-width="13" stroke-linecap="round" />
          <path
            d="M552 336L536 366L548 384"
            fill="none"
            stroke="#d8cdb8"
            stroke-width="12"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle cx="574" cy="302" r="16" fill="#d8cdb8" />
          <path
            d="M560 304C562 326 570 334 574 334C580 334 588 326 590 304C584 312 566 312 560 304Z"
            fill="#a89c88"
          />
          <path
            d="M558 296C562 284 586 284 590 296"
            fill="none"
            stroke="#a89c88"
            stroke-width="5"
          />
          <path
            d="M634 430V252M618 250V268C618 280 650 280 650 268V250M612 254L618 244L624 254M628 250L634 238L640 250M644 254L650 244L656 254"
            fill="none"
            stroke="#e8d08a"
            stroke-width="5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M560 372C566 388 584 390 594 380M556 396C568 406 584 404 594 398"
            fill="none"
            stroke="#a89c88"
            stroke-width="3"
          />
        </g>
        <path
          d="M392 510C396 456 412 420 424 372C432 348 446 352 448 380C452 424 462 460 460 510Z"
          fill="url(#taenarum-crack)"
          stroke="#dcecee"
          stroke-width="4"
          stroke-linejoin="round"
        />
        <path
          d="M398 470l-8 -12M404 440l-10 -8M412 412l-10 -6M456 462l10 -10M453 432l10 -8M449 404l10 -8"
          stroke="#f3fbfb"
          stroke-width="4"
          stroke-linecap="round"
        />
      </g>
      {/* Cracks in the rock. Only one of them is cold */}
      <path
        d="M296 372C300 340 316 318 328 306C332 328 328 352 332 376ZM352 330C360 300 376 284 386 268C392 296 384 316 388 336ZM690 420C696 380 712 352 726 336C732 366 726 392 730 424Z"
        fill="#4a2c1e"
      />
      <path
        d="M-600 520C-400 500 -200 516 20 506C180 500 260 500 420 504S700 494 900 504S1300 496 1500 508V600H-600Z"
        fill="#a97a4c"
      />
      <path
        d="M-600 520C-400 500 -200 516 20 506C180 500 260 500 420 504S700 494 900 504S1300 496 1500 508"
        fill="none"
        stroke="#e0b880"
        stroke-width="4"
      />
      <g
        class="glow"
        transform="translate(-54 0)"
        fill="none"
        stroke="#eaf6f7"
        stroke-linecap="round"
      >
        {COLD.map((d, index) => (
          <path key={d} d={d} stroke-width={16 - 3 * index} opacity={0.62 - 0.1 * index} />
        ))}
      </g>
      <path
        d="M60 560q8 -20 4 -34M72 562q2 -18 14 -30M160 580q8 -22 2 -36M172 582q4 -18 16 -26M500 566q8 -20 4 -34M512 568q2 -16 14 -28M610 580q8 -22 2 -36M622 582q4 -18 16 -26M250 556q6 -16 2 -28M-120 566q8 -20 4 -34M780 566q8 -20 4 -34M960 576q8 -20 4 -34"
        fill="none"
        stroke="#7d8a4a"
        stroke-width="5"
        stroke-linecap="round"
      />
      <VaseBand id="taenarum" />
      <Grain id="taenarum" />
    </g>
  );
}
