// Those who live at the edge of the world: the Grées, the nymphs, and Pégase.
import type { FigureProps } from '../figure.ts';
import { Face, Head, Lashes, MAN } from './face.tsx';

const OLD = { skin: '#b9a893', shade: '#94836f', line: '#6f604f' };
const YOUNG = { skin: '#d7ac84', shade: '#b48660', line: '#94683f' };

/** One of the Grées: old since her birth, a cloak of swan feathers. Surprised, she holds up the only eye of the three, and has their only tooth. Bust, drawn in 320 by 440 */
export function Graea({ expression }: FigureProps) {
  const holds = expression === 'surprised';
  return (
    <g class="breathe">
      <path d="M96 150 C76 226 62 300 74 372 H246 C258 300 244 226 224 150 Z" fill="#8f8f92" />
      <path d="M142 206 C138 236 138 256 134 282 H186 C182 256 182 236 178 206 Z" fill="#94836f" />
      <path
        d="M150 226 V272 M170 226 V272"
        stroke="#6f604f"
        stroke-width="2.500"
        stroke-linecap="round"
      />
      <path d="M36 440 C40 356 74 306 130 276 H190 C246 306 280 356 284 440 Z" fill="#e8e4da" />
      <path d="M190 276 C246 306 280 356 284 440 H236 C238 380 220 330 178 298 Z" fill="#c2bdb0" />
      {/* Feathers */}
      <path
        d="M130 280 q-8 18 -24 14 q0 18 -20 18 q2 18 -18 22 q4 18 -14 26 M190 280 q8 18 24 14 q0 18 20 18 q-2 18 18 22 q-4 18 14 26 M118 330 q-6 16 -22 14 q2 18 -18 24 M202 330 q6 16 22 14 q-2 18 18 24 M130 376 q-6 14 -20 14 q2 14 -14 22 M190 376 q6 14 20 14 q-2 14 14 22 M160 312 q-10 14 0 28 q10 -14 0 -28 M160 356 q-10 14 0 28 q10 -14 0 -28 M160 400 q-10 14 0 28 q10 -14 0 -28"
        fill="none"
        stroke="#a39d8d"
        stroke-width="3"
        stroke-linecap="round"
      />
      <g transform="translate(0 22)">
        <Head {...OLD} />
        <path
          d="M98 150 C88 90 116 46 160 46 C204 46 232 90 222 150 C218 118 200 96 164 84 C124 92 104 116 98 150 Z"
          fill="#cfcfcf"
        />
        <path
          d="M100 140 C92 190 88 236 78 288 M112 150 C106 200 106 240 98 292 M220 140 C228 190 232 236 242 288 M208 150 C214 200 214 240 222 292"
          fill="none"
          stroke="#cfcfcf"
          stroke-width="12"
          stroke-linecap="round"
        />
        <path
          d="M100 160 C94 206 92 240 84 278 M220 160 C226 206 228 240 236 278 M128 74 C138 64 150 60 158 60 M172 62 C188 66 200 76 206 88"
          fill="none"
          stroke="#9a9a9e"
          stroke-width="3"
          stroke-linecap="round"
        />
        {/* No eyes behind these lids */}
        {[136, 184].map((x) => (
          <g key={x}>
            <path
              d={`M${x - 15} 140 Q${x} 128 ${x + 15} 140 Q${x} 152 ${x - 15} 140 Z`}
              fill={OLD.shade}
            />
            <path
              d={`M${x - 16} 141 Q${x} 151 ${x + 16} 141 M${x - 10} 152 Q${x} 158 ${x + 10} 152`}
              fill="none"
              stroke={OLD.line}
              stroke-width="2.800"
              stroke-linecap="round"
            />
          </g>
        ))}
        <path
          d={`${MAN[expression].browL} ${MAN[expression].browR}`}
          fill="none"
          stroke="#e4e4e4"
          stroke-width="6"
          stroke-linecap="round"
        />
        <path
          d="M160 144 L150 176 Q158 184 170 176 M126 106 Q160 96 194 106 M132 94 Q160 86 188 94 M122 170 Q128 184 124 196 M198 170 Q192 184 196 196"
          fill="none"
          stroke={OLD.line}
          stroke-width="2.600"
          stroke-linecap="round"
        />
        <path
          d={
            expression === 'neutral'
              ? 'M142 196 Q160 202 178 196'
              : 'M142 194 Q160 186 178 194 Q160 210 142 194 Z'
          }
          fill={expression === 'neutral' ? 'none' : '#4a2a26'}
          stroke="#5a3a34"
          stroke-width="3"
          stroke-linecap="round"
        />
        {/* One tooth for the three, too */}
        {holds && <path d="M164 191 h8 v9 h-7 Z" fill="#f6ecd2" />}
      </g>
      {holds && (
        <g>
          <circle cx="66" cy="318" r="52" fill="#dff0ff" opacity=".22" />
          <path
            d="M38 380 C28 356 34 336 48 338 L62 352 L82 342 C98 342 98 366 90 384 L84 440 H44 Z"
            fill={OLD.skin}
          />
          <path
            d="M48 340 L52 356 M64 352 V364 M80 344 L76 358"
            stroke={OLD.line}
            stroke-width="2.500"
            stroke-linecap="round"
          />
          <circle cx="66" cy="320" r="23" fill="#fbf7ea" stroke="#8d8270" stroke-width="2.500" />
          <circle cx="69" cy="318" r="11" fill="#7d97a8" />
          <circle cx="69" cy="318" r="5.500" fill="#120b08" />
          <circle cx="73" cy="313" r="3" fill="#fff" />
          <path
            d="M46 326 q8 4 12 12 M88 328 q-8 4 -10 12"
            fill="none"
            stroke="#c8583a"
            stroke-width="1.800"
          />
        </g>
      )}
    </g>
  );
}

