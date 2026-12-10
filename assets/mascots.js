/* Original flat illustrations: data, databases, code, biotech and health. */
(function () {
  const K = '#111';
  const C = { pink: '#ff2ec4', pinkD: '#c4127e', green: '#2fe85c', blue: '#2d5bff', yellow: '#ffe500', orange: '#ff8a00', sky: '#8fb0ff' };
  const eye = (x, y, r = 4.2) => `<g class="eye"><g class="pupil"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.3}" fill="${K}"/><circle cx="${x + r * .35}" cy="${y - r * .5}" r="${r * .38}" fill="#fff"/></g></g>`;
  const eyes = (y, gap = 10, r) => eye(50 - gap, y, r) + eye(50 + gap, y, r);
  const smile = (y, w = 6) => `<path class="mouth" d="M${50 - w} ${y} Q50 ${y + w * .9} ${50 + w} ${y}" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
  const cheeks = y => `<ellipse cx="30" cy="${y}" rx="5" ry="3" fill="${C.pink}" opacity=".8"/><ellipse cx="70" cy="${y}" rx="5" ry="3" fill="${C.pink}" opacity=".8"/>`;
  const legs = (y = 84) =>
    `<g class="leg leg--l"><path d="M41 ${y} q-2 12 -5 20" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="31" cy="${y + 22}" rx="10" ry="6" fill="${K}"/></g>` +
    `<g class="leg leg--r"><path d="M59 ${y} q2 12 5 20" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="69" cy="${y + 22}" rx="10" ry="6" fill="${K}"/></g>`;

  /* Database cylinder: three stacked discs, like a classic SQL/database icon, with a little smile */
  const db = (c = C.blue, light = C.sky) =>
    `<path d="M16 24 V74 A34 11 0 0 0 84 74 V24 Z" fill="${c}"/>` +
    `<path d="M16 41 A34 11 0 0 0 84 41 M16 58 A34 11 0 0 0 84 58" fill="none" stroke="${light}" stroke-width="3.5"/>` +
    `<ellipse cx="50" cy="24" rx="34" ry="11" fill="${light}"/>` +
    eyes(48, 11) + cheeks(56) + smile(58, 6);

  const bodies = {
    db: () => db(),
    pill: () =>
      `<g transform="rotate(-18 50 50)"><path d="M50 24 H36 a22 22 0 0 0 0 44 H50 Z" fill="${C.orange}"/><path d="M50 24 H64 a22 22 0 0 1 0 44 H50 Z" fill="#fff"/><path d="M50 24 H64 a22 22 0 0 1 0 44 H50" fill="none" stroke="${C.orange}" stroke-width="3"/></g>` +
      eye(56, 42) + eye(70, 37) + smile(56, 5),
    bug: () =>
      `<path d="M16 38 q-8 -10 -2 -18 M84 38 q8 -10 2 -18 M16 64 q-10 4 -8 14 M84 64 q10 4 8 14" stroke="${C.green}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
      `<rect x="14" y="24" width="72" height="54" rx="27" fill="${C.green}"/>` +
      `<circle cx="28" cy="66" r="4" fill="#fff" opacity=".55"/><circle cx="72" cy="32" r="3" fill="#fff" opacity=".55"/>` + eyes(46, 11) + smile(60, 5),
    chart: () =>
      `<rect x="14" y="18" width="72" height="62" rx="12" fill="${C.yellow}"/>` +
      `<rect x="26" y="56" width="9" height="14" rx="2" fill="${C.blue}"/><rect x="39" y="48" width="9" height="22" rx="2" fill="${C.pink}"/><rect x="52" y="42" width="9" height="28" rx="2" fill="${C.green}"/><rect x="65" y="50" width="9" height="20" rx="2" fill="${C.orange}"/>` +
      eyes(33, 10),
    tube: () =>
      `<path d="M38 12 V70 a12 12 0 0 0 24 0 V12 Z" fill="#fff"/><path d="M38 12 V70 a12 12 0 0 0 24 0 V12" fill="none" stroke="${C.blue}" stroke-width="3"/><rect x="33" y="9" width="34" height="6" rx="3" fill="${C.blue}"/>` +
      `<path d="M38 46 V70 a12 12 0 0 0 24 0 V46 Z" fill="${C.pink}"/><circle cx="46" cy="60" r="3" fill="#fff"/><circle cx="54" cy="70" r="2" fill="#fff"/>` +
      eye(45, 30, 3.6) + eye(55, 30, 3.6),
    heart: () =>
      `<path d="M50 84 C20 62 10 46 14 32 C18 18 38 14 50 30 C62 14 82 18 86 32 C90 46 80 62 50 84 Z" fill="${C.pink}"/>` +
      `<path d="M22 56 H36 L41 46 L47 66 L53 42 L58 56 H78" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      eyes(36, 11) + `<path class="mouth" d="M45 72 Q50 76 55 72" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`
  };

  function mascot(type, size) {
    if (size === 'hero') return hero();
    const b = (bodies[type] || bodies.db)();
    if (size === 'walk') return `<svg viewBox="-6 0 112 112" class="mascot mascot--${type}" aria-hidden="true">${legs()}${b}</svg>`;
    return `<svg viewBox="0 0 100 92" class="mascot mascot--${type}" aria-hidden="true">${b}</svg>`;
  }

  /* Hero: blobby health-data SQL database with swirl eyes, noodle arms and big shoes */
  function hero() {
    const B = C.blue, P = C.pink, Y = C.yellow, G = C.green, K = '#111';
    const eye = x => `<g class="eye"><rect x="${x - 17}" y="160" width="34" height="40" rx="17" fill="${K}"/><g class="pupil"><rect x="${x - 2}" y="167" width="10" height="10" rx="3" fill="#fff"/></g></g>`;
    return `<svg viewBox="0 0 400 430" class="mascot mascot--hero" aria-hidden="true">
      <ellipse cx="200" cy="414" rx="120" ry="10" fill="${K}" opacity=".12"/>
      <g class="leg leg--l"><rect x="146" y="320" width="26" height="62" rx="13" fill="${B}"/><path d="M110 408 a30 30 0 0 1 60 -0 Z" fill="${P}"/></g>
      <g class="leg leg--r"><rect x="228" y="320" width="26" height="62" rx="13" fill="${B}"/><path d="M230 408 a30 30 0 0 1 60 -0 Z" fill="${P}"/></g>
      <g class="arm arm--l"><path d="M110 230 L64 284" stroke="${B}" stroke-width="26" stroke-linecap="round"/><circle cx="60" cy="290" r="22" fill="${Y}"/></g>
      <g class="arm arm--r"><path d="M292 206 L338 140" stroke="${B}" stroke-width="26" stroke-linecap="round"/><circle cx="342" cy="132" r="22" fill="${Y}"/></g>
      <g class="hero-db">
        <path d="M100 120 V310 A100 30 0 0 0 300 310 V120 Z" fill="${B}"/>
        <path d="M100 220 A100 30 0 0 0 300 220 V246 A100 30 0 0 1 100 246 Z" fill="${Y}"/>
        <ellipse cx="200" cy="120" rx="100" ry="30" fill="${P}"/>
        <ellipse cx="200" cy="120" rx="58" ry="14" fill="${C.pinkD}"/>
        <rect x="236" y="272" width="44" height="14" rx="3" fill="${G}"/><rect x="251" y="257" width="14" height="44" rx="3" fill="${G}"/>
        <text x="122" y="300" font-family="Bricolage Grotesque, DM Sans, sans-serif" font-weight="800" font-size="40" fill="#fff" letter-spacing="1">SQL</text>
        <path class="mouth" d="M180 206 Q200 222 220 206" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
        ${eye(160)}${eye(240)}
      </g>
    </svg>`;
  }

  /* Minimal flat glyphs (single colour, no outlines) */
  const G = {
    snake: c => `<path d="M8 66 C20 40 34 40 44 58 C54 76 68 76 78 50" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/><ellipse cx="82" cy="44" rx="12" ry="10" fill="${c}"/><circle cx="85" cy="41" r="2.6" fill="#fff"/><path d="M93 46 l7 2 l-5 3 M100 48 l-1 -4" stroke="${c}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    code: c => `<path d="M30 26 L12 50 L30 74 M70 26 L88 50 L70 74" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 20 L42 80" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`,
    dna: c => `<path d="M32 8 C32 34 68 36 68 50 C68 64 32 66 32 92 M68 8 C68 34 32 36 32 50 C32 64 68 66 68 92" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><path d="M38 22 H62 M40 78 H60 M44 50 H56" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
    ecg: c => `<path d="M50 86 C18 64 6 46 12 30 C18 14 40 12 50 28 C60 12 82 14 88 30 C94 46 82 64 50 86 Z" fill="${c}"/><path d="M18 52 H34 L40 40 L48 64 L56 34 L62 52 H82" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    person: c => `<circle cx="50" cy="16" r="12" fill="${c}"/><path d="M50 30 V60 M26 40 H74 L80 54 M26 40 L18 56 M50 60 L32 88 M50 60 L68 88" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`,
    bars: c => `<rect x="12" y="52" width="18" height="36" rx="6" fill="${c}"/><rect x="41" y="30" width="18" height="58" rx="6" fill="${c}"/><rect x="70" y="12" width="18" height="76" rx="6" fill="${c}"/>`,
    pill: c => `<rect x="8" y="34" width="84" height="32" rx="16" fill="${c}" transform="rotate(-35 50 50)"/><path d="M50 32 L50 68" stroke="#fff" stroke-width="5" transform="rotate(-35 50 50)"/>`,
    cross: c => `<path d="M38 10 H62 V38 H90 V62 H62 V90 H38 V62 H10 V38 H38 Z" fill="${c}"/>`,
    molecule: c => `<path d="M26 30 L52 50 L80 28 M52 50 L46 82" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="26" cy="30" r="13" fill="${c}"/><circle cx="80" cy="28" r="11" fill="${c}"/><circle cx="52" cy="50" r="15" fill="${c}"/><circle cx="46" cy="82" r="10" fill="${c}"/>`,
    db: c => `<path d="M18 22 V78 A32 10 0 0 0 82 78 V22 Z" fill="${c}"/><path d="M18 41 A32 10 0 0 0 82 41 M18 60 A32 10 0 0 0 82 60" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="50" cy="22" rx="32" ry="10" fill="${c}"/>`
  };
  const glyph = (name, c = '#111') => `<svg viewBox="0 0 100 100" class="glyph" aria-hidden="true">${G[name](c)}</svg>`;
  const palette = [C.pink, C.green, C.blue, C.yellow, C.orange];
  const bits = Object.keys(G).flatMap(n => palette.map(c => glyph(n, c)));

  window.Mascots = { mascot, glyph, bits, C };
})();
