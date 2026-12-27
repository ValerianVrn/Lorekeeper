import type { FigureProps, Look } from '../figure.ts';

const LOOKS: Record<FigureProps['expression'], Look> = {
  neutral: {
    browL: 'M126 131 Q140 125 154 130',
    browR: 'M166 130 Q180 125 194 131',
    mouth: 'M148 192 Q160 200 172 192',
    eye: 10,
    dx: -1,
  },
  worried: {
    browL: 'M126 133 Q140 129 154 122',
    browR: 'M166 122 Q180 129 194 133',
    mouth: 'M150 197 Q160 191 170 197',
    eye: 11,
    dx: 0,
  },
  determined: {
    browL: 'M126 126 Q140 128 154 134',
    browR: 'M166 134 Q180 128 194 126',
    mouth: 'M148 194 Q160 197 172 192',
    eye: 7.5,
    dx: -2,
  },
  surprised: {
    browL: 'M126 126 Q140 114 154 121',
    browR: 'M166 121 Q180 114 194 126',
    mouth: 'M154 194 Q160 185 166 194 Q160 204 154 194 Z',
    mouthFill: '#7a2e28',
    eye: 12,
    dx: 0,
  },
};

/** Bust, drawn in 320 by 440 */
export function Ariadne({ expression, talking = false }: FigureProps) {
  const look = LOOKS[expression];
  const iris = Math.min(7, look.eye - 1);
  const lid = (left: number, middle: number) =>
    `M${left} 151 Q${middle} ${149 - look.eye} ${left + 26} 151`;
  return (
    <g class="breathe">
      <g transform="translate(0 16)">
        <circle cx="214" cy="76" r="30" fill="#1e1512" />
        <path
          d="M200 56 C212 52 226 56 232 66"
          fill="none"
          stroke="#3e2c24"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          d="M190 60 C204 50 224 52 236 62"
          fill="none"
          stroke="#d9a441"
          stroke-width="4"
          stroke-linecap="round"
        />
        <path
          d="M96 150 C88 92 118 58 160 56 C204 58 234 92 226 152 C224 176 214 196 206 208 L114 208 C106 196 98 176 96 150 Z"
          fill="#1e1512"
        />
      </g>
      <path d="M144 220 L176 220 L180 272 L140 272 Z" fill="#b97c52" />
      <path d="M146 244 Q160 254 174 244 L178 272 L142 272 Z" fill="#a86e46" />
      <path d="M52 440 C56 344 84 294 136 270 L184 270 C236 294 264 344 268 440 Z" fill="#2f4b7c" />
      <path d="M60 440 C64 370 80 322 116 290 L124 296 C96 330 86 378 84 440 Z" fill="#3c5c93" />
      <path d="M136 268 Q160 304 184 268 Z" fill="#b97c52" />
      <path d="M130 268 Q160 314 190 268" fill="none" stroke="#d9a441" stroke-width="6" />
      <path
        d="M180 272 C232 292 262 342 268 440 L224 440 C220 372 202 322 166 294 Z"
        fill="#efe3c8"
      />
      <path
        d="M200 284 C238 310 256 360 258 440 L244 440 C242 370 228 326 196 296 Z"
        fill="#d9c9a8"
      />
      <g fill="none" stroke="#d9a441" stroke-width="2">
        <path d="M74 418 H246" />
        <path d="M80 428 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 v-8 h8 v8" />
      </g>
      <circle cx="160" cy="388" r="27" fill="#e9c9a0" stroke="#8a6a44" stroke-width="2" />
      <g fill="none" stroke="#b58f62" stroke-width="2">
        <path d="M138 376 C150 390 166 400 184 402" />
        <path d="M136 392 C152 380 170 372 184 374" />
        <path d="M146 366 C146 384 156 402 170 412" />
        <path d="M162 362 C170 378 176 396 172 414" />
      </g>
      <path
        d="M186 392 C210 404 236 410 268 406"
        fill="none"
        stroke="#e9c9a0"
        stroke-width="2.5"
        stroke-linecap="round"
      />
      <path
        d="M126 380 C118 360 138 354 146 368 L148 404 C138 412 126 404 126 380 Z"
        fill="#c88a5e"
      />
      <path
        d="M194 380 C202 360 182 354 174 368 L172 404 C182 412 194 404 194 380 Z"
        fill="#c88a5e"
      />
      <g transform="translate(0 16)">
        <path
          d="M112 124 C112 88 134 70 160 70 C186 70 208 88 208 124 L208 158 C208 194 188 222 160 224 C132 222 112 194 112 158 Z"
          fill="#d69a6c"
        />
        <path
          d="M116 118 C136 106 184 106 204 118 L204 128 C184 118 136 118 116 128 Z"
          fill="#b97c52"
          opacity=".45"
        />
        <path d="M194 140 C198 184 186 212 160 220 C180 204 190 180 190 140 Z" fill="#c4875a" />
        <circle cx="130" cy="180" r="10" fill="#e07a5f" opacity=".3" />
        <circle cx="190" cy="180" r="10" fill="#e07a5f" opacity=".3" />
        <path
          d="M108 140 C104 96 128 62 160 62 C192 62 216 96 212 140 C204 116 190 100 172 96 C166 104 162 110 160 112 C158 110 154 104 148 96 C130 100 116 116 108 140 Z"
          fill="#1e1512"
        />
        <g fill="none" stroke="#3e2c24" stroke-width="2.2" stroke-linecap="round">
          <path d="M128 86 C140 78 152 76 158 80" />
          <path d="M190 88 C182 80 172 78 164 80" />
          <path d="M106 160 C106 180 110 196 114 206" />
          <path d="M214 160 C214 180 210 196 206 206" />
        </g>
        <path d="M110 136 C100 168 102 198 116 216 C120 200 116 176 120 148 Z" fill="#1e1512" />
        <path d="M210 136 C220 168 218 198 204 216 C200 200 204 176 200 148 Z" fill="#1e1512" />
        <path
          d="M114 112 C140 96 180 96 206 112"
          fill="none"
          stroke="#d9a441"
          stroke-width="5"
          stroke-linecap="round"
        />
        <g fill="#f2cf7a" stroke="#8a5e14" stroke-width="1">
          <path d="M160 92 L166 100 L160 108 L154 100 Z" />
          <circle cx="138" cy="102" r="3" />
          <circle cx="182" cy="102" r="3" />
        </g>
        <circle cx="112" cy="178" r="5" fill="#d9a441" />
        <path d="M112 183 L112 194" stroke="#d9a441" stroke-width="2" />
        <circle cx="112" cy="196" r="3" fill="#d9a441" />
        <circle cx="208" cy="178" r="5" fill="#d9a441" />
        <path d="M208 183 L208 194" stroke="#d9a441" stroke-width="2" />
        <circle cx="208" cy="196" r="3" fill="#d9a441" />
        <ellipse cx="140" cy="152" rx="12" ry={look.eye} fill="#fbf4e6" />
        <ellipse cx="180" cy="152" rx="12" ry={look.eye} fill="#fbf4e6" />
        <circle cx={140 + look.dx} cy="153" r={iris} fill="#3b2a1e" />
        <circle cx={180 + look.dx} cy="153" r={iris} fill="#3b2a1e" />
        <circle cx={140 + look.dx} cy="153" r="3.2" fill="#100a07" />
        <circle cx={180 + look.dx} cy="153" r="3.2" fill="#100a07" />
        <circle cx={142 + look.dx} cy="149" r="2" fill="#ffffff" />
        <circle cx={182 + look.dx} cy="149" r="2" fill="#ffffff" />
        <ellipse class="blink" cx="140" cy="152" rx="13" ry="12" fill="#d69a6c" />
        <ellipse class="blink" cx="180" cy="152" rx="13" ry="12" fill="#d69a6c" />
        <path
          d={lid(127, 140)}
          fill="none"
          stroke="#1e1512"
          stroke-width="3.5"
          stroke-linecap="round"
        />
        <path
          d={lid(167, 180)}
          fill="none"
          stroke="#1e1512"
          stroke-width="3.5"
          stroke-linecap="round"
        />
        <path
          d="M127 147 L122 143 M193 147 L198 143"
          stroke="#1e1512"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <path
          d={look.browL}
          fill="none"
          stroke="#1e1512"
          stroke-width="4.5"
          stroke-linecap="round"
        />
        <path
          d={look.browR}
          fill="none"
          stroke="#1e1512"
          stroke-width="4.5"
          stroke-linecap="round"
        />
        <path
          d="M160 156 L157 173 Q160 176 164 173"
          fill="none"
          stroke="#a06a42"
          stroke-width="2.4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        {talking ? (
          <ellipse class="mouth" cx="160" cy="194" rx="8" ry="5" fill="#7a2e28" />
        ) : (
          <path
            d={look.mouth}
            fill={look.mouthFill ?? 'none'}
            stroke="#a8453a"
            stroke-width="3.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        )}
      </g>
    </g>
  );
}
