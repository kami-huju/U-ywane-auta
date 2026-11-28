(() => {
  document.documentElement.classList.add('js-motion');
  const config = window.SITE_CONFIG || { checkoutUrl: "", priceLabel: "DO UZUPEŁNIENIA" };
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const dialog = document.querySelector('#purchase-dialog');
  const dialogClose = document.querySelector('.dialog-close');
  const liveStatus = document.querySelector('#live-status');

  // Ustawienia ceny są opcjonalne. Brak wartości nie jest zastępowany wymyśloną kwotą.
  const priceNode = document.querySelector('[data-price]');
  if (priceNode && config.priceLabel && config.priceLabel !== 'DO UZUPEŁNIENIA') {
    priceNode.textContent = config.priceLabel;
    const note = document.querySelector('.price-note');
    if (note) note.textContent = 'Cena w złotych polskich.';
  }

  // Dostępne menu mobilne.
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Otwórz menu' : 'Zamknij menu');
      nav.classList.toggle('is-open', !isOpen);
      document.body.classList.toggle('menu-open', !isOpen);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Otwórz menu');
      nav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    }));
  }

  // Przycisk nie symuluje zakupu: przekierowuje wyłącznie po dodaniu prawdziwego adresu checkoutu.
  document.querySelectorAll('[data-buy]').forEach((button) => {
    button.addEventListener('click', () => {
      const url = typeof config.checkoutUrl === 'string' ? config.checkoutUrl.trim() : '';
      if (/^https:\/\//i.test(url)) {
        window.location.assign(url);
        return;
      }
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        liveStatus.textContent = 'Płatność nie jest jeszcze podłączona. Uzupełnij checkoutUrl w pliku site-config.js.';
        document.querySelector('.checkout-note')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
  if (dialogClose && dialog) dialogClose.addEventListener('click', () => dialog.close());
  if (dialog) dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // Rok w stopce.
  const year = document.querySelector('#current-year');
  if (year) year.textContent = new Date().getFullYear();

  // Subtelne wejścia elementów. Dla prefers-reduced-motion animacje są wyłączone w CSS.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Dyskretny pasek zakupu na telefonie po przewinięciu hero.
  const mobileBar = document.querySelector('.mobile-buy-bar');
  const hero = document.querySelector('.hero');
  if (mobileBar && hero && 'IntersectionObserver' in window) {
    const barObserver = new IntersectionObserver(([entry]) => {
      const visible = !entry.isIntersecting && window.innerWidth < 760;
      mobileBar.classList.toggle('is-visible', visible);
      mobileBar.setAttribute('aria-hidden', String(!visible));
    }, { threshold: 0.05 });
    barObserver.observe(hero);
  }
})();
