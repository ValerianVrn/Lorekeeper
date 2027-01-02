import type { ComponentChildren } from 'preact';
import type { ForgeArt } from '../keeper.ts';

const SKIN = '#b87445';
const SHADE = '#8a4c2a';
const LINE = '#6b371d';

/** The wall of the cave, brick by brick, further than any window */
const BRICKS = Array.from({ length: 12 }, (_, row) =>
  Array.from(
    { length: 23 },
    (_, place) => `M${-900 + 118 * place + (row % 2 ? 59 : 0)} ${62 * row}h108v52h-108z`,
  ).join(''),
).join('');
/** x, y, size, when each begins, and its two colours */
const FLAMES = [
  [196, 520, 1.9, -0.2, '#ff9a35', '#ffdf80'],
  [300, 500, 2.3, -1.1, '#f57a28', '#ffc050'],
  [500, 500, 2.3, -0.7, '#f57a28', '#ffc050'],
  [606, 520, 1.9, -1.5, '#ff9a35', '#ffdf80'],
] as const;
const EMBERS = Array.from({ length: 16 }, (_, index) => ({
  x: 170 + ((index * 97) % 470),
  size: 2 + (index % 3) * 0.7,
  delay: -((index * 7) % 40) / 10,
  drift: ((index * 31) % 90) - 45,
}));
/** Direction and reach of the sparks of a blow */
const SPARKS = Array.from({ length: 14 }, (_, index) => ({
  turn: -172 + 13 * index,
  far: 100 + ((index * 37) % 90),
}));
const ELBOW = '566px 436px';
const WRIST = '670px 394px';

/** Héphaïstos in the cave of the volcano, bearded, with his cap, his hammer and his tongs */
function Drawing({ children }: { children?: ComponentChildren }) {
  return (
    <>
      <defs>
        <radialGradient id="forge-fire" cx=".5" cy=".75" r=".8">
          <stop offset="0" stop-color="#ffd468" />
          <stop offset=".35" stop-color="#f5842c" />
          <stop offset=".75" stop-color="#a8331a" />
          <stop offset="1" stop-color="#5a160f" />
        </radialGradient>
        <radialGradient id="forge-glow">
          <stop offset="0" stop-color="#ffb04a" stop-opacity=".75" />
          <stop offset="1" stop-color="#ff7a2a" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="forge-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#160605" stop-opacity="0" />
          <stop offset="1" stop-color="#160605" />
        </linearGradient>
      </defs>
      <rect x="-900" width="2600" height="760" fill="#2a100c" />
      <path d={BRICKS} fill="#38160f" />
      <Hearth />
      <g class="keeper-breath">
        <Smith />
      </g>
      <path d="M238 440L172 540" stroke={SHADE} stroke-width="78" stroke-linecap="round" />
      <path d="M234 436L166 534" stroke={SKIN} stroke-width="58" stroke-linecap="round" />
      <Anvil />
      <ellipse class="keeper-glow" cx="410" cy="515" rx="270" ry="130" fill="url(#forge-glow)" />
      <g class="forge-weapon">{children}</g>
      <LeftHand />
      <Hammer />
      <g transform="translate(400 508)" stroke="#fff0b0" stroke-width="5" stroke-linecap="round">
        {SPARKS.map(({ turn }, index) => (
          <path
            key={turn}
            class="forge-spark"
            opacity="0"
            d={`M0 0H${10 + ((index * 5) % 10)}`}
            transform={`rotate(${turn})`}
          />
        ))}
      </g>
      <rect x="-900" y="520" width="2600" height="240" fill="url(#forge-dark)" />
    </>
  );
}

