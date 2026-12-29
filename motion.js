/* Movimiento discreto de la portada y los títulos. Sin JS la página es estática y completa. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seq = document.querySelector('[data-hero-seq]');
  if (seq) {
    var slides = seq.querySelectorAll('.hero-slide');
    var btn = seq.querySelector('.hero-pause');
    var i = 0, timer = null, paused = false;
    var small = window.matchMedia && window.matchMedia('(max-width: 700px)').matches;
    var conn = navigator.connection || {};
    var saveData = conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || '');
    var show = function (n) {
      slides[i].classList.remove('is-active');
      i = n % slides.length;
      slides[i].classList.add('is-active');
    };
    var start = function () {
      if (timer || paused || slides.length < 2) return;
      timer = setInterval(function () { show(i + 1); }, 7000);
    };
    var stop = function () { clearInterval(timer); timer = null; };
    /* En movimiento reducido o con ahorro de datos la portada se queda en la primera imagen */
    if (!reduce && !saveData && slides.length > 1) {
      if (btn) {
        btn.addEventListener('click', function () {
          paused = !paused;
          btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
          btn.classList.toggle('is-paused', paused);
          paused ? stop() : start();
        });
      }
      /* Las imágenes siguientes se piden cuando la primera ya ha cargado y la página está en reposo */
      var go = function () { seq.classList.add('is-seq', 'is-ready'); if (btn) btn.hidden = false; start(); };
      if ('requestIdleCallback' in window) requestIdleCallback(function () { setTimeout(go, 3000); });
      else setTimeout(go, 4500);
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) stop(); else if (seq.classList.contains('is-ready')) start();
      });
    }
  }
  /* Línea dorada bajo los títulos de sección: se dibuja al entrar en pantalla */
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.s-title, .section-title');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    targets.forEach(function (t) {
      var r = t.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.9) { t.classList.add('rv'); io.observe(t); }
    });
  }
})();
