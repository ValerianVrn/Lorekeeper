// The cards of La route d'Athènes. Black figures on clay, each drawn in 236 by 275, under the band.
import type { FunctionComponent } from 'preact';
import { BLACK, CLAY, Fighter, Limb, Name, Profile, RED, Scratched, WHITE } from './vase.tsx';

const LEAF =
  'M0 14C-5 7 -19 12 -18 0C-25 -5 -17 -15 -10 -10C-12 -23 -4 -28 0 -28C4 -28 12 -23 10 -10C17 -15 25 -5 18 0C19 12 5 7 0 14Z';

/** His hammer, and the bed that never fits */
function Procrustes() {
  return (
    <>
      <g transform="translate(-24 6) scale(.85)">
        <Limb d="M84 146L56 128L72 92" width={19} />
        <path d="M66 98L58 62L64 60L74 96ZM36 44L82 34L88 60L42 70Z" fill={BLACK} />
        <circle cx="72" cy="90" r="11" fill={BLACK} />
        <Limb d="M150 146L176 172L206 170" width={18} />
        <circle cx="208" cy="170" r="10" fill={BLACK} />
        <path
          d="M76 138C88 126 100 126 106 128H134C146 128 152 132 158 140C156 166 150 186 154 212L164 262H78L88 212C90 184 80 164 76 138Z"
          fill={BLACK}
        />
        <path d="M94 130L112 262H90L82 160Z" fill={RED} />
        <Scratched d="M118 134V256M134 134C132 176 138 220 146 256M88 196H152M46 50L82 42M50 60L84 52" />
        <Profile beard />
      </g>
      <path d="M84 198H92V270H84ZM216 212H224V270H216ZM80 228H228V240H80Z" fill={BLACK} />
      <circle cx="88" cy="194" r="7" fill={BLACK} />
      <circle cx="220" cy="208" r="7" fill={BLACK} />
      <path
        d="M92 214C120 204 190 208 216 216V228H92Z"
        fill={WHITE}
        stroke={BLACK}
        stroke-width="2.500"
      />
      <path d="M96 214C98 200 126 200 128 214Z" fill={RED} />
      <path d="M150 210V240M188 211V240" stroke={BLACK} stroke-width="4" />
      <Name x={166} y={62}>
        ΠΡΟΚΡΟΥΣΤΗΣ
      </Name>
    </>
  );
}

/** Éthra shows the rock, and what waits under it */
function Aethra() {
  return (
    <>
      <path
        d="M56 130C66 118 88 118 100 126C110 140 108 158 106 170L124 262H34L54 170C48 154 48 142 56 130Z"
        fill={BLACK}
      />
      <g fill="none" stroke={WHITE} stroke-linecap="round" stroke-linejoin="round">
        <path d="M96 136L124 152L150 146" stroke-width="10" />
        <path d="M60 138L46 166L64 186" stroke-width="10" />
      </g>
      <path
        d="M70 124L72 110C64 92 70 74 88 74C102 74 108 82 107 92L113 102L107 105L107 112C104 117 96 115 92 115L94 126Z"
        fill={WHITE}
      />
      {/* Her veil */}
      <path
        d="M66 122C52 94 62 60 90 60C106 60 114 72 110 86C100 78 90 82 86 92C84 104 86 112 80 122L78 164L88 262H22C44 220 40 160 66 122Z"
        fill={RED}
      />
      <path d="M98 92L105 92" stroke={BLACK} stroke-width="3" stroke-linecap="round" />
      <path d="M102 109H107" stroke={BLACK} stroke-width="1.6" />
      <Scratched d="M70 72C80 66 96 66 108 74M62 130C54 170 50 220 36 258M74 128C68 172 68 220 62 258M92 176L104 258M82 178V240" />
      <path
        d="M138 262C130 226 140 184 168 176C200 170 222 190 224 224C225 242 222 254 218 262Z"
        fill={BLACK}
      />
      <Scratched d="M168 176C172 200 160 220 168 240M168 210C184 214 202 210 214 196M146 238H168" />
      <path d="M126 262L208 246L210 254L128 270Z" fill={WHITE} stroke={BLACK} stroke-width="1.6" />
      <path d="M146 250L152 270" stroke={BLACK} stroke-width="5" stroke-linecap="round" />
      <Name x={170} y={66}>
        ΑΙΘΡΑ
      </Name>
    </>
  );
}

