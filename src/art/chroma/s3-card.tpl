<defs>
    {{chroma-card}}
    {{chroma-speckles}}
    <g id="clover">{{art/chroma/s3-particle}}</g>
    <linearGradient id="pink" x2=".32" y2="1"><stop stop-color="#edbbbd"/><stop offset="1" stop-color="#ffc6d5"/></linearGradient>
    <clipPath id="bounds"><use href="#base"/></clipPath>
    <path id="seam" d="M0 77C47 47 97 32 139 77C177 118 222 117 279 82"/>
    <linearGradient id="lemon" x2=".17" y2="1"><stop stop-color="#ffff8c"/><stop offset=".84" stop-color="#faf78c"/><stop offset="1" stop-color="#ffe6ab"/></linearGradient>
  </defs>
  <use href="#base" fill="url(#pink)"/>
  <use href="#wave" fill="url(#lemon)"/>
  <g clip-path="url(#bounds)" fill="none" stroke="#ffe4bb">
    <use href="#seam" stroke-width="16" opacity=".26"/>
    <use href="#seam" stroke-width="9" opacity=".4"/>
    <use href="#seam" stroke-width="4" opacity=".55"/>
  </g>
  <use href="#base" fill="url(#dust)" opacity=".73"/>
  <use href="#base" fill="url(#mist)" opacity=".68"/>
  <g fill="#fffbe1">
    <use href="#clover" transform="translate(56.8 37) rotate(-21) scale(.45) translate(-32 -32)"/>
    <use href="#clover" transform="translate(62.8 105.5) rotate(-16) scale(.62) translate(-32 -32)"/>
    <use href="#clover" transform="translate(117.8 67) rotate(-12) scale(1.06) translate(-32 -32)"/>
    <use href="#clover" transform="translate(182.7 94.8) rotate(6) scale(.51) translate(-32 -32)"/>
    <use href="#clover" transform="translate(222.3 43) rotate(18) scale(.63) translate(-32 -32)"/>
    <use href="#clover" transform="translate(227.4 121) rotate(-33) scale(.38) translate(-32 -32)"/>
  </g>
