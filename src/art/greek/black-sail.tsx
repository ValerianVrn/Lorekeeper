/** The ship comes home under its black sail, and Égée watches from the rock. Drawn in 392 by 740, and wider for computers */
export function BlackSail() {
  return (
    <g>
      <defs>
        <linearGradient id="sail-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1b1430" />
          <stop offset=".55" stop-color="#8a3040" />
          <stop offset="1" stop-color="#f2a04f" />
        </linearGradient>
        <linearGradient id="sail-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#b8543a" />
          <stop offset=".18" stop-color="#4a1c2e" />
          <stop offset=".6" stop-color="#120504" />
        </linearGradient>
      </defs>
      <rect x="-900" y="-60" width="1900" height="450" fill="url(#sail-sky)" />
      <circle cx="150" cy="352" r="82" fill="#ffd9a0" />
      <rect x="-900" y="372" width="1900" height="700" fill="url(#sail-sea)" />
      <path
        d="M96 386H204M112 400H188M84 416H176M128 434H196M104 454H150"
        stroke="#ffd9a0"
        stroke-width="3"
        stroke-linecap="round"
        opacity=".7"
      />
      <g class="sway">
        <g fill="#0e0508">
          <path d="M148 196V360M96 214H202" stroke="#0e0508" stroke-width="5" />
          <path d="M98 216H200C212 256 210 296 196 326C166 338 130 338 102 326C88 296 86 256 98 216Z" />
          <path d="M58 350C84 366 210 366 236 346C246 338 252 324 248 312C262 326 262 352 246 372C230 392 84 392 64 374C54 366 52 356 58 350Z" />
        </g>
        <g fill="none">
          <path
            d="M98 216H200M110 224C102 256 102 292 112 322M148 220V332M188 224C196 256 196 292 186 322"
            stroke="#8a3040"
            stroke-width="1.5"
          />
          <path d="M60 352C86 367 210 367 237 347" stroke="#ffb164" stroke-width="2" />
        </g>
      </g>
      <path
        d="M1000 200L392 214L330 222L318 246L300 252L306 292L288 318L296 356L276 388L392 400L1000 430Z"
        fill="#160810"
      />
      <path
        d="M1000 200L392 214L330 222L318 246L300 252L306 292L288 318L296 356L276 388"
        fill="none"
        stroke="#ff9d57"
        stroke-width="2"
      />
      <g fill="#ffd9a0">
        <circle cx="344" cy="178" r="7" />
        <path d="M336 188C342 184 350 184 354 190L360 222H332Z" />
      </g>
      <path
        d="M337 174C338 168 348 166 351 172M336 188L332 221"
        fill="none"
        stroke="#ff9d57"
        stroke-width="2"
      />
    </g>
  );
}
