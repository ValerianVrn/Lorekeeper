// What the cards share: black figures on clay, with details scratched into the glaze.
import type { ComponentChildren } from 'preact';

export const BLACK = '#1a0a06';
export const CLAY = '#e08a4c';
export const WHITE = '#f3e3c6';
export const RED = '#7a1f14';

/** Black shapes, with their details scratched into the glaze */
export function Scratched({ d, width = 1.8 }: { d: string; width?: number }) {
  return <path d={d} fill="none" stroke={CLAY} stroke-width={width} stroke-linecap="round" />;
}
export const Limb = ({ d, width }: { d: string; width: number }) => (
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
export const Name = ({ x, y, children }: { x: number; y: number; children: string }) => (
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
export function Fighter({
  children,
  raised = false,
}: {
  children: ComponentChildren;
  raised?: boolean;
}) {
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
export const Profile = ({ beard = false }: { beard?: boolean }) => (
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
