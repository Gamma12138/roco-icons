<defs>
    <g id="shirt">{{hud/shirt}}</g>
    <filter id="halo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.3"/></filter>
    <radialGradient id="fabric" cx=".51" cy=".72" r=".75">
      <stop stop-color="#ffd298" stop-opacity=".56"/>
      <stop offset=".7" stop-color="#ffd378" stop-opacity=".66"/>
      <stop offset="1" stop-color="#ffcf6d" stop-opacity=".74"/>
    </radialGradient>
    <path id="back" d="M8.8 33.7L31.6 13.7Q42 30.3 64.4 14.7L70.9 20Q58 19.4 46.4 33.4L44.2 29.7L40.1 37.6L31.8 37.4L37 43.1L29.9 53.1Q23.5 60.8 36 67.9L45.4 71V79.8Q28 79.6 18.5 75.9Q20.4 45 28.6 18.6L19.2 44.6ZM33.3 12.4Q38.4 6.6 62.7 13.2Q45.5 29.2 33.3 12.4ZM38 10.5Q45 18.1 56.8 12.6Z" fill-rule="evenodd"/>
  </defs>
  <g opacity=".63">
    <use href="#back" fill="none" stroke="#ffd43d" stroke-width="4" stroke-linejoin="round" opacity=".46" filter="url(#halo)"/>
    <use href="#back" fill="url(#fabric)" stroke="#fff" stroke-width=".85" stroke-linejoin="round"/>
  </g>
  <g transform="translate(22 13.4)">
    <use href="#shirt" fill="none" stroke="#ffd43d" stroke-width="5" opacity=".32" filter="url(#halo)" stroke-linejoin="round"/>
    <use href="#shirt" fill="url(#fabric)" stroke="#fff" stroke-width=".9" stroke-linejoin="round"/>
  </g>
