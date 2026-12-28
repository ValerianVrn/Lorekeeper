/** Band of tongues along the top of a Greek place, as on a vase. `id` keeps its shapes apart from others on the page */
export function VaseBand({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-tongue`} width="22" height="34" patternUnits="userSpaceOnUse">
          <path d="M3 0 H19 V20 A8 8 0 0 1 3 20 Z" fill="#c4683a" />
          <path d="M11 3 V22" stroke="#7a3a1e" stroke-width="1" />
        </pattern>
      </defs>
      <rect x="-600" width="2100" height="36" fill="#170e0a" />
      <rect x="-600" width="2100" height="34" fill={`url(#${id}-tongue)`} />
      <path d="M-600 37 H1500 M-600 42 H1500" stroke="#c86f40" stroke-width="2" />
    </>
  );
}

/** Fine grain and darker sides, over a whole place */
export function Grain({ id }: { id: string }) {
  return (
    <>
      <defs>
        <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 .08 0 0 0 0 .03 0 0 0 0 .02 0 0 0 .5 -.13" />
        </filter>
        <radialGradient id={`${id}-edges`} gradientUnits="userSpaceOnUse" cx="340" cy="300" r="720">
          <stop offset=".4" stop-color="#0b0503" stop-opacity="0" />
          <stop offset="1" stop-color="#0b0503" stop-opacity=".78" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="600" filter={`url(#${id}-grain)`} />
      <rect x="-600" width="2100" height="600" fill={`url(#${id}-edges)`} />
    </>
  );
}

/** Regular waves, one row per depth: y, height, colour */
export function Waves({
  rows,
  from = -600,
  to = 1500,
}: {
  rows: readonly (readonly [number, number, string])[];
  from?: number;
  to?: number;
}) {
  return (
    <>
      {rows.map(([y, height, colour]) => {
        const count = Math.ceil((to - from) / (height * 8));
        const crest = `q${height * 2} ${-height} ${height * 4} 0 t${height * 4} 0`;
        return (
          <path
            key={y}
            d={`M${from} ${y} ${crest.concat(' ').repeat(count)}`}
            fill="none"
            stroke={colour}
            stroke-width={height / 4}
            stroke-linecap="round"
          />
        );
      })}
    </>
  );
}
