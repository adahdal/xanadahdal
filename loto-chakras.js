/* Escena decorativa de scroll: lotos concéntricos que se abren con el scroll (transform/opacity, rAF pasivo). */
(function () {
  'use strict';
  var sec = document.querySelector('.xd-lotus');
  if (!sec) return;
  var host = sec.querySelector('.xd-lotus-layers'), cam = sec.querySelector('.xd-lotus-cam'), glow = sec.querySelector('.xd-lotus-glow');
  var NS = 'http://www.w3.org/2000/svg';
  function el(n, at, p) { var e = document.createElementNS(NS, n); for (var k in at) e.setAttribute(k, at[k]); if (p) p.appendChild(e); return e; }
  /* n pétalos, radio de la base r0, largo L, semiancho w, desfase de ángulo, color mineral, giro de apertura */
  var R = [
    { n: 4,  r0: 34,  L: 120, w: 47, off: 45, c: '139,106,74',  k: '14deg' },
    { n: 6,  r0: 70,  L: 152, w: 54, off: 30, c: '166,124,98',  k: '-12deg' },
    { n: 10, r0: 122, L: 170, w: 50, off: 18, c: '184,148,90',  k: '10deg' },
    { n: 12, r0: 170, L: 198, w: 55, off: 15, c: '122,148,120', k: '-9deg' },
    { n: 16, r0: 230, L: 220, w: 52, off: 0,  c: '111,139,150', k: '7deg' },
    { n: 2,  r0: 58,  L: 412, w: 74, off: 90, c: '127,120,153', k: '-5deg', ajna: 1 },
    { n: 40, r0: 404, L: 88,  w: 21, off: 0,  c: '212,170,114', k: '3deg', fine: 1 }
  ];
  var rings = [], dots = [], sv = [];
  function layer() { var s = el('svg', { 'class': 'xd-lotus-layer', viewBox: '-560 -560 1120 1120', focusable: 'false', 'aria-hidden': 'true' }, host); sv.push(s); return s; }
  function petal(o) { var L = o.L, w = o.w; /* pétalo de loto: vientre lleno y punta fina */
    return 'M0 0C' + (.7 * w) + ' ' + (-.08 * L) + ' ' + (1.16 * w) + ' ' + (-.5 * L) + ' 0 ' + (-L) + 'C' + (-1.16 * w) + ' ' + (-.5 * L) + ' ' + (-.7 * w) + ' ' + (-.08 * L) + ' 0 0Z'; }
  function jit(i, s) { return Math.sin(i * 12.9898 + s * 78.233) * 1.2; }
  /* orden de pintado: corona al fondo, lotos interiores por delante */
  var order = [6, 5, 4, 3, 2, 1, 0];
  order.forEach(function (idx) {
    var o = R[idx], id = 'lp' + idx;
    var svg = layer(), defs = el('defs', {}, svg);
    var grad = el('linearGradient', { id: 'lg' + idx, x1: 0, y1: 1, x2: 0, y2: 0 }, defs);
    el('stop', { offset: 0, 'stop-color': 'rgb(' + o.c + ')', 'stop-opacity': .03 }, grad);
    el('stop', { offset: 1, 'stop-color': 'rgb(' + o.c + ')', 'stop-opacity': o.fine ? .14 : .26 }, grad);
    el('path', { id: id, d: petal(o) }, defs);
    var g = el('g', { 'class': 'lr' }, svg); g.style.setProperty('--k', o.k);
    var rows = o.fine ? 2 : 1;
    for (var row = 0; row < rows; row++) {
      var n = o.fine ? 48 : o.n, r0 = o.r0 + row * 0;
      for (var i = 0; i < n; i++) {
        var u = el('use', { href: '#' + id, 'class': 'lp' }, g);
        var a = o.off + (row ? 180 / n : 0) + i * 360 / n + jit(i, idx);
        u.setAttribute('fill', 'url(#lg' + idx + ')');
        u.style.cssText = '--a:' + a.toFixed(2) + ';--r:' + (o.fine && row ? r0 + 4 : r0) + ';--d:' + (i / n + (row ? .08 : 0)).toFixed(3) + '';
        if (o.fine && row) u.style.setProperty('--s', '12deg');
      }
    }
    rings[idx] = g;
  });
  /* circulos finos y siete puntos (decorativos): uno por cada loto */
  var ring = el('g', {}, layer());
  [[512, 1], [528, 2]].forEach(function (c, i) { var ci = el('circle', { r: c[0], 'class': 'lc' }, ring); });
  for (var d = 0; d < 7; d++) { var ang = (-90 + d * 360 / 7) * Math.PI / 180; dots[d] = el('circle', { cx: (Math.cos(ang) * 520).toFixed(1), cy: (Math.sin(ang) * 520).toFixed(1), r: 3.4, 'class': 'ld' }, ring); }
  var circles = ring.querySelectorAll('.lc');

  function set(i, v) { rings[i].style.setProperty('--e', v.toFixed(3)); dots[i].style.setProperty('--e', v.toFixed(3)); }
  function ss(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { for (var i = 0; i < 7; i++) set(i, 1); for (var j = 0; j < circles.length; j++) circles[j].style.setProperty('--e', 1); return; }

  var ticking = false, last = [], lastP = -1;
  function update() {
    ticking = false;
    if (sec.classList.contains('xd3')) return; /* la escena 3D toma el control */
    var r = sec.getBoundingClientRect(), vh = window.innerHeight, span = r.height - vh;
    var p = span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 1;
    if (r.bottom < -50 || r.top > vh + 50) return;
    if (Math.abs(p - lastP) < .0005) return; lastP = p;
    for (var i = 0; i < 7; i++) { var e = ss(i * .112, i * .112 + .3, p); var q = Math.round(e * 500); if (last[i] !== q) { last[i] = q; set(i, e); } }
    var pe = ss(0, 1, p);
    for (var j = 0; j < circles.length; j++) circles[j].style.setProperty('--e', ss(.5, 1, p).toFixed(3));
    cam.style.transform = 'rotate(' + (-8 * (1 - pe)).toFixed(2) + 'deg)';
    glow.style.opacity = (.15 + .85 * ss(.05, .8, p)).toFixed(3);
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', function () { lastP = -1; req(); }, { passive: true });
  update();
})();
