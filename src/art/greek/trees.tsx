// Trees of Greece, drawn around the foot of their trunk. `tone` is the light side, `shade` the other
interface Props {
  x: number;
  y: number;
  scale?: number;
  tone?: string;
  shade?: string;
  trunk?: string;
}
const at = ({ x, y, scale = 1 }: Props) => `translate(${x} ${y}) scale(${scale})`;

/** Umbrella pine: a bare leaning trunk, flat clouds of needles */
export const Pine = (props: Props) => {
  const { tone = '#6f7a3e', shade = '#3f4a26', trunk = '#4a2314' } = props;
  return (
    <g transform={at(props)}>
      <path
        d="M-11 0 C-6 -70 -4 -130 6 -190 L16 -190 C10 -130 8 -70 14 0 Z M4 -120 C-14 -150 -38 -160 -54 -186 L-46 -190 C-30 -170 -8 -160 8 -136 Z M9 -140 C24 -164 44 -172 58 -194 L66 -188 C52 -166 30 -156 12 -122 Z"
        fill={trunk}
      />
      <path
        d="M-104 -196 C-112 -222 -84 -236 -66 -228 C-60 -256 -22 -262 -8 -244 C10 -270 52 -266 60 -240 C84 -250 114 -232 104 -206 C100 -188 60 -184 40 -192 C20 -180 -16 -180 -34 -190 C-56 -180 -96 -182 -104 -196 Z"
        fill={shade}
      />
      <path
        d="M-96 -206 C-98 -224 -78 -232 -64 -226 C-56 -250 -22 -254 -8 -240 C10 -262 46 -258 56 -238 C76 -244 98 -232 96 -214 C70 -222 50 -214 38 -204 C16 -216 -8 -214 -28 -202 C-50 -212 -76 -210 -96 -206 Z"
        fill={tone}
      />
      <path
        d="M-70 -214 l10 -8 M-40 -226 l12 -8 M-4 -234 l12 -7 M30 -232 l13 -6 M62 -220 l13 -5"
        stroke="#a9b266"
        stroke-width="3"
        stroke-linecap="round"
        opacity=".6"
      />
    </g>
  );
};

/** Cypress: one dark flame */
export const Cypress = (props: Props) => {
  const { tone = '#4d5a30', shade = '#2c3820', trunk = '#3a1c10' } = props;
  return (
    <g transform={at(props)}>
      <path d="M-5 0 V-26 H5 V0 Z" fill={trunk} />
      <path
        d="M0 -232 C22 -180 34 -108 26 -48 C24 -18 -24 -18 -26 -48 C-34 -108 -22 -180 0 -232 Z"
        fill={shade}
      />
      <path
        d="M0 -232 C6 -180 6 -108 -2 -26 C-20 -26 -26 -36 -26 -48 C-34 -108 -22 -180 0 -232 Z"
        fill={tone}
      />
    </g>
  );
};

/** Olive or fig: a twisted trunk under a round crown */
export const Olive = (props: Props) => {
  const { tone = '#8a915c', shade = '#525c38', trunk = '#4a2716' } = props;
  return (
    <g transform={at(props)}>
      <path
        d="M-18 0 C-8 -24 -20 -46 -8 -70 C-18 -92 -36 -100 -44 -116 L-34 -120 C-22 -106 -6 -100 2 -88 C10 -104 28 -110 36 -124 L46 -118 C38 -98 18 -88 12 -68 C18 -44 8 -22 22 0 Z"
        fill={trunk}
      />
      <path
        d="M-96 -112 C-108 -142 -78 -164 -58 -156 C-54 -188 -10 -200 8 -180 C32 -200 74 -186 74 -156 C100 -156 110 -124 90 -108 C70 -88 28 -92 8 -100 C-20 -86 -76 -88 -96 -112 Z"
        fill={shade}
      />
      <path
        d="M-88 -120 C-96 -142 -74 -158 -56 -150 C-50 -180 -10 -192 6 -174 C30 -192 64 -180 66 -156 C48 -160 32 -150 26 -138 C2 -154 -24 -146 -34 -128 C-54 -138 -76 -132 -88 -120 Z"
        fill={tone}
      />
      <path
        d="M-62 -138 l12 -5 M-34 -158 l12 -5 M2 -166 l13 -2 M36 -162 l12 1 M50 -128 l12 2 M-6 -122 l12 -4"
        stroke="#c2c78e"
        stroke-width="3.5"
        stroke-linecap="round"
        opacity=".55"
      />
    </g>
  );
};