/** A vault of stone, the fire, and tongs on the wall */
const Hearth = () => (
  <>
    <path d="M104 700V330C104 150 230 44 400 44S696 150 696 330V700Z" fill="#5c2617" />
    <path
      d="M104 330C104 150 230 44 400 44S696 150 696 330"
      fill="none"
      stroke="#8c4124"
      stroke-width="10"
    />
    <path
      d="M104 420H146M104 320H148M128 218L166 240M200 122L226 156M304 60L314 102M400 44V86M496 60L486 102M600 122L574 156M672 218L634 240M696 320H652M696 420H654"
      stroke="#2a100c"
      stroke-width="6"
    />
    <path d="M146 700V336C146 180 252 86 400 86S654 180 654 336V700Z" fill="url(#forge-fire)" />
    {FLAMES.map(([x, y, size, delay, outer, inner]) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
        <g class="forge-flame" style={{ animationDelay: `${delay}s` }}>
          <path
            d="M-44 0C-60 -50 -20 -70 -26 -130C10 -104 16 -84 12 -62C26 -70 30 -84 28 -98C56 -64 58 -26 42 0Z"
            fill={outer}
          />
          <path d="M-22 0C-30 -30 -8 -42 -8 -76C14 -54 26 -26 20 0Z" fill={inner} />
        </g>
      </g>
    ))}
    <g fill="#ffe08a">
      {EMBERS.map(({ x, size, delay, drift }) => (
        <circle
          key={x}
          class="forge-ember"
          cx={x}
          cy="470"
          r={size}
          style={{ animationDelay: `${delay}s`, '--x': `${drift}px` }}
        />
      ))}
    </g>
    <path
      d="M718 200L734 280C742 304 736 320 726 332M742 200L724 280C714 304 720 320 732 332"
      fill="none"
      stroke="#1a0b08"
      stroke-width="9"
      stroke-linecap="round"
    />
  </>
);

/** His body in its apron, and his head */
const Smith = () => (
  <g transform="translate(200 50) scale(1.25)">
    <path
      d="M-28 560V440C-28 336 14 286 96 260L122 214H198L224 260C306 286 346 336 348 440V560Z"
      fill="#b06b3d"
    />
    <path
      d="M198 214L224 260C306 286 346 336 348 440V560H270C286 420 262 312 194 282Z"
      fill={SHADE}
    />
    <path
      d="M118 262C140 284 180 284 202 262"
      fill="none"
      stroke={LINE}
      stroke-width="4"
      stroke-linecap="round"
    />
    <path d="M-4 346C14 308 50 280 100 260L128 330L120 560H10Z" fill="#8f2f22" />
    <path
      d="M30 320C44 380 40 460 46 560M66 296C86 360 80 460 84 560"
      fill="none"
      stroke="#6a1f1a"
      stroke-width="6"
      stroke-linecap="round"
    />
    <path
      d="M76 560C72 450 78 372 96 326C140 340 190 340 232 326C250 372 254 450 250 560Z"
      fill="#6a4226"
    />
    <path d="M232 326C250 372 254 450 250 560H212C216 450 214 380 204 334Z" fill="#4a2b18" />
    <path
      d="M96 326C140 340 190 340 232 326"
      fill="none"
      stroke="#c08a50"
      stroke-width="5"
      stroke-dasharray="8 7"
    />
    <path
      d="M98 328L72 272M230 328L254 276"
      stroke="#4a2b18"
      stroke-width="12"
      stroke-linecap="round"
    />
    <g fill="#24120a" opacity=".55">
      <circle cx="118" cy="380" r="7" />
      <circle cx="200" cy="366" r="5" />
      <circle cx="176" cy="398" r="6" />
    </g>
    <g transform="translate(0 12)">
      <Head />
    </g>
  </g>
);

