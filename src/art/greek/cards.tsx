// Black figures on clay, as on Attic vases: simpler than the scenes, each drawn in 236 by 275, under the band.
import type { ComponentChildren, FunctionComponent } from 'preact';

const BLACK = '#1a0a06';
const CLAY = '#e08a4c';
const WHITE = '#f3e3c6';
const RED = '#7a1f14';

const KEY = Array.from({ length: 13 }, (_, index) => {
  const x = 4 + 19 * index;
  return `M${x} 24V12H${x + 15}V20H${x + 7}V16`;
}).join('');

/** Black shapes, with their details scratched into the glaze */
function Scratched({ d, width = 1.8 }: { d: string; width?: number }) {
  return <path d={d} fill="none" stroke={CLAY} stroke-width={width} stroke-linecap="round" />;
}
const Limb = ({ d, width }: { d: string; width: number }) => (
  <path
    d={d}
    fill="none"
    stroke={BLACK}
    stroke-width={width}
    stroke-linecap="round"
    stroke-linejoin="round"
  />
);

/** The names painters wrote beside their figures */
const Name = ({ x, y, children }: { x: number; y: number; children: string }) => (
  <text
    x={x}
    y={y}
    fill={BLACK}
    font-size="13"
    font-family="Georgia, 'Times New Roman', serif"
    letter-spacing="2"
    text-anchor="middle"
  >
    {children}
  </text>
);

/** A bare chest and a short tunic, in the running stance of the vases */
function Fighter({ children, raised = false }: { children: ComponentChildren; raised?: boolean }) {
  return (
    <g transform="translate(6 -6)">
      <Limb d="M82 146L50 164L42 124" width={19} />
      <Limb d={raised ? 'M150 146L186 128L182 92' : 'M150 146L182 166L200 138'} width={19} />
      <Limb d="M106 204L78 236" width={28} />
      <Limb d="M78 236L44 264" width={18} />
      <Limb d="M42 264L36 274L52 276" width={9} />
      <Limb d="M128 204L166 224" width={28} />
      <Limb d="M166 226L158 268" width={18} />
      <Limb d="M158 272H178" width={10} />
      <path
        d="M76 138C88 126 100 126 106 128H134C146 128 152 132 160 140C156 166 144 182 140 206H94C92 182 80 164 76 138Z"
        fill={BLACK}
      />
      <path d="M92 192H142L148 222C132 230 104 230 88 222Z" fill={RED} />
      <Scratched d="M92 198H143M104 200L100 225M118 200V228M132 200L136 225M118 134V186M84 146C96 162 110 160 117 154C126 160 142 160 152 146M104 172H132M106 182H130M74 232C80 240 84 242 90 240M160 220C168 220 172 224 172 230" />
      {children}
    </g>
  );
}

/** A head seen from the side, facing right, with its neck. The top of the chest is at 118, 132 */
const Profile = ({ beard = false }: { beard?: boolean }) => (
  <>
    <path
      d="M100 130C104 118 102 112 98 102C92 80 104 64 122 64C138 64 146 74 146 86L154 98L147 102L148 108L145 112L146 118C142 124 134 122 130 122L132 134H102Z"
      fill={BLACK}
    />
    {beard && (
      <path d="M116 106C124 112 138 110 147 108L152 134C140 146 124 138 116 120Z" fill={RED} />
    )}
    <path d="M130 92C134 88 140 88 143 92C139 96 134 96 130 92Z" fill={CLAY} />
    <circle cx="137" cy="92" r="1.9" fill={BLACK} />
    <Scratched d="M129 86C134 82 141 83 144 86M141 110L147 109M112 98C108 96 108 106 114 106" />
  </>
);

