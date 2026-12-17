(() => {
  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      const active = entries.find((entry) => entry.isIntersecting);
      if (!active) return;
      document.querySelectorAll('.nav-link').forEach((link) => {
        const current = link.hash === `#${active.target.id}`;
        link.classList.toggle('is-current', current);
        if (current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, {
      rootMargin: '-25% 0px -62% 0px',
      threshold: [0, .2, .5]
    });
    sections.forEach((section) => observer.observe(section));
  }
  document.querySelector('#year').textContent = String(new Date().getFullYear());
})();
