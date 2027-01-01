/* Movimiento compartido (ES/EN, todas las paginas). Pequeno y sin dependencias. Con reduced-motion no hace nada y todo se ve desde el principio. */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var h = document.documentElement, cn = navigator.connection || {};
  var light = cn.saveData === true || /(^|-)2g$/.test(cn.effectiveType || '');
  var vh = innerHeight, small = matchMedia('(max-width: 700px)').matches;
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  ready(function () {
    /* 4 y 6. Revelado: titulares e imagenes editoriales que estan por debajo de la primera pantalla */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('xd-in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
      var skip = 'nav, footer, .xd-nav, .hero-img, .pn-hero, .hero, .trust, .xd-lotus, .xd-camino-head ~ *, details, .faq-sec, form, [data-xd-no-rv]';
      var tag = function (el, cls) {
        var r = el.getBoundingClientRect();
        if (r.top < vh * .95 || el.closest(skip) || el.classList.contains('xd-rv') || el.classList.contains('xd-rvimg')) return;
        el.classList.add(cls); io.observe(el);
      };
      [].forEach.call(document.querySelectorAll('main h2, section h2, .s-title'), function (el) { tag(el, 'xd-rv'); });
      [].forEach.call(document.querySelectorAll('main img, section img'), function (el) {
        var r = el.getBoundingClientRect();
        if (/\.svg(\?|$)/.test(el.getAttribute('src') || '') || r.width < 220 || r.height < 140) return;
        tag(el, 'xd-rvimg');
      });
      h.classList.add('xd-js');
    }
    /* 3. Parallax discreto, solo en las fotos de cabecera; no con ahorro de datos */
    var tg = light ? [] : [].slice.call(document.querySelectorAll('.hero-slide, .hero-img:not([data-hero-seq]) img, .hero-imagen img, .pn-hero-img img'));
    if (tg.length) {
      var amp = small ? 9 : 16, q = false;
      h.classList.add('xd-plx');
      var upd = function () {
        q = false; var y = scrollY; if (y > vh * 1.3) return;
        var p = Math.max(-1, Math.min(1, y / (vh * .9)));
        h.style.setProperty('--xd-py', (p * amp).toFixed(1) + 'px');
      };
      addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true });
      addEventListener('resize', function () { vh = innerHeight; }, { passive: true });
      upd();
    }
  });
})();
