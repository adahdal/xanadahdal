/* Escena de lotos: 3D con WebGL si es posible (carga diferida); si no, imagen fija compacta. */
(function () {
  'use strict';
  var s = document.querySelector('.xd-lotus');
  if (!s) return;
  var skip = s.querySelector('.xd-lotus-skip'), nav = document.querySelector('nav');
  /* el enlace "Saltar animacion" se coloca bajo la barra fija real, cualquiera que sea su altura */
  function navH() { if (nav) s.style.setProperty('--xd-nav-h', Math.ceil(nav.getBoundingClientRect().bottom) + 'px'); }
  navH(); addEventListener('resize', navH, { passive: true });
  if (nav && 'ResizeObserver' in window) new ResizeObserver(navH).observe(nav);
  var target = skip ? document.querySelector(skip.getAttribute('href')) : null;
  function focusTarget() {
    if (!target) return; if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
  if (skip) skip.addEventListener('click', function () { setTimeout(focusTarget, 0); });


  /* Siete destinos: cada flor (mismo calculo de avance que la escena) muestra junto a ella su titulo y sus enlaces HTML. */
  function initPaths() {
    var items = [].slice.call(s.querySelectorAll('.xd-path')), stage = s.querySelector('.xd-lotus-stage');
    if (items.length !== 7 || !stage) return;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, idx = -2, pos = 'start', queued = false;
    function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
    function span() { return Math.max(1, s.offsetHeight - innerHeight); }
    function prog() { return Math.min(clamp(-s.getBoundingClientRect().top / span(), 0, 1) / .82, 1); }
    function yFor(i) { return s.getBoundingClientRect().top + scrollY + ((i + 1) / 8) * .82 * span(); }
    function go(i) { window.scrollTo({ top: Math.round(yFor(i)), behavior: reduce ? 'auto' : 'smooth' }); }
    var ctl = document.createElement('div'); ctl.className = 'xd-lotus-steps'; ctl.setAttribute('role', 'group'); ctl.setAttribute('aria-label', s.getAttribute('data-xd-ctl') || '');
    var bp = document.createElement('button'), bn = document.createElement('button'), ct = document.createElement('span');
    bp.type = bn.type = 'button'; bp.textContent = s.getAttribute('data-xd-prev') || '<'; bn.textContent = s.getAttribute('data-xd-next') || '>';
    ctl.appendChild(bp); ctl.appendChild(ct); ctl.appendChild(bn); stage.appendChild(ctl);
    var ofw = s.getAttribute('data-xd-of') || '/';
    function update() {
      queued = false;
      if (!s.classList.contains('xd3')) return;
      var p = prog(), i = (p < .035 || p > .935) ? -1 : clamp(Math.round(p * 8 - 1), 0, 6);
      pos = i >= 0 ? 'mid' : (p > .935 ? 'end' : 'start');
      if (i === idx) return; idx = i;
      items.forEach(function (li, k) { li.classList.toggle('is-on', k === i); });
      ct.textContent = i >= 0 ? (i + 1) + ' ' + ofw + ' 7' : '';
      bp.disabled = pos === 'start';
    }
    function req() { if (!queued) { queued = true; requestAnimationFrame(update); } }
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req, { passive: true });
    bp.addEventListener('click', function () { go(pos === 'end' ? 6 : Math.max(0, idx - 1)); });
    bn.addEventListener('click', function () {
      if (pos === 'end' || idx === 6) { var d = skip && document.querySelector(skip.getAttribute('href')); if (d) { d.scrollIntoView(); setTimeout(focusTarget, 0); } return; }
      go(pos === 'start' ? 0 : idx + 1);
    });
    /* un enlace que recibe el foco por teclado lleva el scroll hasta su flor para que se vea */
    items.forEach(function (li, k) {
      li.addEventListener('focusin', function () { if (s.classList.contains('xd3') && k !== idx) { jump(Math.round(yFor(k))); update(); } });
    });
    update();
  }

  var handle = null, failed = false;
  function jump(y) { /* salto instantaneo aunque la pagina tenga scroll-behavior: smooth */
    var h = document.documentElement, prev = h.style.scrollBehavior; h.style.scrollBehavior = 'auto'; window.scrollTo(0, y); h.style.scrollBehavior = prev;
  }
  /* pasa a la imagen fija conservando lo que el usuario ve y el foco */
  function fixed() {
    var r0 = s.getBoundingClientRect(), vh = innerHeight, hadFocus = s.contains(document.activeElement);
    s.classList.remove('xd3', 'xd3-on'); s.classList.add('xd-static');
    var r1 = s.getBoundingClientRect();
    if (r0.bottom <= 0) jump(scrollY + (r1.bottom - r0.bottom)); /* ya pasada la escena: el contenido de debajo no se mueve */
    else if (r0.top < vh) jump(scrollY + r1.top - Math.round(vh * .2)); /* dentro de la escena: deja la imagen fija a la vista */
    if (hadFocus) focusTarget();
  }
  function why(r) { s.setAttribute('data-xd-why', r); try { console.info('[xd] escena: ' + r); } catch (e) {} debugBadge(r); }
  /* ?xd-debug=1 muestra en la propia pagina por que se ve el 3D o el respaldo */
  function debugBadge(r) {
    if (!/[?&]xd-debug/.test(location.search)) return;
    var b = document.getElementById('xd-why'); if (!b) { b = document.createElement('div'); b.id = 'xd-why'; b.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99999;background:#1e1c18;color:#f2ebe0;font:12px/1.3 system-ui;padding:6px 10px;border-radius:6px;max-width:80vw'; document.body.appendChild(b); }
    b.textContent = 'Escena: ' + r;
  }
  function fail(reason) {
    if (failed) return; failed = true; why(typeof reason === 'string' ? reason : 'respaldo: rendimiento bajo en este dispositivo');
    if (handle && handle.teardown) { try { handle.teardown(); } catch (e) {} }
    fixed();
  }
  var cn = navigator.connection, ok = true, r0 = '';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ok = false; r0 = 'respaldo: movimiento reducido'; }
  else if (cn && cn.saveData) { ok = false; r0 = 'respaldo: ahorro de datos'; }
  else if (navigator.deviceMemory && navigator.deviceMemory <= 2) { ok = false; r0 = 'respaldo: memoria del dispositivo baja'; }
  if (ok) {
    try {
      var t = document.createElement('canvas'), g = t.getContext('webgl2') || t.getContext('webgl');
      if (!g) { ok = false; r0 = 'respaldo: WebGL no disponible'; } else { var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }
    } catch (e) { ok = false; r0 = 'respaldo: error al crear WebGL'; }
  }
  if (!ok) { failed = true; s.classList.add('xd-static'); why(r0); return; }
  s.classList.add('xd3'); why('3D activa');
  initPaths();
  var done = false;
  function load() {
    if (done) return; done = true;
    import('./loto3d.js?v=12').then(function (m) { handle = m.start(s, fail); }).catch(function () { fail('respaldo: no se pudo cargar la escena 3D'); });
  }
  if (!('IntersectionObserver' in window)) { load(); return; }
  var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '50% 0px' });
  io.observe(s);
})();
