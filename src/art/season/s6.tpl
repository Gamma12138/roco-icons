<defs>
    <linearGradient id="wish" gradientUnits="userSpaceOnUse" x2="0" y2="64"><stop stop-color="#61d5ff"/><stop offset=".26" stop-color="#04affc"/><stop offset=".49" stop-color="#75d9e7"/><stop offset=".73" stop-color="#ffdc39"/><stop offset="1" stop-color="#db9f00"/></linearGradient>
    <linearGradient id="line" x2="0" y2="1"><stop stop-color="#007db6"/><stop offset=".4" stop-color="#086998"/><stop offset=".8" stop-color="#926f05"/></linearGradient>
    <path id="halo" d="M24 39C17 23 28 8 42 8C56 8 67 23 60 39L42 50ZM27 25Q33 25 36 22Q42 12 48 22Q51 25 57 25C52 8 32 8 27 25Z" fill-rule="evenodd"/>
    <path id="petal" d="M42 23Q44 23 47.5 29Q55 28 54 33Q52 40 42 46Q32 40 30 33Q29 28 36.5 29Q40 23 42 23Z"/>
    <linearGradient id="wing-edge" gradientUnits="userSpaceOnUse" x1="0" y1="23" x2="0" y2="49">
      <stop stop-color="#418b99"/><stop offset=".48" stop-color="#557a56"/><stop offset="1" stop-color="#916e06"/>
    </linearGradient>
    <path id="wing-edge-path" fill="none" d="M26.2 39.3C25.8 33.6 16.5 26 11.7 26C5.3 26 8.5 38 15.2 39.6Q17.8 40.2 19.6 42.4Q22 43.7 25.4 42.6L26 54 14.5 51.7"/>
    <path id="wing" fill-rule="evenodd" d="M26.2 39.3C25.8 33.6 16.5 26 11.7 26C5.3 26 8.5 38 15.2 39.6Q17.8 40.2 19.6 42.4Q22 43.7 25.4 42.6L26 54 14.5 51.7Q26 54 42 62V50.7L28 38.6 27.7 40.6ZM30.9 45.6 37.8 51.6V57L31.4 53.5Z"/>
  </defs>
  <path fill="url(#wish)" d="M23 10C38 -7 65 -1 73 22C88 30 86 49 70 51L42 64 13 51C-4 43 1 12 23 10Z"/>
  <path fill="#096c99" d="M24 32C24 3 60 3 60 32L42 50Z"/>
  <g fill="#f4eee1" stroke-linejoin="round">
    <use href="#halo" stroke="url(#line)" stroke-width="3.8"/>
    <use href="#halo"/>
    <g fill="none" stroke="url(#wing-edge)" stroke-width="4.3">
      <use href="#wing-edge-path"/><use href="#wing-edge-path" transform="translate(84 0) scale(-1 1)"/>
    </g>
    <use href="#wing"/><use href="#wing" transform="translate(84 0) scale(-1 1)"/>
    <path d="M28 34 42 45 56 34 56 41 42 52 28 41Z"/>
    <use href="#petal" stroke="url(#line)" stroke-width="2.4"/>
    <path fill="#12678e" d="M41 34H43Q44 37 46 37V39Q43 40 43 42H41Q40 40 38 39V37Q40 37 41 34Z"/>
    <path fill="none" stroke="#866509" stroke-width="2.95" d="M30.9 45.6 37.8 51.6V57L31.4 53.5ZM53.1 45.6 46.2 51.6V57L52.6 53.5Z"/>
    <g fill="#8e6a04">{{hud/book}}</g>
    <path d="M12.6 52.4Q13.4 50.3 15.8 50.8L25.4 53.4 29 54 42 60.2 55 54 58.6 53.4 68.2 50.8Q70.6 50.3 71.4 52.4Q53 56.8 42 63Q31 56.8 12.6 52.4Z"/>
  </g>
