import type { ComponentChildren } from 'preact';
import type { Constellations } from '../../../content/schema.ts';
import { draw } from '../../rules/random.ts';
import type { LandArt, LandFrame, LandShape } from '../land.ts';
import { House, Stall, Tree } from './coast-harbour.tsx';
import './coast.css';
import { COAST_MOVES } from './coast-moves.ts';
import { CoastTemple } from './coast-temple.tsx';
import { VOLCANO, Volcano } from './coast-volcano.tsx';

/** Where a part of the coast stands, and how large it is */
interface At {
  x: number;
  y: number;
  scale: number;
}
interface Layout extends LandFrame {
  /** Where the sea meets the land */
  horizon: number;
  sun: number;
  volcano: At;
  temple: At;
  ship: At;
  /** The map of stars, moved and reduced, and the size of its stars */
  sky: At & { star: number };
  /** Moves the harbour, drawn for a horizon of 640 on a computer and 540 on a phone */
  harbour: number;
}

const FRAMES: Record<LandShape, Layout> = {
  wide: {
    ...{ width: 1440, height: 900, horizon: 640, sun: 150, harbour: 0, below: 660 },
    volcano: { x: 1085, y: 640, scale: 1.25 },
    temple: { x: 330, y: 600, scale: 1.15 },
    ship: { x: 660, y: 735, scale: 1.25 },
    sky: { x: 170, y: -85, scale: 0.72, star: 2.4 },
    signs: {
      constellations: { x: 636, y: 387 },
      collection: { x: 330, y: 624 },
      forge: { x: 1040, y: 657 },
      market: { x: 1396, y: 742, edge: 'right' },
    },
  },
  tall: {
    ...{ width: 390, height: 844, horizon: 540, sun: 92, harbour: 0, below: 195 },
    volcano: { x: 288, y: 446, scale: 0.66 },
    temple: { x: 92, y: 452, scale: 0.56 },
    ship: { x: 128, y: 706, scale: 0.66 },
    sky: { x: -70, y: -1, scale: 0.42, star: 1.6 },
    signs: {
      constellations: { x: 140, y: 270 },
      collection: { x: 92, y: 468 },
      forge: { x: 288, y: 490 },
      market: { x: 376, y: 624, edge: 'right' },
    },
  },
  short: {
    ...{ width: 390, height: 670, horizon: 428, sun: 84, harbour: -112, below: 195 },
    volcano: { x: 288, y: 345, scale: 0.6 },
    temple: { x: 86, y: 326, scale: 0.5 },
    ship: { x: 128, y: 560, scale: 0.6 },
    sky: { x: -62, y: -57, scale: 0.34, star: 1.5 },
    signs: {
      constellations: { x: 114, y: 160 },
      collection: { x: 96, y: 340 },
      forge: { x: 288, y: 386 },
      market: { x: 376, y: 511, edge: 'right' },
    },
  },
};

/** The same numbers from 0 to 1 at every visit */
function scatter(count: number, seed: number) {
  const values: number[] = [];
  let next = seed;
  for (let left = count; left > 0; left--) {
    const [value, after] = draw(next);
    values.push(value);
    next = after;
  }
  return values;
}
const STAR_COUNT = 150;
const STARS = scatter(3 * STAR_COUNT, 11);
const WAVES = scatter(3 * 17 * 2, 29);

/** The figure that is always there, over its sign, then those that appear when the sky is chosen */
const FIRST = 'kneeler';
const OTHERS = ['crown', 'lyre', 'perseus', 'cassiopeia', 'pegasus'];
/** What a choice darkens, to leave the light to one place */
const DUSK = '#150a20';

