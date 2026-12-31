import { Shade } from './cocytus.tsx';
import { Grain, VaseBand } from './frame.tsx';

const COLUMNS = [-540, -350, -160, 30, 222, 440, 650, 840, 1030, 1220];

/** The hall of Hadès: he and Perséphone sit side by side, hand in hand, painted like figures on a vase. Drawn in 760 by 600, and wider for computers */
export function HadesHall() {
  return (
    <g>
      <defs>
        <radialGradient id="hades-hall-dark" cx="50%" cy="45%" r="60%">
          <stop offset="0" stop-color="#3a2e2a" />
          <stop offset=".55" stop-color="#1a1412" />
          <stop offset="1" stop-color="#070606" />
        </radialGradient>
        <radialGradient
          id="hades-hall-fire"
          gradientUnits="userSpaceOnUse"
          cx="460"
          cy="330"
          r="330"
        >
          <stop offset="0" stop-color="#ffb070" stop-opacity=".34" />
          <stop offset="1" stop-color="#ff9a55" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="hades-hall-mist" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stop-color="#6f8f9c" stop-opacity=".5" />
          <stop offset="1" stop-color="#6f8f9c" stop-opacity="0" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="600" fill="url(#hades-hall-dark)" />
      <g opacity=".5">
        {COLUMNS.map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M0 130H84L74 150H10Z" fill="#1b0f0a" />
            <path d="M-4 108H88V130H-4Z" fill="#8a4526" />
            <path d="M14 150H70L62 600H22Z" fill="#8a4526" />
            <path d="M30 160V590M42 160V590M54 160V590" stroke="#4a2212" stroke-width="3" />
          </g>
        ))}
        <path d="M-600 62H1500V104H-600Z" fill="#6d331c" />
        <path d="M-600 104H1500M-600 66H1500" stroke="#c86f40" stroke-width="3" />
      </g>
      <g opacity=".5">
        <Shade x={-420} y={320} scale={1.05} />
        <Shade x={-330} y={332} scale={0.95} />
        <Shade x={-190} y={312} scale={1.1} />
        <Shade x={-60} y={326} scale={1} />
        <Shade x={60} y={300} scale={1.1} />
        <Shade x={130} y={330} scale={0.9} />
        <Shade x={700} y={320} scale={1} />
        <Shade x={780} y={310} scale={1.1} />
        <Shade x={900} y={326} scale={0.95} />
        <Shade x={1010} y={314} scale={1.05} />
        <Shade x={1130} y={328} scale={0.95} />
      </g>
      <rect class="torchlight" x="-600" width="2100" height="600" fill="url(#hades-hall-fire)" />
      {/* Small enough for whole faces on the smallest phone */}
      <g transform="translate(89 120) scale(.8)" stroke-linejoin="round" stroke-linecap="round">
        <path d="M214 520H690V600H214ZM246 490H660V520H246Z" fill="#6d331c" />
        <path d="M214 520H690M246 490H660" stroke="#dd8d57" stroke-width="3" />

        <path
          d="M268 505h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7h14v-7h12v7"
          fill="none"
          stroke="#c86f40"
          stroke-width="2"
        />

        <path d="M412 224H426V490H412ZM300 390H426V402H300ZM306 402H318V490H306Z" fill="#a9542f" />
        <path d="M406 224L419 200L432 224Z" fill="#dd8d57" />

        <path d="M614 236H628V490H614ZM502 390H628V402H502ZM508 402H520V490H508Z" fill="#a9542f" />
        <path d="M608 236L621 212L634 236Z" fill="#dd8d57" />

        <path
          d="M352 268C388 262 412 282 414 320L414 392H362L352 400L344 486H292C288 450 294 410 306 384C318 368 334 368 344 366Z"
          fill="#dd8d57"
        />

        <path
          d="M352 268C336 300 340 344 344 366M366 272C352 310 354 350 362 392M388 276C378 312 380 350 390 392M306 384C326 376 350 380 362 392M314 392C306 422 304 456 306 486M330 390C322 422 322 456 324 486"
          fill="none"
          stroke="#1b0f0a"
          stroke-width="2.4"
        />

        <path d="M344 292C330 312 312 320 296 318" fill="none" stroke="#dd8d57" stroke-width="13" />
        <path d="M294 190V486" stroke="#dd8d57" stroke-width="5" />
        <path d="M280 170C280 192 308 192 308 170" fill="none" stroke="#dd8d57" stroke-width="5" />

        <path
          d="M370 270C356 268 352 258 354 246C340 262 330 262 326 250L334 236L328 226L336 206C348 184 384 188 390 214C394 236 388 254 392 270Z"
          fill="#dd8d57"
        />

        <path
          d="M336 206C346 178 392 182 396 216C400 244 398 262 404 276C392 278 384 268 382 252C378 238 374 224 370 212C358 214 346 212 336 206Z"
          fill="#1b0f0a"
        />
        <path
          d="M326 250C332 262 344 258 354 246L364 232C366 256 352 284 330 284C322 272 322 260 326 250Z"
          fill="#1b0f0a"
        />

        <path d="M334 200C350 186 380 186 394 204" fill="none" stroke="#f2cf7a" stroke-width="6" />
        <path
          d="M339 221Q347 217 354 221M341 226Q347 229 352 225"
          fill="none"
          stroke="#1b0f0a"
          stroke-width="2.4"
        />
        <circle cx="345" cy="223" r="2.4" fill="#1b0f0a" />

        <path
          d="M556 278C590 272 614 292 616 326V392H566L556 400L548 486H496C492 450 498 410 510 384C522 368 538 368 548 366Z"
          fill="#efe3c8"
        />

        <path
          d="M556 278C542 306 544 344 548 366M570 282C558 316 558 352 566 392M592 288C584 318 584 352 594 392M510 384C530 376 554 380 566 392M516 392C508 422 508 456 510 486M534 390C526 422 526 456 528 486"
          fill="none"
          stroke="#7a3a1e"
          stroke-width="2.4"
        />
        <path d="M494 478H550" stroke="#b5532e" stroke-width="6" />

        <path
          d="M572 280C560 278 556 270 558 262C546 266 540 262 540 254L536 246L532 242L540 226C550 204 586 206 592 232C596 252 588 264 592 280Z"
          fill="#efdcc0"
        />

        <path
          d="M540 226C548 198 594 198 602 230C608 262 604 300 618 330C600 330 588 306 586 282C586 262 582 246 574 232C562 236 550 234 540 226Z"
          fill="#1b0f0a"
        />
        <path d="M538 220C552 202 584 200 600 220" fill="none" stroke="#f2cf7a" stroke-width="6" />
        <path
          d="M544 241Q551 237 558 241M546 246Q551 249 556 245"
          fill="none"
          stroke="#1b0f0a"
          stroke-width="2.2"
        />
        <circle cx="550" cy="243" r="2.2" fill="#1b0f0a" />

        <path d="M398 300C420 330 440 354 462 362" fill="none" stroke="#dd8d57" stroke-width="13" />
        <path d="M552 304C530 336 502 356 470 360" fill="none" stroke="#efdcc0" stroke-width="12" />

        <path d="M452 354C462 348 478 348 486 356C484 368 470 374 456 370Z" fill="#dd8d57" />
        <path d="M458 356C468 344 484 346 490 352C488 360 476 364 462 364Z" fill="#efdcc0" />
      </g>

      <rect x="-600" y="430" width="2100" height="170" fill="url(#hades-hall-mist)" />
      <VaseBand id="hades-hall" />
      <Grain id="hades-hall" />
    </g>
  );
}
