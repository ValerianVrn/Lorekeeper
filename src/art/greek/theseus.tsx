import type { FigureProps, Look } from '../figure.ts';
import { Club } from './club.tsx';
import { Fist } from './face.tsx';

const LOOKS: Record<FigureProps['expression'], Look> = {
  neutral: {
    browL: 'M120 118 Q136 111 152 117',
    browR: 'M168 117 Q184 111 200 118',
    mouth: 'M146 186 Q160 194 174 186',
    eye: 10,
    dx: 1,
  },
  worried: {
    browL: 'M120 121 Q136 117 152 108',
    browR: 'M168 108 Q184 117 200 121',
    mouth: 'M148 192 Q154 186 160 186 Q166 186 172 192',
    eye: 11,
    dx: 0,
  },
  determined: {
    browL: 'M119 111 Q137 113 153 124',
    browR: 'M167 124 Q183 113 201 111',
    mouth: 'M146 189 Q158 189 175 184',
    eye: 7,
    dx: 2,
  },
  surprised: {
    browL: 'M120 112 Q136 100 152 108',
    browR: 'M168 108 Q184 100 200 112',
    mouth: 'M153 188 Q160 178 167 188 Q160 200 153 188 Z',
    mouthFill: '#5a2e1e',
    eye: 12.5,
    dx: 0,
  },
};

/** With the club of Périphétès, from the wood of Épidaure to the river before Athens */
export const TheseusWithClub = (props: FigureProps) => <Theseus {...props} club />;

