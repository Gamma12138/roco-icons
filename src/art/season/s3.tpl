<defs>
    <linearGradient id="dream" x2="0" y2="1">
      <stop stop-color="#e187b6"/><stop offset=".39" stop-color="#db83b9"/><stop offset=".64" stop-color="#ecb074"/><stop offset="1" stop-color="#c2d32c"/>
    </linearGradient>
    <linearGradient id="rim" x2="0" y2="1"><stop stop-color="#a25784"/><stop offset=".45" stop-color="#805440"/><stop offset="1" stop-color="#899915"/></linearGradient>
    <path id="bloom" d="M14 51Q15 41 10 36C5 23 16 13 25 13Q31 0 44 0Q57 0 63 13C72 13 83 23 78 36Q73 41 74 51L44 65Z"/>
    <path id="clover" d="M40 19C40 7 51 5 55 14C64 14 66 22 61 27C71 29 70 39 63 41C66 49 57 54 50 48C48 57 38 58 34 51C23 51 21 42 28 36C17 36 17 24 25 21C25 12 34 9 40 19Z"/>
    <linearGradient id="veins" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#814167"/>
      <stop offset=".34" stop-color="#81495c"/>
      <stop offset=".53" stop-color="#855b43"/>
      <stop offset=".76" stop-color="#7b6729"/>
      <stop offset="1" stop-color="#777b14"/>
    </linearGradient>
  </defs>
  <g fill="#f4eee1" stroke-linejoin="round">
    <path stroke="#1c1b2d" stroke-width="5" paint-order="stroke" d="M5 36Q10 40 18 40L13 50Q9 46 3 45Q6 41 5 36ZM83 36Q78 40 70 40L75 50Q79 46 85 45Q82 41 83 36Z"/>
    <use href="#bloom" fill="url(#dream)"/>
    <path fill="#829013" d="M13 43Q15 49 22 50L40 31 64 48Q71 51 75 44V58L44 68 13 58Z"/>
    <use href="#clover" stroke="url(#rim)" stroke-width="5.5"/>
    <use href="#clover"/>
    <path fill="url(#veins)" d="M33 26.5V23.4C33 20.1 38 19.6 38 23.1V26.5C38 30.5 42.7 30.7 46 27.9C48.6 25.7 45.8 23.5 45.8 20.7C45.8 17 50.7 16.6 50.9 20.4L51 22.1H53.8C57.6 22.1 57.5 27.2 54 27.2C50.3 26.8 46.5 27.2 46.5 31.4C46.5 36.9 50.4 36.5 54.3 34.3C58.9 31.8 61.1 36.8 57.1 38.4L55 39.3V42.2C55 45.5 50 45.6 50 42.2C50.7 38.1 48.6 35.1 44.4 35.1C40.4 35.1 40.3 40.2 42.3 44.3C43.9 48.3 38.7 49.1 38.1 45.4L37.6 43.6H34.5C31 43.6 31 38.5 34.6 38.5C38.2 38.9 40 38.3 40.8 34.4C41.8 30 37 29.4 32.7 30.9C28.8 32.3 27.4 27.5 30.9 26.8Z"/>
    <g transform="translate(2 2)">
      <g fill="#819010">{{hud/book}}</g>
    </g>
    <path d="M15 54 17 52Q31 55 40.4 62Q46.6 55 49 47L50.6 46Q52 51 51.2 58Q60 54 71 52L73 54Q55 58 46 66Q44 67 41.5 65Q31 58 15 54Z"/>
  </g>