function Minotaur() {
  return (
    <Fighter>
      <path d="M100 200C70 192 54 210 60 236" fill="none" stroke={BLACK} stroke-width="5" />
      <g fill={BLACK}>
        <path d="M54 232L66 234L62 256ZM38 84L56 88L62 106L48 120L28 114L24 96Z" />
        <circle cx="201" cy="134" r="12" />
        <path d="M82 140C78 112 86 90 102 80C116 74 132 78 140 88L162 98C172 102 175 112 173 122C171 132 160 136 150 134C142 134 138 133 135 131C134 135 137 138 142 142Z" />
        <path d="M98 84C72 82 62 60 74 38C78 58 90 66 112 70L114 80ZM116 80L118 69C140 68 152 58 154 38C168 60 158 82 130 84ZM96 90L70 90L90 106Z" />
      </g>
      <path d="M118 98C124 92 132 94 136 100C130 104 122 104 118 98Z" fill={CLAY} />
      <Scratched d="M150 127C157 126 164 125 170 121M156 97C152 106 153 116 158 124M96 108C102 116 102 126 98 134M104 102C110 112 110 124 108 132M34 98L52 94M46 116L50 102" />
      <circle cx="128" cy="98.5" r="2.4" fill={BLACK} />
      <circle cx="166" cy="109" r="2.6" fill={CLAY} />
    </Fighter>
  );
}

function Taurus() {
  return (
    <>
      <Fighter>
        <circle cx="41" cy="118" r="12" fill={BLACK} />
        <circle cx="201" cy="134" r="12" fill={BLACK} />
        <Profile beard />
        <Scratched d="M100 78C110 70 126 68 142 76M104 72L110 82M114 68L118 78M126 67L128 76M44 150L56 154M176 156L186 164" />
      </Fighter>
      <Name x={48} y={66}>
        ΤΑΥΡΟΣ
      </Name>
    </>
  );
}

function Theseus() {
  return (
    <>
      <Fighter raised>
        <circle cx="41" cy="120" r="11" fill={BLACK} />
        <circle cx="182" cy="88" r="11" fill={BLACK} />
        {/* His father's sword, found under the rock */}
        <path d="M178 82L160 40L166 37L186 78ZM170 88L194 76L197 81L173 93Z" fill={BLACK} />
        <Scratched d="M181 74L166 42" />
        <Profile />
        <path d="M97 90C110 80 130 78 147 86L146 80C130 72 110 74 97 82Z" fill={RED} />
        <path d="M97 84L82 92L80 104L88 96L99 92Z" fill={RED} />
        <Scratched d="M102 74C106 66 114 72 110 78M114 70C118 64 126 68 122 75M127 69C132 65 138 70 134 76" />
      </Fighter>
      <Name x={56} y={66}>
        ΘΗΣΕΥΣ
      </Name>
    </>
  );
}

function WhiteSail() {
  return (
    <>
      <path d="M114 62H121V206H114Z" fill={BLACK} />
      <path
        d="M52 74H184C196 110 194 150 178 178C140 190 96 190 58 178C42 150 40 110 52 74Z"
        fill={WHITE}
        stroke={BLACK}
        stroke-width="4"
      />
      <path
        d="M84 78C76 112 78 148 88 182M118 76V186M152 78C160 112 158 148 148 182M46 108H190M46 144H190"
        fill="none"
        stroke="#c9a877"
        stroke-width="1.8"
      />
      <Limb d="M46 72H190" width={6} />
      <path
        d="M22 196C28 216 60 218 118 218C176 218 200 212 206 180C214 176 220 182 220 192C220 226 196 244 160 246H72C40 246 22 226 14 198Z"
        fill={BLACK}
      />
      <path d="M194 206C200 200 208 200 212 206C206 211 199 211 194 206Z" fill={WHITE} />
      <circle cx="203" cy="205.5" r="2.5" fill={BLACK} />
      <Scratched d="M30 214C60 228 170 230 204 214M44 232C80 238 150 238 186 230" />
      <Limb
        d="M60 236L46 262M84 240L72 266M108 240L98 266M132 240L124 266M156 238L150 264"
        width={3.5}
      />
      <path
        d="M0 262q10 -8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0"
        fill="none"
        stroke={BLACK}
        stroke-width="3.5"
      />
    </>
  );
}

