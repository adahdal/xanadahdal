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
  function fail() {
    if (failed) return; failed = true;
    if (handle && handle.teardown) { try { handle.teardown(); } catch (e) {} }
    fixed();
  }
  var cn = navigator.connection, ok = true;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (cn && cn.saveData) || (navigator.deviceMemory && navigator.deviceMemory <= 2)) ok = false;
  if (ok) {
    try {
      var t = document.createElement('canvas'), g = t.getContext('webgl2') || t.getContext('webgl');
      if (!g) ok = false; else { var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }
    } catch (e) { ok = false; }
  }
  if (!ok) { failed = true; s.classList.add('xd-static'); return; }
  s.classList.add('xd3');
  var done = false;
  function load() {
    if (done) return; done = true;
    import('./loto3d.js?v=11').then(function (m) { handle = m.start(s, fail); }).catch(fail);
  }
  if (!('IntersectionObserver' in window)) { load(); return; }
  var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '50% 0px' });
  io.observe(s);
})();
