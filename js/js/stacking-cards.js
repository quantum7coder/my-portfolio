(() => {
  'use strict';

  const stack = document.getElementById('stackingCards');
  if (!stack) return;

  const wraps = Array.from(stack.querySelectorAll('.sc-card-wrap'));
  const cards = wraps.map((w) => w.querySelector('.sc-card'));
  const imgInners = wraps.map((w) => w.querySelector('.sc-img-inner'));
  const count = wraps.length;
  if (!count) return;

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedQuery.matches;
  reducedQuery.addEventListener('change', () => { reduced = reducedQuery.matches; });

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  let ticking = false;

  function update() {
    ticking = false;
    if (reduced || window.innerWidth <= 768) {
      cards.forEach((c) => { if (c) c.style.transform = ''; });
      imgInners.forEach((im) => { if (im) im.style.transform = ''; });
      return;
    }

    const vh = window.innerHeight || 800;
    const stackRect = stack.getBoundingClientRect();
    const totalScrollable = Math.max(1, stackRect.height - vh);
    const stackProgress = clamp(-stackRect.top / totalScrollable, 0, 1);

    for (let i = 0; i < count; i++) {
      const card = cards[i];
      const imgInner = imgInners[i];
      const wrapRect = wraps[i].getBoundingClientRect();

      const start = i * 0.25;
      const targetScale = 1 - (count - i) * 0.05;
      const localP = clamp((stackProgress - start) / Math.max(0.01, 1 - start), 0, 1);
      const scale = 1 - localP * (1 - targetScale);

      if (card) {
        card.style.transform = `scale(${scale.toFixed(4)})`;
      }

      const enterP = clamp((vh - wrapRect.top) / vh, 0, 1);
      const imgScale = 1.25 - enterP * 0.25;
      if (imgInner) {
        imgInner.style.transform = `scale(${imgScale.toFixed(4)})`;
      }
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
})();
