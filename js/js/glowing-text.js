(() => {
  'use strict';

  const STAGGER_S = 0.018;
  const SELECTORS = '.section-head > p, .sc-desc';
  const targets = Array.from(document.querySelectorAll(SELECTORS));
  if (!targets.length) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function splitElement(el) {
    const text = (el.textContent || '').trim();
    if (!text) return;

    el.setAttribute('aria-label', text);
    el.textContent = '';

    const words = text.split(/\s+/);
    let charIdx = 0;

    words.forEach((word, wIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'gt-word';
      wordSpan.setAttribute('aria-hidden', 'true');

      for (const ch of word) {
        const charSpan = document.createElement('span');
        charSpan.className = 'gt-char';
        charSpan.textContent = ch;
        charSpan.style.setProperty('--gt-delay', `${(charIdx * STAGGER_S).toFixed(3)}s`);
        wordSpan.appendChild(charSpan);
        charIdx++;
      }

      if (wIdx < words.length - 1) {
        const spaceSpan = document.createElement('span');
        spaceSpan.className = 'gt-char';
        spaceSpan.innerHTML = '&nbsp;';
        spaceSpan.style.setProperty('--gt-delay', `${(charIdx * STAGGER_S).toFixed(3)}s`);
        wordSpan.appendChild(spaceSpan);
        charIdx++;
      }

      el.appendChild(wordSpan);
    });
  }

  targets.forEach(splitElement);

  if (reduced || typeof IntersectionObserver === 'undefined') {
    targets.forEach((el) => el.classList.add('is-glowing'));
    return;
  }

  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-glowing');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach((el) => io.observe(el));
})();
