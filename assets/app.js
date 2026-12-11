(function () {
  const { mascot, glyph, bits, C } = window.Mascots;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  /* iOS 'Reduce Motion': keep the gentle animations (they are the site's character) and only drop the bursts and pointer trail */
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, reduce = false;
  const fmt = (v, d = 1) => v.toFixed(d).replace(/\.0+$/, '');

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Mascots ---------- */
  $$('[data-mascot]').forEach(el => { el.innerHTML = mascot(el.dataset.mascot, el.dataset.size); });
  $$('[data-glyph]').forEach(el => { el.innerHTML = glyph(el.dataset.glyph, el.dataset.color === 'grey' ? '#a3a29c' : el.dataset.color === 'ink' ? '#111' : C[el.dataset.color]); });
  const mg = ['snake', 'dna', 'code', 'ecg', 'bars', 'pill', 'db', 'molecule', 'cross', 'person'], mc = ['pink', 'green', 'yellow', 'orange', 'blue'];
  $$('.marquee .mg').forEach((el, i) => { el.innerHTML = glyph(mg[i % mg.length], C[mc[i % mc.length]]); });

  // Eyes follow the pointer
  let raf = 0, px = innerWidth / 2, py = innerHeight / 2;
  addEventListener('pointermove', e => {
    px = e.clientX; py = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      $$('.pupil').forEach(p => {
        const r = p.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 300);
        p.style.transform = `translate(${(dx / d) * m * 2.2}px, ${(dy / d) * m * 2.2}px)`;
      });
    });
  }, { passive: true });

  /* Name letters light up in theme colours under the cursor */
  (() => {
    const cols = [C.pink, C.blue, C.green, C.orange, C.pinkD];
    $$('.hero h1 span').forEach(sp => { sp.innerHTML = [...sp.textContent].map(ch => ch === ' ' ? ' ' : `<span class="ltr">${ch}</span>`).join(''); });
    let k = 0;
    $$('.hero h1 .ltr').forEach(l => l.addEventListener('pointerenter', () => {
      l.style.color = cols[k++ % cols.length]; l.classList.add('on');
      clearTimeout(l._t); l._t = setTimeout(() => { l.style.color = ''; l.classList.remove('on'); }, 1400);
    }));
    /* Colour wave: on load, on tap, and every few seconds on touch screens */
    const h1 = $('.hero h1'), ls = $$('.hero h1 .ltr');
    const wave = () => { if (reduce) return; ls.forEach((l, j) => setTimeout(() => {
      l.style.color = cols[j % cols.length]; clearTimeout(l._t); l._t = setTimeout(() => { l.style.color = ''; }, 700);
    }, j * 55)); };
    setTimeout(wave, 700); h1.addEventListener('click', wave);
    if (matchMedia('(pointer: coarse)').matches) setInterval(() => { if (scrollY < innerHeight) wave(); }, 7000);
  })();

  /* Code-style typing: the punchline and the section kickers write themselves like a Python console */
  (() => {
    const type = (el, speed, keep) => {
      if (reduce || el._typed) return; el._typed = true;
      const full = el.textContent; el.style.minHeight = el.offsetHeight + 'px'; el.textContent = ''; el.classList.add('is-typing');
      let n = 0; const t = setInterval(() => { el.textContent = full.slice(0, ++n); if (n >= full.length) { clearInterval(t); el.style.minHeight = '';
        if (!keep) setTimeout(() => el.classList.remove('is-typing'), 1600); } }, speed);
    };
    const punch = $('.hero__punch .type');
    if (punch) setTimeout(() => type(punch, 42, true), 900);
    const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); type(e.target, 34); } }), { threshold: 1 });
    if (io) $$('.kicker').forEach(k => io.observe(k));
  })();

  /* Hacker-style decode: headings resolve from random code characters */
  (() => {
    if (reduce) return;
    const glyphs = '01<>/{}[]#$_=+*;:%&ABCDEF';
    const decode = el => {
      if (el._dec) return; el._dec = true;
      const full = el._full || (el._full = el.textContent), n = full.length; let f = 0; el.classList.add('scramble');
      const tick = () => {
        f++;
        el.textContent = [...full].map((c, i) => c === ' ' || i < f * 1.2 - 6 ? c : glyphs[(Math.random() * glyphs.length) | 0]).join('');
        if (f * 1.2 - 6 < n) setTimeout(tick, 28); else { el.textContent = full; el.classList.remove('scramble'); }
      };
      tick();
    };
    setTimeout(() => { $$('.hero .chip, .role b, .roles__kicker').forEach(decodeText); }, 500);
    function decodeText(el) {
      if (el.children.length) { [...el.childNodes].filter(t => t.nodeType === 3 && t.textContent.trim()).forEach(t => { const sp = document.createElement('span'); sp.textContent = t.textContent; t.replaceWith(sp); decode(sp); }); }
      else decode(el);
    }
    const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); decodeText(e.target); } }), { threshold: .6 });
    if (io) $$('main h2, main h3').forEach(h => { if (!h.children.length) io.observe(h); });
    /* Touch screens: replay the decode on the chip and the open-to-work line every few seconds, and on tap */
    if (matchMedia('(pointer: coarse)').matches) {
      const again = () => $$('.hero .chip, .roles__kicker > span:not(:first-child)').forEach(el => { if (!el.classList.contains('scramble') && scrollY < innerHeight) { el._dec = false; decode(el); } });
      setInterval(again, 9000); $('.hero .chip').addEventListener('click', again);
    }
    $$('.role').forEach(r => r.addEventListener('mouseenter', () => { const b = r.querySelector('b'); if (!b.classList.contains('scramble')) { b._dec = false; decode(b); } }));
  })();

  /* Highlight pop-ups in the hero, two at a time */
  (() => {
    const rs = $$('.role'); if (!rs.length) return; let i = 0;
    const show = () => { rs.forEach((r, j) => r.classList.toggle('is-on', j === i % rs.length)); i++; };
    show(); if (!reduce) setInterval(show, 2600);
  })();

  // Sticker burst
  function burst(x, y, n = 10) {
    if (calm) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'bit';
      s.innerHTML = bits[(Math.random() * bits.length) | 0];
      const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 90;
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', Math.cos(a) * v + 'px');
      s.style.setProperty('--dy', Math.sin(a) * v - 40 + 'px');
      s.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg');
      document.body.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    }
  }
  function boing(el, x, y) {
    el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing');
    burst(x, y);
  }
  const hero = $('.hero__mascot');
  hero.addEventListener('click', e => {
    const r = hero.getBoundingClientRect();
    boing(hero, e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 3);
    // hint stays visible: it is the call to action
  });
  $$('.project__icon, .mini__icon').forEach(el => el.addEventListener('click', e => boing(el, e.clientX, e.clientY)));

  /* ---------- Interactive pointer: glossy blobs and glyphs bloom along the path ---------- */
  if (!calm) {
    /* Soft glowing orbs that bloom and drift up, like floating bubbles */
    const cols = ['#b9c8ff', '#ffb3e8', '#ffcf99', '#a9f5bd', '#c9c7bf'];
    let lx = 0, ly = 0, n = 0, last = 0;
    addEventListener('pointermove', e => {
      const now = performance.now();
      if (now - last < 40 || Math.hypot(e.clientX - lx, e.clientY - ly) < 28) return;
      last = now; lx = e.clientX; ly = e.clientY; n++;
      if (e.target.closest('input, select, .hm, .board, .tbl, .demo__form')) return;
      const t = document.createElement('span');
      t.className = 'trail orb' + ['', ' orb--ring', ' orb--sq'][n % 3];
      t.style.left = lx + (Math.random() * 30 - 15) + 'px'; t.style.top = ly + (Math.random() * 30 - 15) + 'px';
      t.style.setProperty('--s', (6 + Math.random() ** 2 * 34) + 'px');
      t.style.setProperty('--c', cols[n % cols.length]);
      t.style.setProperty('--dx', (Math.random() * 50 - 25) + 'px');
      t.style.setProperty('--dy', (-30 - Math.random() * 70) + 'px');
      document.body.appendChild(t);
      t.addEventListener('animationend', () => t.remove());
    }, { passive: true });
    /* Touch screens: a small bloom where you tap, and a few orbs while you scroll */
    if (matchMedia('(pointer: coarse)').matches) {
      const spawn = (x, y, k) => { const t = document.createElement('span');
        t.className = 'trail orb' + ['', ' orb--ring', ' orb--sq'][k % 3];
        t.style.left = x + 'px'; t.style.top = y + 'px';
        t.style.setProperty('--s', (8 + Math.random() * 22) + 'px'); t.style.setProperty('--c', cols[k % cols.length]);
        t.style.setProperty('--dx', (Math.random() * 90 - 45) + 'px'); t.style.setProperty('--dy', (-30 - Math.random() * 80) + 'px');
        document.body.appendChild(t); t.addEventListener('animationend', () => t.remove()); };
      addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || e.target.closest('input, select, .board, .tbl')) return;
        for (let k = 0; k < 5; k++) spawn(e.clientX, e.clientY, k); }, { passive: true });
      let ls = 0, k = 0;
      addEventListener('scroll', () => { const now = performance.now(); if (now - ls < 260) return; ls = now; k++;
        spawn(k % 2 ? innerWidth * (.04 + Math.random() * .12) : innerWidth * (.84 + Math.random() * .12), innerHeight * (.3 + Math.random() * .5), k); }, { passive: true });
    }
  }

  /* ---------- Navigation: dropdown, where-you-are, progress, back to top ---------- */
  (() => {
    const nav = $('.masthead nav'), btn = $('.menu-btn'), where = $('.menu-btn__where'), bar = $('.progress'), top = $('.to-top');
    const close = () => { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => { const o = nav.classList.toggle('is-open'); btn.setAttribute('aria-expanded', o); });
    nav.addEventListener('click', e => { if (e.target.closest('ul a')) close(); });
    document.addEventListener('click', e => { if (!e.target.closest('.masthead')) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    /* EN/ES switch stays visible in the mobile bar */
    const addLs = () => { const ls = $('.masthead nav .lang-switch'); if (ls && !$('.masthead__inner > .lang-switch')) $('.masthead__inner').insertBefore(ls.cloneNode(true), nav); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(addLs, 0)); else setTimeout(addLs, 0);
    const secs = [['top', 'Home'], ['projects', 'Projects'], ['demo', 'Live demo'], ['amr', 'Antibiotic resistance'], ['tfm', 'Theses'], ['game', 'Pathogen hunt'], ['about', 'About'], ['experience', 'Experience'], ['contact', 'Contact']]
      .map(([id, label]) => ({ el: document.getElementById(id), id, label })).filter(o => o.el);
    let cur = '';
    const update = () => {
      const h = document.documentElement, max = h.scrollHeight - innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max) : 0);
      top.classList.toggle('is-on', scrollY > innerHeight * .8);
      const y = scrollY + innerHeight * .35; let now = secs[0];
      secs.forEach(o => { if (o.el.getBoundingClientRect().top + scrollY <= y) now = o; });
      if (now.id === 'tfm' && $('#tfg') && $('#tfg').getBoundingClientRect().top < innerHeight * .35) now = { id: 'tfm', label: "Bachelor's thesis" };
      else if (now.id === 'tfm') now = { id: 'tfm', label: "Master's thesis" };
      if (now.label === cur) return; cur = now.label;
      where.textContent = now.label;
      $$('.masthead nav ul a').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + now.id));
    };
    addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
    if (window.ResizeObserver) new ResizeObserver(update).observe(document.body);
    btn.addEventListener('click', () => document.body.classList.toggle('menu-open', nav.classList.contains('is-open')));
    nav.addEventListener('click', () => document.body.classList.toggle('menu-open', nav.classList.contains('is-open')));
    document.addEventListener('click', () => document.body.classList.toggle('menu-open', nav.classList.contains('is-open')));
  })();

  /* ---------- Ambient orbs drifting in the background ---------- */
  (() => {
    const amb = document.createElement('div'), cols = ['#b9c8ff', '#ffb3e8', '#ffcf99', '#a9f5bd', '#c9c7bf'];
    amb.className = 'ambient'; amb.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 16; i++) {
      const o = document.createElement('span'), r = Math.random;
      o.className = 'orb' + ['', ' orb--ring', ' orb--sq'][i % 3];
      o.style.cssText = `left:${r() * 100}%;top:${r() * 100}%;--s:${8 + r() ** 2 * 46}px;--c:${cols[i % cols.length]};--t:${9 + r() * 10}s;--d:${-r() * 10}s;--dx:${r() * 120 - 60}px;--dy:${r() * 160 - 80}px`;
      amb.appendChild(o);
    }
    document.body.prepend(amb);
  })();

  /* ---------- Parade along the bottom ---------- */
  const parade = $('#parade');
  const lines = {
    db: ['SELECT * FROM fun;', 'JOINed!', '0 nulls today'],
    pill: ['Take 1 daily', 'p < 0.001', 'Rational use!'],
    bug: ['I resist…', 'Not ampicillin!', 'Cramér says meh'],
    chart: ['Up and to the right', 'AUC 0.79!', 'Recall > accuracy'],
    tube: ['Sample ready', 'qPCR time', 'Bubbles = data'],
    heart: ['Ba-dum', 'Low risk, yay', 'Walk 10 min!']
  };
  const cast = ['db', 'bug', 'pill', 'chart', 'tube', 'heart'];
  cast.forEach((t, i) => {
    const w = document.createElement('button');
    w.type = 'button'; w.className = 'walker'; w.tabIndex = -1;
    w.style.setProperty('--dur', 34 + i * 5 + 's');
    w.style.setProperty('--delay', -i * 7.3 + 's');
    w.innerHTML = `<span class="walker__bob">${mascot(t, 'walk')}</span><span class="say"></span>`;
    w.addEventListener('click', e => {
      const say = w.querySelector('.say'), l = lines[t];
      say.textContent = l[(Math.random() * l.length) | 0];
      w.classList.remove('jump'); void w.offsetWidth; w.classList.add('jump');
      burst(e.clientX, e.clientY, 7);
      clearTimeout(w._t); w._t = setTimeout(() => w.classList.remove('jump'), 1800);
    });
    parade.appendChild(w);
  });
  const toggle = $('#parade-toggle');
  const setParade = off => {
    document.body.classList.toggle('parade-off', off);
    toggle.setAttribute('aria-pressed', off);
    toggle.textContent = off ? 'Resume the parade' : 'Pause the parade';
    try { localStorage.setItem('parade-off-v2', off ? '1' : ''); } catch (e) {}
  };
  let saved = ''; try { saved = localStorage.getItem('parade-off-v2'); } catch (e) {}
  setParade(reduce || saved === '1');
  toggle.addEventListener('click', () => setParade(!document.body.classList.contains('parade-off')));

  /* ---------- Chart helpers ---------- */
  function bars(el, rows, { max = 100, unit = '%', hi = null, dec = 1 } = {}) {
    el.innerHTML = `<ul class="bars">${rows.map(([k, v], i) =>
      `<li class="${hi && hi(k, v, i) ? 'is-hi' : ''}"><span class="bars__k">${k}</span><span class="bars__t"><span class="bars__v" style="--w:${(v / max) * 100}%;--i:${i}"></span></span><b>${fmt(v, dec)}${unit}</b></li>`).join('')}</ul>`;
  }

  // Cardio: disease by age (sample, Spanish Health Survey 2025)
  const ageEl = $('#chart-age');
  const ageRows = [['15–29', 2.1], ['30–44', 3.4], ['45–59', 6.2], ['60–74', 15.2], ['75+', 28.9]];
  ageEl.innerHTML = `<div class="cols">${ageRows.map(([k, v], i) =>
    `<div class="cols__c"><b>${fmt(v)}%</b><span class="cols__bar" style="--h:${(v / 30) * 100}%;--i:${i}"></span><span class="cols__k">${k}</span></div>`).join('')}</div>`;

  // Cardio: model comparison (test set, from the project's results file)
  const models = {
    'Logistic regression': { Accuracy: .729, Precision: .231, Recall: .727, F1: .351, 'ROC AUC': .788 },
    'Decision tree': { Accuracy: .744, Precision: .235, Recall: .679, F1: .349, 'ROC AUC': .75 },
    'Random forest': { Accuracy: .795, Precision: .269, Recall: .599, F1: .371, 'ROC AUC': .789 },
    'XGBoost': { Accuracy: .735, Precision: .237, Recall: .732, F1: .358, 'ROC AUC': .794 },
    'KNN': { Accuracy: .894, Precision: .352, Recall: .061, F1: .104, 'ROC AUC': .626 }
  };
  const notes = {
    Accuracy: 'KNN "wins" on accuracy, yet it only finds 6% of the sick. Saying "nobody is ill" would score 90%.',
    Recall: 'Share of people with the disease that the model catches. In screening, missing a case is the costly error.',
    F1: 'Balance of recall and precision, used to tune hyperparameters with 5-fold cross-validation.',
    'ROC AUC': 'Logistic regression, random forest and XGBoost tie at ≈0.79. I kept logistic regression: simplest to explain and deploy.'
  };
  function drawModels(metric) {
    bars($('#chart-models'), Object.entries(models).map(([k, v]) => [k, v[metric] * 100]),
      { hi: k => k === 'Logistic regression', dec: 0, unit: metric === 'ROC AUC' ? '' : '%' });
    if (metric === 'ROC AUC') $$('#chart-models b').forEach((b, i) => b.textContent = Object.values(models)[i][metric].toFixed(2));
    $('#models-note').textContent = notes[metric];
  }
  tabs('#metric-tabs', 'metric', drawModels);

  function tabs(sel, key, fn) {
    const root = $(sel), btns = $$('button', root);
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.setAttribute('aria-selected', x === b));
      fn(b.dataset[key]);
    }));
    fn(btns.find(b => b.getAttribute('aria-selected') === 'true').dataset[key]);
  }

  // AMR: % with resistance by factor (Wilson 95% CI)
  const factors = {
    age: [['18–24', 62.1, 61.1, 63.1], ['25–34', 64.9, 64.1, 65.8], ['35–44', 64.2, 63.3, 65.1], ['45–54', 66.4, 65.6, 67.3], ['55–64', 69.2, 68.5, 69.9], ['65–74', 69.4, 68.8, 70], ['75–84', 69.7, 69, 70.3], ['85–89', 69.2, 68.1, 70.3], ['90+', 69.7, 68.5, 70.8]],
    adi: [['Q1 least deprived', 65.1, 64.6, 65.6], ['Q2', 66.9, 66.1, 67.8], ['Q3', 67.7, 66.9, 68.4], ['Q4', 68, 67.2, 68.8], ['Q5 most deprived', 73.1, 72.4, 73.8], ['Missing', 66.7, 66.1, 67.3]],
    culture: [['Urine', 66.2, 65.9, 66.6], ['Blood', 69, 68.2, 69.8], ['Respiratory', 74.6, 73.8, 75.3]],
    gender: [['Group 0', 65.2, 64.9, 65.5], ['Group 1', 74.1, 73.6, 74.6]]
  };
  function drawFactors(f) {
    const lo = 60, hi = 77, X = v => ((v - lo) / (hi - lo)) * 100;
    const rows = factors[f];
    $('#chart-factors').innerHTML = `<div class="dots" style="--avg:${X(67.6)}%">${rows.map(([k, v, a, b], i) => {
      const c = b < 67.6 ? 'lo' : a > 67.6 ? 'hi' : 'mid';
      return `<div class="dots__row"><span class="dots__k">${k}</span><span class="dots__t"><span class="dots__ci" style="left:${X(a)}%;width:${X(b) - X(a)}%"></span><span class="dots__p dots__p--${c}" style="left:${X(v)}%;--i:${i}"></span></span><b>${fmt(v)}%</b></div>`;
    }).join('')}<div class="dots__axis"><span>60%</span><span>67.6% overall</span><span>77%</span></div></div>`;
  }
  tabs('#factor-tabs', 'factor', drawFactors);

  const abx = {
    clinical: [['TMP-SMX', 23.4], ['Levofloxacin', 17.3], ['Ciprofloxacin', 17.2], ['Nitrofurantoin', 12.6], ['Ceftriaxone', 11], ['Gentamicin', 8.5], ['Pip/Tazobactam', 3.1], ['Meropenem', 1.4], ['Ertapenem', 0.5]],
    tested: [['Ampicillin', 50.2], ['Erythromycin', 46.2], ['Tetracycline', 43.8], ['Piperacillin', 36], ['Moxifloxacin', 35.8], ['Penicillin', 35.3], ['Cefuroxime', 34.8], ['Clindamycin', 34.2], ['Oxacillin', 33.4]]
  };
  tabs('#abx-tabs', 'abx', k => bars($('#chart-abx'), abx[k], { max: 55, hi: (_, v) => v >= 20 }));

  /* ---------- Model data: ROC, threshold and live demo ---------- */
  fetch('assets/data/cardio_model.json').then(r => r.json()).then(M => { roc(M); demo(M); })
    .catch(() => { $('#score').textContent = 'n/a'; });

  function roc(M) {
    const W = 220, P = 8, sx = x => P + x * (W - 2 * P), sy = y => W - P - y * (W - 2 * P);
    const d = M.roc.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`).join(' ');
    $('#chart-roc').innerHTML = `<svg viewBox="0 0 ${W} ${W}">
      <rect x="${P}" y="${P}" width="${W - 2 * P}" height="${W - 2 * P}" class="roc__frame"/>
      <path d="M${sx(0)} ${sy(0)} L${sx(1)} ${sy(1)}" class="roc__chance"/>
      <path d="${d} L${sx(1)} ${sy(0)} Z" class="roc__area"/><path d="${d}" class="roc__line"/>
      <text x="${W - 14}" y="${W - 16}" text-anchor="end" class="roc__auc">AUC ${M.auc.toFixed(2)}</text>
      <text x="${W / 2}" y="${W - 1}" text-anchor="middle" class="roc__ax">false alarm rate →</text>
      <g id="roc-pt"><circle r="7"/></g></svg>`;
    const th = $('#th'), pt = $('#roc-pt');
    const upd = () => {
      const t = +th.value, row = M.thresholds.find(r => Math.abs(r[0] - t) < 1e-6);
      $('#th-out').textContent = t.toFixed(2);
      $('#th-rec').textContent = Math.round(row[1] * 100) + '%';
      $('#th-prec').textContent = Math.round(row[2] * 100) + '%';
      $('#th-flag').textContent = Math.round(row[3] * 100) + '%';
      pt.setAttribute('transform', `translate(${sx(row[4])} ${sy(row[1])})`);
    };
    th.addEventListener('input', upd); upd();
  }

  function demo(M) {
    const form = $('#demo-form');
    const labels = {
      edad: 'Age', mujer: 'Sex', imc: 'BMI', imc_categoria: 'BMI category', tension_alta: 'High blood pressure',
      colesterol_alto: 'High cholesterol', diabetes: 'Diabetes', fuma: 'Tobacco', ejercicio_ocio: 'Exercise in free time',
      dias_deporte: 'Days of sport', sentado_h: 'Hours sitting', frec_alcohol: 'Alcohol',
      dieta_fruta: 'Fruit', dieta_verdura: 'Vegetables', dieta_legumbres: 'Pulses', dieta_pescado: 'Fish',
      dieta_carne_procesada: 'Processed meat', dieta_dulces: 'Sweets', dieta_refrescos: 'Sugary drinks',
      dieta_comida_rapida: 'Fast food', dieta_aperitivos: 'Salty snacks'
    };
    // Answer options use the survey's own codes (Spanish Health Survey 2025)
    const OPTS = {
      diet: ['Once or more a day', '4–6 times a week', '3 times a week', '1–2 times a week', 'Less than once a week', 'Never'],
      alcohol: ['Daily or almost daily', '5–6 days a week', '3–4 days a week', '1–2 days a week', '2–3 days a month', 'Once a month', 'Less than once a month', 'Not in the last 12 months (quit)', 'Never, or only a sip to try it']
    };
    const DIET = ['frec_alcohol', 'dieta_fruta', 'dieta_verdura', 'dieta_legumbres', 'dieta_pescado', 'dieta_carne_procesada', 'dieta_dulces', 'dieta_refrescos', 'dieta_comida_rapida', 'dieta_aperitivos'];
    form.querySelectorAll('select[data-opts]').forEach(sel => { sel.innerHTML = OPTS[sel.dataset.opts].map((t, i) => `<option value="${i + 1}"${i + 1 === +sel.dataset.def ? ' selected' : ''}>${t}</option>`).join(''); });
    const presets = {
      young: { edad: 28, mujer: '1', peso: 60, altura: 166, tension_alta: 0, colesterol_alto: 0, diabetes: 0, fuma: '4', ejercicio_ocio: '4', dias_deporte: 4, sentado_h: 6 },
      mid: { edad: 55, mujer: '0', peso: 92, altura: 174, tension_alta: 0, colesterol_alto: 1, diabetes: 0, fuma: '1', ejercicio_ocio: '1', dias_deporte: 0, sentado_h: 10 },
      old: { edad: 72, mujer: '0', peso: 86, altura: 170, tension_alta: 1, colesterol_alto: 1, diabetes: 1, fuma: '3', ejercicio_ocio: '2', dias_deporte: 1, sentado_h: 7 }
    };

    function read() {
      const f = new FormData(form), g = k => f.get(k);
      const imc = +g('peso') / ((+g('altura') / 100) ** 2);
      const cat = imc < 18.5 ? 1 : imc < 25 ? 2 : imc < 30 ? 3 : 4;
      return {
        edad: +g('edad'), mujer: +g('mujer'), imc, imc_categoria: cat,
        tension_alta: g('tension_alta') ? 1 : 2, colesterol_alto: g('colesterol_alto') ? 1 : 2, diabetes: g('diabetes') ? 1 : 2,
        fuma: +g('fuma'), ejercicio_ocio: +g('ejercicio_ocio'), dias_deporte: +g('dias_deporte'), sentado_h: +g('sentado_h'),
        ...Object.fromEntries(DIET.map(k => [k, +g(k)]))
      };
    }
    // Logistic regression term for one feature (standard scaling / one-hot, exactly as the trained sklearn model)
    function term(k, v) {
      if (M.num[k]) { const s = M.num[k]; return ((v - s.mean) / s.scale) * s.w; }
      if (k in M.bin) return v * M.bin[k];
      return (M.cat[k] && M.cat[k][String(v)]) || 0;
    }
    function score(x) {
      let z = M.intercept;
      const all = { ...M.fill, mujer: 0, ...x };
      for (const k in all) z += term(k, all[k]);
      return 1 / (1 + Math.exp(-z));
    }
    function update() {
      $$('output[data-for]').forEach(o => { const i = $('#' + o.dataset.for); o.textContent = i.value + (o.dataset.unit || ''); });
      const x = read(), p = score(x);
      $('#bmi').textContent = x.imc.toFixed(1);
      $('#bmi-cat').textContent = ['', 'underweight', 'normal', 'overweight', 'obesity'][x.imc_categoria];
      $('#score').textContent = Math.round(p * 100) + '%';
      const lvl = p < M.cuts[0] ? 0 : p < M.cuts[1] ? 1 : 2;
      const res = $('.demo__result');
      res.dataset.level = lvl;
      $('#level').textContent = ['Low risk', 'Moderate risk', 'High risk'][lvl];
      $('#level-note').textContent = [
        'In the test set, about 2.5% of people in this group actually had cardiovascular disease.',
        'In the test set, about 5.4% of people in this group actually had cardiovascular disease.',
        'In the test set, about 23% of people in this group had cardiovascular disease, and this group held 73% of all cases.'
      ][lvl];
      $('#needle').style.transform = `rotate(${-90 + p * 180}deg)`;
      // Contributions vs. the survey's typical answer
      const typ = { ...M.fill, mujer: 0 };
      const c = Object.keys(labels).map(k => [k, term(k, x[k]) - term(k, typ[k])])
        .filter(([, d]) => Math.abs(d) > 0.02).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 5);
      const mx = Math.max(0.5, ...c.map(([, d]) => Math.abs(d)));
      $('#drivers').innerHTML = c.length ? c.map(([k, d]) =>
        `<li class="${d > 0 ? 'up' : 'down'}"><span>${labels[k]}</span><span class="drv"><span style="--w:${(Math.abs(d) / mx) * 100}%"></span></span><b>${d > 0 ? '▲ raises' : '▼ lowers'}</b></li>`).join('')
        : '<li class="none">Close to the typical profile.</li>';
    }
    form.addEventListener('input', update);
    $$('[data-preset]').forEach(b => b.addEventListener('click', e => {
      const p = presets[b.dataset.preset];
      for (const k in p) {
        const el = form.elements[k];
        if (el instanceof RadioNodeList) el.value = p[k];
        else if (el.type === 'checkbox') el.checked = !!p[k];
        else el.value = p[k];
      }
      update();
      const h = $('#demo-heart'); boing(h, e.clientX, e.clientY);
    }));
    update();
  }

  /* ---------- AMR heatmap ---------- */
  fetch('assets/data/amr_heatmap.json').then(r => r.json()).then(H => {
    const el = $('#heatmap'), det = $('#hm-detail');
    const V = {}; H.cells.forEach(([r, c, v]) => { (V[r] = V[r] || {})[c] = v; });
    const KEY = ['Ampicillin', 'Ciprofloxacin', 'Levofloxacin', 'Trimethoprim/Sulfamethoxazole', 'Ceftriaxone', 'Meropenem', 'Imipenem', 'Vancomycin', 'Oxacillin', 'Gentamicin', 'Nitrofurantoin', 'Piperacillin/Tazobactam', 'Linezolid', 'Daptomycin', 'Erythromycin'];
    const mean = r => { const v = Object.values(V[r] || {}); return v.reduce((a, b) => a + b, 0) / (v.length || 1); };
    // Light yellow → green → blue → pink as resistance grows
    const stops = [[255, 248, 200], [120, 235, 150], [45, 91, 255], [196, 18, 126]];
    const col = v => { const t = v / 100 * 3, i = Math.min(2, Math.floor(t)), f = t - i, a = stops[i], b = stops[i + 1];
      return `rgb(${a.map((x, k) => Math.round(x + (b[k] - x) * f)).join(',')})`; };
    let sort = 'freq', key = false, sel = null;
    function draw() {
      const cols = H.abx.map((n, c) => [n, c]).filter(([n]) => !key || KEY.includes(n));
      const rows = H.org.map((n, r) => [n, r]);
      if (sort === 'res') rows.sort((a, b) => mean(b[1]) - mean(a[1]));
      if (sort === 'az') rows.sort((a, b) => a[0].localeCompare(b[0]));
      el.style.setProperty('--cols', cols.length);
      el.innerHTML = `<div class="hm__corner"></div>` + cols.map(([n]) => `<div class="hm__col"><span>${n}</span></div>`).join('') +
        rows.map(([n, r]) => `<button type="button" class="hm__row${sel === r ? ' is-sel' : ''}" data-r="${r}">${n}</button>` +
          cols.map(([a, c]) => { const v = V[r] && V[r][c];
            return v === undefined ? `<span class="hm__c hm__c--na"></span>`
              : `<span class="hm__c" style="background:${col(v)}" data-r="${r}" data-c="${c}" title="${n} · ${a}: ${v}% resistant">${cols.length < 20 ? v : ''}</span>`; }).join('')).join('');
    }
    function detail(r) {
      sel = r; const e = Object.entries(V[r] || {}).map(([c, v]) => [H.abx[c], v]).sort((a, b) => b[1] - a[1]);
      det.innerHTML = `<p class="hm-detail__t">${H.org[r]} <span>· ${e.length} antibiotics tested · mean ${Math.round(mean(r))}% resistant</span></p>` +
        `<ul class="bars">${e.slice(0, 12).map(([k, v], i) => `<li class="${v >= 50 ? 'is-hi' : ''}"><span class="bars__k">${k}</span><span class="bars__t"><span class="bars__v" style="--w:${v}%;--i:${i}"></span></span><b>${v}%</b></li>`).join('')}</ul>`;
      draw();
    }
    el.addEventListener('click', e => { const t = e.target.closest('[data-r]'); if (t) detail(+t.dataset.r); });
    el.addEventListener('pointerover', e => { const t = e.target.closest('.hm__c[data-c]'); if (!t) return;
      $$('.hm__col', el).forEach(x => x.classList.remove('is-hov'));
      $$('.hm__row', el).forEach(x => x.classList.toggle('is-hov', x.dataset.r === t.dataset.r)); });
    tabs('#hm-sort', 'sort', s => { sort = s; draw(); });
    $('#hm-key').addEventListener('change', e => { key = e.target.checked; draw(); });
    detail(H.org.findIndex(o => /MRSA/.test(o)));

    // Clinically relevant bacteria: sortable resistance tables
    const KP = [['E. coli', 0], ['K. pneumoniae', 1], ['P. aeruginosa', 5], ['S. aureus', 4], ['MRSA', 13], ['E. faecalis', 18], ['E. faecium', 23], ['Enterobacter cloacae', 7], ['Acinetobacter', 32]];
    $('#kp-tabs').innerHTML = KP.map(([n, r], i) => `<button role="tab" aria-selected="${i === 4}" data-kp="${r}">${n}</button>`).join('');
    const lvl = v => v >= 50 ? '<span class="pill pill--bad">High</span>' : v >= 20 ? '<span class="pill pill--mid">Moderate</span>' : '<span class="pill pill--good">Low</span>';
    let kr = 13, q = '';
    const rowsFor = r => Object.entries(V[r] || {}).map(([c, v]) => [H.abx[c], v, v]).filter(x => x[0].toLowerCase().includes(q)).sort((a, b) => b[1] - a[1]);
    const setKp = sortable($('#tbl-kp'), ['Antibiotic', '% resistant', 'Level'], rowsFor(kr), [1],
      (v, i) => i === 1 ? `<b>${v}%</b>` : i === 2 ? lvl(v) : v);
    tabs('#kp-tabs', 'kp', r => { kr = +r; setKp(rowsFor(kr)); });
    $('#kp-search').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); setKp(rowsFor(kr)); });
  });

  /* ---------- Sortable tables ---------- */
  const TABLES = {
    factors: { cols: ['Variable', 'Block', 'Lowest AMR', 'Highest AMR', 'Diff (pp)', "Cramér's V"], num: [4, 5], rows: [
      ['Sex (coded 0/1)', 'Demographic', '0: 65.2%', '1: 74.1%', 8.9, 0.084], ['Sample type', 'Clinical', 'Urine: 66.2%', 'Respiratory: 74.6%', 8.4, 0.058],
      ['Area deprivation (ADI)', 'Socioeconomic', 'Q1: 65.1%', 'Q5: 73.1%', 8.0, 0.055], ['Age', 'Demographic', '18–24: 62.1%', '75–84: 69.7%', 7.6, 0.054],
      ['ADI state rank', 'Socioeconomic', 'Q1: 66.2%', 'Q5: 75.0%', 8.8, 0.054], ['Admission mode', 'Hospital', 'Outpatient: 65.8%', 'Inpatient: 68.9%', 3.1, 0.033],
      ['Intensive care (ICU)', 'Hospital', 'No', 'Yes', null, 0.027], ['Emergency (ER)', 'Hospital', '–', '–', null, 0.0]] },
    abx: { cols: ['Antibiotic', 'Group', 'Tests', '% resistant', '95% CI'], num: [2, 3], rows: [
      ['Ampicillin', 'Most tested', 63023, 50.2, '49.9–50.6'], ['Erythromycin', 'Most tested', 11617, 46.2, '45.3–47.1'], ['Tetracycline', 'Most tested', 44822, 43.8, '43.4–44.3'],
      ['Piperacillin', 'Most tested', 1015, 36.0, '33.1–39.0'], ['Moxifloxacin', 'Most tested', 6801, 35.8, '34.6–36.9'], ['Penicillin', 'Most tested', 16489, 35.3, '34.6–36.1'],
      ['Cefuroxime', 'Most tested', 5002, 34.8, '33.5–36.2'], ['Clindamycin', 'Most tested', 11983, 34.2, '33.3–35.0'], ['Oxacillin', 'Most tested', 6610, 33.4, '32.3–34.6'],
      ['Ampicillin/Sulbactam', 'Most tested', 16642, 32.5, '31.8–33.2'], ['Trimethoprim/Sulfamethoxazole', 'Clinical use', 67263, 23.4, '23.1–23.7'],
      ['Levofloxacin', 'Clinical use', 68801, 17.3, '17.0–17.6'], ['Ciprofloxacin', 'Clinical use', 72607, 17.2, '17.0–17.5'], ['Nitrofurantoin', 'Clinical use', 61181, 12.6, '12.3–12.9'],
      ['Ceftriaxone', 'Clinical use', 49112, 11.0, '10.8–11.3'], ['Gentamicin', 'Clinical use', 68064, 8.5, '8.3–8.7'], ['Piperacillin/Tazobactam', 'Clinical use', 57169, 3.1, '2.9–3.2'],
      ['Meropenem', 'Clinical use', 46387, 1.4, '1.3–1.5'], ['Ertapenem', 'Clinical use', 39454, 0.5, '0.4–0.6']] }
  };
  let tName = 'factors', tSort = [null, 1], tQ = '';
  function drawTable() {
    const T = TABLES[tName], [sc, dir] = tSort;
    let rows = T.rows.filter(r => !tQ || r.join(' ').toLowerCase().includes(tQ));
    if (sc !== null) rows = [...rows].sort((a, b) => { const x = a[sc], y = b[sc];
      return (x === null) - (y === null) || (typeof x === 'number' ? x - y : String(x).localeCompare(String(y))) * dir; });
    const cell = (v, i) => T.num.includes(i) ? (v === null ? '–' : i === 2 && tName === 'abx' ? v.toLocaleString('en') : v) : v;
    $('#tbl').innerHTML = `<table class="tbl"><thead><tr>${T.cols.map((c, i) =>
      `<th scope="col" aria-sort="${sc === i ? (dir > 0 ? 'ascending' : 'descending') : 'none'}" class="${T.num.includes(i) ? 'num' : ''}"><button type="button" data-i="${i}">${c}<span>${sc === i ? (dir > 0 ? '▲' : '▼') : '↕'}</span></button></th>`).join('')}</tr></thead>` +
      `<tbody>${rows.map(r => `<tr>${r.map((v, i) => `<td class="${T.num.includes(i) ? 'num' : ''}">${cell(v, i)}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="9">No rows match.</td></tr>'}</tbody></table>`;
  }
  $('#tbl').addEventListener('click', e => { const b = e.target.closest('th button'); if (!b) return;
    const i = +b.dataset.i; tSort = [i, tSort[0] === i ? -tSort[1] : (TABLES[tName].num.includes(i) ? -1 : 1)]; drawTable(); });
  $('#tbl-search').addEventListener('input', e => { tQ = e.target.value.trim().toLowerCase(); drawTable(); });
  tabs('#tbl-tabs', 'tbl', n => { tName = n; tSort = [null, 1]; drawTable(); });

  /* ---------- Pathogen hunt (Battleship remake) ---------- */
  (function game() {
    const N = 8, SHOTS = 30, board = $('#board');
    const P = [
      { id: 'flu', name: 'Influenza virus', len: 2, c: C.pink, g: 'molecule', tip: '<b>Flu found.</b> The seasonal flu vaccine is offered every autumn, especially to people 60+, pregnant women and people with chronic conditions.' },
      { id: 'mea', name: 'Measles virus', len: 3, c: C.orange, g: 'molecule', tip: '<b>Measles found.</b> Two doses of the MMR vaccine protect for life. Not sure you had both? Check your vaccination record.' },
      { id: 'pne', name: 'Pneumococcus', len: 3, c: C.green, g: 'cross', tip: '<b>Pneumococcus found.</b> The pneumococcal vaccine is recommended for adults 65+ and people at higher risk.' },
      { id: 'hpv', name: 'HPV', len: 4, c: C.yellow, g: 'molecule', tip: '<b>HPV found.</b> The HPV vaccine prevents several cancers and is part of the adolescent schedule in Spain.' }
    ];
    // Circular petri dish: skip the four corners of each corner
    const off = (r, c) => { const d = Math.min(r, N - 1 - r) + Math.min(c, N - 1 - c); return d < 0; };
    let grid, shots, found, over;
    function place() {
      grid = Array.from({ length: N }, () => Array(N).fill(null));
      for (const p of P) {
        p.cells = []; p.hits = 0;
        for (let t = 0; t < 500; t++) {
          const h = Math.random() < .5, r = (Math.random() * (h ? N : N - p.len + 1)) | 0, c = (Math.random() * (h ? N - p.len + 1 : N)) | 0;
          const cs = Array.from({ length: p.len }, (_, i) => h ? [r, c + i] : [r + i, c]);
          if (cs.every(([y, x]) => !grid[y][x] && !off(y, x))) { cs.forEach(([y, x]) => grid[y][x] = p); p.cells = cs; break; }
        }
      }
    }
    function start() {
      place(); shots = SHOTS; found = 0; over = false;
      board.innerHTML = '';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'cell' + (off(r, c) ? ' cell--off' : ''); b.dataset.r = r; b.dataset.c = c;
        b.setAttribute('aria-label', `Row ${r + 1}, column ${c + 1}`);
        if (off(r, c)) b.tabIndex = -1;
        board.appendChild(b);
      }
      $('#g-list').innerHTML = P.map(p => `<li data-id="${p.id}"><i style="--c:${p.c}"></i>${p.name} · ${p.len} cells</li>`).join('');
      $('#g-tip').innerHTML = '<p>Click any cell to run a test.</p>';
      hud();
    }
    const hud = () => { $('#g-shots').textContent = shots; $('#g-found').textContent = `${found}/${P.length}`; };
    board.addEventListener('click', e => {
      const b = e.target.closest('.cell'); if (!b || b.disabled || over) return;
      const p = grid[+b.dataset.r][+b.dataset.c]; b.disabled = true; shots--;
      if (p) {
        b.classList.add('cell--hit'); b.style.setProperty('--c', p.c); b.innerHTML = glyph(p.g, '#111'); p.hits++;
        if (p.hits === p.len) { found++; $(`#g-list [data-id="${p.id}"]`).classList.add('done'); $('#g-tip').innerHTML = `<p>${p.tip}</p>`; burst(e.clientX, e.clientY, 12); }
        else $('#g-tip').innerHTML = `<p>Positive test! Something is here. Keep looking nearby.</p>`;
      } else { b.classList.add('cell--miss'); }
      if (found === P.length) { over = true; $('#g-tip').innerHTML = `<p><b>Sample clear with ${shots} tests to spare!</b> Real life is easier: keep your vaccination record up to date.</p><small>Check your vaccination calendar with your health centre.</small>`; }
      else if (!shots) {
        over = true;
        P.forEach(p => p.cells.forEach(([y, x]) => { const c = board.children[y * N + x]; if (!c.classList.contains('cell--hit')) { c.classList.add('cell--reveal'); c.style.setProperty('--c', p.c); } }));
        $('#g-tip').innerHTML = `<p><b>Out of tests.</b> You found ${found} of ${P.length}. Unlike this game, vaccines don't leave it to luck: is your vaccination record up to date?</p><small>Check your vaccination calendar with your health centre.</small>`;
      }
      hud();
    });
    $('#g-new').addEventListener('click', start);
    start();
  })();

  /* ---------- Generic sortable table ---------- */
  function sortable(el, cols, rows, num, fmtCell) {
    let sc = null, dir = 1;
    const draw = rs => {
      let r = rs;
      if (sc !== null) r = [...rs].sort((a, b) => { const x = a[sc], y = b[sc];
        return (typeof x === 'number' ? x - y : String(x).localeCompare(String(y))) * dir; });
      el.innerHTML = `<table class="tbl"><thead><tr>${cols.map((c, i) =>
        `<th scope="col" aria-sort="${sc === i ? (dir > 0 ? 'ascending' : 'descending') : 'none'}" class="${num.includes(i) ? 'num' : ''}"><button type="button" data-i="${i}">${c}<span>${sc === i ? (dir > 0 ? '▲' : '▼') : '↕'}</span></button></th>`).join('')}</tr></thead>` +
        `<tbody>${r.map(row => `<tr>${row.map((v, i) => `<td class="${num.includes(i) ? 'num' : ''}">${fmtCell ? fmtCell(v, i, row) : v}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${cols.length}">No rows match.</td></tr>`}</tbody></table>`;
    };
    let cur = rows;
    el.addEventListener('click', e => { const b = e.target.closest('th button'); if (!b) return;
      const i = +b.dataset.i; dir = sc === i ? -dir : (num.includes(i) ? -1 : 1); sc = i; draw(cur); });
    draw(rows);
    return rs => { cur = rs; draw(rs); };
  }

  /* ---------- Master's thesis: opioids in Navarre ---------- */
  (function opioids() {
    const Y = [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021];
    const D = { Tramadol: [100950, 146213, 153072, 160565, 183770, 197337, 211861, 205073, 217336], Codeine: [39279, 49859, 54275, 55407, 53676, 58531, 55153, 40462, 35194], Fentanyl: [14360, 21664, 25373, 29098, 34407, 41533, 45102, 48437, 51230], Tapentadol: [776, 2374, 4859, 7937, 12640, 16590, 18272, 19071, 20982], Oxycodone: [3546, 7411, 10068, 12685, 14536, 15038, 14758, 15009, 15569], Morphine: [606, 843, 1286, 1712, 2606, 5905, 6582, 7352, 8053], Buprenorphine: [2105, 2939, 3161, 2978, 2717, 2428, 2645, 2605, 2413], Hydromorphone: [187, 300, 280, 281, 244, 223, 216, 210, 329] };
    const M = { Tramadol: [29.3, 42.7, 60.5, 70, 80.4, 87, 92.4, 90.4, 95.2], Codeine: [5.7, 7.1, 7.4, 7.2, 6.7, 7, 6.5, 4.9, 4.3], Fentanyl: [30.2, 46.5, 56, 64, 75.3, 89.6, 95.1, 100.9, 105.3], Tapentadol: [3, 8.1, 14.8, 23.9, 36.5, 47.4, 50.2, 51.7, 55.4], Oxycodone: [4.9, 10.7, 14.6, 18.1, 21.9, 23, 22.4, 23, 23.9], Morphine: [.9, 1.1, 1.4, 2.2, 3, 6, 6.3, 7.7, 8.3], Buprenorphine: [5.5, 7.9, 10.3, 12.1, 11.7, 11, 11, 10.4, 9.7], Hydromorphone: [.4, .5, .5, .6, .6, .6, .6, .6, .8] };
    const TOT = [161809, 231603, 252374, 270663, 304596, 337585, 354589, 338219, 351106];
    const strong = ['Fentanyl', 'Tapentadol', 'Oxycodone', 'Morphine', 'Buprenorphine', 'Hydromorphone'];
    const colr = { Tramadol: '#111', Codeine: '#8a8a8a', Fentanyl: C.blue, Tapentadol: C.pink, Oxycodone: C.orange, Morphine: C.green, Buprenorphine: '#b9b2ff', Hydromorphone: '#c9c3b5' };
    const hidden = new Set(['Hydromorphone', 'Buprenorphine']);
    let metric = 'disp';
    const W = 640, H = 260, L = 52, R = 90, T = 12, B = 28;
    function draw() {
      const S = metric === 'disp' ? D : M, keys = Object.keys(S).filter(k => !hidden.has(k));
      const max = Math.max(1, ...keys.flatMap(k => S[k])) * 1.08;
      const x = i => L + i * (W - L - R) / 8, y = v => T + (H - T - B) * (1 - v / max);
      const ticks = [0, .25, .5, .75, 1].map(f => max / 1.08 * f);
      const f = v => metric === 'disp' ? (v >= 1000 ? Math.round(v / 1000) + 'k' : Math.round(v)) : Math.round(v);
      const ly = {}; let prev = -1e9;
      keys.map(k => [k, y(S[k][8]) + 4]).sort((a, b) => a[1] - b[1]).forEach(([k, v]) => { prev = ly[k] = Math.max(v, prev + 13); });
      const over = prev - (H - B + 4); if (over > 0) for (const k in ly) ly[k] -= over;
      $('#chart-op').innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="lines" role="img" aria-label="${metric === 'disp' ? 'Dispensations' : 'MME per capita'} by opioid, 2013 to 2021">
        ${ticks.map(t => `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" class="grid"/><text x="${L - 8}" y="${y(t) + 4}" text-anchor="end" class="ax">${f(t)}</text>`).join('')}
        ${Y.map((yr, i) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="ax">${yr}</text>`).join('')}
        <rect x="${x(7) - 14}" y="${T}" width="28" height="${H - T - B}" class="covid"/><text x="${x(7)}" y="${T + 12}" text-anchor="middle" class="ax">COVID</text>
        ${keys.map(k => `<path d="${S[k].map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')}" class="ln" stroke="${colr[k]}"/>
          ${S[k].map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${colr[k]}"><title>${k} ${Y[i]}: ${metric === 'disp' ? v.toLocaleString('en') + ' dispensations' : v + ' MME/c'}</title></circle>`).join('')}
          <text x="${x(8) + 8}" y="${ly[k]}" class="lab" fill="${colr[k]}">${k}</text>`).join('')}
      </svg>`;
      $('#op-legend').innerHTML = Object.keys(S).map(k => `<button type="button" aria-pressed="${!hidden.has(k)}" data-k="${k}"><i style="background:${colr[k]}"></i>${k}${strong.includes(k) ? ' <small>strong</small>' : ''}</button>`).join('');
    }
    $('#op-legend').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      const k = b.dataset.k; hidden.has(k) ? hidden.delete(k) : hidden.add(k); draw(); });
    tabs('#op-metric', 'm', m => { metric = m; draw(); });
    const rows = Object.keys(D).map(k => [k, strong.includes(k) ? 'Strong' : 'Weak', D[k][0], D[k][8], +(D[k][8] / D[k][0]).toFixed(1), +(D[k][8] / TOT[8] * 100).toFixed(1), M[k][0], M[k][8]]);
    // Mix of active ingredients, 2013 vs 2021
    const mix = m => { const S = m === 'disp' ? D : M, ks = Object.keys(S);
      $('#chart-mix').innerHTML = [0, 8].map(i => { const tot = ks.reduce((a, k) => a + S[k][i], 0);
        return `<div class="mix__row"><span class="mix__y">${Y[i]}</span><div class="mix__bar">${ks.map(k => { const p = S[k][i] / tot * 100;
          return `<span style="--w:${p}%;background:${colr[k]}" title="${k} ${Y[i]}: ${p.toFixed(1)}%">${p >= 9 ? `${k} ${Math.round(p)}%` : ''}</span>`; }).join('')}</div></div>`; }).join(''); };
    tabs('#mix-metric', 'm', mix); mix('mme');
    sortable($('#tbl-op'), ['Opioid', 'Potency', 'Disp. 2013', 'Disp. 2021', 'Change ×', 'Share 2021 %', 'MME/c 2013', 'MME/c 2021'], rows, [2, 3, 4, 5, 6, 7],
      (v, i) => i === 2 || i === 3 ? v.toLocaleString('en') : i === 4 ? `<b>${v}×</b>` : v);
  })();

  /* ---------- Bachelor's thesis: postbiotic explorer ---------- */
  (function postbiotics() {
    const P = [
      ['Butyrate', 'Firmicutes; M. massiliensis', 'Digestive', 'HDAC inhibitor; AP-1 activation', 'Protective', 'Yuille 2018; Nepelska 2012'],
      ['Hydrogen sulfide', 'Desulfovibrio piger', 'Digestive', 'Autophagy, AMPK activation, G1 arrest', 'Protective', 'Wu 2012; Zhao 2023'],
      ['Compound K', 'Bifidobacterium spp.', 'Digestive', 'Fas activation, induces apoptosis', 'Protective', 'Zheng 2014'],
      ['Equol', 'Bacteroidetes', 'Digestive', 'Antioxidant, caspase activation', 'Protective', 'Polimeno 2020'],
      ['Pobt-La1, Pobt-La2', 'L. acidophilus', 'Digestive', 'Antiproliferative, anticarcinogenic', 'Protective', 'Kim 2022'],
      ['Secondary bile acids', 'Firmicutes', 'Digestive', 'Pro-inflammatory, dysbiosis, carcinogenic', 'Harmful', 'Zeng 2019; Gumpenberger 2021'],
      ['Putrefaction products', 'Fusobacterium spp.', 'Digestive', 'Damages gut epithelium, carcinogenic', 'Harmful', 'Kaur 2017'],
      ['Secretome', 'L. casei', 'Digestive', 'Cytotoxic, induces apoptosis', 'Protective', 'Elham 2022'],
      ['Secretome', 'L. acidophilus', 'Digestive', 'Wnt inhibition (SFRP1/2), ↑SMAC, ↓survivin', 'Protective', 'Isazadeh 2020; Erfanian 2023'],
      ['Secretome', 'L. plantarum 0991; L. brevis 0983', 'Digestive', 'Antiproliferative, oxidative stress (H₂O₂)', 'Protective', 'Nowak 2022'],
      ['Secretome', 'B. adolescentis, B. bifidum, B. animalis', 'Digestive', 'NF-κB modulation, antiproliferative', 'Protective', 'Faghfoori 2021'],
      ['Secretome', 'S. cerevisiae var. boulardii', 'Digestive', '↓NF-κB, IL-8 and survivin', 'Protective', 'Pakbin 2023'],
      ['Methionine', 'E. coli; Ruminococcus', 'Respiratory', 'Helps tumour cells beat nutrient restriction', 'Harmful', 'Vega 2023'],
      ['Butyrate', 'Firmicutes', 'Respiratory', 'Anti-inflammatory, anticarcinogenic', 'Protective', 'Liu 2019'],
      ['Lysophospholipids', 'Gram-negative bacteria', 'Gynaecological', 'Akt and MAPK activation, proliferation', 'Harmful', 'Sipos 2021'],
      ['Lipopolysaccharides', 'Gram-negative bacteria', 'Gynaecological', 'TLR4/TLR2 activation, pro-inflammatory', 'Harmful', 'Sipos 2021'],
      ['Hydrogen peroxide', 'L. vaginalis', 'Gynaecological', 'Antiproliferative', 'Protective', 'Pawar 2022'],
      ['L-lactic acid', 'L. salivarius', 'Gynaecological', 'Anticarcinogenic', 'Protective', 'Pawar 2022'],
      ['Lipopolysaccharides, pyocyanin', 'P. aeruginosa', 'Breast', 'Metastasis via Akt, weaker immune response', 'Harmful', 'Chiba 2020'],
      ['N-acetyl-L-methionine, Neu5Ac, M1P', 'E. coli', 'Breast', 'Silences tumour suppressors, proliferative', 'Harmful', 'AlMalki 2022'],
      ['Tryptophan metabolites (IPA, IS)', 'Gut microbiota', 'Breast', 'Less EMT and metastasis, oxidative stress in tumour', 'Protective', 'Sári 2020'],
      ['Butyric & glycolic acid, D-mannitol, 2,3-butanediol, trans-ferulic acid', 'Gut microbiota', 'Breast', 'Cytostatic', 'Protective', 'Ujlaki 2023'],
      ['Valinic, 4-hydroxybenzoic, hydrocinnamic, 3-hydroxyphenylacetic acids', 'Gut microbiota', 'Breast', 'Tumour proliferation', 'Harmful', 'Ujlaki 2023'],
      ['Compound K', 'Bifidobacterium spp.', 'Breast', 'Programmed necrosis, GSKβ activation, ↓β-catenin', 'Protective', 'Won Kwak 2015'],
      ['Butyrate', 'F. prausnitzii; A. muciniphila', 'Therapy', '↑anti-PD-L1 efficacy, ↑IFN-γ', 'Protective', 'Danne 2021'],
      ['Butyrate', 'F. prausnitzii; A. muciniphila', 'Therapy', '↓anti-CTLA-4 efficacy, ↓T-cell activation', 'Harmful', 'Coutzac 2020'],
      ['PQS', 'P. aeruginosa', 'Therapy', 'Pro-apoptotic (p38/MAPK), NF-κB inhibition', 'Protective', 'Chiba 2020'],
      ['L. acidophilus extract', 'L. acidophilus', 'Therapy', '↑doxorubicin efficacy', 'Protective', 'El Hadad 2022']
    ];
    let cancer = 'all', role = 'all', q = '';
    const set = sortable($('#tbl-pb'), ['Postbiotic', 'Producer', 'Cancer', 'Main effect', 'Role', 'Reference'], P, [],
      (v, i) => i === 4 ? `<span class="pill pill--${v === 'Protective' ? 'good' : 'bad'}">${v}</span>` : i === 1 ? `<i>${v}</i>` : v);
    const upd = () => {
      const r = P.filter(p => (cancer === 'all' || p[2] === cancer) && (role === 'all' || p[4] === role) && (!q || p.join(' ').toLowerCase().includes(q)));
      set(r); $('#pb-count').textContent = `${r.length} of ${P.length} findings · source: bachelor's thesis, Annex II, Tables 1–5`;
    };
    tabs('#pb-cancer', 'v', v => { cancer = v; upd(); });
    tabs('#pb-role', 'v', v => { role = v; upd(); });
    $('#pb-search').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); upd(); });
  })();

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox');
  $$('.thumb').forEach(t => t.addEventListener('click', () => {
    const img = $('img', lb); img.src = t.dataset.full; img.alt = $('img', t).alt;
    lb.showModal();
  }));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lightbox__close')) lb.close(); });

  /* ---------- Reveal on scroll ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    $$('.chart-card, .mini, .tl, .skill, .project__head').forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }
})();
