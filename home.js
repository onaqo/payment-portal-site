export function init() {
  var root = document.querySelector('#dc-root .aqh') || document.querySelector('.aqh');
  if (!root || window.__prerender || !('IntersectionObserver' in window)) return function () {};
  root.classList.add('js');
  var els = root.querySelectorAll('.rv');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  var hv = root.querySelector('.hv'), mid = root.querySelector('.hmid');
  if (hv && mid && window.matchMedia && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hv.addEventListener('pointermove', function (e) { var r = hv.getBoundingClientRect(); var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; mid.style.transform = 'rotateY(' + (x * 14).toFixed(2) + 'deg) rotateX(' + (-y * 10).toFixed(2) + 'deg)'; });
    hv.addEventListener('pointerleave', function () { mid.style.transform = ''; });
  }
  var wires = function () {
    var svg = root.querySelector('.hwires'), phone = root.querySelector('.hmid .phone'); if (!hv || !svg || !phone) return;
    var at = function (el) { var x = 0, y = 0, n = el; while (n && n !== hv) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight }; };
    var p = at(phone), ys = [0.3, 0.43, 0.56, 0.69];
    var set = function (sel, chips, left) { var paths = svg.querySelectorAll(sel); chips.forEach(function (c, i) { var b = at(c), cy = b.y + b.h / 2, py = p.y + p.h * ys[i], d;
      if (left) { var sx = b.x + b.w, ex = p.x - 4, k = (ex - sx) * 0.55; d = 'M' + sx + ' ' + cy + ' C' + (sx + k) + ' ' + cy + ',' + (ex - k) + ' ' + py + ',' + ex + ' ' + py; }
      else { var s2 = p.x + p.w + 4, e2 = b.x, k2 = (e2 - s2) * 0.55; d = 'M' + s2 + ' ' + py + ' C' + (s2 + k2) + ' ' + py + ',' + (e2 - k2) + ' ' + cy + ',' + e2 + ' ' + cy; }
      if (paths[i]) { paths[i].setAttribute('d', d); paths[i].style.setProperty('--len', Math.ceil(paths[i].getTotalLength())); } }); };
    var L = [].slice.call(root.querySelectorAll('.hl .hchip')), R = [].slice.call(root.querySelectorAll('.hr .hchip'));
    set('.wire.wl', L, true); set('.wflow.wl', L, true); set('.wire.wr', R, false); set('.wflow.wr', R, false);
  };
  wires(); if (window.ResizeObserver && hv) { var ro = new ResizeObserver(wires); ro.observe(hv); } if (document.fonts && document.fonts.ready) document.fonts.ready.then(wires);
  const stopSlides = initSlides(root);
  const stopHero = initHero3(root);
  const stopX = initInteractive(root);
  const stopQ = initCta(root);
  return function () { io.disconnect(); stopSlides(); stopHero(); stopX(); stopQ(); };
}

function initSlides(root) {
  const section = root.querySelector('.home-reading:not(.reading-feature)');
  if (!section) return () => {};
  const track = section.querySelector('.reading-grid');
  const controls = section.querySelector('.slide-controls');
  const cards = Array.from(track.children);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pauseButton = controls.querySelector('[data-slide="pause"]');
  let paused = motion.matches;
  let visible = false;
  let hovered = false;
  let timer;
  function advance(direction) {
    const max = track.scrollWidth - track.clientWidth;
    const positions = [...new Set(cards.map(card => Math.min(max, card.offsetLeft - cards[0].offsetLeft)))];
    const x = track.scrollLeft;
    const next = direction > 0 ? positions.find(p => p > x + 2) ?? 0 : positions.filter(p => p < x - 2).pop() ?? max;
    track.scrollTo({left: next, behavior: motion.matches ? 'instant' : 'smooth'});
  }
  function schedule() {
    clearInterval(timer);
    controls.hidden = track.scrollWidth <= track.clientWidth + 2;
    pauseButton.textContent = paused ? 'Play slideshow' : 'Pause slideshow';
    if (!paused && !hovered && visible && !document.hidden && !controls.hidden) timer = setInterval(() => advance(1), 5000);
  }
  const listeners = new AbortController();
  const on = (target, name, fn) => target.addEventListener(name, fn, {signal: listeners.signal});
  on(controls, 'click', event => {
    const action = event.target.closest('button')?.dataset.slide;
    if (!action) return;
    if (action === 'pause') paused = !paused;
    else { paused = true; advance(action === 'next' ? 1 : -1); }
    schedule();
  });
  on(section, 'pointerenter', e => { hovered = e.pointerType === 'mouse'; schedule(); });
  on(section, 'pointerleave', () => { hovered = false; schedule(); });
  on(track, 'pointerdown', () => { paused = true; schedule(); });
  on(section, 'focusin', e => { if (e.target.matches(':focus-visible')) { paused = true; schedule(); } });
  on(motion, 'change', () => { paused = motion.matches; schedule(); });
  on(document, 'visibilitychange', schedule);
  const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); });
  const size = new ResizeObserver(schedule);
  view.observe(track);
  size.observe(track);
  schedule();
  return () => { clearInterval(timer); listeners.abort(); view.disconnect(); size.disconnect(); };
}