/** Bust, drawn in 320 by 440 */
export function Theseus({ expression, talking = false, club }: FigureProps & { club?: boolean }) {
  const look = LOOKS[expression];
  const iris = Math.min(7, look.eye - 1);
  const lid = (left: number, middle: number) =>
    `M${left} 139 Q${middle} ${137 - look.eye} ${left + 28} 139`;
  return (
    <g class="breathe">
      {club && (
        <g transform="translate(26 40)">
          <g class="weapon">
            <Club />
            <Fist x={280} y={350} skin="#c98b5e" line="#8e5a36" />
          </g>
        </g>
      )}
      <path d="M136 214 L184 214 L188 272 L132 272 Z" fill="#a86d45" />
      <path d="M140 240 Q160 252 180 240 L184 272 L136 272 Z" fill="#94603c" />
      <path d="M40 440 C42 342 70 294 130 270 L190 270 C250 294 278 342 280 440 Z" fill="#efe3c8" />
      <path
        d="M200 276 C246 300 270 346 274 440 L232 440 C230 372 220 322 196 292 Z"
        fill="#d9c9a8"
      />
      <path
        d="M150 330 C148 370 150 410 154 440 M176 320 C180 360 182 400 182 440"
        fill="none"
        stroke="#d2bf9a"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path d="M134 268 Q160 314 186 268 Z" fill="#a86d45" />
      <path d="M126 268 Q160 324 194 268" fill="none" stroke="#b5532e" stroke-width="8" />
      <path
        d="M131 278 l5 5 l5 -4 l5 5 l5 -4 l5 5 l5 -5 l5 4 l5 -5 l5 4 l5 -5 l5 4"
        fill="none"
        stroke="#5a2412"
        stroke-width="1.6"
      />
      <path d="M40 440 C40 362 60 304 120 274 L152 284 C110 314 96 364 100 440 Z" fill="#9c3b26" />
      <path d="M58 440 C60 382 74 332 108 298 L118 304 C92 338 82 386 82 440 Z" fill="#7e2d1c" />
      <path
        d="M120 274 L152 284 C140 292 130 300 122 310 C116 298 116 286 120 274 Z"
        fill="#b44a30"
      />
      <circle cx="128" cy="284" r="11" fill="#d9a441" stroke="#5a3a12" stroke-width="2" />
      <circle cx="128" cy="284" r="5" fill="#f2cf7a" />
      <g transform="translate(0 22)">
        <path
          d="M92 132 C84 84 112 50 160 48 C210 50 238 84 230 134 C228 150 224 160 220 166 L100 166 C96 158 93 148 92 132 Z"
          fill="#1e1512"
        />
        <ellipse cx="104" cy="146" rx="9" ry="14" fill="#b57a4e" />
        <ellipse cx="216" cy="146" rx="9" ry="14" fill="#b57a4e" />
        <path
          d="M104 140 Q100 146 104 154 M216 140 Q220 146 216 154"
          fill="none"
          stroke="#8e5a36"
          stroke-width="2"
        />
        <path
          d="M106 114 C106 80 130 62 160 62 C190 62 214 80 214 114 L214 152 C214 188 192 216 160 218 C128 216 106 188 106 152 Z"
          fill="#c98b5e"
        />
        <path d="M198 134 C204 178 190 206 160 214 C184 198 194 172 194 134 Z" fill="#b07648" />
        <path
          d="M110 112 C130 102 190 102 210 112 L210 124 C190 116 130 116 110 124 Z"
          fill="#a86d45"
          opacity=".55"
        />
        <circle cx="128" cy="172" r="11" fill="#d9785a" opacity=".18" />
        <circle cx="192" cy="172" r="11" fill="#d9785a" opacity=".18" />
        <path d="M146 204 Q160 212 174 204 Q160 222 146 204 Z" fill="#b07648" opacity=".5" />
        <path
          d="M100 122 C96 82 122 52 160 52 C198 52 224 82 220 122 C212 104 200 94 186 92 C178 102 166 104 156 96 C146 104 132 104 124 94 C112 98 104 108 100 122 Z"
          fill="#1e1512"
        />
        <g fill="#1e1512">
          <circle cx="114" cy="88" r="14" />
          <circle cx="136" cy="68" r="15" />
          <circle cx="162" cy="60" r="16" />
          <circle cx="188" cy="68" r="15" />
          <circle cx="208" cy="88" r="14" />
          <circle cx="102" cy="110" r="11" />
          <circle cx="220" cy="110" r="11" />
        </g>
        <g fill="none" stroke="#4a3428" stroke-width="2.4" stroke-linecap="round">
          <path d="M108 86 A8 8 0 1 1 118 94" />
          <path d="M130 66 A9 9 0 1 1 142 74" />
          <path d="M156 58 A10 10 0 1 1 170 66" />
          <path d="M182 66 A9 9 0 1 1 194 74" />
          <path d="M202 86 A8 8 0 1 1 212 94" />
        </g>
        <path
          d="M104 112 C130 98 190 98 216 112"
          fill="none"
          stroke="#b5532e"
          stroke-width="6"
          stroke-linecap="round"
        />
        <path
          d="M104 112 C130 98 190 98 216 112"
          fill="none"
          stroke="#e08e5b"
          stroke-width="1.5"
          stroke-linecap="round"
          opacity=".7"
        />
        <ellipse cx="136" cy="140" rx="13" ry={look.eye} fill="#fbf4e6" />
        <ellipse cx="184" cy="140" rx="13" ry={look.eye} fill="#fbf4e6" />
        <circle cx={136 + look.dx} cy="141" r={iris} fill="#5a3620" />
        <circle cx={184 + look.dx} cy="141" r={iris} fill="#5a3620" />
        <circle cx={136 + look.dx} cy="141" r="3.4" fill="#120b08" />
        <circle cx={184 + look.dx} cy="141" r="3.4" fill="#120b08" />
        <circle cx={138 + look.dx} cy="137" r="2.2" fill="#ffffff" />
        <circle cx={186 + look.dx} cy="137" r="2.2" fill="#ffffff" />
        <ellipse class="blink" cx="136" cy="140" rx="14" ry="13" fill="#c98b5e" />
        <ellipse class="blink" cx="184" cy="140" rx="14" ry="13" fill="#c98b5e" />
        <path
          d={lid(122, 136)}
          fill="none"
          stroke="#1e1512"
          stroke-width="3.2"
          stroke-linecap="round"
        />
        <path
          d={lid(170, 184)}
          fill="none"
          stroke="#1e1512"
          stroke-width="3.2"
          stroke-linecap="round"
        />
        <path d={look.browL} fill="none" stroke="#1e1512" stroke-width="7" stroke-linecap="round" />
        <path d={look.browR} fill="none" stroke="#1e1512" stroke-width="7" stroke-linecap="round" />
        <path
          d="M160 142 L154 170 Q160 176 168 170"
          fill="none"
          stroke="#8e5a36"
          stroke-width="2.6"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path d="M162 146 L160 166 Q164 168 167 166 Z" fill="#b07648" opacity=".6" />
        {talking ? (
          <ellipse class="mouth" cx="160" cy="189" rx="9" ry="5" fill="#5a2e1e" />
        ) : (
          <path
            d={look.mouth}
            fill={look.mouthFill ?? 'none'}
            stroke="#5a2e1e"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        )}
      </g>
    </g>
  );
}
