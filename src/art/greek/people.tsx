// People without a name in the myth: two of the fourteen young Athenians, and the pilot of their ship.
import type { Expression, FigureProps, Look } from '../figure.ts';
import { Face, Head, MAN } from './face.tsx';

const GIRL = { skin: '#dba67c', shade: '#bd8259', line: '#a06a42' };
const BOY = { skin: '#c98b5e', shade: '#a86d45', line: '#8e5a36' };
const PILOT = { skin: '#a9693f', shade: '#874e2b', line: '#66381d' };
const YOUNG: Record<Expression, Look> = {
  ...MAN,
  neutral: { ...MAN.neutral, mouth: 'M148 187 Q160 195 172 187', eye: 10 },
  worried: { ...MAN.worried, eye: 11.5 },
};

/** Bust, drawn in 320 by 440 */
export function AthenianGirl({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M90 150 C84 220 80 262 92 300 L228 300 C240 262 236 220 230 150 Z" fill="#6a3a1e" />
      <path d="M142 214 H178 L182 274 H138 Z" fill="#b57c52" />
      <path d="M54 440 C58 350 86 298 138 272 H182 C234 298 262 350 266 440 Z" fill="#d8c08a" />
      <path d="M182 272 C234 298 262 350 266 440 H224 C224 372 208 322 172 292 Z" fill="#bca26b" />
      <path d="M134 270 Q160 308 186 270" fill="none" stroke="#b5532e" stroke-width="6" />
      <path
        d="M112 344 C110 378 112 412 116 440 M150 336 V440 M192 344 C196 378 196 412 194 440"
        fill="none"
        stroke="#a98d57"
        stroke-width="3"
        stroke-linecap="round"
      />
      <circle cx="98" cy="300" r="8" fill="#d9a441" />
      <circle cx="222" cy="300" r="8" fill="#d9a441" />
      <g transform="translate(0 22)">
        <Head {...GIRL} />
        <path
          d="M98 146 C88 90 116 50 160 50 C204 50 232 90 222 146 C216 118 200 100 160 88 C120 100 104 118 98 146 Z"
          fill="#6a3a1e"
        />
        <path
          d="M100 136 C94 180 96 222 104 260 M220 136 C226 180 224 222 216 260"
          fill="none"
          stroke="#6a3a1e"
          stroke-width="18"
          stroke-linecap="round"
        />
        <path
          d="M104 190 l-8 10 l10 8 l-9 10 l9 9 M216 190 l8 10 l-10 8 l9 10 l-9 9 M130 68 C142 60 154 58 160 60"
          fill="none"
          stroke="#93592f"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          d="M106 108 C130 80 190 80 214 108"
          fill="none"
          stroke="#efe3c8"
          stroke-width="7"
          stroke-linecap="round"
        />
        <circle cx="126" cy="172" r="10" fill="#e07a5f" opacity=".28" />
        <circle cx="194" cy="172" r="10" fill="#e07a5f" opacity=".28" />
        <Face
          look={YOUNG[expression]}
          talking={talking}
          skin={GIRL.skin}
          line={GIRL.line}
          brow={4.5}
          hair="#4a2716"
          lips="#a8453a"
        />
      </g>
    </g>
  );
}

/** Bust, drawn in 320 by 440 */
export function AthenianBoy({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M140 214 H180 L184 274 H136 Z" fill="#a86d45" />
      <path d="M58 440 C62 350 88 298 136 272 H184 C232 298 258 350 262 440 Z" fill="#77906b" />
      <path d="M184 272 C232 298 258 350 262 440 H220 C220 372 206 322 174 292 Z" fill="#5c7452" />
      <path d="M132 270 Q160 312 188 270 Z" fill="#c98b5e" />
      <path d="M128 268 Q160 320 192 268" fill="none" stroke="#efe3c8" stroke-width="6" />
      <path
        d="M118 350 C116 382 118 412 122 440 M190 350 C194 382 194 412 192 440"
        fill="none"
        stroke="#4b6243"
        stroke-width="3"
        stroke-linecap="round"
      />
      <g transform="translate(0 22)">
        <Head {...BOY} />
        <path
          d="M98 132 C90 84 120 50 160 50 C202 50 230 84 222 132 C218 116 212 108 204 104 C196 112 184 108 178 98 C168 108 152 108 144 96 C136 108 122 112 114 104 C106 110 102 118 98 132 Z"
          fill="#8a5426"
        />
        <path
          d="M120 82 C126 72 136 66 146 66 M170 64 C184 66 196 74 204 86"
          fill="none"
          stroke="#b9793f"
          stroke-width="2.8"
          stroke-linecap="round"
        />
        <circle cx="128" cy="172" r="11" fill="#d9785a" opacity=".2" />
        <circle cx="192" cy="172" r="11" fill="#d9785a" opacity=".2" />
        <Face
          look={YOUNG[expression]}
          talking={talking}
          skin={BOY.skin}
          line={BOY.line}
          brow={5.5}
          hair="#6b3f1c"
          iris="#4b5a34"
        />
      </g>
    </g>
  );
}

/** Bust, drawn in 320 by 440 */
export function Pilot({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M132 214 H188 L194 276 H126 Z" fill="#7f4a29" />
      <path d="M32 440 C36 346 70 296 126 270 H194 C250 296 284 346 288 440 Z" fill="#54646b" />
      <path d="M194 270 C250 296 284 346 288 440 H240 C242 372 226 322 184 292 Z" fill="#3f4d53" />
      <path d="M126 270 Q160 326 194 270 Z" fill="#a9693f" />
      <path d="M120 270 Q160 336 200 270" fill="none" stroke="#c9b48a" stroke-width="7" />
      <path
        d="M36 404 C90 380 130 392 172 440"
        fill="none"
        stroke="#c9b48a"
        stroke-width="14"
        stroke-linecap="round"
      />
      <path
        d="M44 402 l10 10 M66 394 l10 10 M90 390 l8 12 M114 394 l6 12 M136 404 l3 12"
        stroke="#8b7449"
        stroke-width="3"
      />
      <g transform="translate(0 22)">
        <Head {...PILOT} />
        <path
          d="M104 144 C108 172 122 174 138 174 L160 178 L182 174 C198 174 212 172 216 144 C222 184 210 214 192 230 C180 238 140 238 128 230 C110 214 98 184 104 144 Z"
          fill="#6d665c"
        />
        <path
          d="M130 206 q4 10 0 18 M146 210 q4 12 0 20 M174 210 q4 12 0 20 M190 206 q4 10 0 18"
          fill="none"
          stroke="#a09788"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          d="M94 116 C96 66 126 22 164 16 C200 26 226 68 226 116 C190 98 130 98 94 116 Z"
          fill="#8a4a2a"
        />
        <path
          d="M190 30 C214 52 226 84 226 116 C214 110 202 106 190 104 C200 78 200 52 190 30 Z"
          fill="#6a3318"
        />
        <path
          d="M94 116 C130 98 190 98 226 116"
          fill="none"
          stroke="#c9b48a"
          stroke-width="7"
          stroke-linecap="round"
        />
        <path
          d="M114 156 l-8 -5 M113 163 l-8 1 M206 156 l8 -5 M207 163 l8 1"
          stroke="#66381d"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <Face
          look={MAN[expression]}
          talking={talking}
          skin={PILOT.skin}
          line={PILOT.line}
          hair="#5b544b"
          iris="#3e5560"
        />
        <path
          d="M132 182 C140 173 152 175 160 180 C168 175 180 173 188 182 Q160 184 132 182 Z"
          fill="#857c70"
        />
      </g>
    </g>
  );
}
