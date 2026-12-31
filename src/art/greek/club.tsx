/** Nails of the club, along its head */
const NAILS = [
  [262, 176],
  [288, 170],
  [272, 206],
  [298, 202],
  [266, 236],
  [292, 234],
];

/** The iron club of Périphétès, which Thésée takes from him. Held upright, the hand at 280, 350 */
export function Club() {
  return (
    <>
      <path d="M262 440 L274 250 H296 L290 440 Z" fill="#6d3f22" />
      <path
        d="M254 262 C244 214 246 170 262 150 C274 138 296 138 306 152 C320 174 320 218 310 264 C294 274 270 274 254 262 Z"
        fill="#4d5157"
      />
      <path
        d="M290 142 C298 144 304 148 306 152 C320 174 320 218 310 264 C304 268 296 270 288 270 C300 226 302 180 290 142 Z"
        fill="#33363b"
      />
      <g fill="#8d939b">
        {NAILS.map(([x, y]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r="5.500" />
        ))}
      </g>
      <path d="M258 252 C272 260 294 260 308 252" fill="none" stroke="#8d939b" stroke-width="4" />
    </>
  );
}
