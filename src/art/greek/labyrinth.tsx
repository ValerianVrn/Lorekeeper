/** A corridor of the Labyrinth, by torchlight. Drawn in 760 by 600, and wider for computers */
export function Labyrinth() {
  return (
    <g>
      <defs>
        <radialGradient
          id="labyrinth-torch"
          gradientUnits="userSpaceOnUse"
          cx="430"
          cy="300"
          r="520"
        >
          <stop offset="0" stop-color="#ffb45e" stop-opacity=".5" />
          <stop offset=".4" stop-color="#ff8a3d" stop-opacity=".16" />
          <stop offset="1" stop-color="#ff8a3d" stop-opacity="0" />
        </radialGradient>
        <radialGradient
          id="labyrinth-dark"
          gradientUnits="userSpaceOnUse"
          cx="400"
          cy="300"
          r="640"
        >
          <stop offset=".35" stop-color="#050202" stop-opacity="0" />
          <stop offset="1" stop-color="#050202" stop-opacity=".85" />
        </radialGradient>
        <radialGradient id="labyrinth-end">
          <stop offset="0" stop-color="#040202" stop-opacity=".97" />
          <stop offset=".45" stop-color="#040202" stop-opacity=".8" />
          <stop offset="1" stop-color="#040202" stop-opacity="0" />
        </radialGradient>
        <filter id="labyrinth-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="5" />
          <feColorMatrix values="0 0 0 0 .05 0 0 0 0 .02 0 0 0 0 .01 0 0 0 .55 -.14" />
        </filter>
      </defs>
      <rect x="-600" y="-200" width="2100" height="1000" fill="#160b07" />
      <path d="M-480 -410 L1240 -410 L698.5 5.6 L61.5 5.6 Z" fill="#1c0e08" />
      <path d="M61.5 5.6 L698.5 5.6 L575.5 100 L184.5 100 Z" fill="#170b07" />
      <path d="M184.5 100 L575.5 100 L510.3 150 L249.7 150 Z" fill="#120805" />
      <path d="M249.7 150 L510.3 150 L469.6 181.2 L290.4 181.2 Z" fill="#0d0604" />
      <path d="M290.4 181.2 L469.6 181.2 L441.4 202.9 L318.6 202.9 Z" fill="#090403" />
      <path d="M-480 1050 L1240 1050 L698.5 546.3 L61.5 546.3 Z" fill="#7a3a22" />
      <path d="M61.5 546.3 L698.5 546.3 L575.5 431.8 L184.5 431.8 Z" fill="#5a2918" />
      <path d="M184.5 431.8 L575.5 431.8 L510.3 371.2 L249.7 371.2 Z" fill="#3f1c10" />
      <path d="M249.7 371.2 L510.3 371.2 L469.6 333.3 L290.4 333.3 Z" fill="#28110a" />
      <path d="M290.4 333.3 L469.6 333.3 L441.4 307.1 L318.6 307.1 Z" fill="#180a06" />
      <path d="M-480 -410 L61.5 5.6 L61.5 546.3 L-480 1050 Z" fill="#4a2416" />
      <path d="M1240 -410 L698.5 5.6 L698.5 546.3 L1240 1050 Z" fill="#4a2416" />
      <path d="M61.5 5.6 L184.5 100 L184.5 431.8 L61.5 546.3 Z" fill="#3b1c11" />
      <path d="M698.5 5.6 L575.5 100 L575.5 431.8 L698.5 546.3 Z" fill="#3b1c11" />
      <path d="M184.5 100 L249.7 150 L249.7 371.2 L184.5 431.8 Z" fill="#2b140c" />
      <path d="M575.5 100 L510.3 150 L510.3 371.2 L575.5 431.8 Z" fill="#2b140c" />
      <path d="M249.7 150 L290.4 181.2 L290.4 333.3 L249.7 371.2 Z" fill="#1d0d08" />
      <path d="M510.3 150 L469.6 181.2 L469.6 333.3 L510.3 371.2 Z" fill="#1d0d08" />
      <path d="M290.4 181.2 L318.6 202.9 L318.6 307.1 L290.4 333.3 Z" fill="#120805" />
      <path d="M469.6 181.2 L441.4 202.9 L441.4 307.1 L469.6 333.3 Z" fill="#120805" />
      <g fill="none" stroke="#1d0d08" stroke-width="2.5" opacity=".8">
        <path d="M-187.6 1050 L339.5 307.1 M96.2 1050 L359.7 307.1 M380 1050 L380 307.1 M663.8 1050 L400.3 307.1 M947.6 1050 L420.5 307.1 M-193.3 783.3 L953.3 783.3 M-72.6 671.1 L832.6 671.1 M21.7 583.3 L738.3 583.3 M102.6 508.1 L657.4 508.1 M165 450 L595 450 M214.6 403.8 L545.4 403.8 M253.5 367.6 L506.5 367.6 M284.4 338.9 L475.6 338.9" />
      </g>
      <path
        d="M-480 -130 L318.6 222.9 M-480 440 L318.6 263.6 M1240 -130 L441.4 222.9 M1240 440 L441.4 263.6"
        fill="none"
        stroke="#a5562f"
        stroke-width="3"
        opacity=".7"
      />
      <path
        d="M-313.5 346.8 L-313.5 8.1 L-146.4 66.4 L-146.4 292.9 L-241.4 300.6 L-241.4 170.5 L-186.4 177.6 M-87.4 315.2 L-87.4 87 L11.2 121.4 L11.2 280 L-45.7 284.7 L-45.7 195.5 L-13.1 199.7 M83.4 291.4 L83.4 146.6 L126.5 161.6 L126.5 270.6 L100.8 272.7 L100.8 214.3 L115.2 216.1 M197 275.5 L197 186.2 L219.4 194 L219.4 263.1 L205.9 264.2 L205.9 227.7 L213.5 228.7 M229.1 271.1 L229.1 197.4 L242.9 202.2 L242.9 261.2 L234.5 261.8 L234.5 231.4 L239.2 232 M257.1 267.1 L257.1 207.1 L271.2 212 L271.2 258.9 L262.7 259.5 L262.7 235 L267.4 235.6 M1073.5 346.8 L1073.5 8.1 L906.4 66.4 L906.4 292.9 L1001.4 300.6 L1001.4 170.5 L946.4 177.6 M676.6 291.4 L676.6 146.6 L633.5 161.6 L633.5 270.6 L659.2 272.7 L659.2 214.3 L644.8 216.1 M616.3 283 L616.3 167.6 L588.1 177.4 L588.1 266.9 L605.1 268.3 L605.1 221.2 L595.6 222.4 M563 275.5 L563 186.2 L540.6 194 L540.6 263.1 L554.1 264.2 L554.1 227.7 L546.5 228.7 M530.9 271.1 L530.9 197.4 L517.1 202.2 L517.1 261.2 L525.5 261.8 L525.5 231.4 L520.8 232 M502.9 267.1 L502.9 207.1 L488.8 212 L488.8 258.9 L497.3 259.5 L497.3 235 L492.6 235.6"
        fill="none"
        stroke="#c86f40"
        stroke-width="5"
        opacity=".75"
      />
      <path
        d="M61.5 546.3 L61.5 5.6 L698.5 5.6 L698.5 546.3"
        fill="none"
        stroke="#8a4526"
        stroke-width="9"
        opacity="0.55"
      />
      <path
        d="M184.5 431.8 L184.5 100 L575.5 100 L575.5 431.8"
        fill="none"
        stroke="#8a4526"
        stroke-width="6"
        opacity="0.45"
      />
      <path
        d="M249.7 371.2 L249.7 150 L510.3 150 L510.3 371.2"
        fill="none"
        stroke="#8a4526"
        stroke-width="4"
        opacity="0.35"
      />
      <path
        d="M290.4 333.3 L290.4 181.2 L469.6 181.2 L469.6 333.3"
        fill="none"
        stroke="#8a4526"
        stroke-width="3"
        opacity="0.25"
      />
      <path d="M143.7 469.8 L143.7 120.9 L197 150 L197 420.2 Z" fill="#070403" />
      <path
        d="M143.7 469.8 L143.7 120.9 L197 150 L197 420.2"
        fill="none"
        stroke="#b85a31"
        stroke-width="4"
      />
      <path d="M810 650 L810 15 L696.2 77.2 L696.2 544.1 Z" fill="#070403" />
      <path
        d="M810 650 L810 15 L696.2 77.2 L696.2 544.1"
        fill="none"
        stroke="#b85a31"
        stroke-width="6"
      />

      <g fill="none" stroke="#ffe3b0" stroke-linecap="round">
        <path
          d="M165.7 821.4 Q532.9 720.6 575.5 675.8 Q618.1 631 522.1 594.4 Q426.2 557.7 343.7 528.9 Q261.2 500 351.4 440.5"
          stroke-width="3.5"
        />
        <path
          d="M351.4 440.5 Q465.2 398.1 439.2 379.6 Q413.3 361.1 382.5 349.1 Q351.7 337 380 316.7"
          stroke-width="1.8"
          opacity=".6"
        />
      </g>
      <rect x="-600" y="-200" width="2100" height="1000" filter="url(#labyrinth-grain)" />
      <rect
        class="torchlight"
        x="-600"
        y="-200"
        width="2100"
        height="1000"
        fill="url(#labyrinth-torch)"
      />
      <ellipse cx="380" cy="248" rx="185" ry="150" fill="url(#labyrinth-end)" />
      <rect x="-600" y="-200" width="2100" height="1000" fill="url(#labyrinth-dark)" />
    </g>
  );
}
