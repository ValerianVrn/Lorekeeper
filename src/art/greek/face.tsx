import type { Expression, Look } from '../figure.ts';

/** Brows, mouth and eyes of a grown man, as drawn for Thésée. A character may replace some of them */
export const MAN: Record<Expression, Look> = {
  neutral: {
    browL: 'M120 119 Q136 113 152 119',
    browR: 'M168 119 Q184 113 200 119',
    mouth: 'M146 188 Q160 192 174 188',
    eye: 9,
    dx: 0,
  },
  worried: {
    browL: 'M120 122 Q136 117 152 108',
    browR: 'M168 108 Q184 117 200 122',
    mouth: 'M148 192 Q154 186 160 186 Q166 186 172 192',
    eye: 10.5,
    dx: 0,
  },
  determined: {
    browL: 'M118 111 Q137 113 154 126',
    browR: 'M166 126 Q183 113 202 111',
    mouth: 'M145 191 Q160 185 175 191',
    eye: 7,
    dx: -2,
  },
  surprised: {
    browL: 'M120 110 Q136 98 152 107',
    browR: 'M168 107 Q184 98 200 110',
    mouth: 'M152 188 Q160 178 168 188 Q160 201 152 188 Z',
    mouthFill: '#5a2e1e',
    eye: 12.5,
    dx: 0,
  },
};

interface Props {
  look: Look;
  skin: string;
  /** Lines of the nose, on this skin */
  line: string;
  iris?: string;
  hair?: string;
  brow?: number;
  lips?: string;
  talking: boolean;
}

/** Eyes, brows, nose and mouth, over a head whose eyes are at y = 140 and x = 136 and 184 */
export function Face({ look, talking, ...colours }: Props) {
  const { skin, line, iris = '#5a3620', hair = '#1e1512', brow = 7, lips = '#5a2e1e' } = colours;
  const radius = Math.min(7, look.eye - 1);
  return (
    <>
      {[136, 184].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="140" rx="13" ry={look.eye} fill="#fbf4e6" />
          <circle cx={x + look.dx} cy="141" r={radius} fill={iris} />
          <circle cx={x + look.dx} cy="141" r="3.4" fill="#120b08" />
          <circle cx={x + 2 + look.dx} cy="137" r="2.2" fill="#ffffff" />
          <ellipse class="blink" cx={x} cy="140" rx="14" ry="13" fill={skin} />
          <path
            d={`M${x - 14} 139 Q${x} ${137 - look.eye} ${x + 14} 139`}
            fill="none"
            stroke={hair === '#1e1512' ? hair : '#3a2a22'}
            stroke-width="3.2"
            stroke-linecap="round"
          />
        </g>
      ))}
      <path
        d={`${look.browL} ${look.browR}`}
        fill="none"
        stroke={hair}
        stroke-width={brow}
        stroke-linecap="round"
      />
      <path
        d="M160 142 L154 170 Q160 176 168 170"
        fill="none"
        stroke={line}
        stroke-width="2.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      {talking ? (
        <ellipse class="mouth" cx="160" cy="189" rx="9" ry="5" fill="#5a2e1e" />
      ) : (
        <path
          d={look.mouth}
          fill={look.mouthFill ?? 'none'}
          stroke={lips}
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      )}
    </>
  );
}

/** Head, ears and their shadow. `shade` is the side away from the light */
export function Head({ skin, shade, line }: { skin: string; shade: string; line: string }) {
  return (
    <>
      <ellipse cx="104" cy="146" rx="9" ry="14" fill={shade} />
      <ellipse cx="216" cy="146" rx="9" ry="14" fill={shade} />
      <path
        d="M104 140 Q100 146 104 154 M216 140 Q220 146 216 154"
        fill="none"
        stroke={line}
        stroke-width="2"
      />
      <path
        d="M106 114 C106 80 130 62 160 62 C190 62 214 80 214 114 L214 152 C214 188 192 216 160 218 C128 216 106 188 106 152 Z"
        fill={skin}
      />
      <path d="M198 134 C204 178 190 206 160 214 C184 198 194 172 194 134 Z" fill={shade} />
    </>
  );
}

/** Lashes at the outer corners of the eyes */
export const Lashes = () => (
  <path
    d="M122 137 l-8 -5 M124 133 l-6 -6 M198 137 l8 -5 M196 133 l6 -6"
    fill="none"
    stroke="#1e1512"
    stroke-width="2.6"
    stroke-linecap="round"
  />
);

/** A closed hand around something upright, its middle at x, y */
export const Fist = ({
  x,
  y,
  skin,
  line,
}: Record<'x' | 'y', number> & Record<'skin' | 'line', string>) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d="M-24 -4 C-26 -20 -14 -26 0 -26 C18 -26 26 -18 24 -4 L20 24 C16 36 -16 36 -20 24 Z"
      fill={skin}
    />
    <path
      d="M-12 -10 H22 M-12 4 H21 M-11 17 H19"
      fill="none"
      stroke={line}
      stroke-width="2.4"
      stroke-linecap="round"
    />
  </g>
);

/** The light of anger behind an opponent who prepares a big blow */
export const Rage = ({ wide = false }: { wide?: boolean }) => (
  <g class="rage">
    <path
      d={
        wide
          ? 'M-54 440 C-52 320 -8 262 88 238 C70 120 110 40 160 40 C210 40 250 120 232 238 C328 262 372 320 374 440 Z'
          : 'M6 440 C8 320 46 262 100 244 C76 130 102 26 160 14 C218 26 244 130 220 244 C274 262 316 320 316 440 Z'
      }
      fill="#ff7a35"
      opacity=".34"
    />
  </g>
);
