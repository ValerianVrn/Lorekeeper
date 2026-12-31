// The cards of Orphée aux Enfers. Black figures on clay, each drawn in 236 by 275, under the band.
import type { FunctionComponent } from 'preact';
import { BLACK, CLAY, Limb, Name, Profile, RED, Scratched, WHITE } from './vase.tsx';

const Star = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <path
    transform={`translate(${x} ${y}) scale(${size})`}
    d="M0 -13L3 -3L13 0L3 3L0 13L-3 3L-13 0L-3 -3Z"
    fill={WHITE}
    stroke={BLACK}
    stroke-width="1.500"
  />
);

/** He sits and plays; a doe and a bird listen */
function Orpheus() {
  return (
    <>
      <path d="M44 268C40 236 62 224 92 224C122 224 134 238 130 268Z" fill={BLACK} />
      <Scratched d="M60 244C70 236 84 234 96 236M84 256C96 250 108 250 118 254" />
      <g transform="translate(-26 18) scale(.92)">
        <Profile />
        <path
          d="M98 104C92 82 104 62 124 62C136 62 144 68 146 78C136 74 126 78 120 88C116 98 116 112 110 124L100 146C92 136 94 116 98 104Z"
          fill={RED}
        />
        <path
          d="M100 84C108 70 128 64 146 76"
          fill="none"
          stroke={WHITE}
          stroke-width="5"
          stroke-dasharray="7 3"
        />
      </g>
      <path
        d="M58 138C70 130 94 130 104 140C112 160 114 186 112 206L156 214C164 218 164 230 158 236L156 262H138L138 238L88 236C64 236 50 224 52 200C52 176 50 152 58 138Z"
        fill={BLACK}
      />
      <path
        d="M58 138C52 152 52 176 52 200C50 224 64 236 88 236L112 206C96 206 82 190 80 168C78 152 76 140 84 134C74 132 64 134 58 138Z"
        fill={RED}
      />
      <Scratched d="M88 144C86 168 92 190 108 204M100 206C116 212 134 214 150 220M140 238L142 258M148 238L149 258M62 150C58 172 60 200 70 220" />
      <Limb d="M154 262H172" width={9} />
      {/* The lyre on his knee */}
      <path
        d="M128 190C112 164 118 142 128 128M160 190C176 164 170 142 160 128"
        fill="none"
        stroke={BLACK}
        stroke-width="7"
        stroke-linecap="round"
      />
      <path d="M116 136H172" stroke={BLACK} stroke-width="6" stroke-linecap="round" />
      <path
        d="M134 138L137 196M140 138L141 196M147 138L147 196M154 138L151 196"
        stroke={WHITE}
        stroke-width="1.600"
      />
      <path
        d="M118 196C118 182 130 178 144 178C158 178 170 182 170 196C170 210 158 216 144 216C130 216 118 210 118 196Z"
        fill={BLACK}
      />
      <Scratched d="M144 180V214M122 196H166M130 184L158 210M158 184L130 210" />
      <Limb d="M96 148L112 176L136 170" width={12} />
      {/* The doe */}
      <path
        d="M176 268C172 246 188 238 206 240C212 240 214 236 212 228L208 214L200 208L211 206C212 198 219 196 224 202L234 208C234 214 230 216 226 216C228 238 232 254 224 266Z"
        fill={BLACK}
      />
      <circle cx="221" cy="208" r="1.800" fill={CLAY} />
      <g fill={WHITE}>
        <circle cx="190" cy="252" r="2.400" />
        <circle cx="202" cy="248" r="2.400" />
        <circle cx="198" cy="260" r="2.400" />
      </g>
      <path
        d="M178 92C186 80 200 82 204 92L214 94L204 99C198 110 184 110 176 102L162 106Z"
        fill={BLACK}
      />
      <circle cx="201" cy="93" r="1.600" fill={CLAY} />
      <Scratched d="M176 98C184 94 192 96 196 102" />
      <path d="M0 270H236" stroke={BLACK} stroke-width="4" />
      <Name x={150} y={60}>
        ΟΡΦΕΥΣ
      </Name>
    </>
  );
}

