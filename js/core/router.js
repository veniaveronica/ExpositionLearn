(() => {
  'use strict';

  const pages = ['home', 'material', 'example', 'vocabulary', 'quiz'];

  function route() {
    const rawHash = (location.hash || '#home').slice(1);
    const hash = pages.includes(rawHash) ? rawHash : 'home';

    document.querySelectorAll('.page').forEach((page) => {
      page.classList.toggle('on', page.id === hash);
    });

    document.querySelectorAll('#links a').forEach((link) => {
      link.classList.toggle('on', link.dataset.p === hash);
    });

    if (rawHash === 'flow') {
      const flowEl = document.getElementById('flow');
      if (flowEl) {
        flowEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
})();
