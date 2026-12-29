<defs>
  <linearGradient id="surface" x2="0" y2="1"><stop stop-color="#e4f9ff"/><stop offset=".48" stop-color="#e4f9ff"/><stop offset="1" stop-color="#c9ebfb"/></linearGradient>
  <filter id="glow" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="soft"/>
    <feFlood flood-color="#a4d5fe"/><feComposite in2="soft" operator="in"/>
    <feMerge><feMergeNode/><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<g fill="url(#surface)" filter="url(#glow)" transform="translate(57 57) scale(1.14)"><path d="M40 0A40 40 0 1 1-40 0 40 40 0 1 1 40 0Z M0-26 7-10 27-8 14 5 17 24 0 15-16 24-13 5-27-8-8-10Z" fill-rule="evenodd"/></g>