/** The coast of Greece at sunset: one light, from the sun that sets behind the ship */
function Coast({ shape, constellations }: { shape: LandShape; constellations: Constellations }) {
  const layout = FRAMES[shape];
  const { width, height, horizon, sun, volcano, temple, ship, sky } = layout;
  const wide = shape === 'wide';
  const figure = (id: string) => constellations.find((each) => each.id === id);
  const first = figure(FIRST);
  return (
    <>
      <defs>
        <linearGradient id="coast-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#11143a" />
          <stop offset=".3" stop-color="#3a2a66" />
          <stop offset=".52" stop-color="#b0452e" />
          <stop offset=".7" stop-color="#f5a748" />
        </linearGradient>
        <linearGradient id="coast-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d8672c" />
          <stop offset=".35" stop-color="#6d2233" />
          <stop offset="1" stop-color="#170a1c" />
        </linearGradient>
        <radialGradient id="coast-glow">
          <stop offset="0" stop-color="#ffd35c" stop-opacity=".95" />
          <stop offset=".35" stop-color="#ff7a2a" stop-opacity=".55" />
          <stop offset="1" stop-color="#ff7a2a" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="coast-star">
          <stop offset="0" stop-color="#fff6d8" stop-opacity=".9" />
          <stop offset=".25" stop-color="#cdd6ff" stop-opacity=".35" />
          <stop offset="1" stop-color="#aab6ff" stop-opacity="0" />
        </radialGradient>
        {/* The stars are drawn last, and still pass behind the volcano */}
        <clipPath id="coast-behind">
          <path
            transform={`translate(${volcano.x} ${volcano.y}) scale(${volcano.scale})`}
            clip-rule="evenodd"
            d={`M-3000 -3000H3000V3000H-3000Z${VOLCANO}`}
          />
        </clipPath>
      </defs>
      <rect x={-width} y={-height} width={3 * width} height={height + 1} fill="#11143a" />
      <rect x={-width} width={3 * width} height={height} fill="url(#coast-sky)" />
      <FieldStars layout={layout} few={!wide} />
      <circle cx={width / 2} cy={horizon - 20} r={sun} fill="#ffd98a" />
      <path d={mountains(layout)} fill="#8c3330" opacity=".75" />
      <rect
        class="coast-dusk"
        x={-width}
        y={-height}
        width={3 * width}
        height={height + horizon}
        fill={DUSK}
      />
      <Part at={volcano}>
        <Volcano />
      </Part>
      <Part at={temple}>
        <CoastTemple dusk={DUSK} />
      </Part>
      <Sea layout={layout} />
      <ellipse
        class="coast-glare"
        cx={volcano.x}
        cy={horizon + 40 * volcano.scale}
        rx={230 * volcano.scale}
        ry={95 * volcano.scale}
        fill="url(#coast-glow)"
      />
      <g transform={`translate(0 ${layout.harbour})`}>{wide ? <WideShore /> : <PhoneShore />}</g>
      <Part at={ship}>
        {/* Far enough to leave the frame */}
        <g class="coast-ship" data-away={Math.round((width - ship.x) / ship.scale + 180)}>
          <CoastShip />
        </g>
      </Part>
      <rect
        class="coast-night"
        x={-width}
        y={-height}
        width={3 * width}
        height={3 * height}
        fill="#0b0d2c"
      />
      <g clip-path="url(#coast-behind)">
        {first && <SkyFigure of={first} at={sky} />}
        {OTHERS.map((id) => {
          const other = figure(id);
          return (
            other && (
              <g key={id} class="coast-other">
                <SkyFigure of={other} at={sky} />
              </g>
            )
          );
        })}
      </g>
    </>
  );
}

const Part = ({ at, children }: { at: At; children: ComponentChildren }) => (
  <g transform={`translate(${at.x} ${at.y}) scale(${at.scale})`}>{children}</g>
);

/** The stars that belong to no figure. They twinkle in a few groups, not one by one */
function FieldStars({ layout: { width, horizon }, few }: { layout: Layout; few: boolean }) {
  const stars = Array.from({ length: STAR_COUNT }, (_, star) =>
    STARS.slice(3 * star, 3 * star + 3),
  );
  return (
    <g fill="#fff" opacity=".8">
      {[0, 1, 2, 3].map((turn) => (
        <g key={turn} class="coast-twinkle" style={{ '--turn': turn }}>
          {stars
            // Fewer on a phone, where they are as large
            .filter((_, star) => star % 4 === turn && (!few || star % 8 < 4))
            .map(([across = 0, down = 0, size = 0]) => (
              <circle
                key={across}
                cx={(1.4 * across - 0.2) * width}
                // As many in the frame as around it, where only other windows look
                cy={(1.6 * down - 1) * 0.72 * horizon}
                r={size < 0.45 ? 1 : size < 0.75 ? 1.3 : 1.8}
              />
            ))}
        </g>
      ))}
    </g>
  );
}

