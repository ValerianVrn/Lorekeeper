/** Cnossos at night, with the gate of the Labyrinth on the right. Drawn in 760 by 600, and wider for computers */
export function Palace() {
  return (
    <g>
      <defs>
        <radialGradient id="palace-glaze" cx="45%" cy="45%" r="75%">
          <stop offset="0" stop-color="#2e1d14" />
          <stop offset=".6" stop-color="#180f0a" />
          <stop offset="1" stop-color="#0a0605" />
        </radialGradient>
        <linearGradient id="palace-clay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#dd8d57" />
          <stop offset="1" stop-color="#b85a31" />
        </linearGradient>
        <radialGradient
          id="palace-light"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(560 230) scale(360)"
        >
          <stop offset="0" stop-color="#ffb070" stop-opacity=".32" />
          <stop offset=".45" stop-color="#ff9a55" stop-opacity=".1" />
          <stop offset="1" stop-color="#ff9a55" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="palace-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#000" stop-opacity=".55" />
          <stop offset=".2" stop-color="#000" stop-opacity=".05" />
          <stop offset=".8" stop-color="#000" stop-opacity=".1" />
          <stop offset="1" stop-color="#000" stop-opacity=".6" />
        </linearGradient>
        <pattern id="palace-tongue" width="22" height="34" patternUnits="userSpaceOnUse">
          <path d="M3 0 H19 V20 A8 8 0 0 1 3 20 Z" fill="url(#palace-clay)" />
          <path d="M11 3 V22" stroke="#7a3a1e" stroke-width="1" />
        </pattern>
      </defs>
      <rect x="-400" width="1700" height="600" fill="url(#palace-glaze)" />
      <g opacity=".5">
        {[-230, -460, 740, 970].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M70 120 H150 L140 140 H80 Z" fill="#1b0f0a" />
            <path d="M66 100 H154 V120 H66 Z" fill="url(#palace-clay)" />
            <path d="M82 140 H138 L128 600 H92 Z" fill="url(#palace-clay)" />
          </g>
        ))}
        <path d="M70 120 H150 L140 140 H80 Z" fill="#1b0f0a" />
        <path d="M66 100 H154 V120 H66 Z" fill="url(#palace-clay)" />
        <path d="M82 140 H138 L128 600 H92 Z" fill="url(#palace-clay)" />
        <path d="M300 120 H380 L370 140 H310 Z" fill="#1b0f0a" />
        <path d="M296 100 H384 V120 H296 Z" fill="url(#palace-clay)" />
        <path d="M312 140 H368 L358 600 H322 Z" fill="url(#palace-clay)" />
        <path d="M-400 96 H1300" stroke="#c86f40" stroke-width="3" />
      </g>
      <rect x="-400" width="1700" height="34" fill="url(#palace-tongue)" />
      <path d="M-400 37 H1300 M-400 42 H1300" stroke="#c86f40" stroke-width="2" />
      <path d="M592 170 H744 V194 H592 Z" fill="url(#palace-clay)" />
      <g fill="#1b0f0a">
        <rect x="600" y="178" width="8" height="8" />
        <rect x="618" y="178" width="8" height="8" />
        <rect x="636" y="178" width="8" height="8" />
        <rect x="654" y="178" width="8" height="8" />
        <rect x="672" y="178" width="8" height="8" />
        <rect x="690" y="178" width="8" height="8" />
        <rect x="708" y="178" width="8" height="8" />
        <rect x="726" y="178" width="8" height="8" />
      </g>
      <path d="M600 194 H624 V600 H600 Z M712 194 H736 V600 H712 Z" fill="url(#palace-clay)" />
      <rect x="624" y="194" width="88" height="406" fill="#070403" />
      <g fill="none" stroke="#3e2014" stroke-width="2">
        <path d="M634 600 V208 H702 V600" />
        <path d="M646 600 V226 H690 V600" />
        <path d="M658 600 V246 H678 V600" />
      </g>
      <rect x="566" y="226" width="10" height="44" rx="3" fill="#6a3b24" />
      <path d="M560 226 H582 L578 214 H564 Z" fill="#3e2014" />
      <g transform="translate(571 212)">
        <g class="flame">
          <path d="M0 0 C-9 -12 -7 -24 0 -36 C7 -24 9 -12 0 0 Z" fill="#ffb24f" />
          <path d="M0 -2 C-5 -10 -4 -18 0 -26 C4 -18 5 -10 0 -2 Z" fill="#ffe3a0" />
        </g>
      </g>
      <rect x="-400" width="1700" height="600" fill="url(#palace-light)" />
    </g>
  );
}
