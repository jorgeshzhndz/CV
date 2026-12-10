/* Original sticker mascots: data, databases, biotech and health. */
(function () {
  const K = '#111';
  const eye = (x, y, rx, ry) =>
    `<g class="eye"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${K}" stroke-width="3"/>` +
    `<g class="pupil"><ellipse cx="${x}" cy="${y + 1}" rx="${rx * .62}" ry="${ry * .62}" fill="${K}"/>` +
    `<ellipse cx="${x}" cy="${y + 1}" rx="${rx * .36}" ry="${ry * .36}" fill="#fff"/>` +
    `<ellipse cx="${x}" cy="${y + 1}" rx="${rx * .2}" ry="${ry * .2}" fill="${K}"/>` +
    `<circle cx="${x + rx * .3}" cy="${y - ry * .35}" r="${rx * .14}" fill="#fff"/></g></g>`;
  const eyes = (y, gap = 11, rx = 8, ry = 11) => eye(50 - gap, y, rx, ry) + eye(50 + gap, y, rx, ry);
  const mouth = (y, w = 8) => `<path class="mouth" d="M${50 - w} ${y} Q50 ${y + w} ${50 + w} ${y}" fill="#ff5a7a" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
  const legs = (y = 84) =>
    `<g class="leg leg--l"><path d="M41 ${y} q-2 12 -5 20" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="31" cy="${y + 22}" rx="11" ry="6.5" fill="${K}"/><ellipse cx="27" cy="${y + 20}" rx="3" ry="1.6" fill="#fff" opacity=".7"/></g>` +
    `<g class="leg leg--r"><path d="M59 ${y} q2 12 5 20" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="69" cy="${y + 22}" rx="11" ry="6.5" fill="${K}"/><ellipse cx="65" cy="${y + 20}" rx="3" ry="1.6" fill="#fff" opacity=".7"/></g>`;
  const arms = (y = 56, l = 16, r = 84) =>
    `<g class="arm arm--l"><path d="M${l} ${y} q-10 2 -12 12" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${l - 12}" cy="${y + 14}" r="5" fill="#fff" stroke="${K}" stroke-width="3"/></g>` +
    `<g class="arm arm--r"><path d="M${r} ${y} q10 -4 12 -14" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${r + 12}" cy="${y - 16}" r="5" fill="#fff" stroke="${K}" stroke-width="3"/></g>`;
  const S = `stroke="${K}" stroke-width="3.5" stroke-linejoin="round"`;

  const bodies = {
    db: (c = '#ffd400') =>
      `<path d="M18 28 V72 A32 10 0 0 0 82 72 V28" fill="${c}" ${S}/>` +
      `<path d="M18 50 A32 10 0 0 0 82 50" fill="none" ${S}/>` +
      `<ellipse cx="50" cy="28" rx="32" ry="10" fill="${c}" ${S}/>` +
      `<ellipse cx="50" cy="28" rx="20" ry="5" fill="#fff" opacity=".45"/>` + eyes(44, 11, 8, 10) + mouth(63),
    pill: () =>
      `<g transform="rotate(-18 50 50)"><path d="M50 22 H34 a24 24 0 0 0 0 48 H50 Z" fill="#ff3b3b" ${S}/>` +
      `<path d="M50 22 H66 a24 24 0 0 1 0 48 H50 Z" fill="#fff" ${S}/>` +
      `<path d="M24 34 q4 -6 10 -7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>` +
      eye(54, 40, 7, 10) + eye(70, 35, 7, 10) + mouth(58, 6),
    bug: (c = '#ff4fb8') =>
      `<path d="M14 40 q-8 -10 -2 -18 M86 40 q8 -10 2 -18 M14 62 q-10 4 -8 14 M86 62 q10 4 8 14" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<rect x="14" y="24" width="72" height="54" rx="27" fill="${c}" ${S}/>` +
      `<circle cx="28" cy="64" r="4" fill="#fff" opacity=".6"/><circle cx="74" cy="66" r="3" fill="#fff" opacity=".6"/><circle cx="70" cy="32" r="2.5" fill="#fff" opacity=".6"/>` +
      eyes(46, 12, 9, 12) + mouth(66, 6),
    chart: (c = '#3b6bff') =>
      `<rect x="14" y="18" width="72" height="62" rx="10" fill="${c}" ${S}/>` +
      `<rect x="22" y="44" width="56" height="28" rx="4" fill="#fff" ${S}/>` +
      `<rect x="28" y="60" width="8" height="10" fill="#ff8a00"/><rect x="40" y="54" width="8" height="16" fill="#ffd400"/><rect x="52" y="49" width="8" height="21" fill="#2bd94a"/><rect x="64" y="52" width="8" height="18" fill="#ff4fb8"/>` +
      eyes(31, 11, 7, 9),
    tube: (c = '#5bf3ff') =>
      `<path d="M34 12 H66 M38 12 V70 a12 12 0 0 0 24 0 V12" fill="#fff" ${S}/>` +
      `<path d="M38 46 V70 a12 12 0 0 0 24 0 V46 Z" fill="${c}" ${S}/>` +
      `<circle cx="46" cy="60" r="3" fill="#fff"/><circle cx="54" cy="70" r="2" fill="#fff"/><circle cx="50" cy="52" r="1.6" fill="#fff"/>` +
      eye(44, 30, 6, 9) + eye(56, 30, 6, 9) + mouth(42, 4),
    heart: (c = '#ff3b5c') =>
      `<path d="M50 84 C20 62 10 46 14 32 C18 18 38 14 50 30 C62 14 82 18 86 32 C90 46 80 62 50 84 Z" fill="${c}" ${S}/>` +
      `<path d="M22 54 H36 L41 44 L47 64 L53 40 L58 54 H78" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      eyes(34, 12, 8, 10) + `<path class="mouth" d="M44 72 Q50 77 56 72" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`
  };

  /* size: "icon" (body only), "walk" (with legs/arms), "hero" (big duotone silhouette) */
  function mascot(type, size) {
    const b = bodies[type] ? bodies[type]() : bodies.db();
    if (size === 'hero') return hero();
    if (size === 'walk')
      return `<svg viewBox="-6 0 112 112" class="mascot mascot--${type}" aria-hidden="true">${arms()}${legs()}${b}</svg>`;
    return `<svg viewBox="0 0 100 92" class="mascot mascot--${type}" aria-hidden="true">${b}</svg>`;
  }

  /* Hero: blobby duotone database character with ringed eyes and big shoes */
  function hero() {
    const A = 'var(--duo-a)', B = 'var(--duo-b)';
    const ring = (x, y, rx, ry, rot) =>
      `<g class="eye" transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${A}"/>` +
      `<g class="pupil"><ellipse cx="${x}" cy="${y + 4}" rx="${rx * .72}" ry="${ry * .74}" fill="${B}"/><ellipse cx="${x}" cy="${y + 6}" rx="${rx * .5}" ry="${ry * .52}" fill="${A}"/><ellipse cx="${x}" cy="${y + 8}" rx="${rx * .28}" ry="${ry * .3}" fill="${B}"/></g></g>`;
    return `<svg viewBox="0 0 400 420" class="mascot mascot--hero" aria-hidden="true">
      <g fill="${B}">
        <g class="arm arm--l"><path d="M96 200 C60 196 40 170 30 140 C26 128 40 122 46 134 C56 156 72 170 100 172 Z"/><circle cx="34" cy="126" r="16"/><ellipse cx="18" cy="114" rx="10" ry="16" transform="rotate(-30 18 114)"/><ellipse cx="38" cy="104" rx="9" ry="15"/></g>
        <g class="arm arm--r"><path d="M304 210 C340 214 360 236 368 268 C372 282 356 286 352 272 C344 250 330 240 302 238 Z"/><circle cx="364" cy="282" r="16"/><ellipse cx="384" cy="292" rx="10" ry="16" transform="rotate(-40 384 292)"/><ellipse cx="362" cy="304" rx="9" ry="15"/></g>
        <g class="leg leg--l"><path d="M160 320 C156 344 150 360 140 372 L164 376 C172 360 178 342 182 322 Z"/><path d="M84 392 C84 366 120 358 150 362 C176 366 186 380 182 396 C178 410 92 414 84 392 Z"/></g>
        <g class="leg leg--r"><path d="M224 322 C228 342 234 360 244 372 L266 368 C256 354 250 340 246 320 Z"/><path d="M232 384 C238 362 274 356 304 362 C330 368 334 386 326 398 C316 412 226 408 232 384 Z"/></g>
        <path d="M96 118 C96 84 148 66 200 66 C252 66 304 84 304 118 L304 276 C304 312 252 330 200 330 C148 330 96 312 96 276 Z"/>
      </g>
      <path d="M100 164 C120 182 280 182 300 164 M100 224 C120 242 280 242 300 224" stroke="${A}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>
      <ellipse cx="200" cy="114" rx="76" ry="18" fill="${A}" opacity=".35"/>
      ${ring(162, 150, 40, 56, -14)}${ring(244, 146, 40, 56, 10)}
      <path class="mouth" d="M168 262 C186 286 220 286 236 262 C222 270 184 270 168 262 Z" fill="${A}"/>
    </svg>`;
  }

  /* Tiny confetti stickers for click bursts */
  const bits = [
    `<svg viewBox="0 0 24 24"><text x="12" y="18" text-anchor="middle" font-family="JetBrains Mono,monospace" font-weight="700" font-size="18" fill="#111">1</text></svg>`,
    `<svg viewBox="0 0 24 24"><text x="12" y="18" text-anchor="middle" font-family="JetBrains Mono,monospace" font-weight="700" font-size="18" fill="#111">0</text></svg>`,
    `<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="8" rx="4" fill="#ff3b3b" stroke="#111" stroke-width="2"/><rect x="12" y="8" width="9" height="8" rx="4" fill="#fff" stroke="#111" stroke-width="2"/></svg>`,
    `<svg viewBox="0 0 24 24"><path d="M12 2 L14.5 9 L22 9.5 L16 14 L18 21.5 L12 17 L6 21.5 L8 14 L2 9.5 L9.5 9 Z" fill="#ffd400" stroke="#111" stroke-width="2" stroke-linejoin="round"/></svg>`,
    `<svg viewBox="0 0 24 24"><path d="M7 2 C17 8 7 16 17 22 M17 2 C7 8 17 16 7 22 M9 6 H15 M9 12 H15 M9 18 H15" stroke="#111" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    `<svg viewBox="0 0 24 24"><path d="M9 3 H15 V9 H21 V15 H15 V21 H9 V15 H3 V9 H9 Z" fill="#2bd94a" stroke="#111" stroke-width="2" stroke-linejoin="round"/></svg>`,
    `<svg viewBox="0 0 24 24"><rect x="3" y="11" width="4" height="10" fill="#3b6bff" stroke="#111" stroke-width="2"/><rect x="10" y="6" width="4" height="15" fill="#ff4fb8" stroke="#111" stroke-width="2"/><rect x="17" y="2" width="4" height="19" fill="#ffd400" stroke="#111" stroke-width="2"/></svg>`
  ];

  window.Mascots = { mascot, bits };
})();
