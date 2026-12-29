<defs>
  <linearGradient id="surface" x2="0" y2="1"><stop stop-color="#d9fcff"/><stop offset=".48" stop-color="#d9fcff"/><stop offset="1" stop-color="#b2ceff"/></linearGradient>
  <filter id="glow" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="soft"/>
    <feFlood flood-color="#9fbfff"/><feComposite in2="soft" operator="in"/>
    <feMerge><feMergeNode/><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<g fill="url(#surface)" filter="url(#glow)" transform="translate(48 56.5) scale(1.04 1.08)"><path d="M0-44C-87 50 54 75 29-6Q17-29 0-44ZM-7 33Q17 24 21 1 33 33-7 33Z" fill-rule="evenodd"/></g>