/** A constellation at the real places of its stars */
function SkyFigure({ of, at }: { of: Constellations[number]; at: Layout['sky'] }) {
  const stars = of.stars.map(({ x, y }) => ({ x: at.x + at.scale * x, y: at.y + at.scale * y }));
  return (
    <g>
      <g stroke="#dfe4ff" stroke-width={at.star / 2.3} stroke-linecap="round">
        {of.lines.map(([from, to]) => {
          const [a, b] = [stars[from], stars[to]];
          return (
            a &&
            b && <path key={`${from}-${to}`} pathLength={1} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} />
          );
        })}
      </g>
      <g class="coast-halos" fill="url(#coast-star)">
        {stars.map(({ x, y }, place) => (
          <circle key={place} cx={x} cy={y} r={6 * at.star} />
        ))}
      </g>
      {[0, 1, 2].map((turn) => (
        <g key={turn} class="coast-twinkle" style={{ '--turn': 1.7 * turn }} fill="#fffaf0">
          {stars
            .filter((_, place) => place % 3 === turn)
            .map(({ x, y }) => (
              <circle key={x} cx={x} cy={y} r={at.star} />
            ))}
        </g>
      ))}
    </g>
  );
}

/** Far away, from one side of any window to the other */
function mountains({ width, horizon }: Layout) {
  const tops = [
    ...[-90, -40, -120, -35, -95, -30, -110].map((top, index) => [
      [0.1, 0.22, 0.36, 0.5, 0.64, 0.8, 1][index] ?? 0,
      top,
    ]),
    [1.15, -45],
    [1.4, -80],
  ];
  const line = tops.map(([across = 0, top = 0]) => `L${across * width} ${horizon + top}`).join('');
  return `M${-0.4 * width} ${horizon + 10}L${-0.25 * width} ${horizon - 70}L0 ${horizon}${line}V${horizon + 10}Z`;
}

function Sea({ layout: { width, height, horizon } }: { layout: Layout }) {
  const middle = width / 2;
  const rows = Math.min(17, Math.floor((height - horizon) / 16));
  return (
    <>
      <rect
        x={-width}
        y={horizon}
        width={3 * width}
        height={height - horizon}
        fill="url(#coast-sea)"
      />
      <rect x={-width} y={height - 1} width={3 * width} height={height} fill="#170a1c" />
      <path
        d={`M${middle - 90} ${horizon + 6}H${middle + 90}L${middle + 30} ${height}H${middle - 30}Z`}
        fill="#ffd98a"
        opacity=".22"
      />
      <g class="coast-waves" stroke="#ffc98a" stroke-width="2" opacity=".35" stroke-linecap="round">
        {Array.from({ length: 3 * rows }, (_, wave) => {
          const [across = 0, long = 0] = WAVES.slice(2 * wave);
          const x = Math.round((1.5 * across - 0.25) * width);
          const y = horizon + 14 + 16 * Math.floor(wave / 3);
          return <path key={wave} d={`M${x} ${y}h${Math.round(40 + 110 * long)}`} />;
        })}
      </g>
      <rect
        class="coast-dusk"
        x={-width}
        y={horizon}
        width={3 * width}
        height={2 * height}
        fill={DUSK}
      />
    </>
  );
}

/** The ground of the harbour, its wet sand, and the way up to the cave */
const Ground = ({
  edge,
  top,
  path,
  foam,
}: Record<'edge' | 'top' | 'path', string> & { foam: number }) => (
  <>
    <path
      d={edge}
      fill="none"
      stroke="#ffd9a0"
      stroke-width={foam}
      opacity=".35"
      stroke-linecap="round"
    />
    <path d={`${edge}${top}`} fill="#4a1b26" />
    <path d={edge} fill="none" stroke="#c9805a" stroke-width={0.44 * foam} stroke-linecap="round" />
    <path d={path} fill="#7a3a34" opacity=".8" />
  </>
);

