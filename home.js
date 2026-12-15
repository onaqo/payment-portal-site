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
  return function () { io.disconnect(); stopSlides(); stopHero(); };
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
  const on = (t, n, f, o) => t.addEventListener(n, f, Object.assign({ signal: ac.signal }, o));
  const tabs = [...hero.querySelectorAll('[role="tab"]')];
  const copy = hero.querySelector('.aq3-copy');
  const l1 = hero.querySelector('.aq3-l1'), l2 = hero.querySelector('.aq3-l2'), sub = hero.querySelector('.aq3-sub');
  const main = hero.querySelector('.aq3-main');
  const chips = [...hero.querySelectorAll('.aq3-chip b')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const pick = (i, focus) => {
    const p = AQ3[i]; if (!p || String(i) === hero.dataset.ps) return;
    hero.dataset.ps = i; hero.dataset.th = p.th;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
    if (focus) tabs[i].focus();
    l1.textContent = p.l1; l2.textContent = p.l2; sub.textContent = p.sub;
    main.firstChild.textContent = p.cta + ' '; main.setAttribute('href', p.href);
    chips.forEach((c, k) => { c.textContent = p.chips[k]; c.classList.remove('swap'); });
    copy.classList.remove('swap'); void copy.offsetWidth; copy.classList.add('swap');
    chips.forEach(c => c.classList.add('swap'));
  };
  tabs.forEach((t, i) => on(t, 'click', () => pick(i)));
  on(hero.querySelector('[role="tablist"]'), 'keydown', e => {
    const cur = +hero.dataset.ps, n = tabs.length;
    const k = { ArrowRight: cur + 1, ArrowDown: cur + 1, ArrowLeft: cur - 1, ArrowUp: cur - 1, Home: 0, End: n - 1 }[e.key];
    if (k === undefined) return;
    e.preventDefault(); pick((k + n) % n, true);
  });
  if (matchMedia('(pointer:fine)').matches && !reduce.matches) {
    let raf = 0, mx = .5, my = .45;
    const apply = () => { raf = 0; hero.style.setProperty('--mx', mx.toFixed(3)); hero.style.setProperty('--my', my.toFixed(3)); };
    on(hero, 'pointermove', e => { const r = hero.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; hero.classList.add('hov'); if (!raf) raf = requestAnimationFrame(apply); });
    on(hero, 'pointerleave', () => { mx = .5; my = .45; hero.classList.remove('hov'); if (!raf) raf = requestAnimationFrame(apply); });
  }
  return () => ac.abort();
}
