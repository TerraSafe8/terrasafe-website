(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Aparición suave al bajar */
  if (!reduce && 'IntersectionObserver' in window) {
    var els = document.querySelectorAll('.card, .post, .band > div, .contact li, .sec > h2');
    if (els.length) {
      document.documentElement.classList.add('js-reveal');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12 });
      els.forEach(function (el) {
        el.classList.add('reveal');
        var sibs = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
        if (el.classList.contains('card')) el.style.transitionDelay = (sibs * 80) + 'ms';
        io.observe(el);
      });
    }
  }

  /* 2. Botón flotante de WhatsApp */
  var number = '17875476533';
  var text = encodeURIComponent('Hola, me gustaría información sobre los servicios de TerraSafe Solutions LLC.');
  var wrap = document.createElement('div');
  wrap.className = 'wa';
  wrap.innerHTML =
    '<div class="wa-bubble" role="status" hidden>' +
    '¿Tienes dudas sobre tu permiso? Escríbenos por WhatsApp.' +
    '<button type="button" class="wa-close" aria-label="Cerrar mensaje">&times;</button></div>' +
    '<a class="wa-btn" href="https://wa.me/' + number + '?text=' + text + '" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C7 3 3 6.6 3 11c0 2 .8 3.8 2.2 5.2L4 21l5-1.6c.9.4 1.9.6 3 .6 5 0 9-3.6 9-8s-4-8-9-8z"/></svg></a>';
  document.body.appendChild(wrap);

  var bubble = wrap.querySelector('.wa-bubble');
  var closed = false;
  try { closed = sessionStorage.getItem('wa-closed') === '1'; } catch (e) {}

  wrap.querySelector('.wa-close').addEventListener('click', function () {
    bubble.classList.remove('show');
    bubble.hidden = true;
    try { sessionStorage.setItem('wa-closed', '1'); } catch (e) {}
  });

  if (!closed) {
    setTimeout(function () {
      bubble.hidden = false;
      requestAnimationFrame(function () { bubble.classList.add('show'); });
    }, 6000);
  }
})();
