(() => {
  'use strict';

  const CARD_H = 0.38;
  const CARD_MAX_W = 0.34;
  const CARD_RATIO = 1.45;
  const STEP = 40;
  const DRUM = 2.22;
  const LENS = 2.7;
  const RING_R = 1.14;
  const BOW = 1.82;
  const TITLE = 0.124;
  const INDEX = 0.04;
  const CULL = 1.6;

  const WHEEL_UNITS = 900;
  const DRAG_UNITS = 420;
  const SETTLE = 140;
  const EASE = 0.12;

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rad = (deg) => (deg * Math.PI) / 180;
  const bowAt = (drumDeg, bow) => -bow * (1 - Math.cos(rad(drumDeg)));

  function place(ringDeg, drumDeg, ringR, drumR, bow, m) {
    return (
      `translateX(${(m * bowAt(drumDeg, bow)).toFixed(2)}px)` +
      ` rotateZ(${((1 - m) * ringDeg).toFixed(2)}deg) translateY(${(-(1 - m) * ringR).toFixed(2)}px)` +
      ` rotateX(${(m * drumDeg).toFixed(2)}deg) translateZ(${(m * drumR).toFixed(2)}px)`
    );
  }

  const root = document.getElementById('worksWheel');
  const stageEl = document.getElementById('wwStage');
  const wheelEl = document.getElementById('wwWheel');
  const labelEl = document.getElementById('wwRingLabel');
  const infoEl = document.getElementById('wwActiveInfo');
  const titleEl = document.getElementById('wwActiveTitle');
  const descEl = document.getElementById('wwActiveDesc');
  const tagsEl = document.getElementById('wwActiveTags');
  const cards = Array.from(document.querySelectorAll('#wwWheel .ww-card'));
  const indexBtns = Array.from(document.querySelectorAll('#wwIndex .ww-index-btn'));

  if (!root || !stageEl || !wheelEl || !cards.length) return;

  const count = cards.length;
  const last = Math.max(count - 1, 0);
  const itemsData = cards.map((c) => ({
    title: c.getAttribute('data-title') || '',
    desc: c.getAttribute('data-desc') || '',
    tags: (c.getAttribute('data-tags') || '').split(',').map((t) => t.trim()).filter(Boolean)
  }));

  let turn = 0;
  let target = 0;
  let active = -1;
  let dragY = null;
  let settleTimer = 0;
  let metrics = { cardW: 320, cardH: 220, ringR: 250, ringScale: 0.6, drumR: 488, bow: 400, depth: 594, title: 28, index: 12 };

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedQuery.matches;
  reducedQuery.addEventListener('change', () => { reduced = reducedQuery.matches; });

  function measure() {
    const w = stageEl.clientWidth;
    const h = stageEl.clientHeight;
    if (!w || !h) return;
    const cardW = Math.min(h * CARD_H * CARD_RATIO, w * CARD_MAX_W);
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    const ringR = cardH * RING_R;
    const ringScale = clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1);
    metrics = {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS,
      title: Math.max(18, cardH * TITLE),
      index: Math.max(11, cardH * INDEX)
    };
    stageEl.style.perspective = `${metrics.depth.toFixed(1)}px`;
    cards.forEach((card) => {
      card.style.width = `${cardW.toFixed(1)}px`;
      card.style.height = `${cardH.toFixed(1)}px`;
      card.style.marginLeft = `${(-cardW / 2).toFixed(1)}px`;
      card.style.marginTop = `${(-cardH / 2).toFixed(1)}px`;
    });
    if (labelEl) labelEl.style.fontSize = `${metrics.title.toFixed(1)}px`;
    if (titleEl) titleEl.style.fontSize = `${metrics.title.toFixed(1)}px`;
    const indexList = document.getElementById('wwIndex');
    if (indexList) indexList.style.fontSize = `${metrics.index.toFixed(1)}px`;
  }

  function to(next) {
    target = clamp(next, 0, last + 1);
  }

  function draw() {
    requestAnimationFrame(draw);
    const gap = target - turn;
    if (Math.abs(gap) < 0.0005) turn = target;
    else turn += gap * (reduced ? 1 : EASE);

    const m = clamp(turn, 0, 1);
    const pos = Math.max(0, turn - 1);
    const { ringR, ringScale, drumR, bow } = metrics;

    wheelEl.style.transform = `translateZ(${(-m * drumR).toFixed(2)}px)`;

    for (let i = 0; i < count; i++) {
      const d = i - pos;
      const card = cards[i];
      card.style.transform = place(d * (360 / count), d * STEP, ringR, drumR, bow, m);
      card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? '0' : '1';
      card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
      const face = card.firstElementChild;
      if (face) face.style.transform = `scale(${lerp(ringScale, 1, m).toFixed(4)})`;
    }

    if (labelEl) labelEl.style.opacity = (1 - m).toFixed(3);
    if (infoEl) infoEl.style.opacity = m.toFixed(3);

    const near = clamp(Math.round(pos), 0, last);
    if (near !== active) {
      active = near;
      const item = itemsData[active] || { title: '', desc: '', tags: [] };
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      if (tagsEl) {
        tagsEl.innerHTML = item.tags.map((t) => `<span class="ww-active-tag">${t}</span>`).join('');
      }
      stageEl.setAttribute('aria-activedescendant', `works-wheel-${active}`);
      indexBtns.forEach((btn, idx) => btn.classList.toggle('is-active', idx === active));
    }
  }

  stageEl.addEventListener('wheel', (event) => {
    const next = target + event.deltaY / WHEEL_UNITS;
    if (next > 0 && next < last + 1) event.preventDefault();
    to(next);
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => to(Math.round(target)), SETTLE);
  }, { passive: false });

  stageEl.addEventListener('pointerdown', (event) => {
    dragY = event.clientY;
    stageEl.setPointerCapture(event.pointerId);
  });
  stageEl.addEventListener('pointermove', (event) => {
    if (dragY === null) return;
    to(target + (dragY - event.clientY) / DRAG_UNITS);
    dragY = event.clientY;
  });
  stageEl.addEventListener('pointerup', () => {
    dragY = null;
    if (target > 1) to(Math.round(target));
  });

  stageEl.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') to(Math.round(target) + 1);
    else if (event.key === 'ArrowUp') to(Math.round(target) - 1);
    else return;
    event.preventDefault();
  });

  indexBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => to(idx + 1));
  });

  measure();
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(measure).observe(stageEl);
  } else {
    window.addEventListener('resize', measure);
  }
  requestAnimationFrame(draw);
})();