/** Sinis and the pine he bends to the ground */
function Sinis() {
  return (
    <>
      <Limb d="M210 266C216 190 206 112 150 82C112 64 70 78 58 112" width={11} />
      <Limb d="M206 176L226 160M196 134L220 118M172 96L184 74" width={5} />
      <g stroke={BLACK} stroke-width="3.500" stroke-linecap="round">
        <path d="M58 112L36 104M58 112L38 120M58 112L46 134M58 112L62 138M58 112L76 128M66 94L44 82M66 94L54 74M80 82L68 60M80 82L88 58M226 160L234 148M226 160L236 164M220 118L232 108M220 118L232 122M184 74L180 58M184 74L196 64" />
      </g>
      <g transform="translate(6 34) scale(.86)">
        <Limb d="M82 146L58 132L56 106" width={19} />
        <Limb d="M144 142L120 112L80 96" width={18} />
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
        <Scratched d="M92 198H143M104 200L100 225M118 200V228M132 200L136 225M118 134V186M104 172H132M106 182H130" />
        <g transform="translate(236 0) scale(-1 1)">
          <Profile beard />
        </g>
      </g>
      <path d="M52 114L60 146" stroke={WHITE} stroke-width="4" stroke-linecap="round" />
      <Name x={122} y={54}>
        ΣΙΝΙΣ
      </Name>
    </>
  );
}

/** The sow of Crommyon, bristles up */
function Phaea() {
  return (
    <>
      <path
        d="M28 158C24 126 52 104 92 102C120 84 160 88 178 112C196 114 206 126 210 142L224 156C228 162 224 172 216 174L196 176C188 190 176 196 162 196L160 222H164V232H148L142 200C120 208 96 208 78 202L70 226H76V236H58L56 200C40 194 30 178 28 158Z"
        fill={BLACK}
      />
      <path
        d="M100 206L96 230H102V238H86L88 206ZM178 192L184 220H190V230H174L166 196Z"
        fill={BLACK}
      />
      <path
        d="M52 116L46 98L62 108L62 88L78 100L82 80L96 96L104 76L114 92L126 74L134 90L148 76L152 94L168 84L168 104Z"
        fill={BLACK}
      />
      <path d="M170 112L160 88L184 104Z" fill={RED} />
      <path
        d="M30 150C14 148 14 130 26 130C34 132 30 140 24 138"
        fill="none"
        stroke={BLACK}
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="M206 172C214 164 214 154 208 148"
        fill="none"
        stroke={WHITE}
        stroke-width="5"
        stroke-linecap="round"
      />
      <circle cx="190" cy="136" r="5.500" fill={CLAY} />
      <circle cx="191" cy="136" r="2.300" fill={BLACK} />
      <Scratched d="M216 158L222 166M196 170L212 168M168 118C160 138 164 162 174 178M56 128C48 148 50 172 62 186M84 190C104 198 126 196 142 188M92 114L88 128M112 110L110 126M132 110L132 126M150 114L152 130M72 124L70 138" />
      <Limb d="M14 238H222" width={3.5} />
      <path
        d="M34 262L44 246L50 260L58 244L64 262M178 262L186 246L194 262L202 246L208 262M96 262q8 -8 16 0t16 0 16 0"
        fill="none"
        stroke={BLACK}
        stroke-width="3"
        stroke-linecap="round"
      />
      <Name x={64} y={62}>
        ΦΑΙΑ
      </Name>
    </>
  );
}

/** Two wrestlers, shoulder against shoulder: the one on the right is leaving the ground */
function Cercyon() {
  return (
    <>
      <Limb d="M82 196L62 230L52 266" width={22} />
      <Limb d="M96 198L112 232L100 266" width={22} />
      <Limb d="M46 270H64M94 270H114" width={8} />
      <path d="M64 200C62 166 74 138 104 126L132 142C126 168 114 186 108 206Z" fill={BLACK} />
      <Limb d="M108 140L150 166L166 148" width={16} />
      <Limb d="M168 178L198 196L214 230" width={21} />
      <Limb d="M158 184L172 218L160 246" width={20} />
      <Limb d="M154 252L168 254M212 236L226 230" width={8} />
      <path
        d="M126 116C146 108 172 118 184 140C190 158 184 178 172 192L146 184C144 160 138 144 118 138Z"
        fill={BLACK}
      />
      <Limb d="M136 124L104 116L86 134" width={15} />
      <path d="M66 184L112 190L108 212L64 206Z" fill={RED} />
      <g fill={BLACK}>
        <circle cx="96" cy="106" r="17" />
        <circle cx="132" cy="96" r="17" />
      </g>
      <path
        d="M82 104C82 88 104 84 112 96L104 100L98 112ZM120 90C126 76 148 78 150 94L142 92L134 82Z"
        fill={RED}
      />
      <path
        d="M122 106C118 116 124 124 134 118"
        fill="none"
        stroke={RED}
        stroke-width="7"
        stroke-linecap="round"
      />
      <circle cx="103" cy="106" r="2.200" fill={CLAY} />
      <circle cx="125" cy="98" r="2.200" fill={CLAY} />
      <Scratched d="M78 168C88 160 96 146 100 134M88 178C98 172 108 160 114 146M150 128C160 138 164 156 160 174M170 134C176 146 176 160 170 174M118 146L142 160M72 206L60 228M202 200L210 224" />
      <Limb d="M16 274H220" width={3} />
      <Name x={176} y={64}>
        ΚΕΡΚΥΩΝ
      </Name>
    </>
  );
}

