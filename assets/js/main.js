(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menu');
      navigation.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    };

    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
      navigation.classList.toggle('is-open', !isOpen);
      document.body.classList.toggle('menu-open', !isOpen);
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const configuredNumber = window.SITE_CONFIG?.whatsappNumber ?? '';
  const whatsappNumber = String(configuredNumber).replace(/\D/g, '');
  const isValidBrazilianNumber = /^55\d{10,11}$/.test(whatsappNumber);
  const contactFallback = document.querySelector('.contact-fallback');

  document.querySelectorAll('.js-whatsapp').forEach((link) => {
    const message = link.dataset.message || 'Olá, Miguel! Gostaria de conversar sobre uma landing page.';

    if (isValidBrazilianNumber) {
      // A origem é fixa e o número é validado antes de compor a URL.
      const whatsappUrl = new URL(`https://wa.me/${whatsappNumber}`);
      whatsappUrl.searchParams.set('text', message);
      link.href = whatsappUrl.toString();
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.referrerPolicy = 'no-referrer';
      link.removeAttribute('aria-disabled');
      if (contactFallback) contactFallback.hidden = true;
    } else {
      link.href = '#contato-info';
      link.addEventListener('click', (event) => {
        event.preventDefault();
        if (contactFallback) {
          contactFallback.hidden = false;
          contactFallback.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      if (contactFallback) contactFallback.hidden = false;
    }
  });
})();
