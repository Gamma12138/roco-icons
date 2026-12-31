<defs>
    {{flower}}
    {{flower-outline}}
    <linearGradient id="petals" x2=".06" y2="1">
      <stop stop-color="#63bdd2"/><stop offset=".45" stop-color="#829dd2"/><stop offset=".92" stop-color="#8127bf"/>
    </linearGradient>
    <radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="55" cy="46" r="15">
      <stop stop-color="#63d5d5"/><stop offset="1" stop-color="#69d7cf" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bud" x2=".25" y2="1">
      <stop stop-color="#8e1d74"/><stop offset=".57" stop-color="#c044dd"/><stop offset="1" stop-color="#a351db"/>
    </linearGradient>
    <path id="sprout" d="M31.5 40Q33 37.5 38 35L41.5 32C39 27 45 20 49 21Q53.5 21 53.5 26Q58.5 26 56.5 33L64.1 38.3L48 50Z"/>
    <path id="stem" d="M40 66H49V71H40Z"/>
    <g id="silhouette"><use href="#flower-outline"/><use href="#sprout"/><use href="#stem"/></g>
  </defs>
  <use href="#flower-shadow" opacity=".92"/>
  <use href="#silhouette" fill="#fff4e7" stroke="#fff4e7" stroke-width="3.65" stroke-linejoin="round"/>
  <use href="#stem" fill="#8127bf"/>
  <use href="#flower-bud" fill="url(#bud)" transform="translate(0 10.5) scale(1 .808)"/>
  <path fill="#b64ed7" d="M56 34.3Q60 36.5 61 39.2Q58 38.1 56 34.3Z"/>
  <use href="#flower-petals" fill="url(#petals)"/>
  <use href="#flower-petals" fill="url(#glow)"/>
  <path fill="#9c146b" d="M47 32.6C46.1 30.4 49.5 27.4 49 26C48.4 24.4 46.2 24.8 46.7 27C47.5 30.9 42.9 29.8 43.9 26C44.6 22.5 50.1 21.4 51.7 24.8C53.5 28.1 47.4 29.4 47.9 32.6Z"/>
  <path fill="#981069" d="M48.5 32.1Q51.4 30.1 52.1 28.7Q53.6 26.2 55.3 29.4Q52 29.3 48.5 32.1Z"/>