/** The fig tree that Déméter gave to Phytalos, and water poured to purify */
function Phytalids() {
  return (
    <>
      <Limb d="M24 64C70 66 118 60 160 78C188 88 204 78 218 62" width={8} />
      <Limb d="M70 64L78 92M118 66L112 104M164 80L172 112M40 64L38 88M196 80L206 104" width={4} />
      <g fill={BLACK}>
        <path d={LEAF} transform="translate(80 104) rotate(170)" />
        <path d={LEAF} transform="translate(174 126) rotate(188) scale(1.050)" />
        <path d={LEAF} transform="translate(38 100) rotate(180) scale(.8)" />
        <path d={LEAF} transform="translate(134 56) rotate(20) scale(.7)" />
      </g>
      <Scratched d="M80 92V120M80 104L70 108M80 104L90 108M174 112V142M174 126L164 130M174 126L184 130M38 92V112" />
      <g fill={RED} stroke={BLACK} stroke-width="2">
        <path d="M112 100C98 114 100 134 114 134C128 134 128 114 112 100Z" />
        <path d="M206 102C195 113 197 129 208 129C219 129 219 113 206 102Z" />
      </g>
      {/* Jug and basin */}
      <path
        d="M58 152C76 144 96 150 104 166L122 160L118 172C116 196 98 208 80 204C60 200 48 170 58 152Z"
        fill={BLACK}
      />
      <Limb d="M62 154C40 146 34 178 60 190" width={5} />
      <path
        d="M120 168C132 182 134 200 134 220M114 172C124 186 126 204 124 222"
        fill="none"
        stroke={WHITE}
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="M76 218H184C182 244 162 256 140 256V264H156V270H104V264H120V256C98 256 78 244 76 218Z"
        fill={BLACK}
      />
      <path d="M82 219H178" stroke={WHITE} stroke-width="4" />
      <Scratched d="M92 236q8 -8 16 0t16 0 16 0 16 0 12 0M66 170C78 176 92 176 104 170M68 180C80 186 92 186 102 180" />
    </>
  );
}

function Periphetes() {
  return (
    <>
      <Fighter>
        <circle cx="41" cy="118" r="12" fill={BLACK} />
        <circle cx="201" cy="134" r="12" fill={BLACK} />
        <path d="M36 124L30 78C20 58 26 38 40 36C56 36 62 54 54 74L48 122Z" fill={BLACK} />
        <Profile beard />
        <g fill={CLAY}>
          <circle cx="36" cy="50" r="2.400" />
          <circle cx="46" cy="48" r="2.400" />
          <circle cx="38" cy="62" r="2.400" />
          <circle cx="48" cy="60" r="2.400" />
        </g>
        <Scratched d="M98 88L90 80M100 78L94 68M108 70L104 58M118 66L118 54M130 66L134 56M140 72L148 64M32 78H52" />
      </Fighter>
      <Name x={162} y={54}>
        ΠΕΡΙΦΗΤΗΣ
      </Name>
    </>
  );
}

