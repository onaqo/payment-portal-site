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
    if (hero) { liveTable(hero); servicePath(hero); routeMap(hero); gatewayDemo(hero); }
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

  function liveTable(hero) {
    var lab = [].find.call(hero.querySelectorAll('span'), function (x) { return /^\s*SAMPLE DATA\s*$/i.test(x.textContent); });
    var panel = lab && lab.closest('[style*="border-radius: 26px"]'); if (!panel || !/Sample Merchant/.test(panel.textContent)) return;
    panel.classList.add('pfx-live'); lab.classList.add('pfx-livelab'); lab.textContent = 'Live feed · sample data';
    var rows = [].slice.call(panel.children).slice(2);
    var tn = function (st) { return st.querySelector('.sc-interp') || [].filter.call(st.childNodes, function (x) { return x.nodeType === 3 && x.nodeValue.trim(); }).pop(); };
    rows = rows.filter(function (r) { return r.children[3] && tn(r.children[3]); });
    var orig = rows.map(function (r) { var st = r.children[3]; return [tn(st).textContent, st.firstElementChild.style.background]; });
    var NEXT = { 'Pending': ['Authorized', '#6E9BFF'], 'Authorized': ['Captured', '#3DDC97'] };
    var k = 0, vis = false;
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(panel);
    setInterval(function () {
      if (!vis || document.hidden || reduce) return;
      var r = rows[k % rows.length], st = r.children[3], cur = tn(st).textContent.trim();
      rows.forEach(function (x) { x.classList.remove('pfx-hot'); }); r.classList.add('pfx-hot');
      var n = NEXT[cur];
      if (n) { tn(st).textContent = n[0]; st.firstElementChild.style.background = n[1]; r.classList.remove('pfx-flash'); void r.offsetWidth; r.classList.add('pfx-flash'); }
      k++;
      if (k % (rows.length * 3) === 0) rows.forEach(function (x, i) { var t = x.children[3]; tn(t).textContent = orig[i][0]; t.firstElementChild.style.background = orig[i][1]; });
    }, 1500);
  }

  function servicePath(hero) {
    if (!/high-risk/.test(location.pathname)) return;
    var col = [].find.call(hero.querySelectorAll('[style*="display: grid"]'), function (g) { return g.children.length >= 5 && /consultation/i.test(g.textContent); });
    if (!col) return;
    col.classList.add('pfx-path'); var items = [].slice.call(col.children);
    var step = 0;
    setInterval(function () { if (document.hidden || reduce) return; if (step > items.length) step = 0; items.forEach(function (x, j) { x.classList.toggle('on', j === step); x.classList.toggle('done', j < step); }); col.style.setProperty('--p', (Math.min(step, items.length - 1) / (items.length - 1) * 100) + '%'); step++; }, 1400);
  }

  function routeMap(hero) {
    var svg = [].find.call(hero.querySelectorAll('svg'), function (x) { return /Your API call/.test(x.textContent); }); if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    svg.classList.add('pfx-route');
    var paths = [].slice.call(svg.querySelectorAll('path')), dots = svg.querySelectorAll('circle');
    paths.forEach(function (p, i) { p.classList.add('rp' + i); });
    if (dots[0]) dots[0].classList.add('st0'); if (dots[3]) dots[3].classList.add('st3');
    var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'pk');
    if (!reduce) paths.forEach(function (p, i) {
      [0, 1].forEach(function (n) {
        var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '3.5'); c.setAttribute('class', 'k' + i);
        var m = document.createElementNS(NS, 'animateMotion'); m.setAttribute('dur', (1.8 + i * .2) + 's'); m.setAttribute('begin', (n * .9 + i * .3) + 's'); m.setAttribute('repeatCount', 'indefinite'); m.setAttribute('path', p.getAttribute('d'));
        c.appendChild(m); g.appendChild(c);
      });
      if (i === 3) [0, 1].forEach(function (n) { var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '3.5'); c.setAttribute('class', 'kx'); var m = document.createElementNS(NS, 'animateMotion'); m.setAttribute('dur', '1.6s'); m.setAttribute('begin', (n * .8 + .4) + 's'); m.setAttribute('repeatCount', 'indefinite'); m.setAttribute('path', p.getAttribute('d')); c.appendChild(m); g.appendChild(c); });
    });
    svg.appendChild(g);
    var t = document.createElementNS(NS, 'text'); t.setAttribute('x', '20'); t.setAttribute('y', '22'); t.setAttribute('class', 'msg'); t.textContent = 'All routes healthy'; svg.appendChild(t);
    if (reduce) return;
    var out = false;
    setInterval(function () { if (document.hidden) return; out = !out; svg.classList.toggle('out', out); t.textContent = out ? 'Acquirer A down · rerouting to backup' : 'All routes healthy'; }, 4200);
  }

  function gatewayDemo(hero) {
    var d = hero.querySelector('.pg-demo'); if (!d) return;
    var tabs = d.querySelectorAll('.pg-tabs span'), fl = d.querySelector('.pg-fl'), fv = d.querySelector('.pg-fv'), pay = d.querySelector('.pg-pay'), life = d.querySelectorAll('.pg-life span'), hook = d.querySelector('.pg-hook');
    var M = [['Card number', '•••• 4242', 'card'], ['UPI app', 'pay@bank', 'upi'], ['Link sent to', 'customer@example.com', 'link']];
    var EV = ['payment.authorized', 'payment.captured', 'payment.refunded'];
    var m = 0, s = -1;
    var show = function () {
      tabs.forEach(function (t, i) { t.classList.toggle('on', i === m); });
      fl.textContent = M[m][0]; fv.textContent = M[m][1];
      life.forEach(function (l, i) { l.classList.toggle('on', i <= s); });
      pay.classList.toggle('ok', s >= 0); pay.textContent = s < 0 ? 'Pay $250.00' : s === 2 ? 'Refunded ✓' : 'Paid ✓';
      hook.innerHTML = s < 0 ? '<b>webhook</b> · waiting for payment' : '<b>webhook</b> · ' + EV[s] + ' · signature valid';
    };
    show();
    if (reduce) return;
    setInterval(function () { if (document.hidden) return; s++; if (s > 2) { s = -1; m = (m + 1) % M.length; } show(); }, 1600);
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
