<defs>
    {{chroma-card}}
    {{chroma-speckles}}
    <clipPath id="bounds"><use href="#base"/></clipPath>
    <linearGradient id="sun" x2="0" y2="1"><stop stop-color="#fff08a"/><stop offset="1" stop-color="#fff4a9"/></linearGradient>
    <linearGradient id="haze" x2="0" y2="1"><stop stop-color="#efe8b8"/><stop offset="1" stop-color="#c2dff3"/></linearGradient>
    <g id="cloud" fill="white">{{art/chroma/s6-particle}}</g>
    <g id="star" fill="#74a6fa">{{art/chroma/s6-sparkle-particle}}</g>
    <path id="puff" fill="white" d="M0 17Q0 4 17 7C22-5 39-2 41 9C51 7 55 27 35 26Q30 26 24 24C15 28 0 27 0 17Z"/>
  </defs>
  <use href="#base" fill="#aedafa"/>
  <g clip-path="url(#bounds)">
    <path fill="#c2dff0" d="M0 105Q61 60 139 105Q211 146 279 84V0H0Z"/>
    <path fill="url(#haze)" d="M0 86Q60 40 142 96Q210 133 279 74V0H0Z"/>
    <defs><path id="light" d="M0 63C22 41 73 43 108 58S155 99 194 94Q246 93 279 59V0H0Z"/></defs>
    <use href="#light" fill="url(#sun)"/>
    <use href="#light" fill="url(#dust)"/>
  </g>
  <use href="#cloud" transform="translate(39 28) scale(.69 .65)"/>
  <use href="#cloud" transform="translate(84 49) scale(1.18 1.11)"/>
  <use href="#cloud" transform="translate(187 26) scale(1.02 .96)"/>
  <use href="#cloud" transform="translate(169 79) scale(.7 .65)"/>
  <use href="#puff" transform="translate(38 94) scale(.97 1.1)"/>
  <use href="#puff" transform="translate(208 110) scale(.83 .91)"/>
  <g transform="scale(.25)">
    <use href="#star" x="104" y="280"/><use href="#star" x="378" y="74"/>
    <use href="#star" x="630" y="115"/><use href="#star" x="945" y="308"/>
    <use href="#star" x="432" y="412"/><use href="#star" x="630" y="495"/>
  </g>
