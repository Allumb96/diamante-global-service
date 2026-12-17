// Diamante Global Service — comportamenti del sito (menu, filtro lavori, modulo, animazioni)
(function () {
  // Menu su cellulare
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu-mobile');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Apri il menu' : 'Chiudi il menu');
      menu.hidden = open;
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && !menu.hidden) { menu.hidden = true; toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Filtro della pagina Lavori
  var buttons = document.querySelectorAll('[data-filter]');
  var works = document.querySelectorAll('.works [data-cat]');
  var empty = document.querySelector('.empty');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter'), shown = 0;
      buttons.forEach(function (x) { var on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-pressed', String(on)); });
      works.forEach(function (w) { var ok = f === 'tutti' || w.getAttribute('data-cat') === f; w.hidden = !ok; if (ok) shown++; });
      if (empty) empty.hidden = shown > 0;
    });
  });

  // Modulo di preventivo.
  // Per ricevere davvero le richieste, collegate il modulo a un servizio (vedi LEGGIMI.txt):
  // basta mettere l'indirizzo nell'attributo action del <form>. Finché action="#", il modulo mostra solo un messaggio.
  document.querySelectorAll('[data-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      if (form.getAttribute('action') && form.getAttribute('action') !== '#') return;
      e.preventDefault();
      var msg = form.querySelector('.form-msg');
      if (msg) { msg.hidden = false; msg.textContent = 'Grazie! Il modulo non è ancora collegato: per ora chiamaci o scrivici su WhatsApp.'; }
    });
  });

  // Anno nel piè di pagina
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Comparsa leggera delle sezioni durante lo scorrimento
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var items = document.querySelectorAll('main .section .container > *, .trust-item, .hero-text, .hero-img');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();
