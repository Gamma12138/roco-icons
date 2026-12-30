<defs>
    {{chroma-card}}
    <pattern id="check" width="45" height="45" patternUnits="userSpaceOnUse" x="13" y="3">
      <path d="M22.5 0L45 22.5L22.5 45L0 22.5Z" fill="#ffb899" opacity=".034"/>
    </pattern>
    <linearGradient id="silver" x1=".12" y1=".12" x2=".82" y2=".82">
      <stop stop-color="#afbabd"/><stop offset=".27" stop-color="#b4bec1"/>
      <stop offset=".53" stop-color="#d3d2cf"/><stop offset=".77" stop-color="#bdc5c6"/><stop offset="1" stop-color="#aeb9bd"/>
    </linearGradient>
    <g id="heart" fill="url(#silver)">{{art/chroma/s2-heart-particle}}</g>
    <linearGradient id="shine" href="#silver" x1="0" x2="1" y1=".5" y2=".5"/>
    <g id="diamond" fill="url(#shine)">{{art/chroma/s2-diamond-particle}}</g>
  </defs>
  <use href="#base" fill="#320808"/>
  <use href="#wave" fill="#ad3322"/>
  <use href="#base" fill="url(#check)" opacity=".68"/>
  <use href="#heart" transform="translate(53.7 31.4) scale(.51 .52) translate(-32 -30)"/>
  <use href="#heart" transform="translate(230.6 122) scale(.5 .51) translate(-32 -30)"/>
  <use href="#diamond" transform="translate(58.2 109.5) scale(.61) translate(-32 -32)"/>
  <use href="#diamond" transform="translate(229.8 36.4) scale(.5) translate(-32 -32)"/>
  <g fill="url(#silver)" transform="translate(74.5 33) scale(1.075 1)">{{art/chroma/s2-particle}}</g>
  <g fill="url(#silver)" transform="translate(158.5 61) scale(.77)">{{art/chroma/s2-spade-particle}}</g>