const AQ3 = [
  { l1: 'Your payment gateway.', l2: 'Your brand.', sub: 'Launch a gateway under your own name, logo and domain. Your merchants sign with you; AQ Pay runs the engine underneath.', cta: 'Apply for white-label', href: '/apply-white-label', chips: ['Your logo', 'Your domain', 'Your pricing', 'Sub-partners', 'Merchant portal', 'Fee schedules'], th: 0 },
  { l1: 'Accept every payment.', l2: 'Get paid faster.', sub: 'Cards, UPI, wallets and bank transfers through one integration, with payouts, settlements and reporting in one portal.', cta: 'Apply for a merchant account', href: '/apply', chips: ['Cards', 'UPI', 'Wallets', 'Payouts', 'Settlements', 'Refunds'], th: 3 },
  { l1: 'A merchant account', l2: 'built for your industry.', sub: 'We assess your profile, introduce acquirers that serve your sector and help you through underwriting. Approval is decided by the acquirer.', cta: 'Start your application', href: '/apply', chips: ['iGaming', 'Sports betting', 'Forex', 'Crypto', 'Nutraceuticals', 'Travel'], th: 2 },
  { l1: 'Payments inside', l2: 'your product.', sub: 'One API for payments, merchants and payouts, with signed webhooks and a sandbox to build against today.', cta: 'Read the docs', href: '/developers', chips: ['REST API', 'Webhooks', 'Sandbox', 'Merchants API', 'Split payouts', 'Idempotency'], th: 1 },
];

