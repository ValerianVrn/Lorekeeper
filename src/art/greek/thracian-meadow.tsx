import { Grain, VaseBand } from './frame.tsx';
import { Cypress, Olive, Pine } from './trees.tsx';

/** A clearing in Thrace, dressed for a wedding: the trees lean in to listen. Drawn in 760 by 600, and wider for computers */
export function ThracianMeadow() {
  return (
    <g>
      <defs>
        <linearGradient id="thracian-meadow-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5f7f9a" />
          <stop offset=".55" stop-color="#e8b98a" />
          <stop offset="1" stop-color="#ffe2a8" />
        </linearGradient>
        <radialGradient id="thracian-meadow-sun">
          <stop offset="0" stop-color="#fff3cc" stop-opacity=".95" />
          <stop offset="1" stop-color="#ffdf9a" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="thracian-meadow-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#93a457" />
          <stop offset="1" stop-color="#4c6234" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="600" fill="url(#thracian-meadow-sky)" />
      <circle cx="350" cy="250" r="250" fill="url(#thracian-meadow-sun)" />
      {/* Rhodope and Hémus */}
      <path
        d="M-600 350L-440 220L-330 300L-180 160L-40 290L70 190L190 300L300 236L420 306L540 170L660 280L800 180L960 310L1120 200L1280 300L1500 210V460H-600Z"
        fill="#8c8a94"
      />
      <path
        d="M-180 160L-214 192L-184 196L-160 214L-146 190ZM70 190L40 216L66 220L90 236L102 218ZM540 170L506 200L534 204L558 226L574 202ZM800 180L770 208L798 212L822 226L834 206ZM1120 200L1090 224L1120 228L1146 240L1158 222ZM-440 220L-468 244L-440 248L-414 260L-404 244Z"
        fill="#f3ece0"
      />
      <path
        d="M-600 380C-380 330 -160 350 60 350S480 330 700 350S1200 330 1500 366V480H-600Z"
        fill="#74884a"
      />
      {/* They come closer when he sings, and bend towards the middle */}
      <g transform="rotate(9 60 432)">
        <Pine x={60} y={436} scale={0.98} />
      </g>
      <g transform="rotate(7 176 410)">
        <Cypress x={176} y={414} scale={0.74} />
      </g>
      <g transform="rotate(-8 660 436)">
        <Olive x={650} y={440} scale={1.24} />
      </g>
      <g transform="rotate(-7 520 410)">
        <Cypress x={520} y={412} scale={0.7} />
      </g>
      <g transform="rotate(8 -150 440)">
        <Olive x={-150} y={446} scale={1.2} />
      </g>
      <Cypress x={-290} y={436} scale={0.96} />
      <Pine x={-440} y={450} scale={1.05} />
      <Pine x={880} y={446} scale={1.1} />
      <Cypress x={1020} y={440} scale={0.98} />
      <Olive x={1200} y={450} scale={1.3} />
      {/* Garlands from tree to tree */}
      <path
        d="M92 262C160 330 240 330 300 292S450 292 500 306S600 316 630 296"
        fill="none"
        stroke="#5f7a3a"
        stroke-width="8"
        stroke-linecap="round"
      />
      {[
        [112, 282, 0],
        [146, 304, 1],
        [184, 317, 2],
        [222, 318, 0],
        [258, 310, 1],
        [294, 295, 2],
        [336, 285, 0],
        [380, 284, 1],
        [424, 289, 2],
        [468, 299, 0],
        [512, 308, 1],
        [556, 312, 2],
        [598, 307, 0],
      ].map(([x = 0, y = 0, kind = 0]) => (
        <g key={x} fill={['#f7efe0', '#d8596a', '#eab03c'][kind]}>
          <circle cx={x - 5} cy={y} r="6" />
          <circle cx={x + 5} cy={y} r="6" />
          <circle cx={x} cy={y - 6} r="6" />
          <circle cx={x} cy={y + 5} r="6" />
          <circle cx={x} cy={y} r="3.400" fill="#8a4a1e" />
        </g>
      ))}
      <path
        d="M-600 430C-340 404 -80 424 180 416S640 408 900 420S1300 410 1500 424V600H-600Z"
        fill="url(#thracian-meadow-grass)"
      />
      {/* A doe lies down, a hare sits up: nobody is afraid here */}
      <g>
        <path
          d="M282 462C276 436 300 424 330 428C346 430 356 424 358 408L352 388L342 380L356 378C358 366 368 364 376 370L396 380C396 388 388 390 380 390C380 414 384 440 366 456C346 470 300 474 282 462Z"
          fill="#a9683a"
        />
        <path d="M282 462C296 472 344 470 366 456C356 474 300 484 270 474Z" fill="#7a4424" />
        <circle cx="376" cy="378" r="2.400" fill="#1b0f0a" />
        <path
          d="M300 440h.1M318 436h.1M312 450h.1M332 444h.1"
          stroke="#f3dfc0"
          stroke-width="6"
          stroke-linecap="round"
        />
      </g>
      <g fill="#8a7460">
        <path d="M438 470C432 446 444 432 456 432C454 424 456 418 460 416L456 386C462 382 468 392 468 414L472 386C480 386 480 398 476 418C484 424 484 434 476 438C482 452 478 466 470 472Z" />
        <circle cx="471" cy="426" r="2.200" fill="#1b0f0a" />
      </g>
      <path
        d="M176 470C184 450 220 446 236 460C246 470 240 480 222 482H184C174 480 172 476 176 470ZM548 474C556 460 590 458 600 470C606 480 596 486 582 486H556C546 484 544 480 548 474Z"
        fill="#b5aa98"
      />
      <path
        d="M184 466C194 456 214 456 224 462M556 470C566 464 580 464 590 470"
        fill="none"
        stroke="#e2d9c6"
        stroke-width="4"
        stroke-linecap="round"
      />
      {/* Tall grass in front */}
      <path
        d="M-40 600C-36 560 -48 540 -62 520M0 600C4 556 16 536 24 512M56 600C52 566 40 548 30 534M110 600C114 560 130 540 142 526M170 600C168 570 156 556 148 544M236 600C240 566 254 548 268 534M300 600C298 574 286 560 276 550M372 600C378 566 390 550 404 536M440 600C438 570 424 556 414 546M508 600C512 564 528 546 540 532M570 600C568 572 556 558 548 546M640 600C646 560 660 540 674 524M706 600C702 566 692 548 682 536M-160 600C-154 560 -140 540 -130 520M-280 600C-284 566 -296 548 -308 536M-420 600C-414 562 -400 544 -390 528M820 600C826 560 840 542 850 524M960 600C956 566 944 550 934 538M1100 600C1106 562 1120 544 1130 526"
        fill="none"
        stroke="#7d9148"
        stroke-width="6"
        stroke-linecap="round"
      />
      {[
        [40, 556, 0],
        [128, 574, 1],
        [214, 548, 0],
        [330, 566, 1],
        [462, 552, 0],
        [560, 576, 1],
        [640, 552, 0],
        [-90, 560, 1],
        [-240, 556, 0],
        [780, 566, 1],
        [900, 552, 0],
      ].map(([x = 0, y = 0, kind]) => (
        <g key={x} fill={kind ? '#e8707a' : '#fff6e0'}>
          <circle cx={x - 5} cy={y} r="5" />
          <circle cx={x + 5} cy={y} r="5" />
          <circle cx={x} cy={y - 6} r="5" />
          <circle cx={x} cy={y} r="3" fill="#d9a441" />
        </g>
      ))}
      <VaseBand id="thracian-meadow" />
      <Grain id="thracian-meadow" />
    </g>
  );
}
