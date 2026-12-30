// The cards of Méduse. Black figures on clay, each drawn in 236 by 275, under the band.
import type { FunctionComponent } from 'preact';
import { BLACK, CLAY, Limb, Name, RED, Scratched, WHITE } from './vase.tsx';

/** The face of a Gorgon, turned to us as on the vases. Its middle is at 0, 0; about 100 wide */
const GorgonFace = () => (
  <>
    <g fill="none" stroke={BLACK} stroke-width="9" stroke-linecap="round">
      <path d="M-34 -28C-58 -40 -66 -22 -78 -36M-42 -8C-64 -10 -70 10 -84 2M-40 14C-58 22 -58 38 -74 38M34 -28C58 -40 66 -22 78 -36M42 -8C64 -10 70 10 84 2M40 14C58 22 58 38 74 38M-18 -44C-26 -62 -42 -58 -44 -74M0 -48C-6 -62 6 -66 0 -80M18 -44C26 -62 42 -58 44 -74" />
    </g>
    <g fill={BLACK}>
      <path d="M-84 -44L-70 -40L-76 -28L-88 -32ZM-94 -4L-80 -2L-82 8L-94 8ZM-84 36L-70 32L-68 44L-80 48ZM84 -44L70 -40L76 -28L88 -32ZM94 -4L80 -2L82 8L94 8ZM84 36L70 32L68 44L80 48ZM-50 -84L-38 -78L-42 -66L-54 -70ZM-6 -90H6L7 -76H-7ZM50 -84L38 -78L42 -66L54 -70Z" />
      <path d="M-46 0C-48 -34 -28 -52 0 -52C28 -52 48 -34 46 0C46 34 28 52 0 54C-28 52 -46 34 -46 0Z" />
    </g>
    <path
      d="M-40 -18C-30 -42 -14 -44 0 -34C14 -44 30 -42 40 -18C24 -30 12 -28 0 -20C-12 -28 -24 -30 -40 -18Z"
      fill={RED}
    />
    <path
      d="M-32 -6C-26 -16 -12 -16 -6 -4C-14 4 -26 4 -32 -6ZM32 -6C26 -16 12 -16 6 -4C14 4 26 4 32 -6Z"
      fill={WHITE}
    />
    <circle cx="-18" cy="-6" r="4.500" fill={BLACK} />
    <circle cx="18" cy="-6" r="4.500" fill={BLACK} />
    <path d="M-30 20C-14 26 14 26 30 20C28 38 14 42 0 42C-14 42 -28 38 -30 20Z" fill={RED} />
    <path d="M-26 22C-12 27 12 27 26 22L24 28C10 32 -10 32 -24 28Z" fill={WHITE} />
    <path d="M-22 22l4 13l5 -11ZM22 22l-4 13l-5 -11Z" fill={WHITE} />
    <path
      d="M-7 34C-8 48 -4 54 0 54C4 54 8 48 7 34Z"
      fill={RED}
      stroke={BLACK}
      stroke-width="1.500"
    />
    <Scratched d="M-6 4C-12 12 -6 16 0 14C6 16 12 12 6 4M0 -14V2M-38 26C-34 38 -24 46 -14 49M38 26C34 38 24 46 14 49" />
  </>
);

