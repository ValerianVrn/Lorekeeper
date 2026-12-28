import type { ComponentChildren } from 'preact';

/** One symbol for each mythology, in a square from -30 to 30 */
export const EMBLEMS: Record<string, ComponentChildren> = {
  greek: <path d="M-20 20V-20H20V14H-10V-10H10V4H0" />,
  norse: <path d="M0 -24L20 -15V4C20 16 10 23 0 27C-10 23 -20 16 -20 4V-15ZM0 -24V27M-20 -3H20" />,
  egyptian: <path d="M0 28V0C-20 -14 -12 -30 0 -30C12 -30 20 -14 0 0M-17 6H17" />,
  celtic: [0, 120, 240].map((turn) => (
    <path key={turn} transform={`rotate(${turn})`} d="M0 0C2 -12 14 -18 20 -9C23 -2 14 3 11 -4" />
  )),
};

/** x, y, size and light of each star, spread by the golden angle so that they never line up */
const STARS = Array.from({ length: 130 }, (_, index) => {
  const turn = index * 2.39996;
  const far = Math.sqrt(index + 0.5) * 62;
  return [
    Math.round(far * Math.cos(turn) * 1.1),
    Math.round(far * Math.sin(turn) * 0.72),
    [0.8, 1.1, 1.7][index % 3],
    [0.4, 0.7, 1][(index * 7) % 3],
  ] as const;
});

export function NightSky({ colour = '#3a3f7a' }: { colour?: string }) {
  return (
    <>
      <defs>
        <radialGradient id="night" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="560">
          <stop offset="0" stop-color={colour} />
          <stop offset=".45" stop-color="#171a3d" />
          <stop offset="1" stop-color="#070814" />
        </radialGradient>
      </defs>
      <rect x="-900" y="-600" width="1800" height="1500" fill="url(#night)" />
      <g fill="#fff">
        {STARS.map(([x, y, size, light]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r={size} opacity={light} />
        ))}
      </g>
    </>
  );
}

interface Ring {
  /** Emblem and colour of each mythology, however many there are */
  symbols: readonly { emblem: string; colour: string }[];
}

/** A circle of mythologies around an open book, under the stars. Centred on 0, 0 */
export function MythologyRing({ symbols }: Ring) {
  const far = symbols.length > 6 ? 118 : 106;
  const size = symbols.length > 6 ? 0.76 : 1;
  return (
    <>
      <NightSky />
      <g fill="none" stroke="#f3dfc9">
        <circle r={far} stroke-width="1.5" opacity=".6" />
        <circle r="54" opacity=".35" />
      </g>
      <path
        d="M0 14C-12 4 -28 2 -42 6V-22C-28 -26 -12 -23 0 -13C12 -23 28 -26 42 -22V6C28 2 12 4 0 14ZM0 -13V14"
        fill="#f3dfc9"
        fill-opacity=".14"
        stroke="#fff0d6"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      {symbols.map(({ emblem, colour }, index) => {
        const turn = (2 * Math.PI * index) / symbols.length - Math.PI / 2;
        const x = Math.round(far * Math.cos(turn) * 10) / 10;
        const y = Math.round(far * Math.sin(turn) * 10) / 10;
        return (
          <g key={emblem} transform={`translate(${x} ${y}) scale(${size})`}>
            <circle r="47" fill={colour} opacity=".13" />
            <circle r="40" fill="#0b1024" stroke={colour} stroke-width="2" />
            <Emblem emblem={emblem} colour={colour} />
          </g>
        );
      })}
    </>
  );
}

function Emblem({ emblem, colour }: { emblem: string; colour: string }) {
  return (
    <g
      fill="none"
      stroke={colour}
      stroke-width="3.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      transform="scale(.85)"
    >
      {EMBLEMS[emblem]}
    </g>
  );
}

/** Poster of a mythology that is not drawn yet: its symbol, alone under the stars */
export function EmblemPoster({ emblem, colour }: { emblem: string; colour: string }) {
  return (
    <>
      <NightSky colour={`color-mix(in srgb, ${colour} 32%, #171a3d)`} />
      <g transform="translate(0 -40) scale(3.1)">
        <circle r="50" fill={colour} opacity=".08" />
        <circle r="41" fill="#0b1024" fill-opacity=".6" stroke={colour} stroke-width="1" />
        <Emblem emblem={emblem} colour={colour} />
      </g>
    </>
  );
}
