<defs>
    {{flower}}
    {{flower-outline}}
    <linearGradient id="petals" gradientUnits="userSpaceOnUse" x1="48" y1="33" x2="50" y2="68">
      <stop stop-color="#6abdd7"/><stop offset=".44" stop-color="#8198d1"/><stop offset=".96" stop-color="#8127bf"/>
    </linearGradient>
    <radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="55" cy="46" r="15">
      <stop stop-color="#63d5d5"/><stop offset="1" stop-color="#69d7cf" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bud" x2=".25" y2="1">
      <stop stop-color="#9c228b"/><stop offset=".4" stop-color="#bb49dc"/><stop offset="1" stop-color="#a351db"/>
    </linearGradient>
    <path id="sprout" d="M31.5 40Q33.5 38 39 35L41.5 31.5C39 26 44 21 48.6 21Q53 21 54 26Q58 26 57 33L64.1 38.3L48 50Z"/>
    <path id="stem" d="M40 66H49V71H40Z"/>
    <g id="silhouette"><use href="#flower-outline"/><use href="#sprout"/><use href="#stem"/></g>
    <path id="front" d="M28 46.8Q32 52.7 37.8 56.1Q43 49.2 54.5 49.6Q64.8 41.5 65.5 36.9Q69 41.8 68.6 51.4L60 60L37 62Z"/>
    <g id="cup"><use href="#flower-outline"/><use href="#flower-petals"/><use href="#stem"/></g>
  </defs>
  <use href="#flower-shadow" opacity=".92"/>
  <use href="#silhouette" fill="#fff4e7" stroke="#fff4e7" stroke-width="3.65" stroke-linejoin="round"/>
  <use href="#cup" fill="url(#petals)"/>
  <path fill="#fff4e7" d="M31.2 39.5L42 32L58 33L65.5 36.9Q60 48 48 51L34 46Z"/>
  <use href="#flower-bud" fill="url(#bud)" transform="translate(0 11.9) scale(1 .806)"/>
  <path fill="#b64ed7" d="M56.5 36.5Q59.3 37.5 61.4 40.2Q58 39.4 56.5 36.5Z"/>
  <path fill="none" stroke="#fff4e7" stroke-width="1.2" stroke-linecap="round" d="M47.9 34.1C44 40 50.5 44 50.35 49.7"/>
  <use href="#front" fill="url(#petals)"/>
  <use href="#front" fill="url(#glow)"/>
  <g fill="none" stroke="#fff4e7" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
    <path d="M27.6 62.8Q24.2 56 28 46.8Q32 52.7 37.8 56.1Q43 49.2 54.5 49.6"/>
    <path d="M47.4 60.1C50 52 63.8 45.2 65.5 36.9Q73 48.6 60.5 57.2Q68.3 51 78.7 46.2"/>
    <path d="M31.2 38.8Q32.8 47.5 37.8 56.1"/>
  </g>
  <path fill="#97125f" d="M46.9 33.7C45.9 30.7 50.2 27.7 49.3 26.05C48.5 24.65 46.4 25 46.8 27.1C47.6 30.6 43.2 30.3 43.9 26.3C44.6 22.4 50.2 21.6 51.8 24.9C53.5 28.3 47.1 29.6 48 33.7Z"/>
  <path fill="#981069" d="M48.6 33Q51 31.2 52.1 29.4C53.4 27.1 55 28.2 55.3 30.6Q52.5 30.5 48.6 33Z"/>
