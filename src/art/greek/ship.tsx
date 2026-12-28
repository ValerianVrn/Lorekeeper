/** The ship of the tribute, seen from the side, drawn around the foot of its mast */
export function Ship({
  sail,
  hull = '#3a1a10',
  edge = '#dd8d57',
}: Record<'sail', string> & { hull?: string; edge?: string }) {
  return (
    <g>
      <path d="M-4 4 V-214 H5 V4 Z" fill="#4a2716" />
      <path d="M-96 -196 H98" stroke="#6a3b24" stroke-width="7" stroke-linecap="round" />
      <path
        d="M-88 -192 C-60 -186 60 -186 90 -192 C80 -150 82 -100 96 -52 C50 -40 -44 -40 -92 -52 C-78 -100 -76 -150 -88 -192 Z"
        fill={sail}
      />
      <path
        d="M-44 -188 C-36 -140 -38 -90 -46 -46 M2 -187 C6 -140 6 -90 2 -43 M48 -188 C42 -140 44 -90 52 -46 M-82 -120 C-30 -112 36 -112 86 -120"
        fill="none"
        stroke={edge}
        stroke-width="2"
        opacity=".55"
      />
      <path
        d="M-4 -210 L-150 -6 M5 -210 L158 -14 M-92 -52 L-120 0 M96 -52 L122 -2"
        fill="none"
        stroke="#8b6a45"
        stroke-width="1.8"
      />
      <path
        d="M-178 -46 C-176 -22 -160 -8 -134 -4 C-60 8 70 8 142 -8 C168 -14 180 -40 178 -74 C186 -78 196 -72 198 -60 C202 -20 184 24 150 34 C70 48 -70 48 -128 34 C-166 24 -186 -10 -188 -44 Z"
        fill={hull}
      />
      <path
        d="M-178 -46 C-176 -22 -160 -8 -134 -4 C-60 8 70 8 142 -8 C168 -14 180 -40 178 -74"
        fill="none"
        stroke={edge}
        stroke-width="3.5"
      />
      <path
        d="M-148 14 C-70 26 70 26 156 10"
        fill="none"
        stroke={edge}
        stroke-width="2"
        opacity=".6"
      />
      <g transform="translate(-146 6)">
        <path d="M-14 0 Q0 -11 14 0 Q0 9 -14 0 Z" fill="#efe3c8" />
        <circle r="4.6" fill="#120b08" />
      </g>
      <g stroke="#8a5a34" stroke-width="4" stroke-linecap="round">
        {[-92, -60, -28, 4, 36, 68, 100].map((x) => (
          <path key={x} d={`M${x} 20 L${x - 26} 66`} />
        ))}
      </g>
    </g>
  );
}