/** The prize of the games of Athens: a jar of oil, with a runner painted on it */
function Androgeus() {
  return (
    <>
      <path
        d="M84 46H152C150 62 144 70 142 84C172 96 184 124 178 156C172 194 144 220 136 246H100C92 220 64 194 58 156C52 124 64 96 94 84C92 70 86 62 84 46Z"
        fill={BLACK}
      />
      <Limb d="M90 62C58 60 54 88 70 102M146 62C178 60 182 88 166 102" width={8} />
      <path d="M96 250H140L146 262H90Z" fill={BLACK} />
      <path d="M74 112H162C170 134 168 158 160 178H76C68 158 66 134 74 112Z" fill="#e59453" />
      <g fill={BLACK}>
        <circle cx="121" cy="126" r="7" />
        <path d="M108 136L126 134L128 156H112Z" />
      </g>
      <Limb d="M112 138L98 146L90 138M124 138L138 146L146 136" width={5} />
      <Limb d="M116 156L102 162L92 174M124 156L140 160L138 174L146 174" width={6.5} />
      <Scratched d="M96 88H140M92 96H144M62 188H174M84 214H152M98 238H138" />
      <Scratched d="M74 200l8 -8 8 8 8 -8 8 8 8 -8 8 8 8 -8 8 8 8 -8 8 8" />
    </>
  );
}

/** The plan of the Labyrinth, and the tools of the man who built it */
function Daedalus() {
  return (
    <>
      <path
        d="M36 198V60H200V198H64V88H172V170H92V116H144V142H118"
        fill="none"
        stroke={BLACK}
        stroke-width="13"
        stroke-linejoin="miter"
      />
      <path d="M36 198V222" stroke={WHITE} stroke-width="3" stroke-dasharray="5 5" />
      <path
        d="M50 222V74H186V184H78V102H158V156H106V130H128"
        fill="none"
        stroke={WHITE}
        stroke-width="2"
        stroke-dasharray="6 5"
      />
      {/* Axe and compasses */}
      <Limb d="M62 262L108 216" width={5} />
      <path d="M96 208L112 200L126 214L118 230Z" fill={BLACK} />
      <Limb d="M168 208L148 262M168 208L188 262M156 240H180" width={5} />
      <circle cx="168" cy="208" r="6" fill={BLACK} />
    </>
  );
}

function Ariadne() {
  return (
    <>
      <path
        d="M84 128C92 116 112 116 126 124C138 138 136 158 134 170L156 262H56L82 170C76 154 76 140 84 128Z"
        fill={BLACK}
      />
      {/* Women's skin is painted white */}
      <g fill="none" stroke={WHITE} stroke-linecap="round" stroke-linejoin="round">
        <path d="M122 134L150 158L178 142" stroke-width="10" />
        <path d="M88 136L72 164L92 184" stroke-width="10" />
      </g>
      <path
        d="M96 122L98 108C90 90 96 72 114 72C128 72 134 80 133 90L139 100L133 103L133 110C130 115 122 113 118 113L120 124Z"
        fill={WHITE}
      />
      <path
        d="M90 118C78 90 88 58 114 60C130 60 138 72 134 86C126 78 116 80 112 88C108 100 110 110 104 118L98 156L78 164C86 146 84 132 90 118Z"
        fill={RED}
      />
      <path d="M124 90L131 90" stroke={BLACK} stroke-width="3" stroke-linecap="round" />
      <path d="M128 107H133" stroke={BLACK} stroke-width="1.6" />
      <Scratched d="M94 74C106 68 122 68 134 80M84 172H132M96 176L78 258M108 176L100 260M120 176L122 260M130 178L144 258M92 140C104 150 118 148 126 140" />
      <circle cx="186" cy="136" r="19" fill={WHITE} stroke={BLACK} stroke-width="3" />
      <path
        d="M170 128C182 138 194 140 204 134M174 148C186 146 196 134 198 122M180 118C182 134 190 146 200 148"
        fill="none"
        stroke={BLACK}
        stroke-width="1.8"
      />
      <path
        d="M186 155C186 190 210 196 196 222C184 244 206 256 236 250"
        fill="none"
        stroke={WHITE}
        stroke-width="2.6"
      />
      <Name x={182} y={66}>
        ΑΡΙΑΔΝΗ
      </Name>
    </>
  );
}