function initHero3(root) {
  const hero = root.querySelector('.aq3');
  if (!hero) return () => {};
  const ac = new AbortController();
  const on = (t, n, f, o) => t && t.addEventListener(n, f, Object.assign({ signal: ac.signal }, o));
  const tabs = [...hero.querySelectorAll('[role="tab"]')];
  const list = hero.querySelector('[role="tablist"]'), ind = hero.querySelector('.aq3-ind');
  const copy = hero.querySelector('.aq3-copy');
  const l1 = hero.querySelector('.aq3-l1'), l2 = hero.querySelector('.aq3-l2'), sub = hero.querySelector('.aq3-sub');
  const main = hero.querySelector('.aq3-main');
  const chips = [...hero.querySelectorAll('.aq3-chip b')];
  const mchips = hero.querySelector('.aq3-mchips');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  const DUR = 5500;
  const placeInd = () => {
    const t = tabs[+hero.dataset.ps || 0]; if (!t || !ind) return;
    ind.style.setProperty('--ix', t.offsetLeft + 'px'); ind.style.setProperty('--iw', t.offsetWidth + 'px');
    if (list.scrollWidth > list.clientWidth + 2) list.scrollTo({ left: t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  };
  const restartProg = () => { if (!ind) return; const i = ind.querySelector('i'); i.style.animation = 'none'; void i.offsetWidth; i.style.animation = ''; };
  const pick = (i, opts) => {
    opts = opts || {};
    const p = AQ3[i], prev = +hero.dataset.ps; if (!p || i === prev) return;
    hero.dataset.ps = i; hero.dataset.th = p.th;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
    if (opts.focus) tabs[i].focus();
    placeInd(); restartProg();
    l1.textContent = p.l1; l2.textContent = p.l2; sub.textContent = p.sub;
    main.firstChild.textContent = p.cta + ' '; main.setAttribute('href', p.href);
    chips.forEach((c, k) => { c.textContent = p.chips[k]; c.classList.remove('swap'); void c.offsetWidth; c.classList.add('swap'); });
    if (mchips) mchips.innerHTML = p.chips.map(c => '<b>' + c + '</b>').join('');
    copy.classList.remove('swap', 'back'); void copy.offsetWidth; copy.classList.add('swap'); if (opts.back) copy.classList.add('back');
  };
  // auto-cycle until the visitor chooses
  let auto = !reduce, timer = 0, vis = true, hold = false, left = DUR, started = 0;
  const stopAuto = () => { auto = false; clearTimeout(timer); hero.classList.remove('auto', 'paused'); };
  const schedule = () => {
    clearTimeout(timer); if (!auto) return;
    const paused = !vis || hold || document.hidden;
    hero.classList.toggle('paused', paused);
    if (paused) return;
    started = Date.now();
    timer = setTimeout(() => { left = DUR; pick(((+hero.dataset.ps) + 1) % tabs.length); schedule(); }, left);
  };
  const pause = () => { if (!auto || hold) return; left = Math.max(400, left - (Date.now() - started)); hold = true; schedule(); };
  const resume = () => { if (!auto || !hold) return; hold = false; schedule(); };
  if (auto) { hero.classList.add('auto'); hero.style.setProperty('--dur', DUR / 1000 + 's'); }
  tabs.forEach((t, i) => on(t, 'click', () => { stopAuto(); pick(i); }));
  on(list, 'keydown', e => {
    const cur = +hero.dataset.ps, n = tabs.length;
    const k = { ArrowRight: cur + 1, ArrowDown: cur + 1, ArrowLeft: cur - 1, ArrowUp: cur - 1, Home: 0, End: n - 1 }[e.key];
    if (k === undefined) return;
    e.preventDefault(); stopAuto(); pick((k + n) % n, { focus: true, back: k < cur });
  });
  on(list, 'pointerenter', e => { if (e.pointerType === 'mouse') pause(); });
  on(list, 'pointerleave', e => { if (e.pointerType === 'mouse') resume(); });
  on(list, 'focusin', pause); on(list, 'focusout', resume);
  on(document, 'visibilitychange', () => { if (!document.hidden) left = Math.max(400, left); schedule(); });
  const io = new IntersectionObserver(es => es.forEach(e => { const was = vis; vis = e.isIntersecting; if (was !== vis) { if (!vis) left = Math.max(400, left - (Date.now() - started)); schedule(); } }), { threshold: .3 });
  io.observe(hero);
  // swipe between personas on touch
  let sx = 0, sy = 0;
  on(copy, 'touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  on(copy, 'touchend', e => {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const n = tabs.length, cur = +hero.dataset.ps; stopAuto();
    pick(dx < 0 ? (cur + 1) % n : (cur - 1 + n) % n, { back: dx > 0 });
  }, { passive: true });
  placeInd();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeInd);
  if (window.ResizeObserver) { const ro = new ResizeObserver(placeInd); ro.observe(list); ac.signal.addEventListener('abort', () => ro.disconnect()); }
  schedule();
  // motion: pointer on desktop, slow drift on touch screens
  let raf = 0, mx = .5, my = .45;
  const apply = () => { raf = 0; hero.style.setProperty('--mx', mx.toFixed(3)); hero.style.setProperty('--my', my.toFixed(3)); };
  if (!reduce && fine) {
    on(hero, 'pointermove', e => { const r = hero.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; hero.classList.add('hov'); if (!raf) raf = requestAnimationFrame(apply); });
    on(hero, 'pointerleave', () => { mx = .5; my = .45; hero.classList.remove('hov'); if (!raf) raf = requestAnimationFrame(apply); });
  } else if (!reduce) {
    let t0 = performance.now(), loop = 0;
    const tick = now => { loop = 0; if (!vis || document.hidden) return; const t = (now - t0) / 1000; mx = .5 + Math.sin(t * .5) * .32; my = .42 + Math.sin(t * .37 + 1) * .2; apply(); loop = requestAnimationFrame(tick); };
    const kick = () => { if (!loop && vis && !document.hidden) loop = requestAnimationFrame(tick); };
    const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) kick(); }), { threshold: 0 });
    io2.observe(hero); on(document, 'visibilitychange', kick);
    on(hero, 'touchmove', e => { const r = hero.getBoundingClientRect(); t0 = performance.now() - Math.asin(Math.max(-1, Math.min(1, ((e.touches[0].clientX - r.left) / r.width - .5) / .32))) / .5 * 1000; }, { passive: true });
    hero.classList.add('hov');
    ac.signal.addEventListener('abort', () => { cancelAnimationFrame(loop); io2.disconnect(); });
  }
  return () => { ac.abort(); clearTimeout(timer); io.disconnect(); };
}