const Head = () => (
  <>
    <path
      d="M84 196C72 150 80 108 100 92H220C242 108 248 150 236 196L214 216H106Z"
      fill="#2f1c14"
    />
    <ellipse cx="102" cy="146" rx="10" ry="15" fill={SHADE} />
    <ellipse cx="218" cy="146" rx="10" ry="15" fill={SHADE} />
    <path
      d="M106 114C106 80 130 62 160 62C190 62 214 80 214 114V152C214 188 192 216 160 218C128 216 106 188 106 152Z"
      fill={SKIN}
    />
    <path d="M198 120C204 178 190 206 160 214C184 198 194 172 194 120Z" fill="#8f502c" />
    {/* The beard, with its grey */}
    <path
      d="M100 134C96 164 108 172 130 170L160 176L190 170C212 172 224 164 220 134C240 176 244 214 230 238C232 256 214 268 204 262C200 282 178 286 170 274C164 292 146 290 142 276C130 288 112 278 114 262C96 266 86 252 92 236C78 212 80 174 100 134Z"
      fill="#4a2c1e"
    />
    <path
      d="M104 190C100 206 106 212 102 226M122 200C118 222 128 232 122 250M142 212C140 232 150 244 146 262M164 214C166 236 160 248 166 264M184 210C188 230 180 240 188 256M204 196C210 214 202 226 210 240"
      fill="none"
      stroke="#a89484"
      stroke-width="4"
      stroke-linecap="round"
    />
    {[136, 184].map((x) => (
      <g key={x} transform={`translate(${x} 140)`}>
        <ellipse rx="13" ry="8" fill="#fbf4e6" />
        <circle cx="-1" cy="2" r="6.5" fill="#7a4a1c" />
        <circle cx="-1" cy="2" r="3.4" fill="#120b08" />
        <circle cx="1" cy="-2" r="2.2" fill="#fff" />
        <ellipse class="blink" rx="14" ry="13" fill={SKIN} />
        <path
          d="M-14 -2Q0 -12 14 -2"
          fill="none"
          stroke="#2a1710"
          stroke-width="3.4"
          stroke-linecap="round"
        />
      </g>
    ))}
    <path
      d="M116 122Q134 108 154 122M166 122Q186 108 204 122"
      fill="none"
      stroke="#33201a"
      stroke-width="12"
      stroke-linecap="round"
    />
    <path
      d="M160 138L150 168Q160 178 172 168"
      fill="#c98250"
      stroke={LINE}
      stroke-width="2.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M120 188C132 172 152 172 160 180C168 172 188 172 200 188C186 194 170 192 160 188C150 192 134 194 120 188Z"
      fill="#5d3a28"
    />
    <path
      d="M148 198Q160 205 172 198"
      fill="none"
      stroke="#1c0d08"
      stroke-width="5"
      stroke-linecap="round"
    />
    {/* Soot */}
    <path
      d="M118 158L130 164M194 152L204 148M196 160L206 158"
      stroke="#2a140c"
      stroke-width="6"
      opacity=".55"
      stroke-linecap="round"
    />
    <path
      d="M94 106C92 54 124 14 164 6C204 18 230 58 226 106C190 90 130 90 94 106Z"
      fill="#a5492c"
    />
    <path
      d="M164 6C204 18 230 58 226 106C214 100 202 97 190 95C200 60 190 26 164 6Z"
      fill="#7a3020"
    />
    <path d="M90 108C130 88 190 88 230 108L228 92C190 74 130 74 92 92Z" fill="#c9683e" />
  </>
);

const Anvil = () => (
  <>
    <path
      d="M196 534H600C640 534 676 528 706 514C700 568 646 590 580 596L552 612V700H264V612L246 596C212 592 196 568 196 534Z"
      fill="#474c55"
    />
    <path
      d="M196 534H600C640 534 676 528 706 514L704 528C670 544 640 550 600 550H197Z"
      fill="#e0a36c"
    />
    <path d="M552 612V700H480V596H580Z" fill="#2b2e35" />
  </>
);

const Fist = () => (
  <>
    <path
      d="M-24 -4C-26 -20 -14 -26 0 -26C18 -26 26 -18 24 -4L20 24C16 36 -16 36 -20 24Z"
      fill={SKIN}
    />
    <path
      d="M-12 -10H22M-12 4H21M-11 17H19"
      fill="none"
      stroke={LINE}
      stroke-width="2.4"
      stroke-linecap="round"
    />
  </>
);

