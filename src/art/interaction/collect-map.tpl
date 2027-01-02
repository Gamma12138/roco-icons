<defs>
    <filter id="shadow" x="0" y="0" width="52" height="52" filterUnits="userSpaceOnUse">
      <feGaussianBlur stdDeviation="1.75"/>
    </filter>
    <g id="hand">
      <g transform="translate(-3.7 -5.25) scale(.66 .66)">{{hud/pinch}}</g>
      <path d="M11 25.9Q13.6 23.1 17.6 24.6Q15 28.6 11 25.9Z"/>
    </g>
  </defs>
  <use href="#hand" transform="translate(0 1)" fill="#000" opacity=".45" filter="url(#shadow)"/>
  <use href="#hand" fill="#f4eee1"/>
