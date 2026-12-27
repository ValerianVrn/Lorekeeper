/** Bust, drawn in 320 by 440. `minotaur-rage` lights up while he prepares to charge */
export function Minotaur() {
  return (
    <g class="breathe">
      <path d="M-30 440 C-26 330 30 282 104 268 H216 C290 282 346 330 350 440 Z" fill="#8a5233" />
      <path d="M216 268 C290 282 346 330 350 440 H270 C274 370 254 310 206 280 Z" fill="#6f3f26" />
      <path
        d="M96 262 C70 190 84 130 160 122 C236 130 250 190 224 262 C214 304 186 322 160 322 C134 322 106 304 96 262 Z"
        fill="#3b2117"
      />
      <path
        d="M96 276 L112 312 L126 296 L142 330 L160 306 L178 330 L194 296 L208 312 L224 276 Z"
        fill="#3b2117"
      />
      <path d="M104 118 C66 122 22 106 20 40 C38 74 72 82 116 84 Z" fill="#e9dcc0" />
      <path d="M216 118 C254 122 298 106 300 40 C282 74 248 82 204 84 Z" fill="#e9dcc0" />
      <path
        d="M20 40 C38 74 72 82 116 84 L112 96 C66 96 32 80 20 40 Z M300 40 C282 74 248 82 204 84 L208 96 C254 96 288 80 300 40 Z"
        fill="#b9a583"
      />
      <path
        d="M98 124 C70 118 48 128 42 148 C62 158 86 154 102 142 Z M222 124 C250 118 272 128 278 148 C258 158 234 154 218 142 Z"
        fill="#5a3322"
      />
      <path
        d="M104 84 C124 66 196 66 216 84 C228 122 216 160 206 190 H114 C104 160 92 122 104 84 Z"
        fill="#5a3322"
      />
      <path
        d="M190 72 C206 74 214 80 216 84 C228 122 216 160 206 190 H176 C194 154 200 112 190 72 Z"
        fill="#46261a"
      />
      <path
        d="M112 186 C108 226 124 252 160 252 C196 252 212 226 208 186 C190 174 130 174 112 186 Z"
        fill="#b58463"
      />
      <path
        d="M196 178 C204 182 206 184 208 186 C212 226 196 252 160 252 C186 236 198 210 196 178 Z"
        fill="#9a6b4d"
      />
      <ellipse cx="138" cy="204" rx="8" ry="11" fill="#2a1510" />
      <ellipse cx="182" cy="204" rx="8" ry="11" fill="#2a1510" />
      <path
        d="M134 234 Q160 226 186 234"
        fill="none"
        stroke="#5a2e1e"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="M124 70 C132 92 142 84 146 106 C152 88 164 92 166 110 C174 92 186 94 194 70 C176 54 142 54 124 70 Z"
        fill="#2a1712"
      />
      <ellipse cx="130" cy="140" rx="13" ry="9" fill="#ffd27a" />
      <ellipse cx="190" cy="140" rx="13" ry="9" fill="#ffd27a" />
      <circle cx="131" cy="141" r="5.5" fill="#1b0c08" />
      <circle cx="189" cy="141" r="5.5" fill="#1b0c08" />
      <path
        d="M112 124 L148 138 M208 124 L172 138"
        stroke="#24120c"
        stroke-width="8"
        stroke-linecap="round"
      />
      <g class="minotaur-rage">
        <circle cx="130" cy="140" r="26" fill="#ff5a1f" opacity=".6" />
        <circle cx="190" cy="140" r="26" fill="#ff5a1f" opacity=".6" />
        <ellipse cx="130" cy="140" rx="12" ry="7" fill="#fff2b0" />
        <ellipse cx="190" cy="140" rx="12" ry="7" fill="#fff2b0" />
      </g>
    </g>
  );
}
