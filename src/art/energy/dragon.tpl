<defs>
  <linearGradient id="surface" x2="0" y2="1"><stop stop-color="#f3fff5"/><stop offset=".48" stop-color="#f3fff5"/><stop offset="1" stop-color="#b8ffe7"/></linearGradient>
  <filter id="glow" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="soft"/>
    <feFlood flood-color="#5ae6cd"/><feComposite in2="soft" operator="in"/>
    <feMerge><feMergeNode/><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<g fill="url(#surface)" filter="url(#glow)" transform="translate(62 55) scale(1.1)"><path d="M-47-40-19-15 0 0 20-16 46-40 33 5 9 39H-9L-33 5Z M-20-22-14-39-2-7Z M20-22 14-39 2-7Z M-42 32-35 15-24 28Z M42 32 35 15 24 28Z M-20 6Q-21 28-6 20Z M20 6Q21 28 6 20Z" fill-rule="evenodd"/></g>
