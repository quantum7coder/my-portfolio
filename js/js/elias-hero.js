(() => {
  'use strict';

  const MEDIA = {
    finePointer: '(hover: hover) and (pointer: fine)',
    composition: '(min-width: 1024px) and (min-aspect-ratio: 5/4)',
    reducedMotion: '(prefers-reduced-motion: reduce)'
  };

  const TIMING = {
    SPLASH_OPEN_MS: 1400,
    SPLASH_DURATION_MS: 850,
    FONT_TIMEOUT_MS: 1200,
    SPOTLIGHT_READY_MS: 2100,
    SPOTLIGHT_RADIUS: 145,
    LETTER_STAGGER_S: 0.055,
    BOOK_CYCLE_MS: 3200,
    BOOK_CLOSE_SWAP_MS: 650,
    BOOK_TILT_DEG: 14,
    BOOK_OPEN_PEEK_DEG: 34,
    CHAR_MS: 75,
    PUNCT_PAUSE_MS: 360,
    BEFORE_SEAL_MS: 1400,
    PRESS_MS: 800,
    SEAL_HOLD_MS: 3600
  };

  const PROJECTS = [
    {
<<<<<<< HEAD
      label: '01 · Collaborative AI',
      title: 'ClassRoom Compass AI',
      coverLines: ['CLASSROOM', 'COMPASS AI'],
      topics: ['First Project', 'Team Build', 'AI Workflows'],
      art: 'lamp',
      colors: { cover: '#171412', type: '#171412', spine: '#8fb59a' },
      chapter: '01 / Architecture',
      chapterTitle: 'Classroom Workflows',
      text: 'My first engineering project — a collaborative team build exploring how AI and software engineering can support classroom-oriented workflows.'
    },
    {
      label: '02 · Embedded Systems',
      title: 'Perspective Drone',
      coverLines: ['PERSPECTIVE', 'DRONE'],
      topics: ['Arduino', 'MPU6050', 'BLDC / ESC'],
      art: 'days',
      colors: { cover: '#171412', type: '#171412', spine: '#ff9f80' },
      chapter: '02 / Architecture',
      chapterTitle: 'Flight & Control',
      text: 'Hands-on drone & robotics engineering with Arduino flight-control experiments, MPU6050 sensors, BLDC motors, ESCs and RC challenges.'
    },
    {
      label: '03 · Data Science · IIT KGP',
      title: 'Novel AI',
      coverLines: ['NOVEL', 'AI'],
      topics: ['LLM', 'RAG', 'Pathway', 'IIT KGP'],
      art: 'path',
      colors: { cover: '#171412', type: '#171412', spine: '#b4a6d8' },
      chapter: '03 / Architecture',
      chapterTitle: 'Vector Reasoning',
      text: 'Literary consistency detection pipeline built with LLMs, RAG, Pathway, and FAISS for long-form narrative reasoning.'
    },
    {
      label: '04 · Autonomous Vision · SIH',
      title: 'NeuraSync',
      coverLines: ['NEURA', 'SYNC'],
      topics: ['Border Security', 'CCTV', 'Open Vision', 'OCR & ANPR'],
      art: 'sunrise',
      colors: { cover: '#171412', type: '#f6f4f0', spine: '#ff4829' },
      chapter: '04 / Architecture',
      chapterTitle: 'Autonomous Surveillance',
      text: 'AI vision-based border security camera and CCTV surveillance system — a fully autonomous platform for open vision, OCR models and ANPR detection (SIH).'
=======
      label: '01 · Computer Vision',
      title: 'NEURASYNC',
      coverLines: ['NEURA', 'SYNC'],
      topics: ['OpenCV', 'EasyOCR', 'AI Pipeline'],
      art: 'sunrise',
      colors: { cover: '#171412', type: '#f6f4f0', spine: '#ff4829' },
      chapter: '01 / Architecture',
      chapterTitle: 'Vehicle Intelligence',
      text: 'A vehicle-intelligence and ANPR workflow exploring image processing, plate-region extraction and OCR within a structured AI pipeline.'
    },
    {
      label: '02 · Collaborative AI',
      title: 'ClassRoom Compass',
      coverLines: ['CLASSROOM', 'COMPASS'],
      topics: ['Team Project', 'AI Exploration'],
      art: 'lamp',
      colors: { cover: '#171412', type: '#171412', spine: '#8fb59a' },
      chapter: '02 / Architecture',
      chapterTitle: 'Classroom Workflows',
      text: 'A team-based learning project exploring how AI and software engineering can support classroom-oriented workflows.'
    },
    {
      label: '03 · Climate & Civic Tech',
      title: 'FloodWarden',
      coverLines: ['FLOOD', 'WARDEN'],
      topics: ['GIS', 'Data Science', 'Nowcasting'],
      art: 'path',
      colors: { cover: '#171412', type: '#171412', spine: '#b4a6d8' },
      chapter: '03 / Architecture',
      chapterTitle: 'Urban Flood Risk',
      text: 'An urban flood-nowcasting concept coupling rainfall intelligence, terrain context and drainage-network data for neighbourhood-scale risk.'
    },
    {
      label: '04 · Embedded Systems',
      title: 'Drone & Robotics',
      coverLines: ['DRONE &', 'ROBOTICS'],
      topics: ['Arduino', 'MPU6050', 'BLDC / ESC'],
      art: 'days',
      colors: { cover: '#171412', type: '#171412', spine: '#ff9f80' },
      chapter: '04 / Architecture',
      chapterTitle: 'Flight & Control',
      text: 'Hands-on work with Arduino flight-control experiments, MPU6050 sensors, BLDC motors, ESCs and RC robotics challenges.'
    },
    {
      label: '05 · Data Science',
      title: 'Consistency Pipeline',
      coverLines: ['LITERARY', 'PIPELINE'],
      topics: ['Python', 'Pathway', 'FAISS'],
      art: 'sunrise',
      colors: { cover: '#171412', type: '#171412', spine: '#ff4829' },
      chapter: '05 / Architecture',
      chapterTitle: 'Vector Reasoning',
      text: 'Retrieval-and-classification workflow for identifying consistency and contradiction in long-form novel passages using Sentence Transformers and FAISS.'
>>>>>>> df842bcb1a83c813c2b84a72f5a33fc20599e411
    }
  ];

  const MESSAGES = [
    'Build the fundamentals deeply, test every edge case, and ship systems that work in the real world.',
    'Dedication is not an act, it is a habit. Show up daily — from Arduino hardware trials to FAISS pipelines.',
    'Box this lap. Measure what matters, tune control accuracy, and treat every failure as telemetry.',
    'When preparation is absolute, execution under pressure is calm.'
  ];

  const hero = document.getElementById('top');
  if (!hero) return;

  const portraitBaseEl = document.getElementById('eaPortraitBase');
  const portraitInkEl = document.getElementById('eaPortraitInk');
  if (portraitBaseEl && portraitInkEl && !portraitInkEl.getAttribute('src')) {
    portraitInkEl.src = portraitBaseEl.src;
  }

  const isReduced = () => window.matchMedia(MEDIA.reducedMotion).matches;
  const isFine = () => window.matchMedia(MEDIA.finePointer).matches;
  const isComposition = () => window.matchMedia(MEDIA.composition).matches;

  let onScreen = true;

  /* ---------------- 1. Masked Nameplate Split & Stagger ---------------- */
  function setupNameplate() {
    const firstEl = document.getElementById('eaNameFirst');
    const lastEl = document.getElementById('eaNameLast');
    const firstInk = document.getElementById('eaInkFirst');
    const lastInk = document.getElementById('eaInkLast');

    const measureKerning = (el, text) => {
      const ctx = document.createElement('canvas').getContext('2d');
      if (!ctx) return [];
      const style = getComputedStyle(el);
      const shown = text.toUpperCase();
      ctx.font = `${style.fontWeight} 100px ${style.fontFamily}`;
      const w = (s) => ctx.measureText(s).width;
      return [...shown].map((ch, i) => {
        const next = shown[i + 1];
        return next ? (w(ch + next) - w(ch) - w(next)) / 100 : 0;
      });
    };

    const buildWord = (el, text, delayStart, from, reverse) => {
      if (!el) return;
      const chars = [...text];
      const offset = from === 'below' ? '105%' : '-105%';
      el.innerHTML = '';
      const masks = chars.map((ch, idx) => {
        const order = reverse ? chars.length - 1 - idx : idx;
        const mask = document.createElement('span');
        mask.className = 'ea-letter-mask';
        const inner = document.createElement('span');
        inner.className = 'ea-letter-char';
        inner.textContent = ch;
        inner.style.setProperty('--char-from', offset);
        inner.style.setProperty('--char-delay', `${(delayStart + order * TIMING.LETTER_STAGGER_S).toFixed(3)}s`);
        mask.appendChild(inner);
        el.appendChild(mask);
        return mask;
      });

      document.fonts.ready.then(() => {
        const kern = measureKerning(el, text);
        masks.forEach((m, i) => {
          if (kern[i]) m.style.marginRight = `${kern[i]}em`;
        });
      });
    };

    buildWord(firstEl, 'PRIYANSHU', 0.1, 'below', false);
    buildWord(lastEl, 'DEY', 0.25, 'above', true);
    if (firstInk) firstInk.textContent = 'PRIYANSHU';
    if (lastInk) lastInk.textContent = 'DEY';
  }

  /* ---------------- 2. Ink Splash Intro ---------------- */
  function setupSplash(onOpen) {
    const splash = document.getElementById('eaSplash');
    if (!splash || isReduced()) {
      if (splash) splash.classList.add('is-done');
      onOpen();
      return;
    }

    let opened = false;
    let traceTimer = null;

    const open = () => {
      if (opened) return;
      opened = true;
      window.clearTimeout(traceTimer);
      window.removeEventListener('keydown', open);
      splash.removeEventListener('pointerdown', open);
      document.documentElement.style.overflow = '';
      onOpen();

      const maxR = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / TIMING.SPLASH_DURATION_MS, 1);
        const eased = t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
        splash.style.setProperty('--splash-hole', `${(eased * maxR).toFixed(1)}px`);
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          splash.classList.add('is-done');
        }
      };
      requestAnimationFrame(step);
    };

    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', open, { once: true });
    splash.addEventListener('pointerdown', open, { once: true });

    const fontTimeout = new Promise((r) => setTimeout(r, TIMING.FONT_TIMEOUT_MS));
    Promise.race([document.fonts.ready, fontTimeout]).then(() => {
      splash.classList.add('is-tracing');
      traceTimer = window.setTimeout(open, TIMING.SPLASH_OPEN_MS);
    });
  }

  /* ---------------- 3. Custom Ink Cursor, Parallax & Spotlight ---------------- */
  function setupPointerEffects() {
    const canvas = document.getElementById('eaCanvas');
    const portraitBase = document.getElementById('eaPortraitBase');
    const portraitInk = document.getElementById('eaPortraitInk');
    const nameFirst = document.getElementById('eaNameFirst');
    const nameLast = document.getElementById('eaNameLast');
    const inkFirst = document.getElementById('eaInkFirst');
    const inkLast = document.getElementById('eaInkLast');
    const trailEl = document.getElementById('eaCursorTrail');
    const dotEl = document.getElementById('eaCursorDotWrap');

    if (!isFine() || isReduced()) return;

    hero.classList.add('ea-has-cursor');
    let spotReady = false;
    setTimeout(() => { spotReady = true; }, TIMING.SPOTLIGHT_READY_MS);

    let cx = -100, cy = -100, tx = -100, ty = -100, cursorVis = 0;
    let spotX = 0, spotY = 0, sx = 0, sy = 0, spotR = 0, targetR = 0;

    const rafLoop = () => {
      if (cursorVis) {
        tx += (cx - tx) * 0.22;
        ty += (cy - ty) * 0.22;
        if (trailEl) trailEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        if (dotEl) dotEl.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      if (canvas) {
        sx += (spotX - sx) * 0.25;
        sy += (spotY - sy) * 0.25;
        spotR += (targetR - spotR) * 0.16;
        canvas.style.setProperty('--ea-spot-x', `${sx.toFixed(1)}px`);
        canvas.style.setProperty('--ea-spot-y', `${sy.toFixed(1)}px`);
        canvas.style.setProperty('--ea-spot-r', `${spotR.toFixed(1)}px`);
      }
      requestAnimationFrame(rafLoop);
    };
    requestAnimationFrame(rafLoop);

    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      cx = e.clientX - rect.left;
      cy = e.clientY - rect.top;
      if (!cursorVis) {
        cursorVis = 1;
        tx = cx; ty = cy;
        if (trailEl) trailEl.style.opacity = '1';
        if (dotEl) dotEl.style.opacity = '1';
      }

      const mode = e.target.closest('.ea-book-frame')
        ? 'read'
        : e.target.closest('a, button')
          ? 'link'
          : 'dot';
      hero.setAttribute('data-cursor-mode', mode);

      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      if (portraitBase) portraitBase.style.setProperty('--ea-px', `${(nx * 14).toFixed(1)}px`);
      if (portraitInk) portraitInk.style.setProperty('--ea-px', `${(nx * 14).toFixed(1)}px`);
      if (nameFirst) nameFirst.style.transform = `translate3d(${(nx * -6).toFixed(1)}px, ${(ny * -2.4).toFixed(1)}px, 0)`;
      if (nameLast) nameLast.style.transform = `translate3d(${(nx * -9).toFixed(1)}px, ${(ny * -2.7).toFixed(1)}px, 0)`;
      if (inkFirst) inkFirst.style.transform = `translate3d(${(nx * -6).toFixed(1)}px, ${(ny * -2.4).toFixed(1)}px, 0)`;
      if (inkLast) inkLast.style.transform = `translate3d(${(nx * -9).toFixed(1)}px, ${(ny * -2.7).toFixed(1)}px, 0)`;

      if (spotReady && isComposition() && canvas) {
        const cRect = canvas.getBoundingClientRect();
        spotX = e.clientX - cRect.left;
        spotY = e.clientY - cRect.top;
        if (targetR === 0) { sx = spotX; sy = spotY; }
        targetR = TIMING.SPOTLIGHT_RADIUS;
      }
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      cursorVis = 0;
      targetR = 0;
      if (trailEl) trailEl.style.opacity = '0';
      if (dotEl) dotEl.style.opacity = '0';
      if (portraitBase) portraitBase.style.setProperty('--ea-px', '0px');
      if (portraitInk) portraitInk.style.setProperty('--ea-px', '0px');
      if (nameFirst) nameFirst.style.transform = 'translate3d(0,0,0)';
      if (nameLast) nameLast.style.transform = 'translate3d(0,0,0)';
      if (inkFirst) inkFirst.style.transform = 'translate3d(0,0,0)';
      if (inkLast) inkLast.style.transform = 'translate3d(0,0,0)';
    });
  }

  /* ---------------- 4. 3D Hardcover Project Book Carousel ---------------- */
  function setupFeaturedBook() {
    const frame = document.getElementById('eaBookFrame');
    const slot = document.getElementById('eaBookSlot');
    const book3d = document.getElementById('eaBook3d');
    const shadow = document.getElementById('eaBookShadow');
    const spineTitle = document.getElementById('eaBookSpineTitle');
    const coverTitle = document.getElementById('eaBookCoverTitle');
    const chapterEl = document.getElementById('eaBookChapter');
    const insideTitleEl = document.getElementById('eaBookInsideTitle');
    const pageTextEl = document.getElementById('eaBookPageText');
    const labelEl = document.getElementById('eaBookLabel');
    const topicsEl = document.getElementById('eaBookTopics');
    const artEls = document.querySelectorAll('[data-book-art]');
    if (!frame || !book3d) return;

    let idx = 0;
    let isOpen = false;
    let hovered = false;
    let cycleTimer = null;

    const renderBook = (b) => {
      book3d.style.setProperty('--ea-cover', b.colors.cover);
      book3d.style.setProperty('--ea-cover-type', b.colors.type);
      book3d.style.setProperty('--ea-spine', b.colors.spine);
      if (spineTitle) spineTitle.textContent = b.title;
      if (coverTitle) {
        coverTitle.innerHTML = b.coverLines.map((l) => `<span>${l}</span>`).join('');
      }
      if (chapterEl) chapterEl.textContent = b.chapter;
      if (insideTitleEl) insideTitleEl.textContent = b.chapterTitle;
      if (pageTextEl) pageTextEl.textContent = b.text;
      if (labelEl) labelEl.textContent = b.label;
      if (topicsEl) {
        topicsEl.innerHTML = b.topics.map((t, i) => (i > 0 ? `<span class="ea-text-accent"> / </span>${t}` : t)).join('');
      }
      artEls.forEach((svg) => {
        svg.style.display = svg.getAttribute('data-book-art') === b.art ? 'block' : 'none';
      });
      frame.setAttribute('aria-label', `${isOpen ? 'Close and show next project' : 'Open'} ${b.title}`);
    };

    const applyPose = (px = 0, py = 0) => {
      const ry = isOpen ? px * 3 : -24 + px * TIMING.BOOK_TILT_DEG;
      const rx = isOpen ? -py * 2 : 6 - py * (TIMING.BOOK_TILT_DEG * 0.5);
      book3d.style.setProperty('--book-ry', `${ry.toFixed(1)}deg`);
      book3d.style.setProperty('--book-rx', `${rx.toFixed(1)}deg`);
      book3d.style.setProperty('--book-tx', isOpen ? '50%' : '0%');
      book3d.style.setProperty('--book-sc', isOpen ? '1.2' : '1');
      book3d.style.setProperty('--book-cover-ry', isOpen ? '-178deg' : (hovered && isFine() ? `-${TIMING.BOOK_OPEN_PEEK_DEG}deg` : '0deg'));
      if (shadow) shadow.style.transform = `scaleX(${isOpen ? 2.1 : 1})`;
    };

    const nextBook = () => {
      if (!slot || isReduced()) {
        idx = (idx + 1) % PROJECTS.length;
        renderBook(PROJECTS[idx]);
        return;
      }
      slot.style.transform = 'translateX(-100%)';
      setTimeout(() => {
        idx = (idx + 1) % PROJECTS.length;
        renderBook(PROJECTS[idx]);
        slot.style.transition = 'none';
        slot.style.transform = 'translateX(100%)';
        void slot.offsetWidth;
        slot.style.transition = 'transform 0.85s cubic-bezier(0.65, 0, 0.35, 1)';
        slot.style.transform = 'translateX(0%)';
      }, 450);
    };

    const scheduleCycle = () => {
      clearTimeout(cycleTimer);
      if (hovered || isOpen || isReduced() || !onScreen) return;
      cycleTimer = setTimeout(() => {
        nextBook();
        scheduleCycle();
      }, TIMING.BOOK_CYCLE_MS);
    };

    frame.addEventListener('click', () => {
      isOpen = !isOpen;
      frame.setAttribute('aria-expanded', String(isOpen));
      applyPose(0, 0);
      if (!isOpen) {
        setTimeout(() => {
          nextBook();
          scheduleCycle();
        }, isReduced() ? 0 : TIMING.BOOK_CLOSE_SWAP_MS);
      } else {
        clearTimeout(cycleTimer);
      }
    });

    frame.addEventListener('pointerenter', () => {
      hovered = true;
      clearTimeout(cycleTimer);
      applyPose(0, 0);
    });
    frame.addEventListener('pointermove', (e) => {
      if (!isFine() || isReduced()) return;
      const r = frame.getBoundingClientRect();
      applyPose(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    });
    frame.addEventListener('pointerleave', () => {
      hovered = false;
      applyPose(0, 0);
      scheduleCycle();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        isOpen = false;
        frame.setAttribute('aria-expanded', 'false');
        applyPose(0, 0);
        scheduleCycle();
      }
    });

    renderBook(PROJECTS[0]);
    applyPose(0, 0);
    scheduleCycle();
  }

  /* ---------------- 5. Self-Writing Letter + Envelope ---------------- */
  function setupTomorrowLetter() {
    const sheet = document.getElementById('eaLetterSheet');
    const envView = document.getElementById('eaEnvelopeView');
    const field = document.getElementById('eaLetterField');
    const stamp = document.getElementById('eaLetterStamp');
    const counter = document.getElementById('eaLetterCounter');
    const envLabel = document.getElementById('eaEnvelopeLabel');
    const postmarkDate = document.getElementById('eaPostmarkDate');
    if (!sheet || !field) return;

    const tomorrow = () => {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const setCaretText = (txt, showCaret) => {
      field.textContent = txt;
      if (showCaret) {
        const c = document.createElement('span');
        c.className = 'ea-letter-caret';
        field.appendChild(c);
      }
    };

    let idx = 0;
    let typed = 0;
    let stage = 'typing';
    let timer = null;

    if (isReduced()) {
      setCaretText(MESSAGES[0], false);
      if (stamp) stamp.classList.add('is-ready');
      if (counter) counter.textContent = `NOTE 01 / ${String(MESSAGES.length).padStart(2, '0')}`;
      return;
    }

    const tick = () => {
      if (!onScreen || document.hidden) return;
      const msg = MESSAGES[idx];
      const dateStr = tomorrow();

      if (stage === 'typing') {
        if (counter) counter.textContent = `NOTE ${String(idx + 1).padStart(2, '0')} / ${String(MESSAGES.length).padStart(2, '0')}`;
        if (typed < msg.length) {
          typed += 1;
          setCaretText(msg.slice(0, typed), true);
          const prev = msg[typed - 1];
          const pause = /[,.—]/.test(prev) ? TIMING.PUNCT_PAUSE_MS : 0;
          timer = setTimeout(tick, TIMING.CHAR_MS + pause);
        } else {
          setCaretText(msg, false);
          if (stamp) stamp.classList.add('is-ready');
          stage = 'pressing';
          timer = setTimeout(tick, TIMING.BEFORE_SEAL_MS);
        }
      } else if (stage === 'pressing') {
        if (stamp) stamp.classList.add('is-pressed');
        stage = 'sealing';
        timer = setTimeout(() => {
          sheet.style.display = 'none';
          if (envView) {
            envView.style.display = 'flex';
            if (envLabel) envLabel.textContent = `SEALED FOR · ${dateStr}`;
            if (postmarkDate) postmarkDate.textContent = dateStr;
          }
          timer = setTimeout(() => {
            if (envView) envView.style.display = 'none';
            sheet.style.display = 'flex';
            if (stamp) stamp.classList.remove('is-ready', 'is-pressed');
            idx = (idx + 1) % MESSAGES.length;
            typed = 0;
            stage = 'typing';
            setCaretText('', true);
            timer = setTimeout(tick, TIMING.CHAR_MS);
          }, TIMING.SEAL_HOLD_MS);
        }, TIMING.PRESS_MS);
      }
    };

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && onScreen) {
        clearTimeout(timer);
        timer = setTimeout(tick, TIMING.CHAR_MS);
      } else {
        clearTimeout(timer);
      }
    });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting && !document.hidden;
        if (onScreen) {
          clearTimeout(timer);
          timer = setTimeout(tick, TIMING.CHAR_MS);
        } else {
          clearTimeout(timer);
        }
      });
      obs.observe(hero);
    }

    timer = setTimeout(tick, 900);
  }

  setupNameplate();
  setupSplash(() => {
    hero.classList.add('is-started');
    setupPointerEffects();
    setupFeaturedBook();
    setupTomorrowLetter();
  });
})();