/** One dancer of the file, holding the hand of the next */
const Dancer = ({ x, girl }: { x: number; girl?: boolean }) => (
  <g transform={`translate(${x} 0)`}>
    <path
      d={
        girl
          ? 'M-9 170H9L10 200L16 250H-16L-10 200Z'
          : 'M-10 170H10L9 206H-9Z M-9 204L-15 252H-6L0 212L10 230L4 252H13L20 226L9 204Z'
      }
      fill={BLACK}
    />
    <circle cx="1" cy="156" r="10" fill={girl ? WHITE : BLACK} stroke={BLACK} stroke-width="2" />
    <path d="M-9 154C-8 142 8 140 12 150L4 150L-4 160Z" fill={BLACK} />
    <Limb d="M-8 174L-24 190M8 174L24 190" width={5} />
    <Scratched d={girl ? 'M-9 204H9M-4 206L-7 248M5 206L8 248' : 'M-8 200H8M0 176V194'} />
  </g>
);

function CraneDance() {
  return (
    <>
      <g fill={BLACK}>
        <path d="M150 50C160 46 168 52 168 58L190 62L167 65C166 78 156 86 156 98C162 116 140 128 112 122L62 130C82 110 104 98 128 98C142 92 146 80 146 66C146 58 146 53 150 50Z" />
        <path d="M112 100C96 84 82 76 56 74C70 92 88 104 110 108Z" />
      </g>
      <Limb d="M122 120L112 142M134 120L148 134" width={3.5} />
      <Scratched d="M78 122C96 116 112 112 130 112M70 80C86 88 98 96 108 104M84 126C102 120 118 118 132 116" />
      <circle cx="160" cy="57" r="2" fill={CLAY} />
      {[25, 71, 118, 165, 211].map((x, index) => (
        <Dancer key={x} x={x} girl={index % 2 === 1} />
      ))}
      <Limb d="M0 262H236" width={3} />
    </>
  );
}

