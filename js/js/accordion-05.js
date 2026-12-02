(() => {
  'use strict';

  const root = document.getElementById('techStackAccordion');
  if (!root) return;

  const items = Array.from(root.querySelectorAll('.acc05-item'));
  items.forEach((item) => {
    const btn = item.querySelector('.acc05-trigger');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-state') === 'open';
      items.forEach((other) => {
        other.setAttribute('data-state', 'closed');
        const otherBtn = other.querySelector('.acc05-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.setAttribute('data-state', 'open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();
