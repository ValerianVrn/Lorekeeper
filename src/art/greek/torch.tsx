/** A torch and the hand that holds it, drawn in 120 by 300 */
export function Torch() {
  return (
    <g>
      <path d="M50 96 L70 96 L66 300 L56 300 Z" fill="#6a3b24" />
      <path d="M62 96 L70 96 L66 300 L61 300 Z" fill="#4a2716" />
      <path d="M42 74 H78 L72 104 H48 Z" fill="#8a5a34" />
      <path d="M44 82 H76 M46 92 H74" stroke="#4a2716" stroke-width="3" />
      <g transform="translate(60 78)">
        <g class="flame">
          <path
            d="M0 4 C-26 -10 -24 -38 -8 -54 C-8 -42 0 -40 2 -72 C20 -52 30 -30 22 -10 C18 0 8 4 0 4 Z"
            fill="#ff9a3d"
          />
          <path
            d="M0 2 C-14 -8 -13 -24 -3 -34 C0 -24 6 -28 6 -44 C16 -30 18 -14 12 -6 C8 0 4 2 0 2 Z"
            fill="#ffe3a0"
          />
        </g>
      </g>
      <path d="M36 214 C30 246 0 290 -40 330 H62 C76 292 82 262 84 230 Z" fill="#b07648" />
      <path
        d="M35 180 C35 169 42 164 52 164 H72 C84 164 90 172 90 184 V214 C90 232 80 242 64 242 H52 C40 242 35 234 35 222 Z"
        fill="#c98b5e"
      />
      <path
        d="M78 165 C86 168 90 174 90 184 V214 C90 230 82 240 68 242 C78 226 82 190 78 165 Z"
        fill="#b07648"
      />
      <path
        d="M50 184 H88 M48 203 H89 M46 222 H87"
        fill="none"
        stroke="#8e5a36"
        stroke-width="2.6"
        stroke-linecap="round"
      />
      <path d="M32 186 C40 170 62 172 62 186 C62 200 46 206 36 212 Z" fill="#d69a6c" />
    </g>
  );
}