const XJ = [
  { t: 'Branded checkout', tag: '01 · Checkout', d: 'Hosted pages, embedded fields or your own UI, on your domain, in your colours.', chips: ['Hosted', 'Embedded', 'API'], link: 'White-label gateway', href: '/white-label-gateway', g: ['20%', '30%'] },
  { t: 'Tokenisation', tag: '02 · Security', d: 'Card numbers become tokens before they reach your systems.', chips: ['Hosted fields', 'Network tokens', 'PCI DSS Level 1'], link: 'Security', href: '/white-label-gateway#infrastructure', g: ['80%', '20%'] },
  { t: 'Smart routing', tag: '03 · Orchestration', d: 'Rules pick the processor for each method, country and amount, with cascades on soft declines.', chips: ['Rules', 'Cascades', 'Failover'], link: 'Payment orchestration', href: '/payment-orchestration', g: ['50%', '50%'] },
  { t: 'Risk and 3-D Secure', tag: '04 · Risk', d: 'Screening rules and 3-D Secure decisions before authorisation.', chips: ['Screening', '3-D Secure', 'Chargeback alerts'], link: 'High-risk processing', href: '/high-risk-processing', g: ['20%', '80%'] },
  { t: 'Payouts and settlement', tag: '05 · Money movement', d: 'Payouts, settlements and fees reconciled against every payment.', chips: ['Payouts', 'Settlements', 'Fee schedules'], link: 'Merchant services', href: '/merchant-services', g: ['80%', '75%'] },
  { t: 'Reporting and AI operations', tag: '06 · Insight', d: 'Reports, exports and an assistant that explains declines and trends in plain words.', chips: ['Reports', 'Exports', 'AI assistant'], link: 'See the portal', href: '#portal-tour', g: ['50%', '15%'] },
];
const XC = [
  'curl https://sandbox.api.yourbrand.example/v1/payments \\\n  -H "Authorization: Bearer sk_sandbox_…" \\\n  -H "Idempotency-Key: order-8841" \\\n  -H "Content-Type: application/json" \\\n  -d \'{ "amount": 12800, "currency": "EUR",\n        "payment_method": { "token": "tok_…" } }\'',
  'const res = await fetch("https://sandbox.api.yourbrand.example/v1/payments", {\n  method: "POST",\n  headers: {\n    Authorization: "Bearer sk_sandbox_…",\n    "Idempotency-Key": "order-8841",\n  },\n  body: JSON.stringify({ amount: 12800, currency: "EUR",\n    payment_method: { token: "tok_…" } }),\n});',
  'res = requests.post(\n    "https://sandbox.api.yourbrand.example/v1/payments",\n    headers={"Authorization": "Bearer sk_sandbox_…",\n             "Idempotency-Key": "order-8841"},\n    json={"amount": 12800, "currency": "EUR",\n          "payment_method": {"token": "tok_…"}},\n)',
];