const WideShore = () => (
  <>
    <Ground
      edge="M900 640C960 644 984 660 1030 668C1090 678 1120 700 1190 712C1270 726 1350 722 1440 736C1560 754 1700 748 1900 776"
      top="V640Z"
      path="M1085 664C1120 690 1200 694 1262 708L1346 716C1290 690 1180 676 1112 662Z"
      foam={16}
    />
    <Tree x={1128} y={676} scale={0.62} />
    <House x={1150} y={682} width={54} height={44} />
    <House x={1200} y={690} width={44} height={34} />
    <Tree x={1414} y={712} scale={0.9} />
    <Tree x={1388} y={706} scale={0.68} />
    <g transform="translate(1306 716) scale(.78)">
      <Stall />
    </g>
  </>
);
const PhoneShore = () => (
  <>
    <Ground
      edge="M150 540C196 543 214 556 238 566C262 578 282 596 312 606C342 616 368 612 390 622C420 632 480 630 560 644"
      top="V540Z"
      path="M276 541C282 560 300 590 318 604L346 608C322 586 304 560 300 541Z"
      foam={9.6}
    />
    <House x={252} y={572} width={25} height={22} />
    <Tree x={244} y={570} scale={0.34} />
    <Tree x={380} y={604} scale={0.5} />
    <g transform="translate(326 612) scale(.45)">
      <Stall />
    </g>
  </>
);

/** The ship of the tales, whose sail is drawn from a vase */
const CoastShip = () => (
  <>
    <path d="M0 -190V10" stroke="#4a2212" stroke-width="9" />
    <path d="M-92 -182H92" stroke="#4a2212" stroke-width="8" stroke-linecap="round" />
    <path
      d="M-86 -178H86C104 -120 98 -80 80 -42Q0 -66 -80 -42C-98 -80 -104 -120 -86 -178Z"
      fill="#fff0d0"
    />
    <path
      d="M30 -178H86C104 -120 98 -80 80 -42Q60 -50 40 -53C60 -90 54 -140 30 -178Z"
      fill="#d9b88a"
    />
    <path
      d="M-42 -128Q0 -150 42 -128L30 -92Q0 -76 -30 -92Z"
      fill="none"
      stroke="#b5532e"
      stroke-width="7"
    />
    <path
      d="M-150 -34C-160 -60 -140 -78 -124 -66C-136 -58 -132 -40 -118 -24Q0 2 124 -24L160 -72C162 -30 136 34 104 42H-100C-134 34 -148 0 -150 -34Z"
      fill="#8c3418"
    />
    <path d="M-128 -4Q0 24 140 -8L128 14Q0 40 -116 16Z" fill="#f2b765" />
    <path d="M112 -6Q124 -18 138 -12Q128 4 112 -6Z" fill="#fff" />
    <circle cx="125" cy="-8" r="4" fill="#170608" />
    <path
      d="M-76 22L-98 66M-36 28L-54 72M6 30L-8 74M48 28L40 72"
      stroke="#4a2212"
      stroke-width="5"
      stroke-linecap="round"
    />
    <path
      class="coast-dusk"
      d="M-96 -186H96V-178H86C104 -120 98 -80 80 -42Q42 -52 5 -54V-9Q64 -8 124 -24L160 -72C162 -30 136 34 104 42H-100C-134 34 -148 0 -150 -34C-160 -60 -140 -78 -124 -66C-136 -58 -132 -40 -118 -24Q-60 -10 -5 -9V-54Q-42 -52 -80 -42C-98 -80 -104 -120 -86 -178H-96Z"
      fill={DUSK}
    />
  </>
);

export const COAST: LandArt = { Drawing: Coast, frames: FRAMES, moves: COAST_MOVES };