/** The lyre set among the stars */
function LyreInTheSky() {
  return (
    <>
      <path
        d="M82 178C40 122 62 82 84 62M154 178C196 122 174 82 152 62"
        fill="none"
        stroke={BLACK}
        stroke-width="13"
        stroke-linecap="round"
      />
      <path d="M58 80H178" stroke={BLACK} stroke-width="11" stroke-linecap="round" />
      <path d="M60 80H176" stroke={RED} stroke-width="3" />
      <path
        d="M94 84L102 196M102 84L107 196M110 84L112 196M118 84V196M126 84L124 196M134 84L129 196M142 84L134 196"
        fill="none"
        stroke={BLACK}
        stroke-width="2"
      />
      <path
        d="M64 194C64 166 88 156 118 156C148 156 172 166 172 194C172 224 148 240 118 240C88 240 64 224 64 194Z"
        fill={BLACK}
      />
      <Scratched
        width={2.4}
        d="M118 160V236M70 194H166M86 168L150 228M150 168L86 228M82 194C82 176 98 168 118 168C138 168 154 176 154 194C154 214 138 226 118 226C98 226 82 214 82 194Z"
      />
      <path d="M98 214H138" stroke={WHITE} stroke-width="6" stroke-linecap="round" />
      <Star x={84} y={58} size={1.2} />
      <Star x={152} y={58} size={1.2} />
      <Star x={34} y={104} />
      <Star x={204} y={108} />
      <Star x={28} y={186} size={0.7} />
      <Star x={210} y={190} size={0.8} />
      <Star x={118} y={54} size={0.7} />
      <Star x={48} y={244} />
      <Star x={190} y={246} size={0.9} />
    </>
  );
}

