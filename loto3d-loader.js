/* Cargador de la escena 3D: solo si hay WebGL, sin reduced-motion ni ahorro de datos; descarga diferida. Si falla, queda el SVG. */
(function () {
  'use strict';
  var s = document.querySelector('.xd-lotus');
  if (!s || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cn = navigator.connection;
  if ((cn && cn.saveData) || (navigator.deviceMemory && navigator.deviceMemory <= 2)) return;
  try {
    var t = document.createElement('canvas'), g = t.getContext('webgl2') || t.getContext('webgl');
    if (!g) return;
    var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
  } catch (e) { return; }
  s.classList.add('xd3');
  var handle = null, done = false;
  function fail() {
    s.classList.remove('xd3', 'xd3-on'); if (handle && handle.teardown) { try { handle.teardown(); } catch (e) {} }
    window.dispatchEvent(new Event('resize'));
  }
  function load() {
    if (done) return; done = true;
    import('./loto3d.js?v=2').then(function (m) { handle = m.start(s, fail); }).catch(fail);
  }
  if (!('IntersectionObserver' in window)) { load(); return; }
  var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '50% 0px' });
  io.observe(s);
})();
