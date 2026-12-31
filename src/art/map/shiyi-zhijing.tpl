<g transform="translate(.35 .5) scale(.97 .98)">
  <defs>
      <linearGradient id="roof" x2=".25" y2="1"><stop stop-color="#ac99ff"/><stop offset=".56" stop-color="#8477fa"/><stop offset="1" stop-color="#5449cb"/></linearGradient>
      <linearGradient id="arch" x2=".9" y2=".5"><stop stop-color="#66d6ed"/><stop offset=".45" stop-color="#627fe6"/><stop offset="1" stop-color="#93b9ff"/></linearGradient>
      <linearGradient id="cloud" x2=".6" y2="1"><stop stop-color="#ffd6e6"/><stop offset="1" stop-color="#d8cff9"/></linearGradient>
      <path id="gate" d="M14 14L12 4Q18 7 23 7L28 4L33 7Q41 7 45 4L49 8L45 14L42 14L39 43L11 45Z"/>
      <path id="base" d="M8 46Q9 39 16 40Q27 31 38 41C47 41 47 53 37 52Q27 56 19 52Q7 54 8 46Z"/>
      <path id="mist" d="M0 5Q0 2 3 2Q7-3 11 2C17 3 15 10 9 9C3 11 0 8 0 5Z"/>
      <path id="star" d="M4 44L7 42L8 38L12 40L15 40L14 45L15 48L10 48L8 50L7 46Z"/>
      <g id="silhouette"><use href="#gate"/><use href="#base"/><use href="#mist" transform="translate(6 12) scale(.73)"/><use href="#mist" x="36" y="18"/><use href="#star"/></g>
    </defs>
    <g stroke-linejoin="round">
      <use href="#silhouette" stroke="#282628" stroke-width="7" x="1.5" y="3"/>
      <use href="#silhouette" stroke="#fffae9" stroke-width="6.5"/>
      <use href="#gate" fill="url(#arch)" stroke="#262037" stroke-width="1.2"/>
      <path fill="#35489e" d="M13 42L17 16Q22 14 27 17L41 15L40 19L37 18L19 21L16 42Z"/>
      <path fill="#fda1be" d="M15 42L19 20Q20 17 27 20Q34 18 37 19L39 16L42 16L36 24L35 43Z"/>
      <path fill="#d87598" d="M18 41L21 24L20 22L36 23L38 20L36 26L35 39Z"/>
      <path fill="#938db9" d="M22 40L25 25H36L35 39Z"/>
      <path fill="url(#roof)" stroke="#2e2349" stroke-width="1.1" d="M12 4Q18 7 24 7L28 4L33 7Q41 7 45 4L49 8L45 14Q36 12 27 15Q21 10 13 14Z"/>
      <path fill="#5649bf" d="M42 6L45 5L48 8L45 13L39 12Z"/>
      <path fill="#ffcb27" d="M24 8L28 4L32 8L28 11ZM29 35L31 33L30 30L33 31L35 30L35 36Z"/>
      <use href="#base" fill="#fff" stroke="#362630" stroke-width="1.1"/>
      <path fill="url(#cloud)" d="M19 49Q17 42 23 42C25 38 34 39 35 45Q42 42 42 49Q39 51 35 50Q25 53 19 49Z"/>
      <use href="#mist" transform="translate(6 12) scale(.73)" fill="white" stroke="#302733" stroke-width="1.6"/>
      <use href="#mist" x="36" y="18" fill="white" stroke="#302733" stroke-width="1.1"/>
      <use href="#star" fill="#ffca14" stroke="#362630" stroke-width="1.1"/>
    </g>
</g>