/** Aristée, the shepherd who kept bees, beside his hives */
function Aristaeus() {
  return (
    <>
      <g transform="translate(-34 4)">
        <Profile beard />
        <path d="M94 96C90 76 104 60 122 60C140 60 148 70 148 82C132 78 112 84 94 96Z" fill={RED} />
        <path
          d="M84 82C100 92 140 88 158 76C150 58 134 54 120 54C102 54 88 64 84 82Z"
          fill={BLACK}
        />
        <Scratched d="M92 82C110 86 136 82 150 74" />
      </g>
      <path
        d="M56 144C68 130 96 130 108 142C118 160 118 190 126 232H42C48 196 46 164 56 144Z"
        fill={BLACK}
      />
      <path d="M44 218H124L128 236H40Z" fill={RED} />
      <Scratched d="M64 148C62 176 58 200 56 216M84 140V216M102 148C106 176 108 200 112 216M50 196H118" />
      <Limb d="M62 236V264H74M104 236V264H116" width={12} />
      <Limb d="M104 152L134 170L150 156" width={12} />
      {/* His crook */}
      <path
        d="M150 266V104C150 84 176 84 176 104C176 114 164 114 164 106"
        fill="none"
        stroke={BLACK}
        stroke-width="5"
        stroke-linecap="round"
      />
      {/* Hives of straw */}
      <path d="M160 268C156 224 168 196 190 196C212 196 226 224 222 268Z" fill={BLACK} />
      <path
        d="M164 252H219M163 236H220M167 220H216M174 206H208"
        stroke={CLAY}
        stroke-width="2.200"
      />
      <path d="M182 268V256C182 248 200 248 200 256V268Z" fill={CLAY} />
      {[
        [196, 170, -20],
        [216, 142, 14],
        [188, 132, -8],
        [214, 180, 30],
        [196, 100, 12],
        [32, 92, -16],
        [28, 134, 20],
      ].map(([x, y, turn]) => (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y}) rotate(${turn})`}>
          <ellipse cx="-2" cy="-6" rx="3.500" ry="6" fill={WHITE} stroke={BLACK} stroke-width="1" />
          <ellipse cx="4" cy="-6" rx="3.500" ry="6" fill={WHITE} stroke={BLACK} stroke-width="1" />
          <ellipse rx="8.500" ry="5" fill={BLACK} />
          <path d="M-3 -4V4M2 -4V4" stroke={CLAY} stroke-width="1.600" />
        </g>
      ))}
      <path d="M0 270H236" stroke={BLACK} stroke-width="4" />
      <Name x={118} y={50}>
        ΑΡΙΣΤΑΙΟΣ
      </Name>
    </>
  );
}

/** The temple like a cave at the end of the land, and the statue of Poséidon */
function Taenarum() {
  return (
    <>
      <path
        d="M0 262C10 220 26 196 30 160C34 112 66 78 118 74C170 78 202 112 206 160C210 196 226 220 236 262V275H0Z"
        fill={BLACK}
      />
      <path d="M46 138L118 92L190 138Z" fill={RED} stroke={CLAY} stroke-width="2" />
      <path d="M46 142H190V152H46Z" fill={CLAY} />
      <circle cx="118" cy="122" r="7" fill={CLAY} />
      <g fill={CLAY}>
        <path d="M54 156H72V160H54ZM56 164H70V226H56ZM52 228H74V234H52ZM164 156H182V160H164ZM166 164H180V226H166ZM162 228H184V234H162Z" />
      </g>
      <path
        d="M60 164V226M66 164V226M170 164V226M176 164V226"
        stroke={BLACK}
        stroke-width="1.500"
      />
      <path d="M84 234V186C84 162 100 156 118 156C136 156 152 162 152 186V234Z" fill={WHITE} />
      <path d="M92 234V190C92 172 104 166 118 166C132 166 144 172 144 190V234Z" fill={BLACK} />
      {/* The god of the sea stands there. Nobody saw a way down: Pausanias says there is none in the cave */}
      <path
        d="M106 234C104 214 104 204 108 194C102 190 102 182 106 178C112 174 124 174 130 178C134 182 134 190 128 194C132 204 132 214 130 234Z"
        fill={CLAY}
      />
      <circle cx="118" cy="171" r="6.500" fill={CLAY} />
      <Limb d="M118 176V178" width={2} />
      <path
        d="M128 182L138 188M138 234V176M133 180V174M143 180V174M133 181H143"
        stroke={CLAY}
        stroke-width="3"
        fill="none"
        stroke-linecap="round"
      />
      <Scratched d="M30 176C40 170 40 188 36 200M204 176C196 170 196 188 200 200M20 230C28 224 34 226 40 234M216 230C208 224 202 226 196 234M70 88C84 82 96 82 104 84M150 84C162 88 172 94 178 100" />
      <path
        d="M0 252q10 -11 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0M0 266q10 -11 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0"
        fill="none"
        stroke={CLAY}
        stroke-width="3.500"
      />
      <path
        d="M206 142V60M196 58V72C196 80 216 80 216 72V58M192 62L196 52L200 62M202 58L206 46L210 58M212 62L216 52L220 62"
        fill="none"
        stroke={BLACK}
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </>
  );
}

/** One head of the dog from the side, facing right. The neck starts at 0, 0 */
const HoundHead = () => (
  <>
    <path
      d="M-14 6C-10 -20 0 -34 14 -40L10 -58L26 -46C36 -48 44 -44 50 -38L74 -34C78 -30 76 -26 72 -24L52 -22L68 -14C66 -8 54 -6 44 -10C34 -8 28 4 26 20Z"
      fill={BLACK}
    />
    <path d="M52 -23L55 -17L59 -22ZM62 -24L64 -19L68 -23Z" fill={WHITE} />
    <circle cx="36" cy="-34" r="2.600" fill={WHITE} />
    <Scratched d="M18 -40C16 -30 12 -20 4 -12M26 -18C22 -10 20 0 18 10" />
  </>
);

/** Cerbère, three heads and a mane of snakes, his mouths open */
function Cerberus() {
  return (
    <>
      {/* The tail is a snake too */}
      <path
        d="M52 178C22 172 14 146 30 130C42 118 56 130 46 140"
        fill="none"
        stroke={BLACK}
        stroke-width="8"
        stroke-linecap="round"
      />
      <path
        d="M98 156C90 124 94 104 80 88M116 150C104 112 116 92 104 74M82 162C70 140 74 122 58 108"
        fill="none"
        stroke={RED}
        stroke-width="6"
        stroke-linecap="round"
      />
      <path d="M80 88l-9 -4l4 -7l9 5ZM104 74l-7 -8l8 -4l5 8ZM58 108l-10 0l2 -8l9 3Z" fill={RED} />
      <path
        d="M44 184C48 160 76 150 104 150C120 134 140 132 152 144C166 160 162 190 152 204L156 262H138L128 214L86 212L80 262H62L64 214C48 210 42 198 44 184Z"
        fill={BLACK}
      />
      <Limb d="M70 214L52 236L58 262H74M146 206L170 232L168 262H184" width={15} />
      <Scratched d="M60 180C70 170 84 168 96 170M58 194C68 206 84 206 96 200M124 160C136 162 146 170 148 184M108 166l6 8M116 176l6 8M126 180l6 8M62 258h8M142 258h8" />
      <g transform="translate(122 146) rotate(-34) scale(.94)">
        <HoundHead />
      </g>
      <g transform="translate(140 158) rotate(-4)">
        <HoundHead />
      </g>
      <g transform="translate(140 182) rotate(26) scale(.94)">
        <HoundHead />
      </g>
      <path d="M118 146C132 146 146 158 150 178" fill="none" stroke={RED} stroke-width="7" />
      <path d="M0 268H236" stroke={BLACK} stroke-width="4" />
      <Name x={70} y={58}>
        ΚΕΡΒΕΡΟΣ
      </Name>
    </>
  );
}

/** Sisyphe sits on his rock, under the wheel of Ixion that has stopped */
function StillWheel() {
  return (
    <>
      <circle cx="166" cy="104" r="50" fill="none" stroke={BLACK} stroke-width="11" />
      <circle cx="166" cy="104" r="50" fill="none" stroke={RED} stroke-width="3" />
      <path
        d="M166 54V154M116 104H216M131 69L201 139M201 69L131 139"
        stroke={BLACK}
        stroke-width="6"
      />
      <circle cx="166" cy="104" r="11" fill={BLACK} />
      <circle cx="166" cy="104" r="4" fill={CLAY} />
      {/* The slope, and the rock that no longer rolls */}
      <path d="M0 275V250C60 246 130 236 236 206V275Z" fill={BLACK} />
      <Scratched d="M16 262C70 258 130 248 190 232M120 262C160 256 200 246 226 238" />
      <path
        d="M40 248C30 216 48 192 78 190C110 188 130 208 126 240C100 246 70 250 40 248Z"
        fill={RED}
        stroke={BLACK}
        stroke-width="3"
      />
      <path
        d="M54 214C64 204 78 202 90 206M100 222C106 226 110 232 110 238"
        fill="none"
        stroke={BLACK}
        stroke-width="2.400"
        stroke-linecap="round"
      />
      <g transform="translate(-26 28) scale(.8)">
        <Profile beard />
        <path
          d="M98 100C92 78 106 62 124 62C138 62 146 72 147 84C132 78 112 84 98 100Z"
          fill={RED}
        />
      </g>
      <path
        d="M50 142C60 132 82 132 90 142C96 158 94 178 92 190L56 196C50 178 44 158 50 142Z"
        fill={BLACK}
      />
      <path d="M52 178H94L98 198H52Z" fill={RED} />
      <Limb d="M84 192L118 196L122 232H134" width={14} />
      <Limb d="M84 150L106 172L98 128" width={11} />
      <Scratched d="M70 138V176M56 150C62 160 72 160 78 154M58 168H86" />
      <Name x={62} y={56}>
        ΣΙΣΥΦΟΣ
      </Name>
    </>
  );
}

export const ORPHEUS_CARDS: Record<string, FunctionComponent> = {
  orpheus: Orpheus,
  'lyre-in-the-sky': LyreInTheSky,
  aristaeus: Aristaeus,
  taenarum: Taenarum,
  cerberus: Cerberus,
  'still-wheel': StillWheel,
};
