<defs>
  <linearGradient id="surface" x2="0" y2="1"><stop stop-color="#fff1d8"/><stop offset=".48" stop-color="#fff1d8"/><stop offset="1" stop-color="#ffcfad"/></linearGradient>
  <filter id="glow" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="soft"/>
    <feFlood flood-color="#ff9078"/><feComposite in2="soft" operator="in"/>
    <feMerge><feMergeNode/><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<g fill="url(#surface)" filter="url(#glow)" transform="translate(50.5 57.5) scale(1.01)"><path d="M6 41Q-44 43-34 9L-29-5Q-30 5-25 6C-29-19-10-35 10-41 2-9 27-14 27 4Q28 17 15 19C6 4-18 29 6 41Z M12 37C8 20 34 32 31 3Q45 35 12 37Z"/></g>
