<defs>
    <filter id="shadow" filterUnits="userSpaceOnUse" x="0" y="0" width="52" height="52">
      <feGaussianBlur stdDeviation="2"/>
    </filter>
    <g id="plant">{{hud/sprout}}</g>
  </defs>
  <use href="#plant" fill="#000" opacity=".38" filter="url(#shadow)"/>
  <use href="#plant" fill="currentColor"/>
