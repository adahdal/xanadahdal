/* Escena de lotos: 3D con WebGL si es posible (carga diferida); si no, imagen fija compacta. */
(function () {
  'use strict';
  var s = document.querySelector('.xd-lotus');
  if (!s) return;
  var skip = s.querySelector('.xd-lotus-skip');
  if (skip) skip.addEventListener('click', function () {
    var t = document.querySelector(skip.getAttribute('href')); if (!t) return;
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    setTimeout(function () { t.focus({ preventScroll: true }); }, 0);
  });
  var handle = null;
  function fixed() { s.classList.remove('xd3', 'xd3-on'); s.classList.add('xd-static'); }
  function fail() { if (handle && handle.teardown) { try { handle.teardown(); } catch (e) {} } fixed(); }
  var cn = navigator.connection, ok = true;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (cn && cn.saveData) || (navigator.deviceMemory && navigator.deviceMemory <= 2)) ok = false;
  if (ok) {
    try {
      var t = document.createElement('canvas'), g = t.getContext('webgl2') || t.getContext('webgl');
      if (!g) ok = false; else { var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }
    } catch (e) { ok = false; }
  }
  if (!ok) { fixed(); return; }
  s.classList.add('xd3');
  var done = false;
  function load() {
    if (done) return; done = true;
    import('./loto3d.js?v=7').then(function (m) { handle = m.start(s, fail); }).catch(fail);
  }
  if (!('IntersectionObserver' in window)) { load(); return; }
  var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '50% 0px' });
  io.observe(s);
})();