function Dionysus() {
  return (
    <>
      {/* Ariane's crown, set among the stars */}
      <path
        d="M34 128C30 92 48 64 78 52C112 40 148 44 172 62C190 76 200 92 202 108"
        fill="none"
        stroke={BLACK}
        stroke-width="2"
        stroke-dasharray="2 7"
        stroke-linecap="round"
      />
      <g fill={BLACK}>
        {[
          [34, 128, 1],
          [40, 86, 1.1],
          [78, 52, 1.2],
          [124, 43, 1.7],
          [172, 62, 1.2],
          [198, 90, 1.1],
          [206, 122, 1],
        ].map(([x, y, size]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${size})`}
            d="M0 -10L2.600 -2.600L10 0L2.600 2.600L0 10L-2.600 2.600L-10 0L-2.600 -2.600Z"
          />
        ))}
      </g>
      <path
        d="M78 140C92 126 124 126 138 138C148 160 142 180 142 192L156 262H64L78 192C70 172 70 154 78 140Z"
        fill={BLACK}
      />
      <Limb d="M134 146L160 168L182 146" width={12} />
      <g transform="translate(-10 2)">
        <Profile beard />
        <path d="M98 84C108 66 134 62 148 82L142 88C130 76 112 78 102 92Z" fill={RED} />
        <Scratched d="M104 84l5 -8M114 78l4 -9M125 75l1 -9M135 78l-1 -9" />
      </g>
      <path d="M84 128C70 150 66 170 70 196L84 194C82 172 86 152 96 136Z" fill={RED} />
      {/* His two-handled cup */}
      <path
        d="M170 122H200C200 136 194 142 188 143V150H195V154H176V150H182V143C176 142 170 136 170 122Z"
        fill={BLACK}
      />
      <path
        d="M170 124C160 122 160 138 174 138M200 124C210 122 210 138 196 138"
        fill="none"
        stroke={BLACK}
        stroke-width="3"
      />
      <Scratched d="M80 194H142M96 198L86 258M110 198L106 260M124 198L128 260M138 198L148 258M92 150C106 160 124 158 134 150" />
    </>
  );
}

/** The Minotaur's own name means « the starry one » */
function Asterion() {
  const star = 'M0 -20L4.5 -6H19L7.5 3L12 17L0 8.500L-12 17L-7.5 3L-19 -6H-4.500Z';
  return (
    <>
      <path
        d="M58 140C56 104 84 84 118 84C152 84 180 104 178 140C176 168 158 178 154 204C150 236 86 236 82 204C78 178 60 168 58 140Z"
        fill={BLACK}
      />
      <path
        d="M70 104C34 100 20 72 30 44C40 70 62 78 92 84ZM166 104C202 100 216 72 206 44C196 70 174 78 144 84Z"
        fill={BLACK}
      />
      <path d="M60 126L28 124L52 146ZM176 126L208 124L184 146Z" fill={BLACK} />
      <g transform="translate(118 122) scale(1.3)">
        <path d={star} fill={WHITE} />
      </g>
      <g fill={WHITE}>
        <circle cx="88" cy="154" r="6" />
        <circle cx="148" cy="154" r="6" />
      </g>
      <g fill={BLACK}>
        <circle cx="89" cy="154" r="2.6" />
        <circle cx="147" cy="154" r="2.6" />
      </g>
      <Scratched d="M78 146C84 142 92 142 98 148M138 148C144 142 152 142 158 146M92 200C100 194 104 198 106 204M144 200C136 194 132 198 130 204M100 218C112 224 124 224 136 218M92 176C96 186 94 192 90 198M144 176C140 186 142 192 146 198" />
      {[
        [52, 196, 0.6],
        [186, 190, 0.7],
        [36, 246, 0.45],
        [118, 58, 0.5],
        [204, 244, 0.5],
        [70, 252, 0.35],
      ].map(([x, y, size]) => (
        <path key={x} d={star} fill={BLACK} transform={`translate(${x} ${y}) scale(${size})`} />
      ))}
    </>
  );
}

export const GREEK_CARDS: Record<string, FunctionComponent> = {
  androgeus: Androgeus,
  ariadne: Ariadne,
  asterion: Asterion,
  'crane-dance': CraneDance,
  daedalus: Daedalus,
  dionysus: Dionysus,
  minotaur: Minotaur,
  taurus: Taurus,
  theseus: Theseus,
  'white-sail': WhiteSail,
};

/** A card without its name, which the screen writes: clay, key pattern, drawing */
export function GreekCard({ id }: { id: string }) {
  const Drawing = GREEK_CARDS[id];
  return (
    <svg class="vase" viewBox="0 0 236 275" aria-hidden="true">
      <defs>
        <radialGradient id="clay" cx=".5" cy=".42" r=".75">
          <stop offset="0" stop-color="#ee9a58" />
          <stop offset="1" stop-color="#b9562a" />
        </radialGradient>
      </defs>
      <rect width="236" height="275" fill="url(#clay)" />
      <path d="M0 8H236M0 28H236" stroke={BLACK} stroke-width="2.5" />
      <path d={KEY} fill="none" stroke={BLACK} stroke-width="2.2" />
      {Drawing && <Drawing />}
    </svg>
  );
}
