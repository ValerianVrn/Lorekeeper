import { Grain, VaseBand, Waves } from './frame.tsx';

/** A man turned to stone, an arm in front of his eyes too late */
const Man = ({ x, y, scale }: Record<'x' | 'y' | 'scale', number>) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-30 0 C-34 -70 -32 -120 -26 -150 H26 C34 -120 36 -70 30 0 Z" fill="#a9a498" />
    <path d="M8 -150 H26 C34 -120 36 -70 30 0 H6 C12 -50 14 -100 8 -150 Z" fill="#7d796f" />
    <circle cy="-176" r="24" fill="#a9a498" />
    <path d="M6 -199 A24 24 0 0 1 6 -153 C16 -166 16 -186 6 -199 Z" fill="#7d796f" />
    <path
      d="M22 -140 L46 -164 L30 -190"
      fill="none"
      stroke="#a9a498"
      stroke-width="15"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M-22 -140 L-36 -100 L-30 -64"
      fill="none"
      stroke="#a9a498"
      stroke-width="15"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M-12 -130 L-16 -10 M4 -120 L6 -8 M-26 -60 L-6 -44 L-14 -24 M-28 -84 H26"
      fill="none"
      stroke="#5e5a52"
      stroke-width="3"
      stroke-linecap="round"
    />
    <path
      d="M-28 -150 q8 -10 18 -8 M-32 -20 q10 -8 22 -4"
      fill="none"
      stroke="#6f8f4c"
      stroke-width="5"
      stroke-linecap="round"
    />
  </g>
);
/** A stag, its head up */
const Stag = ({ x, y, scale }: Record<'x' | 'y' | 'scale', number>) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path
      d="M-70 -90 C-40 -106 20 -104 44 -112 L58 -150 C64 -166 86 -164 96 -150 L112 -142 L108 -132 L86 -132 C80 -110 76 -96 60 -84 L56 0 H42 L40 -66 C10 -58 -20 -58 -46 -64 L-50 0 H-64 L-68 -56 C-76 -66 -76 -80 -70 -90 Z"
      fill="#a9a498"
    />
    <path
      d="M60 -84 L56 0 H42 L40 -66 M-46 -64 L-50 0 H-64 L-68 -56 C-30 -62 10 -70 60 -84"
      fill="#7d796f"
    />
    <path
      d="M74 -162 C66 -186 76 -204 70 -222 M70 -190 l-18 -14 M84 -164 C92 -184 104 -192 106 -212 M96 -186 l18 -6"
      fill="none"
      stroke="#a9a498"
      stroke-width="7"
      stroke-linecap="round"
    />
  </g>
);

/** By the Ocean, at dusk: everything that looked at her is stone, and faces the same way. Drawn in 760 by 600, and wider for computers */
export function StoneField() {
  return (
    <g>
      <defs>
        <linearGradient id="stone-field-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a2038" />
          <stop offset=".55" stop-color="#7d4a5a" />
          <stop offset="1" stop-color="#e0a070" />
        </linearGradient>
        <linearGradient id="stone-field-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8a7a6a" />
          <stop offset="1" stop-color="#2f2622" />
        </linearGradient>
        <linearGradient id="stone-field-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#d8a07a" />
          <stop offset="1" stop-color="#4a3a50" />
        </linearGradient>
      </defs>
      <rect x="-600" width="2100" height="360" fill="url(#stone-field-sky)" />
      <path
        d="M-100 130 h150 M-40 150 h210 M420 104 h190 M480 124 h170 M820 140 h220 M-460 116 h170"
        stroke="#e8b48a"
        stroke-width="6"
        stroke-linecap="round"
        opacity=".4"
      />
      <rect x="-600" y="312" width="2100" height="110" fill="url(#stone-field-sea)" />
      <Waves
        rows={[
          [322, 4, '#f6d8a8'],
          [342, 6, '#a87868'],
          [364, 9, '#7a5a66'],
        ]}
      />
      {/* Where they all look: the black rocks of the Gorgons */}
      <path
        d="M560 400 L590 250 L620 290 L650 190 L700 260 L740 170 L790 270 L850 210 L900 320 L960 280 L1010 400 Z"
        fill="#1d1622"
      />
      <path
        d="M560 400 L590 250 L620 290 L650 190 L700 260 L740 170 L790 270 L850 210 L900 320"
        fill="none"
        stroke="#c98a6a"
        stroke-width="3"
      />
      <path
        d="M-600 600 V404 C-380 380 -160 410 60 392 C260 378 460 404 680 388 C940 374 1220 402 1500 386 V600 Z"
        fill="url(#stone-field-ground)"
      />
      <Man x={300} y={446} scale={0.72} />
      <Stag x={400} y={440} scale={0.6} />
      <Man x={-130} y={470} scale={1.05} />
      <Man x={-330} y={460} scale={0.9} />
      <Stag x={880} y={480} scale={1.05} />
      <Man x={1100} y={474} scale={1} />
      <Man x={190} y={424} scale={0.5} />
      <Stag x={-480} y={490} scale={1} />
      {/* Birds that fell from the air */}
      <path
        d="M318 530 c10 -14 30 -14 38 -4 l14 -4 l-8 10 c-4 12 -30 14 -44 -2 Z M470 556 c10 -14 30 -14 38 -4 l14 -4 l-8 10 c-4 12 -30 14 -44 -2 Z"
        fill="#a9a498"
      />
      <path
        d="M330 526 q10 -4 18 4 M482 552 q10 -4 18 4"
        fill="none"
        stroke="#5e5a52"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M90 520 l26 -12 l30 10 l-8 18 h-40 Z M560 500 l22 -12 l30 10 l-8 18 h-36 Z M210 566 l18 -10 l22 8 l-6 14 h-30 Z M700 560 l26 -12 l30 10 l-8 18 h-40 Z"
        fill="#6a5e54"
      />
      <path
        d="M60 470 q12 -12 20 0 M430 500 q12 -12 20 0 M250 500 q10 -10 18 0 M620 470 q12 -12 20 0"
        fill="none"
        stroke="#8d9650"
        stroke-width="4"
        stroke-linecap="round"
      />
      <VaseBand id="stone-field" />
      <Grain id="stone-field" />
    </g>
  );
}
