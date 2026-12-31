<defs>
    {{flower}}
    {{flower-outline}}
    <path id="cap" d="M31.5 40Q30.4 36.6 37.45 32.5 43.95 29.1 41.8 25.85L47.4 24.75 56.65 24.5Q54.1 29.5 58 32.35L64.1 38.3L48 50Z"/>
    <g id="base"><use href="#flower-outline"/><use href="#cap"/></g>
    <path id="flag" d="M60.6 32.75Q65.7 29 65.85 24.4L67.5 4Q67.65.95 70.35 1.35L94.35 4.65Q96.55 4.95 95.75 8.1L91.75 32.4 69.65 30.45Q66.25 30.1 60.6 32.75Z"/>
    <g id="silhouette"><use href="#base"/><use href="#flag"/></g>
  </defs>
  <use href="#flower-shadow" opacity=".92"/>
  <use href="#base" fill="#f5eee1" stroke="#f5eee1" stroke-width="3.65" stroke-linejoin="round"/>
  <g fill="{{bud}}"><use href="#flower-bud"/><use href="#flower-tip"/></g>
  <use href="#flower-petals" fill="{{petals}}"/>
  <use href="#flag" fill="#fff8e3"/>
  <path fill="{{bud}}" d="M66.6 27.95 69.2 5.65Q69.5 3.9 71.5 4.15L93.65 7.05 89.8 29.9Z"/>
  <g fill="#f5eee3" transform="translate(80.15 16.75) rotate(7) scale(.47) translate(-28 -28)">
    {{symbol}}
  </g>