/** A curled wing of the archaic age, on the right of what carries it */
const Wing = ({ x, y, flip = 1 }: { x: number; y: number; flip?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${flip} 1)`}>
    <path
      d="M0 0C24 2 44 -10 52 -34C56 -48 44 -58 36 -48C30 -40 40 -34 44 -40C40 -22 20 -16 0 -18Z"
      fill={BLACK}
    />
    <path
      d="M0 6C26 10 50 2 62 -18C60 4 46 20 28 22C42 24 50 20 56 14C48 32 24 38 0 28Z"
      fill={BLACK}
    />
    <path
      d="M4 -8C20 -8 34 -16 42 -28"
      fill="none"
      stroke={RED}
      stroke-width="5"
      stroke-linecap="round"
    />
    <Scratched d="M4 4C24 8 42 2 54 -8M4 16C22 20 36 18 48 10" />
  </g>
);

function Medusa() {
  return (
    <>
      <g transform="translate(118 146) scale(1.18)">
        <GorgonFace />
      </g>
      <path
        d="M20 252C40 240 60 264 80 252S120 240 140 252S180 264 216 250"
        fill="none"
        stroke={BLACK}
        stroke-width="7"
        stroke-linecap="round"
      />
      <path d="M212 242L228 248L216 258L206 254Z" fill={BLACK} />
      <circle cx="217" cy="249" r="1.800" fill={CLAY} />
    </>
  );
}

/** The chest on the waves, a child in his mother's arms */
function Danae() {
  return (
    <>
      <path
        d="M96 150C104 138 126 136 140 146C152 158 150 176 150 196H86C86 178 88 162 96 150Z"
        fill={BLACK}
      />
      <path
        d="M110 142L112 128C104 110 110 92 128 92C142 92 148 100 147 110L153 120L147 123L147 130C144 135 136 133 132 133L134 144Z"
        fill={WHITE}
      />
      <path
        d="M104 138C92 110 102 78 128 80C144 80 152 92 148 104C138 98 130 100 126 110C122 122 122 130 116 138L112 158L98 164C104 152 104 148 104 138Z"
        fill={RED}
      />
      <path d="M138 110L145 110" stroke={BLACK} stroke-width="3" stroke-linecap="round" />
      <path d="M142 127H147" stroke={BLACK} stroke-width="1.600" />
      {/* Persée, wrapped in a cloth */}
      <path
        d="M142 176C140 160 156 152 170 158C184 164 186 184 176 198H144Z"
        fill={RED}
        stroke={BLACK}
        stroke-width="2.500"
      />
      <circle cx="162" cy="152" r="13" fill={BLACK} />
      <circle cx="167" cy="151" r="1.900" fill={CLAY} />
      <path
        d="M112 156C124 176 140 180 160 176"
        fill="none"
        stroke={WHITE}
        stroke-width="9"
        stroke-linecap="round"
      />
      <path d="M52 186H198L188 236H62Z" fill={BLACK} />
      <path d="M58 198H192M62 224H188" stroke={CLAY} stroke-width="1.800" />
      <Scratched d="M74 216V204H86V212H80M100 216V204H112V212H106M126 216V204H138V212H132M152 216V204H164V212H158" />
      <path d="M118 188H134V204H118Z" fill={CLAY} />
      <g fill={WHITE}>
        {[
          [46, 60],
          [72, 92],
          [40, 120],
          [190, 58],
          [206, 96],
          [176, 116],
          [104, 52],
          [152, 60],
        ].map(([x, y]) => (
          <path
            key={`${x} ${y}`}
            d={`M${x} ${y}c4 6 4 11 0 11c-4 0 -4 -5 0 -11Z`}
            stroke={BLACK}
            stroke-width="1.200"
          />
        ))}
      </g>
      <path
        d="M0 238q12 -14 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0M0 256q12 -14 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0"
        fill="none"
        stroke={BLACK}
        stroke-width="4"
      />
      <Name x={42} y={172}>
        ΔΑΝΑΗ
      </Name>
    </>
  );
}

/** A cap with no one under it */
function HadesCap() {
  return (
    <>
      <path
        d="M62 164C56 104 82 62 122 60C164 60 188 104 178 164C142 178 98 178 62 164Z"
        fill={BLACK}
      />
      <path
        d="M62 164C98 178 142 178 178 164L182 180C144 196 96 196 58 180Z"
        fill={RED}
        stroke={BLACK}
        stroke-width="3"
      />
      <Scratched d="M84 148C82 112 96 82 120 76M120 72V168M156 148C158 112 146 82 120 76M70 176C100 188 140 188 170 176M96 104l5 -9 5 9M134 104l5 -9 5 9M88 132l5 -9 5 9M142 132l5 -9 5 9M112 128l8 -14 8 14Z" />
      {/* The place of a face and shoulders */}
      <path
        d="M78 192C80 220 94 236 104 240L102 250C72 252 48 260 40 275M160 192C158 220 146 236 136 240L138 250C168 252 192 260 200 275"
        fill="none"
        stroke={BLACK}
        stroke-width="2.500"
        stroke-dasharray="3 8"
        stroke-linecap="round"
      />
      <path
        d="M96 208H110M130 208H144M112 230H128"
        stroke={BLACK}
        stroke-width="2.500"
        stroke-dasharray="3 7"
        stroke-linecap="round"
      />
      <g fill={BLACK}>
        {[
          [34, 70],
          [206, 72],
          [28, 140],
          [212, 146],
          [38, 210],
          [204, 216],
        ].map(([x, y]) => (
          <path
            key={`${x} ${y}`}
            transform={`translate(${x} ${y})`}
            d="M0 -9L2.300 -2.300L9 0L2.300 2.300L0 9L-2.300 2.300L-9 0L-2.300 -2.300Z"
          />
        ))}
      </g>
    </>
  );
}

function Pegasus() {
  return (
    <>
      <path
        d="M66 186C70 164 92 154 118 158C140 160 150 150 156 130C158 112 164 98 176 92L178 80L186 90C194 96 204 108 212 118C214 126 206 130 200 126L188 122C184 140 182 156 176 172L196 186L186 214L178 212L182 192L160 186C142 194 120 196 104 192L88 212L98 236L88 240L72 212L78 192Z"
        fill={BLACK}
      />
      <Limb d="M172 176L200 160L212 176" width={9} />
      <Limb d="M80 190L56 212L40 236" width={10} />
      <path d="M68 180C44 172 34 190 22 180C28 200 46 204 66 194Z" fill={RED} />
      <path d="M176 92C160 96 152 112 148 134L156 142C160 124 166 110 182 104Z" fill={RED} />
      {/* The wing, raised */}
      <path
        d="M128 162C112 134 88 122 70 88C86 96 96 98 104 98C90 84 84 68 84 50C104 74 126 80 142 104C152 122 152 146 144 162Z"
        fill={WHITE}
        stroke={BLACK}
        stroke-width="3"
        stroke-linejoin="round"
      />
      <path
        d="M134 154C124 128 104 112 90 98M140 144C132 116 112 92 98 74"
        fill="none"
        stroke={BLACK}
        stroke-width="2"
      />
      <circle cx="191" cy="105" r="2.300" fill={CLAY} />
      <Scratched d="M204 120L210 118M160 150C166 156 170 164 170 172M90 170C82 176 80 184 82 192M178 108C172 118 170 128 170 138" />
      <path
        d="M0 262q10 -8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0"
        fill="none"
        stroke={BLACK}
        stroke-width="3.500"
      />
      <Name x={184} y={62}>
        ΠΗΓΑΣΟΣ
      </Name>
    </>
  );
}

/** Two pipes, and the many heads of the tune */
function ManyHeadedTune() {
  return (
    <>
      <g transform="translate(118 168)">
        <path d="M-10 -36L-62 92L-50 96L2 -32ZM10 -36L62 92L50 96L-2 -32Z" fill={BLACK} />
        <path
          d="M-12 -44L-2 -44L2 -30L-10 -32ZM12 -44L2 -44L-2 -30L10 -32Z"
          fill={WHITE}
          stroke={BLACK}
          stroke-width="2"
        />
        <path
          d="M-20 -12L-9 -8M20 -12L9 -8M-34 22L-23 26M34 22L23 26"
          stroke={RED}
          stroke-width="6"
        />
        <g fill={CLAY}>
          <circle cx="-25" cy="16" r="2.500" />
          <circle cx="-35" cy="40" r="2.500" />
          <circle cx="-43" cy="60" r="2.500" />
          <circle cx="25" cy="16" r="2.500" />
          <circle cx="35" cy="40" r="2.500" />
          <circle cx="43" cy="60" r="2.500" />
        </g>
      </g>
      {/* Each note ends in the head of a snake */}
      <g fill="none" stroke={BLACK} stroke-width="6" stroke-linecap="round">
        <path d="M118 116C112 96 96 100 92 82C90 70 78 70 72 62M118 116C120 94 114 84 118 58M118 116C124 96 140 100 144 82C146 70 158 70 164 62M112 122C90 114 78 122 64 108C54 100 44 106 34 100M124 122C146 114 158 122 172 108C182 100 192 106 202 100" />
      </g>
      <g fill={BLACK}>
        <path d="M64 54L78 56L74 68L62 66ZM111 44H125L124 60H112ZM172 54L158 56L162 68L174 66ZM24 94L38 94L38 106L26 108ZM212 94L198 94L198 106L210 108Z" />
      </g>
      <g fill={CLAY}>
        <circle cx="69" cy="60" r="1.700" />
        <circle cx="115" cy="51" r="1.700" />
        <circle cx="121" cy="51" r="1.700" />
        <circle cx="167" cy="60" r="1.700" />
        <circle cx="31" cy="100" r="1.700" />
        <circle cx="205" cy="100" r="1.700" />
      </g>
      <path
        d="M62 54l-8 -5M118 42v-8M174 54l8 -5M22 98l-9 -2M214 98l9 -2"
        stroke={RED}
        stroke-width="2.500"
        stroke-linecap="round"
      />
    </>
  );
}

const Sister = ({ x, holds = false, flip = 1 }: { x: number; holds?: boolean; flip?: number }) => (
  <g transform={`translate(${x} 0) scale(${flip} 1)`}>
    <path
      d="M-18 154C-12 142 12 142 20 152C28 170 24 186 24 200L34 266H-32L-20 198C-24 184 -24 168 -18 154Z"
      fill={BLACK}
    />
    <path
      d="M-8 150L-6 138C-14 122 -8 106 8 106C20 106 26 114 25 122L30 132L25 134L25 142C22 146 14 144 12 144L12 152Z"
      fill={WHITE}
    />
    <path
      d="M-12 148C-24 122 -14 94 8 96C22 96 30 106 26 116C16 110 8 112 4 122C2 134 2 140 -4 148L-8 176L-22 184C-14 168 -14 160 -12 148Z"
      fill="#b9a68a"
      stroke={BLACK}
      stroke-width="1.500"
    />
    <path d="M15 122q4 3 8 0" fill="none" stroke={BLACK} stroke-width="2" stroke-linecap="round" />
    <path d="M20 138H25" stroke={BLACK} stroke-width="1.600" />
    <path
      d={holds ? 'M12 158L32 150L42 128' : 'M12 160L30 176L46 172'}
      fill="none"
      stroke={WHITE}
      stroke-width="8"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <Scratched d="M-18 200H24M-14 206L-24 260M0 206L-2 260M12 206L20 260M-12 164q6 6 12 0t12 0M-12 178q6 6 12 0t12 0M-14 190q6 6 12 0t12 0" />
  </g>
);

/** Three old sisters, one eye for all */
function Graeae() {
  return (
    <>
      <Sister x={48} />
      <Sister x={118} holds />
      <Sister x={196} flip={-1} />
      <path
        d="M142 116C148 98 176 98 182 116C176 132 148 132 142 116Z"
        fill={WHITE}
        stroke={BLACK}
        stroke-width="3"
      />
      <circle cx="162" cy="115" r="8.500" fill={BLACK} />
      <circle cx="165" cy="112" r="2.400" fill={WHITE} />
      <path
        d="M162 92V80M142 98L132 88M182 98L192 88"
        stroke={BLACK}
        stroke-width="3"
        stroke-linecap="round"
      />
      <path d="M0 268H236" stroke={BLACK} stroke-width="3" />
      <Name x={70} y={66}>
        ΓΡΑΙΑΙ
      </Name>
    </>
  );
}

/** Two sisters running, one knee low, as on the oldest vases */
const Runner = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <Wing x={16} y={156} />
    <Wing x={-16} y={156} flip={-1} />
    <path d="M-20 144H20L16 196H-16Z" fill={BLACK} />
    <path d="M-20 190H20L28 218H-28Z" fill={RED} stroke={BLACK} stroke-width="2" />
    <Limb d="M8 214L34 232L24 262" width={14} />
    <Limb d="M-8 214L-14 250L-42 246" width={14} />
    <Limb d="M18 262H34M-46 236L-42 252" width={7} />
    <Limb d="M18 152L38 166L50 146M-18 152L-38 168L-32 190" width={9} />
    <Scratched d="M-16 170H16M-8 146V188M8 146V188M-16 214L-14 194M0 216V194M16 214L14 194" />
    <g transform="translate(0 108) scale(.56)">
      <GorgonFace />
    </g>
  </g>
);

function Gorgons() {
  return (
    <>
      <g transform="translate(0 20) scale(.92)">
        <Runner x={70} />
        <Runner x={186} />
      </g>
      <path d="M0 268H236" stroke={BLACK} stroke-width="3" />
    </>
  );
}

/** Two drops from the same head: one heals, one kills */
function GorgonBlood() {
  return (
    <>
      <g transform="translate(118 98) scale(.62)">
        <GorgonFace />
      </g>
      <path
        d="M78 146C92 170 94 182 78 184C62 182 64 170 78 146Z"
        fill={WHITE}
        stroke={BLACK}
        stroke-width="3"
      />
      <path d="M158 146C172 170 174 182 158 184C142 182 144 170 158 146Z" fill={BLACK} />
      <path
        d="M152 170c-2 6 2 9 6 9"
        fill="none"
        stroke={CLAY}
        stroke-width="2"
        stroke-linecap="round"
      />
      {[78, 158].map((x, index) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path
            d="M-20 198H20C22 206 14 210 14 216C34 224 34 252 18 266H-18C-34 252 -34 224 -14 216C-14 210 -22 206 -20 198Z"
            fill={BLACK}
          />
          <path d="M-26 232H26" stroke={index ? RED : WHITE} stroke-width="5" />
          {index ? (
            <path
              d="M-10 254q6 -12 10 0t10 -2M10 250l6 -4"
              fill="none"
              stroke={CLAY}
              stroke-width="2.500"
              stroke-linecap="round"
            />
          ) : (
            <path
              d="M0 258V242M0 250C-8 250 -11 245 -11 241M0 254C8 254 11 249 11 245"
              fill="none"
              stroke={CLAY}
              stroke-width="2.500"
              stroke-linecap="round"
            />
          )}
        </g>
      ))}
      <Limb d="M0 270H236" width={3} />
    </>
  );
}

export const MEDUSA_CARDS: Record<string, FunctionComponent> = {
  danae: Danae,
  'gorgon-blood': GorgonBlood,
  gorgons: Gorgons,
  graeae: Graeae,
  'hades-cap': HadesCap,
  'many-headed-tune': ManyHeadedTune,
  medusa: Medusa,
  pegasus: Pegasus,
};
