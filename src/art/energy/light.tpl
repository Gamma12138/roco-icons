<defs>
  <linearGradient id="surface" x2="0" y2="1"><stop stop-color="#fffee1"/><stop offset=".48" stop-color="#fffee1"/><stop offset="1" stop-color="#ffedaf"/></linearGradient>
  <filter id="glow" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="soft"/>
    <feFlood flood-color="#f9d961"/><feComposite in2="soft" operator="in"/>
    <feMerge><feMergeNode/><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<g fill="url(#surface)" filter="url(#glow)" transform="translate(60.5 60.5) scale(1.21)"><path d="M0-42 11-10 43 0 11 10 0 43-11 10-42 0-11-10Z M-31-6Q-25-27-6-31L-10-21Q-19-19-24-8Z M31-6Q25-27 6-31L10-21Q19-19 24-8Z M-29 7Q-26 22-8 28-21 22-23 10Z M29 7Q26 22 8 28 21 22 23 10Z"/></g>
