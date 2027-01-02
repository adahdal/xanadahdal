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
        
        if (window.__xdIO) window.__xdIO(); es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('xd-in'); io.unobserve(e.target); } });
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
      /* red de seguridad: si el observador no responde, o algo falla, todo queda visible */
      var seen = false, origCb = io.takeRecords;
      setTimeout(function () {
        if (seen) return;
        [].forEach.call(document.querySelectorAll('.xd-rv:not(.xd-in), .xd-rvimg:not(.xd-in)'), function (el) { el.classList.add('xd-in'); });
      }, 2500);
      var io0 = io; window.__xdIO = function () { seen = true; };
    }
    /* 3. Parallax discreto, solo en las fotos de cabecera; no con ahorro de datos */
    var tg = light ? [] : [].slice.call(document.querySelectorAll('.hero-slide, .hero-img:not([data-hero-seq]) img, .hero-imagen img, .pn-hero-img img'));
    if (tg.length) {
      var amp = small ? 16 : 30, q = false;
      h.classList.add('xd-plx');
      var upd = function () {
        q = false; var y = scrollY; if (y > vh * 1.3) return;
        var p = Math.max(-1, Math.min(1, y / (vh * .9)));
        h.style.setProperty('--xd-py', (p * amp).toFixed(1) + 'px'); h.style.setProperty('--xd-pz', Math.max(0, p).toFixed(3));
      };
      addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true });
      addEventListener('resize', function () { vh = innerHeight; }, { passive: true });
      upd();
    }

    /* 3b. Profundidad en fotos editoriales: la foto se desplaza algo menos que la pagina dentro de su marco (solo si la imagen llena su contenedor) */
    if (!light) {
      var pim = [];
      [].forEach.call(document.querySelectorAll('img.xd-rvimg'), function (im) {
        var host = im.parentElement && im.parentElement.tagName === 'PICTURE' ? im.parentElement.parentElement : im.parentElement;
        if (!host) return;
        var a = im.getBoundingClientRect(), b = host.getBoundingClientRect();
        if (Math.abs(a.width - b.width) > 3 || Math.abs(a.height - b.height) > 3) return;
        host.classList.add('xd-plxhost'); im.classList.add('xd-plxi'); pim.push(im);
      });
      if (pim.length) {
        var amp2 = small ? 14 : 26, q2 = false;
        var upd2 = function () {
          q2 = false;
          pim.forEach(function (im) {
            var r = im.parentElement.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
            var p = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2); p = Math.max(-1, Math.min(1, p));
            im.style.setProperty('--xd-pi', (-p * amp2).toFixed(1) + 'px');
          });
        };
        addEventListener('scroll', function () { if (!q2) { q2 = true; requestAnimationFrame(upd2); } }, { passive: true });
        upd2();
      }
    }
  });
})();
