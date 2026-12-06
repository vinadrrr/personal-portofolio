(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const C = {
    ink: '#14202B', muted: '#4E5B68', rule: '#DAD8D0',
    blue: '#1F5BFF', orange: '#F05A0E', orangeDeep: '#B93C00',
  };

  /* ---------- small SVG helpers ---------- */
  function el(name, attrs = {}, text) {
    const node = document.createElementNS(NS, name);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function mount(container, w, h) {
    container.textContent = '';
    const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h, 'aria-hidden': 'true' });
    container.appendChild(svg);
    return svg;
  }
  function onResize(container, draw) {
    let last = 0;
    const run = () => {
      const w = Math.round(container.clientWidth);
      if (!w || w === last) return;
      last = w;
      draw(w);
    };
    run();
    if ('ResizeObserver' in window) new ResizeObserver(run).observe(container);
    else window.addEventListener('resize', run);
  }

  /* ---------- DataFest: emergency admission rate ---------- */
  // Values redrawn from the team's slide "Economic hardship doesn't just predict dropout".
  const edEl = document.getElementById('chart-ed');
  const edData = [
    { k: '0', v: 3.6, c: '#F6BE92' },
    { k: '1', v: 36.9, c: '#F39A5C' },
    { k: '2', v: 51.2, c: '#EF7A32' },
    { k: '3', v: 65.2, c: '#DC5410' },
    { k: '4', v: 81.8, c: '#B93C00' },
  ];
  function drawEd(width) {
    const compact = width < 480;
    const h = compact ? 300 : 340;
    const m = { l: 36, r: 6, t: 24, b: 54 };
    const iw = width - m.l - m.r, ih = h - m.t - m.b;
    const y = (v) => m.t + ih - (v / 100) * ih;
    const svg = mount(edEl, width, h);
    [0, 25, 50, 75, 100].forEach((v) => {
      svg.appendChild(el('line', { x1: m.l, x2: m.l + iw, y1: y(v), y2: y(v), stroke: v === 0 ? C.ink : C.rule, 'stroke-width': v === 0 ? 1.5 : 1 }));
      svg.appendChild(el('text', { x: m.l - 8, y: y(v) + 4, 'text-anchor': 'end', class: 'chart-label' }, v + '%'));
    });
    const slot = iw / edData.length, bw = slot * 0.66;
    edData.forEach((d, i) => {
      const bx = m.l + slot * i + (slot - bw) / 2;
      svg.appendChild(el('rect', { x: bx, y: y(d.v), width: bw, height: y(0) - y(d.v), fill: d.c }));
      svg.appendChild(el('text', { x: bx + bw / 2, y: y(d.v) - 8, 'text-anchor': 'middle', class: 'chart-note' }, d.v + '%'));
      svg.appendChild(el('text', { x: bx + bw / 2, y: h - 30, 'text-anchor': 'middle', class: 'chart-label' }, d.k));
    });
    svg.appendChild(el('text', { x: m.l + iw / 2, y: h - 8, 'text-anchor': 'middle', class: 'chart-label' }, 'Confirmed economic struggles'));
  }
  if (edEl) onResize(edEl, drawEd);

  /* ---------- DataFest: dropout by county ---------- */
  // Values redrawn from the team's slide "Chronic Patient Dropout Rate by County".
  const cEl = document.getElementById('chart-county');
  const cData = [
    { k: 'Douglas', v: 33.5, n: '1,693', hot: true },
    { k: 'Geary', v: 14, n: '34,269' },
    { k: 'Shawnee', v: 9, n: '280,059' },
    { k: 'Riley', v: 7, n: '35,152' },
    { k: 'Lyon', v: 6, n: '22,130' },
    { k: 'Jefferson', v: 3, n: '3,634' },
    { k: 'Pottawatomie', v: 3, n: '6,547' },
    { k: 'Jackson', v: 2, n: '3,730' },
    { k: 'Osage', v: 1, n: '9,205' },
  ];
  function drawCounty(width) {
    const compact = width < 480;
    const rowH = 30;
    const m = { l: compact ? 92 : 108, r: compact ? 4 : 96, t: 20, b: 26 };
    const h = m.t + rowH * cData.length + m.b;
    const iw = width - m.l - m.r;
    const xMax = 40;
    const x = (v) => m.l + (v / xMax) * iw;
    const svg = mount(cEl, width, h);
    [0, 10, 20, 30, 40].forEach((v) => {
      svg.appendChild(el('line', { x1: x(v), x2: x(v), y1: m.t - 6, y2: h - m.b, stroke: v === 0 ? C.ink : C.rule, 'stroke-width': v === 0 ? 1.5 : 1 }));
      svg.appendChild(el('text', { x: x(v), y: h - 6, 'text-anchor': 'middle', class: 'chart-label' }, v + '%'));
    });
    // average line
    svg.appendChild(el('line', { x1: x(8), x2: x(8), y1: m.t - 6, y2: h - m.b, stroke: C.blue, 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }));
    svg.appendChild(el('text', { x: x(8) + 6, y: m.t - 8, class: 'chart-label', style: 'fill:#1646CC;font-weight:700' }, 'Average 8%'));
    cData.forEach((d, i) => {
      const cy = m.t + rowH * i + rowH / 2;
      svg.appendChild(el('text', { x: m.l - 10, y: cy + 4.5, 'text-anchor': 'end', class: 'chart-note', style: d.hot ? '' : 'font-weight:500' }, d.k));
      svg.appendChild(el('rect', { x: m.l, y: cy - 9, width: x(d.v) - m.l, height: 18, fill: d.hot ? C.orange : '#C6CED6' }));
      const t = el('text', { x: x(d.v) + 8, y: cy + 4.5, class: 'chart-label', style: 'fill:#14202B;font-weight:700;paint-order:stroke;stroke:#FFEFE3;stroke-width:5px;stroke-linejoin:round' }, `${d.v}%`);
      if (!compact) t.appendChild(el('tspan', { dx: 8, style: 'fill:#4E5B68;font-weight:400;paint-order:stroke;stroke:#FFEFE3;stroke-width:5px;stroke-linejoin:round' }, `n=${d.n}`));
      svg.appendChild(t);
    });
  }
  if (cEl) onResize(cEl, drawCounty);

  /* ---------- traffic project: test benchmark ---------- */
  // Values from the project README, held-out test split (seeds 80-99, 100 episodes).
  const tEl = document.getElementById('chart-traffic');
  const tData = [
    { k: 'Fixed-time PKJI plan', v: 35.97, c: C.orange },
    { k: 'Queue rule', v: 24.34, c: '#9AA7B4' },
    { k: 'DQN agent', v: 20.31, c: C.blue },
  ];
  function drawTraffic(width) {
    const compact = width < 480;
    const rowH = compact ? 58 : 46;
    const m = { l: compact ? 4 : 168, r: 64, t: 10, b: 28 };
    const h = m.t + rowH * tData.length + m.b;
    const iw = width - m.l - m.r;
    const x = (v) => m.l + (v / 40) * iw;
    const svg = mount(tEl, width, h);
    [0, 10, 20, 30, 40].forEach((v) => {
      svg.appendChild(el('line', { x1: x(v), x2: x(v), y1: m.t, y2: h - m.b, stroke: v === 0 ? C.ink : C.rule, 'stroke-width': v === 0 ? 1.5 : 1 }));
      svg.appendChild(el('text', { x: x(v), y: h - 8, 'text-anchor': 'middle', class: 'chart-label' }, v + ' s'));
    });
    tData.forEach((d, i) => {
      const top = m.t + rowH * i;
      const barY = compact ? top + 24 : top + (rowH - 22) / 2;
      if (compact) svg.appendChild(el('text', { x: m.l + 4, y: top + 17, class: 'chart-note' }, d.k));
      else svg.appendChild(el('text', { x: m.l - 12, y: barY + 15.5, 'text-anchor': 'end', class: 'chart-note' }, d.k));
      svg.appendChild(el('rect', { x: m.l, y: barY, width: x(d.v) - m.l, height: 22, fill: d.c }));
      svg.appendChild(el('text', { x: x(d.v) + 8, y: barY + 15.5, class: 'chart-note' }, d.v.toFixed(2) + ' s'));
    });
  }
  if (tEl) onResize(tEl, drawTraffic);

  /* ---------- mobile menu ---------- */
  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('menu');
  if (btn && menu) {
    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('hidden', !open);
      btn.querySelector('.menu-open').classList.toggle('hidden', open);
      btn.querySelector('.menu-close').classList.toggle('hidden', !open);
      document.getElementById('menu-label').textContent = open ? 'Close' : 'Menu';
    };
    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  /* ---------- copy email ---------- */
  const copyBtn = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  if (copyBtn && status) {
    copyBtn.addEventListener('click', async () => {
      const addr = 'vinan.adriska@gmail.com';
      try {
        await navigator.clipboard.writeText(addr);
        status.textContent = 'Address copied';
      } catch (err) {
        status.textContent = 'Copy failed. Select the address above instead.';
      }
      setTimeout(() => { status.textContent = ''; }, 3000);
    });
  }

  /* ---------- current section in the nav ---------- */
  const links = [...document.querySelectorAll('nav[aria-label="Primary"] a.nav-link')];
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window && map.size) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => { a.removeAttribute('aria-current'); a.classList.remove('!text-ink', 'underline', 'decoration-2', 'underline-offset-8', 'decoration-blue'); });
        const a = map.get(e.target.id);
        if (a) { a.setAttribute('aria-current', 'true'); a.classList.add('!text-ink', 'underline', 'decoration-2', 'underline-offset-8', 'decoration-blue'); }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    // the About section also covers experience
  }
})();

