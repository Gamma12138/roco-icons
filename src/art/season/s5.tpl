<defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#7834fa"/><stop offset=".34" stop-color="#7131ed"/><stop offset=".58" stop-color="#ca32ab"/><stop offset=".76" stop-color="#ee2462"/><stop offset="1" stop-color="#97140f"/></linearGradient>
    <linearGradient id="edge" x2="0" y2="1"><stop stop-color="#46137d"/><stop offset=".6" stop-color="#8e153e"/><stop offset="1" stop-color="#851d12"/></linearGradient>
    <path id="dragon" d="M23 15.8H35Q37 15.8 38.6 19.6C32.7 22.2 35.5 27.5 42 27.5S51.3 22.2 45.4 19.6Q47 15.8 49 15.8H61C66.6 15.8 66.8 19.4 64 23C59.5 28.6 58.4 30.4 58 35Q58 37 55.5 37H47Q45.4 40.5 42 40.5Q38.6 40.5 37 37H28.5Q26 37 26 35C25.6 30.4 24.5 28.6 20 23C17.2 19.4 17.4 15.8 23 15.8Z"/>
    <path id="gem" d="M30 39H36Q42 46.8 48 39H54Q55.6 39 55 43.8L48 44Q42 49.6 36 44L29 43.8Q28.4 39 30 39ZM38.4 48H45.6Q48 48 47.6 51L46.6 59.6Q46.4 61 45 61H39Q37.6 61 37.4 59.6L36.4 51Q36 48 38.4 48ZM27 58 27.4 53Q27.5 51 29 51H33Q34.6 51 34.7 53L35.7 62ZM57 58 56.6 53Q56.5 51 55 51H51Q49.4 51 49.3 53L48.3 62Z"/>
    <path id="pixel" d="M0 5V0H5V5H10V10H5V15H0V10H-5V5ZM0 5V10H5V5Z" fill-rule="evenodd"/>
  </defs>
  <path fill="url(#sky)" d="M34 0H51V10H71V29H82V43H70V58L42 70 16 58V43H4V29H16V10H34Z"/>
  <g fill="#f4eee1" stroke-linejoin="round">
    <use stroke="url(#edge)" stroke-width="4" href="#dragon"/><use stroke="#961f41" stroke-width="2.6" href="#gem"/>
    <use href="#dragon"/><use href="#gem"/>
    <g stroke="#231729" stroke-opacity=".58" stroke-width="1.5"><use href="#pixel" x="9" y="35"/><use href="#pixel" x="73" y="39"/></g>
    <use href="#pixel" x="9" y="35"/><use href="#pixel" x="73" y="39"/>
    <g transform="translate(0 5)">
      <g fill="#901810">{{hud/book}}</g>
    </g>
    <path d="M13 57 16 55 27 57.8 35.5 60.6 42 67 48.5 60.6 57 57.8L68 55 71 57Q52 62 42 70Q32 62 13 57Z"/>
  </g>