/** A nymph, guardian of the sandals: reeds and white flowers in dark green hair. Bust, drawn in 320 by 440 */
export function Nymph({ expression, talking = false }: FigureProps) {
  return (
    <g class="breathe">
      <path d="M94 150 C70 230 56 300 70 380 H250 C264 300 250 230 226 150 Z" fill="#2f4a3a" />
      <path d="M142 214 H178 L182 274 H138 Z" fill="#b48660" />
      <path d="M52 440 C56 352 86 300 138 274 H182 C234 300 264 352 268 440 Z" fill="#8fb39a" />
      <path d="M182 274 C234 300 264 352 268 440 H224 C226 376 208 326 172 294 Z" fill="#6a9078" />
      <path d="M134 272 Q160 306 186 272" fill="none" stroke="#efe3c8" stroke-width="6" />
      <path
        d="M66 386 q12 -10 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 M62 408 q12 -10 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0"
        fill="none"
        stroke="#efe3c8"
        stroke-width="3.500"
        opacity=".7"
      />
      <g transform="translate(0 22)">
        <Head {...YOUNG} />
        <path
          d="M98 146 C88 88 116 48 160 48 C204 48 232 88 222 146 C216 116 198 98 176 88 C160 104 128 104 112 116 C104 124 100 134 98 146 Z"
          fill="#3f6048"
        />
        <path
          d="M100 140 C88 186 90 230 76 284 M220 140 C232 186 230 230 244 284"
          fill="none"
          stroke="#3f6048"
          stroke-width="20"
          stroke-linecap="round"
        />
        <path
          d="M98 160 C92 200 92 236 80 274 M222 160 C228 200 228 236 240 274 M130 70 C144 62 158 60 170 62"
          fill="none"
          stroke="#6a9078"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path d="M104 104 C130 76 190 76 216 104" fill="none" stroke="#6f8f4c" stroke-width="5" />
        <g fill="#fff6e0">
          {[
            [112, 96],
            [136, 80],
            [160, 75],
            [184, 80],
            [208, 96],
          ].map(([x = 0, y = 0]) => (
            <path
              key={x}
              d={`M${x} ${y} c-4 -10 4 -10 0 0 c10 -4 10 4 0 0 c4 10 -4 10 0 0 c-10 4 -10 -4 0 0 M${x} ${y} m-9 0 a5 5 0 1 1 9 0 a5 5 0 1 1 9 0 a5 5 0 1 1 -9 0 a5 5 0 1 1 -9 0`}
            />
          ))}
        </g>
        <g fill="#d9a441">
          {[
            [112, 96],
            [136, 80],
            [160, 75],
            [184, 80],
            [208, 96],
          ].map(([x = 0, y = 0]) => (
            <circle key={x} cx={x} cy={y} r="3" />
          ))}
        </g>
        <circle cx="126" cy="172" r="10" fill="#e07a5f" opacity=".28" />
        <circle cx="194" cy="172" r="10" fill="#e07a5f" opacity=".28" />
        <Face
          look={{
            ...MAN[expression],
            ...(expression === 'neutral' && { mouth: 'M147 186 Q160 197 173 186', eye: 10 }),
          }}
          talking={talking}
          skin={YOUNG.skin}
          line={YOUNG.line}
          brow={4.5}
          hair="#2f4a3a"
          iris="#4f7a5a"
          lips="#a8453a"
        />
        <Lashes />
      </g>
    </g>
  );
}

