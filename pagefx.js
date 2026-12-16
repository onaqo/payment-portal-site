/* AQ Pay inner-page motion kit: adds classes and pointer tracking to existing markup. */
(function () {
  if (window.__pfx) return; window.__pfx = 1;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer:fine)').matches;
  var CARD = '[style*="background: rgba(19, 29, 54"],[style*="background: rgba(255, 255, 255, 0.03)"],[style*="background:rgba(19,29,54"],[style*="background:rgba(255,255,255,.03)"]';

  function enhance(root) {
    var main = root.querySelector('main'); if (!main) return false;
    if (main.__pfx) return true; main.__pfx = 1;
    var hero = main.querySelector(':scope > section'); if (hero) hero.classList.add('pfx-hero');
    main.querySelectorAll(':scope > section').forEach(function (s, i) { if (i > 1) s.classList.add('pfx-sec'); });
    main.querySelectorAll(CARD).forEach(function (c) {
      if (c.closest('.pfx-hero') && c.querySelector('[style*="grid"]')) return; // hero panels stay still
      if (c.offsetWidth > 900) return;
      c.classList.add('pfx-card');
    });
    main.querySelectorAll('[data-reveal]').forEach(function (r) {
      var g = r.matches('[style*="grid"]') ? r : null;
      if (g && g.children.length > 2) { g.classList.add('pfx-stag'); [].forEach.call(g.children, function (k, i) { k.style.setProperty('--i', i); }); }
    });
    main.querySelectorAll('[style*="letter-spacing: 0.18em"],[style*="letter-spacing:.18em"]').forEach(function (e) { e.classList.add('pfx-eye'); });
    main.querySelectorAll('section:not(.pfx-hero) h2').forEach(function (h) { h.classList.add('pfx-h2'); });
    buttons(main);
    // step rows (01, 02 …) get a connector line
    main.querySelectorAll('.pfx-stag').forEach(function (g) {
      var first = g.firstElementChild && g.firstElementChild.firstElementChild;
      if (first && /^0?1$/.test((first.textContent || '').trim()) && g.children.length >= 3 && g.children.length <= 5) g.classList.add('pfx-steps');
    });
    // white-label provisioning panel
    if (hero) {
      var lab = [].find.call(hero.querySelectorAll('span'), function (s) { return /what you license/i.test(s.textContent); });
      var grid = lab && lab.closest('[style*="border-radius: 26px"]') && lab.closest('[style*="border-radius: 26px"]').querySelector('[style*="grid"]');
      if (grid) provision(grid);
    }
    var h = [].find.call(main.querySelectorAll('h2'), function (x) { return /sub-partners/i.test(x.textContent); });
    if (h) tree(h.parentNode);
    if (fine && !reduce) track(main, hero);
    return true;
  }

  function buttons(main) {
    var ARW = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var cands = [].filter.call(main.querySelectorAll('a'), function (a) {
      if (a.classList.contains('aq-demo') || a.closest('.pfx-card') || a.closest('nav')) return false;
      var cs = getComputedStyle(a);
      return parseFloat(cs.borderTopLeftRadius) >= 100 && parseFloat(cs.paddingLeft) >= 18 && parseFloat(cs.paddingTop) >= 12 && a.offsetHeight >= 40;
    });
    var groups = new Map();
    cands.forEach(function (a) { var p = a.parentNode; if (!groups.has(p)) groups.set(p, []); groups.get(p).push(a); });
    groups.forEach(function (list, p) {
      if (list.length === p.children.length) p.classList.add('pfx-bg');
      list.forEach(function (a, i) {
        var ext = a.target === '_blank';
        a.classList.add('pfx-b', i === 0 ? 'pfx-b1' : i === 1 ? 'pfx-b2' : 'pfx-b3');
        if (!a.querySelector('.pfx-ar') && !/[→↗]\s*$/.test(a.textContent)) { var s = document.createElement('span'); s.className = 'pfx-ar'; s.innerHTML = ARW; if (ext) s.classList.add('ext'); a.appendChild(s); }
      });
    });
    main.querySelectorAll('.aq-demo').forEach(function (a) { a.classList.add('pfx-demo'); });
  }

  function provision(grid) {
    grid.classList.add('pfx-prov');
    var items = [].slice.call(grid.children), n = items.length;
    var bar = document.createElement('div'); bar.className = 'pfx-provbar'; bar.innerHTML = '<i></i>';
    var lab = document.createElement('div'); lab.className = 'pfx-provlab'; lab.innerHTML = '<span>Provisioning your tenant · example</span><b>0 / ' + n + '</b>';
    grid.parentNode.appendChild(bar); grid.parentNode.appendChild(lab);
    var k = 0;
    function step() {
      if (k < n) {
        items.forEach(function (x) { x.classList.remove('hot'); });
        items[k].classList.add('on', 'hot'); k++;
        bar.style.setProperty('--p', (k / n * 100) + '%');
        lab.querySelector('b').textContent = k === n ? 'Ready' : k + ' / ' + n;
        setTimeout(step, reduce ? 0 : 420);
      } else {
        items.forEach(function (x) { x.classList.remove('hot'); });
        if (!reduce) setTimeout(function () { items.forEach(function (x) { x.classList.remove('on'); }); k = 0; bar.style.setProperty('--p', '0%'); lab.querySelector('b').textContent = '0 / ' + n; setTimeout(step, 700); }, 6000);
      }
    }
    setTimeout(step, reduce ? 0 : 1400);
  }

  function tree(col) {
    var P = [['M200 52 C200 90 90 90 90 128', 0], ['M200 52 C200 90 310 90 310 128', 1], ['M90 160 C90 196 40 196 40 232', 2], ['M90 160 C90 196 140 196 140 232', 3], ['M310 160 C310 196 260 196 260 232', 4], ['M310 160 C310 196 360 196 360 232', 5]];
    var paths = P.map(function (p) { return '<path class="ln" d="' + p[0] + '" style="--i:' + p[1] + '"/>' + (reduce ? '' : '<circle r="3.5" class="pk"><animateMotion dur="' + (2.4 + p[1] * .3) + 's" begin="' + (p[1] * .4) + 's" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path="' + p[0] + '"/></circle>'); }).join('');
    var node = function (x, y, w, t, cls) { return '<g class="nd ' + cls + '"><rect x="' + (x - w / 2) + '" y="' + (y - 16) + '" width="' + w + '" height="32" rx="16"/><text x="' + x + '" y="' + (y + 4.5) + '">' + t + '</text></g>'; };
    var svg = '<svg viewBox="0 0 400 260" role="img" aria-label="Example hierarchy: your brand, two sub-partners, four merchants">' + paths +
      node(200, 36, 128, 'Your brand', 'top') + node(90, 144, 116, 'Sub-partner A', 'mid') + node(310, 144, 116, 'Sub-partner B', 'mid') +
      node(40, 244, 72, 'Merchant', 'leaf') + node(140, 244, 72, 'Merchant', 'leaf') + node(260, 244, 72, 'Merchant', 'leaf') + node(360, 244, 72, 'Merchant', 'leaf') + '</svg>';
    var d = document.createElement('div'); d.className = 'pfx-tree'; d.innerHTML = svg + '<p>Example structure · payments flow up to your portal</p>';
    col.appendChild(d);
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { d.classList.add('in'); io.disconnect(); } }); }, { threshold: .3 });
    io.observe(d);
  }

  function track(main, hero) {
    var raf = 0, last = null;
    main.addEventListener('pointermove', function (e) {
      last = e; if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0; var ev = last;
        if (hero && hero.contains(ev.target)) { var r = hero.getBoundingClientRect(); hero.style.setProperty('--mx', ((ev.clientX - r.left) / r.width).toFixed(3)); hero.style.setProperty('--my', ((ev.clientY - r.top) / r.height).toFixed(3)); }
        var c = ev.target.closest && ev.target.closest('.pfx-card');
        if (c) { var b = c.getBoundingClientRect(), x = (ev.clientX - b.left) / b.width, y = (ev.clientY - b.top) / b.height;
          c.style.setProperty('--cx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--cy', (y * 100).toFixed(1) + '%');
          c.style.setProperty('--ry', ((x - .5) * 6).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 6).toFixed(2) + 'deg'); }
      });
    }, { passive: true });
  }

  function boot() {
    var tries = 0;
    (function wait() {
      var root = document.getElementById('dc-root');
      if (root && root.querySelector('main section') && !document.getElementById('pre')) { if (enhance(root)) return; }
      if (++tries < 200) setTimeout(wait, 100);
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
