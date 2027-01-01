import { Grain, VaseBand, Waves } from './frame.tsx';

/** Sthéno or Euryale, asleep: Méduse is the third. In the shadow of the rocks: a wing, and hair that breathes */
const Sleeper = ({
  x,
  y,
  scale,
  flip = 1,
}: Record<'x' | 'y' | 'scale', number> & { flip?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${scale * flip} ${scale})`}>
    <path d="M-120 20 C-110 -40 -40 -66 20 -52 C80 -44 120 -16 130 20 Z" fill="#1c1420" />
    <path
      d="M-40 -48 C-10 -120 70 -130 120 -86 C104 -88 96 -80 98 -70 C74 -78 50 -66 40 -46 Z"
      fill="#6d4a24"
      stroke="#1c1420"
      stroke-width="3"
    />
    <path
      d="M-6 -60 C20 -96 60 -104 96 -84 M6 -52 C30 -74 56 -80 84 -72"
      fill="none"
      stroke="#a8721f"
      stroke-width="4"
      stroke-linecap="round"
    />
    <path
      d="M-84 -26 C-120 -46 -130 -20 -150 -34 M-88 -14 C-124 -18 -134 4 -158 -4 M-70 -36 C-88 -66 -112 -58 -122 -80 M-86 0 C-116 12 -128 26 -150 18"
      fill="none"
      stroke="#4f6a34"
      stroke-width="10"
      stroke-linecap="round"
    />
    <ellipse cx="-68" cy="-14" rx="30" ry="27" fill="#5e5c3c" />
    <path
      d="M-86 -16 q8 6 15 1 M-62 -16 q8 6 14 1"
      fill="none"
      stroke="#1c1420"
      stroke-width="3.500"
      stroke-linecap="round"
    />
  </g>
);

/** The rocks where the Gorgons sleep, by the Ocean, at the edge of the night. Drawn in 760 by 600, and wider for computers */
export function GorgonRocks() {
  return (
    <g>
      <defs>
        <linearGradient id="gorgon-rocks-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0f0d1c" />
          <stop offset=".7" stop-color="#3a2a48" />
          <stop offset="1" stop-color="#8a5560" />
        </linearGradient>
        <linearGradient id="gorgon-rocks-stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#5a4652" />
          <stop offset="1" stop-color="#1d151e" />
        </linearGradient>
        <linearGradient id="gorgon-rocks-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7a6060" />
          <stop offset="1" stop-color="#1d1418" />
        </linearGradient>
        <radialGradient id="gorgon-rocks-light">
          <stop offset="0" stop-color="#cfe6a0" stop-opacity=".42" />
          <stop offset="1" stop-color="#cfe6a0" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect x="-600" width="2100" height="400" fill="url(#gorgon-rocks-sky)" />
      <g fill="#f3e3c4">
        {[-480, -330, -170, -20, 90, 210, 268, 330, 420, 500, 610, 760, 900, 1080, 1260].map(
          (x, index) => (
            <circle key={x} cx={x} cy={66 + ((index * 47) % 110)} r={index % 3 ? 1.8 : 2.8} />
          ),
        )}
      </g>
      <rect x="-600" y="330" width="2100" height="90" fill="#5a4058" />
      <Waves
        rows={[
          [340, 4, '#c98a80'],
          [360, 7, '#7d5a70'],
          [386, 9, '#5e4660'],
        ]}
      />
      {/* Pillars of rock on both sides */}
      <path
        d="M-600 440 V60 H-420 L-380 150 L-330 90 L-260 210 L-210 130 L-130 250 L-80 110 L0 240 L40 170 L86 300 L120 440 Z"
        fill="url(#gorgon-rocks-stone)"
      />
      <path
        d="M1500 440 V60 H1330 L1280 160 L1220 90 L1150 230 L1090 130 L1000 260 L930 120 L850 250 L790 96 L710 240 L650 160 L600 300 L556 440 Z"
        fill="url(#gorgon-rocks-stone)"
      />
      <path
        d="M-420 60 L-380 150 L-330 90 L-260 210 L-210 130 L-130 250 L-80 110 L0 240 L40 170 L86 300 L120 440 M1330 60 L1280 160 L1220 90 L1150 230 L1090 130 L1000 260 L930 120 L850 250 L790 96 L710 240 L650 160 L600 300 L556 440"
        fill="none"
        stroke="#b98a92"
        stroke-width="3.500"
      />
      <path
        d="M-380 150 L-360 330 M-260 210 L-280 380 M-130 250 L-110 400 M0 240 L-20 400 M1280 160 L1290 340 M1150 230 L1130 390 M1000 260 L1010 410 M850 250 L830 400 M710 240 L730 400"
        fill="none"
        stroke="#120c14"
        stroke-width="4"
        stroke-linecap="round"
        opacity=".7"
      />
      <path
        d="M-600 600 V432 C-380 414 -160 440 60 426 C260 414 460 440 660 424 C920 408 1220 436 1500 420 V600 Z"
        fill="url(#gorgon-rocks-floor)"
      />
      <path
        d="M-600 432 C-380 414 -160 440 60 426 C260 414 460 440 660 424 C920 408 1220 436 1500 420"
        fill="none"
        stroke="#c9a0a0"
        stroke-width="4"
      />
      <ellipse
        class="torchlight"
        cx="470"
        cy="420"
        rx="360"
        ry="190"
        fill="url(#gorgon-rocks-light)"
      />
      <Sleeper x={150} y={444} scale={0.62} />
      <Sleeper x={330} y={430} scale={0.5} flip={-1} />
      {/* What is left of those who came before */}
      <path d="M250 520 c2 -26 38 -26 40 0 l6 18 h-52 Z M262 512 q8 6 16 0" fill="#8d877c" />
      <path
        d="M410 552 L436 500 L450 504 L432 556 Z M430 498 l28 8"
        fill="#8d877c"
        stroke="#8d877c"
        stroke-width="7"
        stroke-linecap="round"
      />
      <path
        d="M60 540 l24 -14 l32 10 l-8 20 h-42 Z M560 520 l24 -14 l32 10 l-8 20 h-42 Z M330 580 l16 -8 l20 6 l-4 12 h-28 Z"
        fill="#4a3840"
      />
      <VaseBand id="gorgon-rocks" />
      <Grain id="gorgon-rocks" />
    </g>
  );
}

/** The rock that Méduse lies against, in front of her: seen whole from afar, and under the picture up close */
export const GorgonSeat = () => (
  <g>
    <path
      d="M-96 470 C-92 402 -24 372 52 384 C96 358 214 360 262 388 C326 378 404 416 416 470 Z"
      fill="#2a1f31"
    />
    <path
      d="M-96 470 C-92 402 -24 372 52 384 C96 358 214 360 262 388 C326 378 404 416 416 470"
      fill="none"
      stroke="#8d6f7c"
      stroke-width="5"
    />
    <path
      d="M52 384 C40 410 44 436 28 462 M262 388 C276 412 268 440 286 464 M150 372 C154 398 146 420 152 446"
      fill="none"
      stroke="#140d18"
      stroke-width="6"
      stroke-linecap="round"
    />
  </g>
);