/** Pégase, just born: a white horse with wings. Drawn in 320 by 440 */
export function Pegasus() {
  return (
    <g class="breathe">
      <path
        d="M196 300 C240 236 300 214 352 130 C356 176 346 206 326 232 C346 226 356 220 366 210 C360 246 340 268 312 282 C330 282 342 280 352 274 C340 304 308 322 272 326 C286 330 296 330 306 328 C288 352 246 364 206 356 Z"
        fill="#fff6e4"
        stroke="#c9a877"
        stroke-width="3"
        stroke-linejoin="round"
      />
      <path
        d="M216 306 C254 268 300 244 330 200 M222 326 C262 302 300 290 330 262 M226 344 C256 336 280 330 304 314"
        fill="none"
        stroke="#d9c19a"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="M60 440 C64 372 92 330 112 282 C120 250 116 220 122 186 L206 196 C214 254 236 304 258 350 C272 382 276 412 276 440 Z"
        fill="#f4ead6"
      />
      <path
        d="M190 200 L206 196 C214 254 236 304 258 350 C272 382 276 412 276 440 H232 C230 364 200 296 190 200 Z"
        fill="#d9c9aa"
      />
      {/* Mane */}
      <path
        d="M168 84 C206 92 232 128 232 176 C246 206 246 234 262 262 C244 262 232 254 226 244 C232 270 242 292 256 306 C230 304 210 286 204 262 C196 226 198 180 176 150 Z"
        fill="#e0b45c"
      />
      <path
        d="M186 108 C208 132 212 166 216 196 M208 210 C212 236 220 256 232 274 M224 180 C230 204 236 224 244 240"
        fill="none"
        stroke="#b98a34"
        stroke-width="3.500"
        stroke-linecap="round"
      />
      <path
        d="M150 62 L166 30 L178 74 Z M126 66 L130 34 L150 66 Z"
        fill="#f4ead6"
        stroke="#c9a877"
        stroke-width="2.500"
        stroke-linejoin="round"
      />
      <path
        d="M130 64 C164 56 196 82 202 124 C208 162 186 190 160 196 C140 206 120 232 92 240 C68 244 50 228 54 206 C58 184 82 168 92 142 C98 112 104 74 130 64 Z"
        fill="#fbf3e2"
      />
      <path
        d="M176 82 C196 96 204 128 200 150 C194 178 178 192 160 196 C140 206 120 232 92 240 C126 214 160 190 172 150 C180 124 182 100 176 82 Z"
        fill="#e2d3b6"
      />
      <path
        d="M54 206 C58 194 70 184 80 176 C92 184 100 200 96 222 C94 232 92 236 92 240 C68 244 50 228 54 206 Z"
        fill="#e8c9b0"
      />
      <ellipse cx="66" cy="206" rx="5" ry="7" fill="#7a5a48" />
      <path
        d="M62 228 Q76 230 90 220"
        fill="none"
        stroke="#a07a64"
        stroke-width="3"
        stroke-linecap="round"
      />
      <ellipse cx="124" cy="124" rx="11" ry="12" fill="#2a1a14" />
      <circle cx="120" cy="119" r="3.500" fill="#fff" />
      <path
        d="M110 112 Q124 102 138 114"
        fill="none"
        stroke="#8a6a50"
        stroke-width="3.500"
        stroke-linecap="round"
      />
      <path d="M140 60 C128 78 122 90 124 104 C134 98 146 86 156 66 Z" fill="#e0b45c" />
    </g>
  );
}