/** It holds the weapon in its tongs */
const LeftHand = () => (
  <>
    <path d="M172 542L236 530" stroke={SHADE} stroke-width="58" stroke-linecap="round" />
    <path d="M172 538L230 527" stroke={SKIN} stroke-width="42" stroke-linecap="round" />
    <path
      d="M214 528L318 508M216 540L318 524"
      stroke="#1d1a1c"
      stroke-width="9"
      stroke-linecap="round"
    />
    <g transform="translate(246 532) rotate(80) scale(1.15)">
      <Fist />
    </g>
  </>
);

/** The other arm, in two parts that turn when he strikes */
const Hammer = () => (
  <g class="forge-arm" style={{ transformOrigin: ELBOW }}>
    <path d="M566 436L668 395" stroke={SHADE} stroke-width="80" stroke-linecap="round" />
    <path d="M562 430L664 388" stroke={SKIN} stroke-width="58" stroke-linecap="round" />
    <g class="forge-hammer" style={{ transformOrigin: WRIST }}>
      <path d="M655 262L640 112" stroke="#7a4a26" stroke-width="16" stroke-linecap="round" />
      <path d="M588 96L690 86L696 142L594 152Z" fill="#5b626d" />
      <path d="M588 96L690 86L692 102L590 112Z" fill="#9aa3ae" />
      <path d="M588 96L606 94L612 150L594 152Z" fill="#dfe4ea" />
      <path d="M672 395L657 262" stroke={SHADE} stroke-width="62" stroke-linecap="round" />
      <path d="M666 392L652 264" stroke={SKIN} stroke-width="44" stroke-linecap="round" />
      <path d="M630 300L688 294L690 322L633 328Z" fill="#5a3019" />
      <path d="M631 306L689 300" stroke="#c08a50" stroke-width="3" />
      <g transform="translate(654 246) rotate(-6) scale(1.15)">
        <Fist />
      </g>
    </g>
  </g>
);

const turn = (degrees: number) => ({ transform: `rotate(${degrees}deg)` });
/** Raised, down on the anvil at six tenths, then back */
const swing = (raised: number, down: number): Keyframe[] => [
  turn(0),
  { ...turn(raised), offset: 0.35, easing: 'cubic-bezier(.6, 0, 1, .6)' },
  { ...turn(down), offset: 0.6 },
  { ...turn(0.94 * down), offset: 0.7, easing: 'ease-out' },
  turn(0),
];

export const HEPHAESTUS_FORGE: ForgeArt = {
  Drawing,
  strike: (root, duration) => {
    const landed = 0.6 * duration;
    const sparks = [...root.querySelectorAll('.forge-spark')].map((spark, index) => {
      const { turn: way, far } = SPARKS[index] ?? { turn: 0, far: 0 };
      const at = (distance: number) => `rotate(${way}deg) translateX(${distance}px)`;
      return spark.animate(
        [
          { opacity: 1, transform: at(10) },
          { opacity: 1, offset: 0.6 },
          { opacity: 0, transform: at(far) },
        ],
        { duration: 420, delay: landed, easing: 'ease-out' },
      );
    });
    const moves: [string, Keyframe[], KeyframeAnimationOptions][] = [
      ['.forge-arm', swing(-9, 62), { duration }],
      ['.forge-hammer', swing(10, -137), { duration }],
      [
        '.forge-weapon',
        [{ filter: 'brightness(2.2)' }, { filter: 'brightness(1)' }],
        { duration: 500, delay: landed },
      ],
    ];
    return [
      ...sparks,
      ...moves.flatMap(([part, steps, timing]) => {
        const element = root.querySelector(part);
        return element ? [element.animate(steps, timing)] : [];
      }),
    ];
  },
};