/** Sciron on his rock, his foot held out, the turtle below */
function Sciron() {
  return (
    <>
      <path
        d="M0 150C24 142 44 152 62 168C84 170 100 182 104 200C122 206 126 226 116 240L96 275H0Z"
        fill={BLACK}
      />
      <Scratched d="M18 160C30 180 22 206 36 228M62 170C58 190 70 206 66 232M90 188C84 206 92 224 84 246M6 236H34" />
      <g transform="translate(-20 24) scale(.86)">
        <Limb d="M84 146L58 162L48 188" width={17} />
        <Limb d="M136 144L160 160L186 146" width={17} />
        <circle cx="190" cy="144" r="10" fill={BLACK} />
        <Limb d="M108 204L160 200" width={26} />
        <Limb d="M160 200L206 220" width={17} />
        <Limb d="M206 220L224 208" width={9} />
        <Limb d="M104 206L150 224L144 256" width={20} />
        <path
          d="M76 138C88 126 100 126 106 128H134C146 128 152 132 156 142C152 166 142 184 140 208H86C84 182 80 164 76 138Z"
          fill={BLACK}
        />
        <path d="M86 188H140L154 214C132 222 104 222 84 214Z" fill={RED} />
        <Scratched d="M100 192L98 214M116 192V218M130 192L138 214M116 134V182" />
        <Profile beard />
        <path d="M70 82C92 74 146 70 172 82C150 88 92 88 70 82Z" fill={BLACK} />
        <path d="M96 78C98 54 138 50 146 76Z" fill={BLACK} />
        <path d="M97 74C112 68 132 68 145 73" stroke={RED} stroke-width="5" fill="none" />
      </g>
      <path
        d="M150 200H206C206 216 194 222 178 222C162 222 150 216 150 200Z"
        fill={RED}
        stroke={BLACK}
        stroke-width="3"
      />
      <path d="M124 224H232V228H124Z" fill={BLACK} />
      {/* The sea, and what waits in it */}
      <path d="M126 262C128 242 146 234 166 236C186 236 200 248 202 262Z" fill={BLACK} />
      <path d="M200 254C208 244 222 246 224 254C224 262 210 266 202 264Z" fill={BLACK} />
      <circle cx="217" cy="253" r="1.800" fill={CLAY} />
      <Scratched d="M140 258L150 242L164 250L160 262M164 250L180 240L192 258" />
      <path
        d="M112 268q10 -7 20 0t20 0 20 0 20 0 20 0 20 0"
        fill="none"
        stroke={WHITE}
        stroke-width="3"
      />
      <Name x={176} y={60}>
        ΣΚΙΡΩΝ
      </Name>
    </>
  );
}

function Medea() {
  return (
    <>
      <path
        d="M84 128C92 116 112 116 126 124C138 138 136 158 134 170L156 262H56L82 170C76 154 76 140 84 128Z"
        fill={BLACK}
      />
      <g fill="none" stroke={WHITE} stroke-linecap="round" stroke-linejoin="round">
        <path d="M122 134L146 160L178 152" stroke-width="10" />
        <path d="M88 136L72 164L92 184" stroke-width="10" />
      </g>
      <path
        d="M96 122L98 108C90 90 96 72 114 72C128 72 134 80 133 90L139 100L133 103L133 110C130 115 122 113 118 113L120 124Z"
        fill={WHITE}
      />
      {/* Long hair, and the bent cap of the East */}
      <path d="M94 88C84 110 86 140 74 170C88 168 96 160 100 146L104 112L110 90Z" fill={BLACK} />
      <path
        d="M88 92C82 62 100 38 128 40C140 40 144 50 136 56C130 54 126 56 126 60C136 68 138 78 134 86C122 78 104 80 88 92Z"
        fill={RED}
      />
      <path d="M88 92C104 80 122 78 134 86" fill="none" stroke={BLACK} stroke-width="3.500" />
      <path d="M124 92L131 92" stroke={BLACK} stroke-width="3" stroke-linecap="round" />
      <path d="M128 108H133" stroke={BLACK} stroke-width="1.6" />
      <Scratched d="M84 172H132M96 176L78 258M108 176L100 260M120 176L122 260M130 178L144 258M88 206l6 -6 6 6 6 -6 6 6 6 -6 6 6 6 -6 6 6M78 236l7 -6 7 6 7 -6 7 6 7 -6 7 6 7 -6 7 6 7 -6 6 6M110 52L112 60M100 62L106 68M122 62L118 68" />
      <path
        d="M160 128H204C204 148 194 156 186 158V168H196V174H168V168H178V158C170 156 160 148 160 128Z"
        fill={BLACK}
      />
      <path
        d="M160 130C146 128 146 148 164 148M204 130C218 128 218 148 200 148"
        fill="none"
        stroke={BLACK}
        stroke-width="4"
      />
      <path
        d="M174 118C166 108 180 102 172 90M190 118C184 108 198 100 190 86"
        fill="none"
        stroke={BLACK}
        stroke-width="3"
        stroke-linecap="round"
      />
      <Name x={184} y={66}>
        ΜΗΔΕΙΑ
      </Name>
    </>
  );
}

export const ROAD_CARDS: Record<string, FunctionComponent> = {
  aethra: Aethra,
  cercyon: Cercyon,
  medea: Medea,
  periphetes: Periphetes,
  phaea: Phaea,
  phytalids: Phytalids,
  procrustes: Procrustes,
  sciron: Sciron,
  sinis: Sinis,
};
