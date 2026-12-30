/** The sword is known, the cup is thrown down: a king finds his son. Drawn in 440 by 800, and wider for computers */
export function KingAndSon() {
  return (
    <g>
      <defs>
        <linearGradient id="son-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a0c12" />
          <stop offset=".55" stop-color="#8f2f1c" />
          <stop offset="1" stop-color="#f09a48" />
        </linearGradient>
        <linearGradient id="son-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#a5482a" />
          <stop offset=".22" stop-color="#3d120e" />
          <stop offset=".6" stop-color="#120504" />
        </linearGradient>
        <radialGradient id="son-fire">
          <stop offset="0" stop-color="#fff0c4" />
          <stop offset=".45" stop-color="#ffce7a" stop-opacity=".75" />
          <stop offset="1" stop-color="#ff9a45" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="son-blade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset="1" stop-color="#ffd98a" />
        </linearGradient>
      </defs>
      <rect x="-900" y="-60" width="1900" height="520" fill="url(#son-wall)" />
      <circle cx="196" cy="300" r="250" fill="url(#son-fire)" />
      <circle cx="196" cy="306" r="84" fill="#ffe3a8" />
      {/* Columns, wider at the top */}
      <g fill="#24090b">
        {[-560, -330, -100, 370, 600, 830].map((x) => (
          <path
            key={x}
            d={`M${x - 26} 96 H${x + 26} L${x + 19} 446 H${x - 19} Z M${x - 40} 66 H${x + 40} V78 L${x + 26} 96 H${x - 26} L${x - 40} 78 Z`}
          />
        ))}
        <path d="M-900 -60 H1000 V66 H-900 Z" />
      </g>
      <path
        d="M-900 66 H1000 M-126 98 L-119 444 M344 98 L351 444"
        fill="none"
        stroke="#ff9d57"
        stroke-width="2"
      />
      <path
        d={Array.from({ length: 30 }, (_, index) => {
          const x = -880 + index * 62;
          return `M${x} 52 V34 H${x + 40} V46 H${x + 18}`;
        }).join('')}
        fill="none"
        stroke="#8a3020"
        stroke-width="4"
      />
      <rect x="-900" y="440" width="1900" height="700" fill="url(#son-floor)" />
      <path
        d="M130 454H262M112 470H214M156 488H290M96 508H188"
        stroke="#ffd9a0"
        stroke-width="3"
        stroke-linecap="round"
        opacity=".55"
      />
      {/* The king, his arm still where he struck the cup */}
      <g>
        <path
          d="M72 448 C60 392 58 322 74 284 C82 268 102 262 116 268 C134 276 140 300 138 326 C140 372 150 412 160 448 Z"
          fill="#1a070a"
        />
        <path d="M80 288 C66 330 62 396 70 448 H44 C40 392 46 322 80 288 Z" fill="#3c0f12" />
        <path
          d="M112 284 L150 300 L184 276"
          fill="none"
          stroke="#1a070a"
          stroke-width="19"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M184 276 l14 -9 M185 277 l16 -1 M184 280 l13 7"
          stroke="#1a070a"
          stroke-width="6"
          stroke-linecap="round"
        />
        <path
          d="M84 262 C74 234 88 212 108 212 C126 212 134 226 130 242 L136 252 L129 256 C132 276 126 292 118 304 C104 298 92 282 84 262 Z"
          fill="#1a070a"
        />
        <path
          d="M112 252 C120 256 128 254 130 256 C134 278 128 296 118 306 C108 300 104 274 112 252 Z"
          fill="#6b4a40"
        />
        <path
          d="M83 232 C80 214 92 200 110 201 C124 202 132 212 131 226 C118 216 98 218 90 232 C88 244 84 254 78 262 C74 250 78 240 83 232 Z"
          fill="#4a1c1a"
        />
        <path
          d="M82 222 C96 208 118 206 131 218"
          fill="none"
          stroke="#ffd35c"
          stroke-width="6"
          stroke-linecap="round"
        />
        <path
          d="M138 326 C140 372 150 412 160 448 M112 276 L150 291 L180 269 M130 242 L136 252 L129 256"
          fill="none"
          stroke="#ff9d57"
          stroke-width="2.500"
          stroke-linecap="round"
        />
      </g>
      {/* His son, the sword held up between them */}
      <g>
        <path
          d="M268 452 L276 382 L262 330 H326 L322 384 L338 452 H318 L300 390 L288 452 Z"
          fill="#1a070a"
        />
        <path
          d="M258 272 C274 258 306 258 320 272 C330 296 328 330 326 348 H258 C260 322 252 292 258 272 Z"
          fill="#1a070a"
        />
        <path d="M318 272 C344 300 350 368 344 424 C330 410 318 380 318 340 Z" fill="#8f2418" />
        <path
          d="M262 284 L236 296 L240 254"
          fill="none"
          stroke="#1a070a"
          stroke-width="16"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <circle cx="240" cy="250" r="9" fill="#1a070a" />
        <path
          d="M270 262 C260 256 256 244 260 234 L254 226 L260 222 C262 206 276 198 290 200 C308 202 316 216 312 234 C310 250 302 258 300 266 Z"
          fill="#1a070a"
        />
        <g fill="#1a070a">
          <circle cx="268" cy="208" r="9" />
          <circle cx="282" cy="200" r="10" />
          <circle cx="298" cy="203" r="10" />
          <circle cx="309" cy="216" r="9" />
          <circle cx="312" cy="232" r="8" />
        </g>
        <path d="M260 220 C276 212 298 212 313 222" fill="none" stroke="#c8452c" stroke-width="4" />
        <path
          d="M260 222 L254 226 L260 234 M262 278 L232 291 L236 262 M258 292 C256 312 260 330 258 348 M276 384 L268 452"
          fill="none"
          stroke="#ff9d57"
          stroke-width="2.500"
          stroke-linecap="round"
        />
        <path d="M233 232 L235 130 L240 116 L245 130 L247 232 Z" fill="url(#son-blade)" />
        <path d="M240 122 V230" stroke="#d99a45" stroke-width="1.600" />
        <path d="M224 230 H256 V239 H224 Z" fill="#ffd35c" />
        <path d="M235 239 H245 V262 H235 Z" fill="#fff0d6" />
        <circle cx="240" cy="266" r="6" fill="#ffd35c" />
        <path
          d="M240 96 V74 M212 118 L196 104 M268 118 L284 104 M214 152 H194 M266 152 H286"
          stroke="#fff0d6"
          stroke-width="3"
          stroke-linecap="round"
        />
      </g>
      {/* The cup, and the poison spilt */}
      <g transform="translate(200 350) rotate(64) scale(1.55)">
        <path
          d="M-17 -14 H17 C17 4 9 11 3 12 V20 H10 V25 H-10 V20 H-3 V12 C-9 11 -17 4 -17 -14 Z"
          fill="#ffd35c"
        />
        <path
          d="M-17 -11 C-27 -12 -27 3 -15 3 M17 -11 C27 -12 27 3 15 3"
          fill="none"
          stroke="#ffd35c"
          stroke-width="3"
        />
      </g>
      <path
        d="M224 366 C236 384 222 402 226 424 C228 436 224 446 214 450 C206 444 210 430 212 420 C214 402 206 388 210 372 Z"
        fill="#4f8a4e"
      />
      <g fill="#6fae66">
        <circle cx="190" cy="404" r="4" />
        <circle cx="244" cy="414" r="3.500" />
        <circle cx="180" cy="436" r="3" />
        <circle cx="250" cy="438" r="4.500" />
      </g>
      <path d="M168 456 C180 446 244 446 258 456 C244 466 184 466 168 456 Z" fill="#4f8a4e" />
    </g>
  );
}