function initInteractive(root) {
  const ac = new AbortController(), timers = [];
  const on = (t, n, f, o) => t && t.addEventListener(n, f, Object.assign({ signal: ac.signal }, o));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = (el, f) => { if (!el) return; const o = new IntersectionObserver(es => es.forEach(e => f(e.isIntersecting)), { threshold: .25 }); o.observe(el); ac.signal.addEventListener('abort', () => o.disconnect()); };

  // 1. brand configurator
  const xb = root.querySelector('#brand');
  if (xb) {
    const input = xb.querySelector('.xb-in-name'), r = xb.querySelector('.xb-r');
    input.maxLength = 24; input.value = 'Northwind Pay';
    const lum = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0); };
    const paint = () => {
      const name = input.value.trim() || 'Your Brand';
      xb.querySelectorAll('[data-b="name"]').forEach(e => { e.textContent = name; });
      xb.querySelectorAll('[data-b="init"]').forEach(e => { e.textContent = name[0].toUpperCase(); });
      xb.querySelectorAll('[data-b="slug"]').forEach(e => { e.textContent = name.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'yourbrand'; });
    };
    on(input, 'input', paint);
    xb.querySelectorAll('.xb-sw button').forEach(b => on(b, 'click', () => {
      xb.querySelectorAll('.xb-sw button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      const c = b.dataset.c; r.style.setProperty('--bc', c); r.style.setProperty('--bi', lum(c) > .4 ? '#060A14' : '#FFFFFF');
      if (!reduce) { r.classList.remove('flash'); void r.offsetWidth; r.classList.add('flash'); }
    }));
    paint();
  }

  // 5. portal tour
  const xt = root.querySelector('#portal-tour');
  if (xt) {
    const view = xt.querySelector('.xt-view'), zoom = xt.querySelector('.xt-zoom');
    const T = ['.xt-g3 > div', '.xt-main > .xt-box', '.xt-g2 > div', '.xt-g2 > div:last-child'].map(q => zoom.querySelector(q));
    const dots = [...xt.querySelectorAll('.xt-dot')];
    let O = [];
    const place = () => {
      const at = el => { let x = 0, y = 0, n = el; while (n && n !== zoom) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return [x, y]; };
      O = T.map(el => { if (!el) return '50% 50%'; const [x, y] = at(el); return (x / zoom.offsetWidth * 100).toFixed(1) + '% ' + (y / zoom.offsetHeight * 100).toFixed(1) + '%'; });
      dots.forEach((d, i) => { const [x, y] = O[i].split(' '); d.style.setProperty('--x', x); d.style.setProperty('--y', y); });
      if (cur >= 0) zoom.style.setProperty('--o', O[cur]);
    };
    let cur = -1;
    place(); if (window.ResizeObserver) { const ro = new ResizeObserver(place); ro.observe(view); ac.signal.addEventListener('abort', () => ro.disconnect()); }
    const pick = i => {
      cur = cur === i ? -1 : i;
      zoom.style.setProperty('--z', cur < 0 ? 1 : 1.5); zoom.style.setProperty('--o', cur < 0 ? '50% 50%' : O[cur]);
      view.classList.toggle('zoomed', cur >= 0);
      xt.querySelectorAll('.xt-dot').forEach(d => d.classList.toggle('on', +d.dataset.s === cur));
      xt.querySelectorAll('.xt-card').forEach(c => c.setAttribute('aria-pressed', +c.dataset.s === cur ? 'true' : 'false'));
    };
    xt.querySelectorAll('[data-s]').forEach(b => on(b, 'click', () => pick(+b.dataset.s)));
  }

  // 2. scroll journey
  const xj = root.querySelector('#journey');
  if (xj) {
    const card = xj.querySelector('.xj-card'), c = xj.querySelector('.xj-c'), btns = [...xj.querySelectorAll('.xj-steps button')];
    let j = 0;
    const show = (i, force) => {
      if (i === j && !force) return; j = i; const s = XJ[i];
      xj.style.setProperty('--j', i); card.style.setProperty('--gx', s.g[0]); card.style.setProperty('--gy', s.g[1]);
      xj.querySelector('.xj-n').textContent = (i + 1) + ' / 6';
      btns.forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      c.querySelector('.xj-tag').textContent = s.tag; c.querySelector('.xj-t').textContent = s.t; c.querySelector('.xj-d').textContent = s.d;
      const chips = c.querySelectorAll('.xj-chips span'); s.chips.forEach((t, k) => { if (chips[k]) chips[k].textContent = t; });
      const a = c.querySelector('.xj-a'); a.textContent = s.link + ' →'; a.setAttribute('href', s.href);
      if (!reduce) { c.classList.remove('swap'); void c.offsetWidth; c.classList.add('swap'); }
    };
    const sticky = () => getComputedStyle(xj.querySelector('.xj-stick')).position === 'sticky';
    const onScroll = () => {
      if (!sticky()) return;
      const r = xj.getBoundingClientRect(), span = xj.offsetHeight - innerHeight;
      if (span > 0) show(Math.max(0, Math.min(5, Math.floor(Math.min(.999, Math.max(0, -r.top + 72) / span) * 6))));
    };
    on(window, 'scroll', onScroll, { passive: true });
    btns.forEach((b, i) => on(b, 'click', () => {
      if (sticky()) { const top = xj.getBoundingClientRect().top + scrollY - 72, span = xj.offsetHeight - innerHeight; scrollTo({ top: top + span * (i + .5) / 6, behavior: reduce ? 'auto' : 'smooth' }); }
      else show(i);
    }));
    onScroll();
  }

  // 3. break a processor
  const xr = root.querySelector('#routing');
  if (xr) {
    const sw = xr.querySelector('.xr-sw'), map = xr.querySelector('.xr-map'), sent = xr.querySelector('[data-r="sent"]'), re = xr.querySelector('[data-r="re"]'), lab = sw.querySelector('span');
    let out = false, ns = 0, nr = 0, vis = false;
    on(sw, 'click', () => { out = !out; sw.setAttribute('aria-checked', out ? 'true' : 'false'); map.dataset.out = out ? '1' : '0'; lab.textContent = out ? 'Processor A is down. Turn it back on' : 'Simulate an outage on Processor A'; });
    seen(xr, v => { vis = v; });
    timers.push(setInterval(() => { if (!vis || document.hidden) return; ns++; if (out && ns % 2) nr++; sent.textContent = ns.toLocaleString('en-US'); re.textContent = nr.toLocaleString('en-US'); }, 450));
  }

  // 4. code console
  const xc = root.querySelector('.xc');
  if (xc) {
    const out = xc.querySelector('.xc-t'), resp = xc.querySelector('.xc-resp');
    resp.textContent = '→ 200 {\n  "id": "pay_…",\n  "status": "authorized",\n  "route": { "provider": "acquirer_a", "attempt": 1 }\n}';
    let lang = 0, typer = 0, hk = [], started = false;
    const run = () => {
      clearInterval(typer); hk.forEach(clearTimeout); xc.classList.remove('resp', 'hook');
      const code = XC[lang]; let n = 0;
      const done = () => { out.textContent = code; hk = [setTimeout(() => xc.classList.add('resp'), 350), setTimeout(() => xc.classList.add('hook'), 1300)]; };
      if (reduce) return done();
      out.textContent = '';
      typer = setInterval(() => { n = Math.min(code.length, n + 3); out.textContent = code.slice(0, n); if (n >= code.length) { clearInterval(typer); done(); } }, 22);
    };
    xc.querySelectorAll('.xc-tabs button').forEach(b => on(b, 'click', () => { lang = +b.dataset.l; xc.querySelectorAll('.xc-tabs button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); run(); }));
    on(xc.querySelector('.xc-re'), 'click', run);
    seen(xc, v => { if (v && !started) { started = true; run(); } });
    ac.signal.addEventListener('abort', () => { clearInterval(typer); hk.forEach(clearTimeout); });
  }
  return () => { ac.abort(); timers.forEach(clearInterval); };
}

function initCta(root) {
  const card = root.querySelector('#demo .xv');
  if (!card) return () => {};
  const ac = new AbortController(), timers = [];
  const on = (t, n, f) => t && t.addEventListener(n, f, { signal: ac.signal });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = card.querySelector('.xv-stage');
  const B = [['Northwind Pay', '#3B5BDB'], ['Acme Payments', '#0F8A6A'], ['Orbit Pay', '#7C3AED'], ['Lumen Checkout', '#D9480F'], ['Harbor Pay', '#0E7490']];
  let i = 0, vis = false;
  const paint = () => {
    const [name, c] = B[i];
    card.style.setProperty('--bc', c);
    card.querySelectorAll('[data-b="name"]').forEach(e => { e.textContent = name; });
    card.querySelectorAll('[data-b="init"]').forEach(e => { e.textContent = name[0]; });
    card.querySelectorAll('[data-b="slug"]').forEach(e => { e.textContent = name.toLowerCase().replace(/[^a-z0-9]+/g, ''); });
    stage.classList.remove('swap'); void stage.offsetWidth; stage.classList.add('swap');
  };
  const io = new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; }), { threshold: .3 });
  io.observe(card);
  if (!reduce) timers.push(setInterval(() => { if (vis && !document.hidden) { i = (i + 1) % B.length; paint(); } }, 2800));
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    let raf = 0, mx = .5, my = .5;
    const apply = () => { raf = 0; card.style.setProperty('--mx', mx.toFixed(3)); card.style.setProperty('--my', my.toFixed(3)); };
    on(card, 'pointermove', e => { const r = card.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; if (!raf) raf = requestAnimationFrame(apply); });
    on(card, 'pointerleave', () => { mx = .5; my = .5; if (!raf) raf = requestAnimationFrame(apply); });
  }
  return () => { ac.abort(); io.disconnect(); timers.forEach(clearInterval); };
}
