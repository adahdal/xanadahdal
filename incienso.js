/* Palo santo con humo que acompaña el scroll entre secciones. Decorativo (aria-hidden), sin bloquear el desplazamiento.
   Solo se activa en escritorio, sin movimiento reducido ni ahorro de datos; sin JS la página no cambia. */
(function () {
  var mq = window.matchMedia;
  if (!mq || mq('(prefers-reduced-motion: reduce)').matches) return;
  var wide = mq('(min-width: 1200px)');
  var conn = navigator.connection || {};
  if (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || '')) return;
  var es = (document.documentElement.lang || 'es').slice(0, 2) !== 'en';
  var T = es ? { off: 'Ocultar humo', on: 'Mostrar humo' } : { off: 'Hide smoke', on: 'Show smoke' };
  var root, fade, smoke, stick, btn, built = false, hidden = false, ticking = false, dark = false, blocked = false, lastProbe = 0, lastBlockChange = 0;

  function build() {
    if (built) return; built = true;
    root = document.createElement('div'); root.className = 'xd-inc'; root.setAttribute('aria-hidden', 'true');
    root.innerHTML = '<div class="xd-inc-fade"><img class="xd-inc-stick" src="incienso-palo-santo-real.webp" width="200" height="585" alt="" decoding="async">' +
      '<div class="xd-inc-smoke-wrap"><img class="xd-inc-smoke" src="incienso-humo-real.webp" width="370" height="555" alt="" decoding="async"></div></div>';
    document.body.appendChild(root);
    fade = root.querySelector('.xd-inc-fade'); smoke = root.querySelector('.xd-inc-smoke'); stick = root.querySelector('.xd-inc-stick');
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'xd-inc-btn is-on';
    btn.textContent = T.off; /* el nombre accesible es el texto visible, que cambia con el estado; sin aria-pressed */
    btn.addEventListener('click', function () {
      hidden = !hidden; btn.textContent = hidden ? T.on : T.off; update();
    });
    document.body.appendChild(btn);
  }
  /* Cada 120 ms como maximo: (1) si el fondo bajo el humo es oscuro, aclara un poco el humo; (2) si bajo el palo o el humo hay texto, botones,
     imagenes u otros elementos de contenido, los desvanece para no taparlos. */
  var CONTENT = /^(P|H[1-6]|A|BUTTON|LI|IMG|PICTURE|VIDEO|INPUT|TEXTAREA|SELECT|LABEL|SUMMARY|FIGCAPTION|BLOCKQUOTE|SVG|TH|TD|IFRAME|SPAN|STRONG|EM|B|I|SMALL|DT|DD|CODE|FORM)$/i;
  function isContent(el) {
    if (!el || el === document.body || el === document.documentElement) return false;
    if (CONTENT.test(el.tagName) || (el.namespaceURI && el.namespaceURI.indexOf('svg') > -1)) return true;
    for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) return true;
    return false;
  }
  function probe(tipX, tipY, H, W, lean, side) {
    var now = Date.now(); if (now - lastProbe < 120) return; lastProbe = now;
    var vw = window.innerWidth, vh = window.innerHeight, ca = Math.cos(lean * Math.PI / 180), sa = Math.sin(lean * Math.PI / 180);
    function at(dx, dy) { /* punto local (relativo a la punta) -> pantalla */
      var x = side * dx, y = dy;
      return [tipX + ca * x - sa * y, tipY + sa * x + ca * y];
    }
    var pts = [at(0.05 * W, 0.08 * H), at(0.19 * W, 0.3 * H), at(0.32 * W, 0.5 * H), at(0.44 * W, 0.68 * H), at(-0.1 * W, 0.3 * H), at(0.5 * W, 0.3 * H), at(0.3 * W, 0.6 * H), at(0.64 * W, 0.45 * H), at(0.6 * W, 0.72 * H),
      at(0, -0.15 * H), at(-0.05 * W, -0.4 * H), at(-0.5 * W, -0.6 * H), at(-1.0 * W, -0.7 * H), at(-1.5 * W, -0.65 * H)];
    var hit = false;
    for (var i = 0; i < pts.length && !hit; i++) {
      var x = pts[i][0], y = pts[i][1];
      if (x < 0 || y < 0 || x >= vw || y >= vh) continue;
      if (isContent(document.elementFromPoint(x, y))) hit = true;
    }
    if (hit !== blocked && now - lastBlockChange > 350) { blocked = hit; lastBlockChange = now; fade.classList.toggle('is-blocked', blocked); }
    /* fondo oscuro o claro bajo el humo */
    var sx = Math.max(0, Math.min(vw - 1, tipX)), sy = Math.max(0, Math.min(vh - 1, tipY - 0.3 * H));
    var el = document.elementFromPoint(sx, sy), isDark = false;
    while (el) {
      var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(getComputedStyle(el).backgroundColor || '');
      if (m && (m[4] === undefined || parseFloat(m[4]) > 0.5)) { isDark = (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) < 110; break; }
      el = el.parentElement;
    }
    if (isDark !== dark) { dark = isDark; root.classList.toggle('xd-inc--dark', dark); }
  }
  function ss(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function update() {
    ticking = false;
    if (!built) return;
    var on = wide.matches && !hidden;
    if (!wide.matches) { btn.classList.remove('is-on'); } else { btn.classList.add('is-on'); }
    var vw = window.innerWidth, vh = window.innerHeight, y = window.pageYOffset;
    var half = 480, gutter = Math.max(0, (vw - 960) / 2);
    var H = Math.min(vh * 0.34, 300, (gutter - 16) / 2.37 / 0.342), W = H * 200 / 585;
    var tipL = 6 + 1.27 * W, amp = vw / 2 - tipL;
    var start = vh * 0.85;
    var phase = Math.PI * (y - start) / (vh * 1.7);
    var cos = Math.cos(phase), sin = Math.sin(phase);
    var tipX = vw / 2 + cos * amp, tipY = vh * 0.57;
    var d = Math.abs(tipX - vw / 2);
    var side = cos >= 0 ? -1 : 1; /* a la derecha va espejado: el humo sale hacia fuera */
    var op = (on && H >= 120) ? ss(half + 0.6 * W, half + 1.0 * W + 8, d) * ss(start, start + vh * 0.5, y) * 0.96 : 0;
    var lean = side * (4 + 9 * sin);
    var tx = tipX - 0.176 * W, ty = tipY - 0.013 * H;
    root.style.height = H.toFixed(1) + 'px';
    root.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) rotate(' + lean.toFixed(2) + 'deg) scaleX(' + side + ')';
    root.style.opacity = op.toFixed(3);
    if (op > 0.02) probe(tipX, tipY, H, W, lean, side);
    smoke.style.transform = 'translate3d(' + (Math.sin(phase * 1.7 + 1) * 9).toFixed(1) + 'px,0,0) scaleY(' + (1 + 0.06 * Math.sin(phase + 0.5)).toFixed(3) + ')';
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  function init() {
    if (!wide.matches) { if (wide.addEventListener) wide.addEventListener('change', init); return; }
    build(); update();
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
  }
  var go = function () { init(); if (wide.addEventListener) wide.addEventListener('change', function () { if (wide.matches) { build(); } req(); }); };
  if ('requestIdleCallback' in window) requestIdleCallback(function () { setTimeout(go, 2500); }); else setTimeout(go, 3500);
})();
