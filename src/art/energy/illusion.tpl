<defs>
  <linearGradient id="surface" x2="0" y2="1"><stop stop-color="#eaffff"/><stop offset=".48" stop-color="#eaffff"/><stop offset="1" stop-color="#b7fffc"/></linearGradient>
  <filter id="glow" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="soft"/>
    <feFlood flood-color="#9fc1ff"/><feComposite in2="soft" operator="in"/>
    <feMerge><feMergeNode/><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<g fill="url(#surface)" filter="url(#glow)" transform="translate(54 55.5) scale(1.08)"><path d="M36 12C22 34-9 31-15 8-24-27 28-29 19-1 16 12-1 8 2 0 6-6-4-8-5 1-6 16 19 24 24 3 34-29-23-39-21 3-20 36 22 40 36 12Z M36 12A40 40 0 1 1 38 7Z" fill-rule="evenodd"/></g>
