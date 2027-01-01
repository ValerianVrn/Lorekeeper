/** A cypress, lit by the sun on its left */
export const Tree = (props: Record<'x' | 'y' | 'scale', number>) => (
  <g transform={`translate(${props.x} ${props.y}) scale(${props.scale})`}>
    <path d="M-3 0V-16H3V0Z" fill="#2a0f14" />
    <path d="M0 -130C20 -92 22 -44 12 -12H-12C-22 -44 -20 -92 0 -130Z" fill="#33202c" />
    <path d="M0 -130C-20 -92 -22 -44 -12 -12H-5C-14 -48 -12 -92 0 -130Z" fill="#8a4038" />
  </g>
);

export function House({ x, y, width, height }: Record<'x' | 'y' | 'width' | 'height', number>) {
  const door = Math.round(width / 2);
  const step = Math.round(0.44 * height);
  const pane = step + 0.2 * height;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0V${-height}H${width}V0Z`} fill="#a8654a" />
      <path d={`M0 0V${-height}H${Math.round(width / 3)}V0Z`} fill="#e0a070" />
      <path d={`M-5 ${-height}H${width + 5}L${width - 9} ${-height - 14}H9Z`} fill="#8c3a2c" />
      <path d={`M${door} 0V${-step}H${door + 0.23 * width}V0Z`} fill="#4a1c20" />
      <path
        d={`M${door} ${-pane + 3}H${door + 0.2 * width}V${-pane - 5}H${door}Z`}
        class="coast-window"
        fill="#ffc868"
      />
    </g>
  );
}

/** A jar with two handles */
const Jar = (props: Record<'x' | 'y' | 'scale', number> & { gold?: boolean }) => {
  const [light, dark, band] = props.gold
    ? ['#f0bd58', '#c98a30', '#fff0c8']
    : ['#a8453a', '#742a2a', '#e8b06a'];
  return (
    <g transform={`translate(${props.x} ${props.y}) scale(${props.scale})`}>
      <path
        d="M-15 -118H15V-104C15 -98 11 -94 11 -88C38 -78 44 -48 32 -24C26 -12 16 -6 14 0H-14C-16 -6 -26 -12 -32 -24C-44 -48 -38 -78 -11 -88C-11 -94 -15 -98 -15 -104Z"
        fill={light}
      />
      <path
        d="M4 -118H15V-104C15 -98 11 -94 11 -88C38 -78 44 -48 32 -24C26 -12 16 -6 14 0H2C22 -30 24 -70 4 -92Z"
        fill={dark}
      />
      <path
        d="M-13 -106C-38 -108 -42 -84 -26 -74M13 -106C38 -108 42 -84 26 -74"
        fill="none"
        stroke={dark}
        stroke-width="6"
        stroke-linecap="round"
      />
      <path d="M-37 -58H37L36 -44H-36Z" fill={band} />
      <path
        d="M-32 -51l6 -5 6 5 6 -5 6 5 6 -5 6 5 6 -5 6 5 6 -5 6 5"
        fill="none"
        stroke={dark}
        stroke-width="2.5"
      />
    </g>
  );
};

/** A plant with white flowers in its pot, as the moly of Hermès */
const Flower = () => (
  <g transform="translate(-6 -46) scale(.4)">
    <path d="M-24 0L-30 -34H30L24 0Z" fill="#b5653a" />
    <path d="M8 0L12 -34H30L24 0Z" fill="#8c4726" />
    <path d="M-34 -42H34V-32H-34Z" fill="#cf7d4c" />
    <path
      d="M0 -42C-4 -70 2 -90 0 -112M0 -60C-16 -66 -26 -82 -28 -98C-10 -94 0 -80 0 -60ZM0 -52C18 -58 28 -72 30 -90C12 -86 2 -72 0 -52Z"
      fill="#6f9a4e"
      stroke="#4f7a38"
      stroke-width="4"
    />
    <g fill="#fffaf0" stroke="#d9cbb0" stroke-width="1.5">
      {[0, -62, 62, -145, 145].map((turn) => (
        <ellipse key={turn} cy="-134" rx="9" ry="15" transform={`rotate(${turn} 0 -119)`} />
      ))}
    </g>
    <circle cy="-119" r="6" fill="#f2c14e" />
  </g>
);

const LANTERNS = [-72, -24, 24, 72];
const SCALLOPS = Array.from({ length: 8 }, (_, place) => 26 * place - 104);
const scallops = (odd: number) =>
  SCALLOPS.filter((_, place) => place % 2 === odd)
    .map((x) => `M${x} -116H${x + 26}V-103A13 13 0 0 1 ${x} -103Z`)
    .join('');

/** The stall of the market: an awning, four lanterns, and the goods on the board */
export const Stall = () => (
  <>
    <ellipse cx="10" cy="4" rx="140" ry="13" fill="#260c18" opacity=".7" />
    <path d="M-84 -116V2M84 -116V2" stroke="#4a2218" stroke-width="8" />
    <path d="M-82 -112H82V-44H-82Z" class="coast-stall" fill="#ffcf78" />
    <path d="M-90 -46H90V-34H-90Z" fill="#c97a48" />
    <path d="M-84 -34H84V2H-84Z" fill="#5a2a20" />
    <path d="M-84 -34H-30V2H-84Z" fill="#7a3c28" />
    <Jar x={-50} y={-46} scale={0.42} gold />
    <Flower />
    <Jar x={44} y={-46} scale={0.42} />
    <Jar x={112} y={4} scale={0.5} />
    <Jar x={136} y={7} scale={0.42} gold />
    <path d="M-90 -148H90L104 -114H-104Z" fill="#7a2c26" />
    <path d={scallops(0)} fill="#f0c090" />
    <path d={scallops(1)} fill="#a83a2e" />
    <path d="M-104 -116H104V-92H-104Z" fill="#5a1c30" opacity=".18" />
    {LANTERNS.map((x) => (
      <g key={x} transform={`translate(${x} -84)`}>
        <path d="M0 -12V0" stroke="#2a0f14" stroke-width="2.5" />
        <g class="coast-wick">
          <circle cy="9" r="30" fill="url(#coast-glow)" />
          <path d="M-7 1H7L9 17H-9Z" fill="#ffe08a" />
        </g>
        <path d="M-9 -1H9V2H-9ZM-10 16H10V20H-10Z" fill="#4a2218" />
      </g>
    ))}
  </>
);
