/** The lyre of Orphée: a tortoise shell, two horns, a crosspiece and seven strings. Its shell is around 0, 0; it rises to y = -122 */
export const Lyre = () => (
  <>
    {[
      ['#5a3a12', '13'],
      ['#e3b659', '8'],
    ].map(([colour, width]) => (
      <path
        key={colour}
        d="M-34 -4C-58 -52 -44 -92 -26 -122M34 -4C58 -52 44 -92 26 -122"
        fill="none"
        stroke={colour}
        stroke-width={width}
        stroke-linecap="round"
      />
    ))}
    <path d="M-46 -108H46" stroke="#5a3a12" stroke-width="11" stroke-linecap="round" />
    <path d="M-46 -108H46" stroke="#efe3c8" stroke-width="6" stroke-linecap="round" />
    <path
      d="M-18 -106L-12 26M-12 -106L-8 26M-6 -106L-4 26M0 -106V26M6 -106L4 26M12 -106L8 26M18 -106L12 26"
      fill="none"
      stroke="#fff3d6"
      stroke-width="1.600"
    />
    <path
      d="M-46 14C-46 -16 -26 -26 0 -26C26 -26 46 -16 46 14C46 44 26 58 0 58C-26 58 -46 44 -46 14Z"
      fill="#8a5a34"
    />
    <path
      d="M-34 14C-34 -8 -20 -16 0 -16C20 -16 34 -8 34 14C34 36 20 46 0 46C-20 46 -34 36 -34 14Z"
      fill="#b07a45"
    />
    <path
      d="M0 -16V46M-34 14H34M-24 -10L24 40M24 -10L-24 40"
      stroke="#6a3f20"
      stroke-width="2.400"
    />
    <path d="M-15 32H15" stroke="#efe3c8" stroke-width="6" stroke-linecap="round" />
  </>
);
