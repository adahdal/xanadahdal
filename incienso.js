/* Palo santo con humo que acompaña el scroll entre secciones. Decorativo (aria-hidden), sin bloquear el desplazamiento.
   Solo se activa en escritorio, sin movimiento reducido ni ahorro de datos; sin JS la página no cambia. */
(function () {
  var mq = window.matchMedia;
  if (!mq || mq('(prefers-reduced-motion: reduce)').matches) return;
  var wide = mq('(min-width: 1200px)');
  var conn = navigator.connection || {};
  if (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || '')) return;
  var es = (document.documentElement.lang || 'es').slice(0, 2) !== 'en';
  var T = es ? { off: 'Ocultar humo', on: 'Mostrar humo', l1: 'Ocultar el efecto de humo', l2: 'Mostrar el efecto de humo' } : { off: 'Hide smoke', on: 'Show smoke', l1: 'Hide the smoke effect', l2: 'Show the smoke effect' };
  var root, smoke, stick, btn, built = false, hidden = false, ticking = false;

  function build() {
    if (built) return; built = true;
    root = document.createElement('div'); root.className = 'xd-inc'; root.setAttribute('aria-hidden', 'true');
    root.innerHTML = '<div class="xd-inc-stick"></div>' +
      '<div class="xd-inc-smoke-wrap"><img class="xd-inc-smoke" src="incienso-humo.webp" width="372" height="750" alt="" decoding="async"></div>';
    document.body.appendChild(root);
    smoke = root.querySelector('.xd-inc-smoke'); stick = root.querySelector('.xd-inc-stick');
    btn = document.createElement('button'); btn.type = 'button'; btn.className = 'xd-inc-btn is-on';
    btn.setAttribute('aria-pressed', 'false'); btn.textContent = T.off; btn.setAttribute('aria-label', T.l1);
    btn.addEventListener('click', function () {
      hidden = !hidden; btn.setAttribute('aria-pressed', hidden ? 'true' : 'false');
      btn.textContent = hidden ? T.on : T.off; btn.setAttribute('aria-label', hidden ? T.l2 : T.l1); update();
    });
    document.body.appendChild(btn);
  }
  function ss(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function update() {
    ticking = false;
    if (!built) return;
    var on = wide.matches && !hidden;
    if (!wide.matches) { btn.classList.remove('is-on'); } else { btn.classList.add('is-on'); }
    var vw = window.innerWidth, vh = window.innerHeight, y = window.pageYOffset;
    var H = Math.min(vh * 0.36, 360), W = H * 138 / 237;
    var half = 480, gutter = Math.max(0, (vw - 960) / 2);
    var start = vh * 0.85;
    var phase = Math.PI * (y - start) / (vh * 1.7);
    var cos = Math.cos(phase), sin = Math.sin(phase);
    var amp = vw / 2 - gutter * 0.42;
    var tipX = vw / 2 + cos * amp, tipY = vh * 0.57;
    var d = Math.abs(tipX - vw / 2);
    var side = cos >= 0 ? -1 : 1; /* a la derecha mira hacia dentro (espejo), a la izquierda no */
    var op = on ? ss(half + 14, half + Math.max(30, gutter * 0.5), d) * ss(start, start + vh * 0.5, y) * 0.94 : 0;
    var lean = side * (4 + 9 * sin);
    var fr = Math.round(11 * Math.abs(Math.sin(phase * 0.9)));
    stick.style.backgroundPositionY = (fr / 11 * 100).toFixed(2) + '%';
    var tx = tipX - 0.645 * W, ty = tipY - 0.194 * H;
    root.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) rotate(' + lean.toFixed(2) + 'deg) scaleX(' + side + ')';
    root.style.opacity = op.toFixed(3);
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
