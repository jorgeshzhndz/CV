(function () {
  const { mascot, bits } = window.Mascots;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (v, d = 1) => v.toFixed(d).replace(/\.0+$/, '');

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Mascots ---------- */
  $$('[data-mascot]').forEach(el => { el.innerHTML = mascot(el.dataset.mascot, el.dataset.size); });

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

  // Sticker burst
  function burst(x, y, n = 10) {
    if (reduce) return;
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
    $('.hero__hint').classList.add('is-gone');
  });
  $$('.project__icon, .mini__icon').forEach(el => el.addEventListener('click', e => boing(el, e.clientX, e.clientY)));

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
    try { localStorage.setItem('parade-off', off ? '1' : ''); } catch (e) {}
  };
  let saved = ''; try { saved = localStorage.getItem('parade-off'); } catch (e) {}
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
      dias_deporte: 'Days of sport', sentado_h: 'Hours sitting'
    };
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
        fuma: +g('fuma'), ejercicio_ocio: +g('ejercicio_ocio'), dias_deporte: +g('dias_deporte'), sentado_h: +g('sentado_h')
      };
    }
    // Logistic regression term for one feature (standard scaling / one-hot, exactly as the sklearn pipeline)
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
