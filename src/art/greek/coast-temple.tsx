const COLUMNS = [-112, -72, -32, 12, 52, 92];
const each = (path: (x: number) => string) => COLUMNS.map(path).join('');

/** The temple on its hill: what the player has gathered is kept there */
export const CoastTemple = () => (
  <>
    <path
      d="M-600 215V120C-480 116 -360 108 -290 70C-220 30 -190 20 -150 6H150C200 30 270 60 300 130V215Z"
      fill="#5a2026"
    />
    <path d="M60 6H150C200 30 270 60 300 130V215H134V170C140 80 110 40 60 6Z" fill="#37121b" />
    <path d="M-166 12H166V2H-166Z" fill="#c98a48" />
    <path d="M-154 2H154V-8H-154Z" fill="#e0a65c" />
    <path d="M-140 -8H140V-18H-140Z" fill="#f2c07a" />
    <rect x="-116" y="-114" width="232" height="96" fill="#35121a" />
    <g transform="translate(0 -18)">
      <path d={each((x) => `M${x} -96H${x + 20}V0H${x}Z`)} fill="#ffe2ad" />
      <path d={each((x) => `M${x + 13} -96H${x + 20}V0H${x + 13}Z`)} fill="#c9813f" />
      <path
        d={each((x) => `M${x - 4} -96H${x + 24}V-90H${x - 4}ZM${x - 2} -4H${x + 22}V0H${x - 2}Z`)}
        fill="#fff0cc"
      />
    </g>
    <path d="M-134 -114H134V-124H-134Z" fill="#ffe2ad" />
    <path d="M-134 -124H134V-138H-134Z" fill="#d99a54" />
    <path
      d={Array.from({ length: 9 }, (_, place) => `M${31 * place - 128} -136h8v10h-8z`).join('')}
      fill="#8c4a2c"
    />
    <path d="M-144 -138H144V-144H-144Z" fill="#ffe2ad" />
    <path d="M-146 -144L0 -204L146 -144Z" fill="#ffd08a" />
    <path d="M-112 -149L0 -195L112 -149Z" fill="#a8522f" />
    <path d="M0 -195L112 -149H40Z" fill="#8c3f28" />
    <path
      d="M-14 -150V-164L0 -176L14 -164V-150ZM-52 -150L-30 -162L-24 -150ZM52 -150L30 -162L24 -150Z"
      fill="#ffd9a0"
    />
    <path
      d="M0 -222C8 -214 8 -208 0 -202C-8 -208 -8 -214 0 -222ZM-150 -158C-142 -152 -142 -148 -148 -144H-154C-158 -148 -156 -154 -150 -158ZM150 -158C142 -152 142 -148 148 -144H154C158 -148 156 -154 150 -158Z"
      fill="#ffe2ad"
    />
  </>
);
