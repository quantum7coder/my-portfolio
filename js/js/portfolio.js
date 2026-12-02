(() => {
  'use strict';

  const CONFIG = {
    REVEAL_STAGGER_MS: 80,
    REVEAL_MODULO: 5,
    BACK_TO_TOP_THRESHOLD_PX: 350,
    BACKDROP_FADE_RATIO: 0.65,
    BACKDROP_MAX_OPACITY: 0.42,
    HALO_LERP: 0.18,
    MAGNETIC_STRENGTH: 0.28,
    TILT_DEGREES: 6,
    COUNTER_DURATION_MS: 1600,
    NAMEPLATE_CHAR_STEP_S: 0.05,
    BOOT_DURATION_MS: 1450,
    BOOT_OPEN_MS: 650,
    PARALLAX_PORTRAIT_PX: 14,
    PARALLAX_LINE1_PX: 10,
    PARALLAX_LINE2_PX: 16,
    RADIO_CHAR_MS: 65,
    RADIO_PUNCT_PAUSE_MS: 220,
    RADIO_HOLD_MS: 1500,
    RADIO_SENT_MS: 950
  };

  const isReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isFinePointer = () =>
    window.matchMedia('(pointer: fine)').matches;

  /* 1. Scroll Reveal Observer */
  function initScrollReveal() {
    if (isReducedMotion() || !('IntersectionObserver' in window)) return;
    const selector = '.section-head,.project-flip-card,.team-feature,.exp,.edu-card,.skill,.next-stop,.footer > div,.stat,.pit-wall-radio';
    const targets = document.querySelectorAll(selector);
    if (!targets.length) return;

    document.documentElement.classList.add('motion-ready');
    targets.forEach((el) => {
      const idx = Array.prototype.indexOf.call(el.parentElement.children, el);
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', `${(idx % CONFIG.REVEAL_MODULO) * CONFIG.REVEAL_STAGGER_MS}ms`);
    });

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    targets.forEach((el) => observer.observe(el));
  }

  /* 2. Portrait Scroll Backdrop */
  function initScrollBackdrop() {
    const hero = document.querySelector('.hero');
    const portrait = document.querySelector('.hero-photo');
    const backdrop = document.querySelector('.scroll-backdrop-image');
    if (!hero || !portrait || !backdrop) return;

    backdrop.src = portrait.currentSrc || portrait.src;
    const updateBackdrop = () => {
      const fadeDistance = Math.max(1, hero.offsetHeight * CONFIG.BACKDROP_FADE_RATIO);
      const progress = Math.min(window.scrollY / fadeDistance, 1);
      document.documentElement.style.setProperty(
        '--portrait-backdrop-opacity',
        String(progress * CONFIG.BACKDROP_MAX_OPACITY)
      );
    };

    let scheduled = false;
    window.addEventListener('scroll', () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        updateBackdrop();
      });
    }, { passive: true });
    window.addEventListener('resize', updateBackdrop, { passive: true });
    updateBackdrop();
  }

  /* 3. Scroll Progress Bar & Back-to-Top */
  function initScrollChrome() {
    const progressBar = document.getElementById('scrollProgressBar');
    const backToTopBtn = document.getElementById('backToTop');
    const reduced = isReducedMotion();

    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

      if (progressBar) progressBar.style.width = `${progress}%`;
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', scrollY > CONFIG.BACK_TO_TOP_THRESHOLD_PX);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      });
    }
  }

  /* 3b. Fluid Cursor Halo, Magnetic Hover & 3D Card Tilt */
  function initPointerEffects() {
    if (isReducedMotion() || !isFinePointer()) return;

    const cursorHalo = document.getElementById('cursorHalo');
    if (cursorHalo) {
      let mouseX = -100, mouseY = -100;
      let haloX = -100, haloY = -100;
      let isActive = false;

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!isActive) {
          isActive = true;
          cursorHalo.classList.add('is-active');
          haloX = mouseX;
          haloY = mouseY;
        }
      }, { passive: true });

      window.addEventListener('mouseleave', () => {
        isActive = false;
        cursorHalo.classList.remove('is-active');
      });

      const renderHalo = () => {
        if (isActive) {
          haloX += (mouseX - haloX) * CONFIG.HALO_LERP;
          haloY += (mouseY - haloY) * CONFIG.HALO_LERP;
          cursorHalo.style.transform = `translate(${haloX}px, ${haloY}px) translate(-50%, -50%)`;
        }
        requestAnimationFrame(renderHalo);
      };
      requestAnimationFrame(renderHalo);

      const interactiveSelector = 'a, button, .skill, .edu-card, .f1-card, .stat, .pill, .tag, .hero-portrait-cutout, .champion-mindset-pill, .guide-pillar';
      document.querySelectorAll(interactiveSelector).forEach((el) => {
        el.addEventListener('mouseenter', () => cursorHalo.classList.add('is-hovering'));
        el.addEventListener('mouseleave', () => cursorHalo.classList.remove('is-hovering'));
      });

      window.addEventListener('mousedown', () => cursorHalo.classList.add('is-clicking'));
      window.addEventListener('mouseup', () => cursorHalo.classList.remove('is-clicking'));
    }

    document.querySelectorAll('.btn, .btn-ink, .brand, .nav a, .back-to-top').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * CONFIG.MAGNETIC_STRENGTH;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * CONFIG.MAGNETIC_STRENGTH;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0px, 0px)';
      });
    });

    document.querySelectorAll('.skill, .edu-card, .team-feature, .exp, .stat, .f1-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        const tiltX = -((y / rect.height) - 0.5) * CONFIG.TILT_DEGREES;
        const tiltY = ((x / rect.width) - 0.5) * CONFIG.TILT_DEGREES;
        card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.012, 1.012, 1.012)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  }

  /* 3c. Dynamic Stat Counters & SGPA Chart Animation */
  function initStatsAndChart() {
    const countElements = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window && countElements.length > 0) {
      let started = false;
      const statsSection = document.querySelector('.stats');

      const animateCounters = () => {
        if (started) return;
        started = true;
        if (isReducedMotion()) return;
        const startTime = performance.now();

        const step = (now) => {
          const progress = Math.min((now - startTime) / CONFIG.COUNTER_DURATION_MS, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          countElements.forEach((el) => {
            const target = parseFloat(el.getAttribute('data-count'));
            const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
            el.textContent = (progress < 1 ? target * eased : target).toFixed(decimals);
          });
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };

      if (statsSection) {
        const obs = new IntersectionObserver((entries, o) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCounters();
            o.unobserve(entry.target);
          });
        }, { threshold: 0.25 });
        obs.observe(statsSection);
      } else {
        animateCounters();
      }
    }

    const chartWrap = document.querySelector('.semester-line-wrap');
    if (chartWrap && 'IntersectionObserver' in window) {
      const chartObs = new IntersectionObserver((entries, o) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          chartWrap.classList.add('chart-animated');
          o.unobserve(entry.target);
        });
      }, { threshold: 0.3 });
      chartObs.observe(chartWrap);
    }
  }

  /* 4. Idol 3D Flip Controller */
  function initIdolFlip() {
    const flipContainer = document.getElementById('idolFlipContainer');
    const flipper = document.getElementById('idolFlipper');
    const btnMax = document.getElementById('flipBtnMax');
    const btnCr7 = document.getElementById('flipBtnCr7');
    const toggleBtn = document.getElementById('flipToggle');
    if (!flipper) return;

    let isFlipped = false;
    const setFlipped = (flip) => {
      isFlipped = flip;
      flipper.classList.toggle('is-flipped', isFlipped);
      if (btnCr7) btnCr7.classList.toggle('active', isFlipped);
      if (btnMax) btnMax.classList.toggle('active', !isFlipped);
    };

    if (btnMax) {
      btnMax.addEventListener('click', (e) => { e.stopPropagation(); setFlipped(false); });
      btnMax.addEventListener('mouseenter', () => setFlipped(false));
    }
    if (btnCr7) {
      btnCr7.addEventListener('click', (e) => { e.stopPropagation(); setFlipped(true); });
      btnCr7.addEventListener('mouseenter', () => setFlipped(true));
    }
    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => { e.stopPropagation(); setFlipped(!isFlipped); });
    }
    if (flipContainer) {
      flipContainer.addEventListener('click', (e) => {
        if (e.target.closest('.guide-pillar') || e.target.closest('a') || e.target.closest('button')) return;
        setFlipped(!isFlipped);
      });
      flipContainer.querySelectorAll('.idol-card-media').forEach((el) => {
        el.style.cursor = 'pointer';
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          setFlipped(!isFlipped);
        });
      });
    }
  }

  /* 5. Hero Nameplate Letter-Stagger & Telemetry Boot Sequence */
  function initHeroBootAndNameplate() {
    const hero = document.querySelector('.hero-v2');
    const boot = document.getElementById('telemetryBoot');
    const line1 = document.getElementById('nameplateLine1');
    const line2 = document.getElementById('nameplateLine2');

    const splitLine = (el, text, reverseOrder) => {
      if (!el) return;
      el.innerHTML = '';
      const chars = Array.from(text);
      chars.forEach((ch, idx) => {
        const mask = document.createElement('span');
        mask.className = 'nameplate-char-mask';
        const span = document.createElement('span');
        span.className = 'nameplate-char';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        const orderIndex = reverseOrder ? (chars.length - 1 - idx) : idx;
        span.style.setProperty('--char-delay', `${(orderIndex * CONFIG.NAMEPLATE_CHAR_STEP_S).toFixed(2)}s`);
        mask.appendChild(span);
        el.appendChild(mask);
      });
    };

    splitLine(line1, 'PRIYANSHU', false);
    splitLine(line2, 'DEY', true);

    const revealHero = () => {
      if (hero) hero.classList.add('is-revealed');
    };

    if (!boot || isReducedMotion()) {
      if (boot) boot.classList.add('is-done');
      revealHero();
      return;
    }

    let finished = false;
    let bootTimer = null;

    const finishBoot = () => {
      if (finished) return;
      finished = true;
      clearTimeout(bootTimer);
      window.removeEventListener('keydown', onSkip);
      boot.removeEventListener('pointerdown', onSkip);
      boot.classList.add('is-opening');
      revealHero();
      setTimeout(() => boot.classList.add('is-done'), CONFIG.BOOT_OPEN_MS);
    };

    const onSkip = () => finishBoot();
    window.addEventListener('keydown', onSkip, { once: true });
    boot.addEventListener('pointerdown', onSkip, { once: true });
    bootTimer = setTimeout(finishBoot, CONFIG.BOOT_DURATION_MS);
  }

  /* 6. Hero & Cut-Out Portrait Parallax (Fine Pointer Desktop Only) */
  function initHeroParallax() {
    if (isReducedMotion() || !isFinePointer()) return;
    const hero = document.querySelector('.hero-v2');
    const portrait = document.getElementById('heroPortraitCutout');
    const line1 = document.getElementById('nameplateLine1');
    const line2 = document.getElementById('nameplateLine2');
    if (!hero || !portrait || !line1 || !line2) return;

    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      portrait.style.transform = `translate3d(${nx * -CONFIG.PARALLAX_PORTRAIT_PX}px, ${ny * -CONFIG.PARALLAX_PORTRAIT_PX}px, 0)`;
      line1.style.transform = `translate3d(${nx * CONFIG.PARALLAX_LINE1_PX}px, ${ny * CONFIG.PARALLAX_LINE1_PX}px, 0)`;
      line2.style.transform = `translate3d(${nx * CONFIG.PARALLAX_LINE2_PX}px, ${ny * CONFIG.PARALLAX_LINE2_PX}px, 0)`;
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      portrait.style.transform = 'translate3d(0, 0, 0)';
      line1.style.transform = 'translate3d(0, 0, 0)';
      line2.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  /* 7. Pit Wall Radio Self-Typing Rotating Widget */
  function initPitWallRadio() {
    const radio = document.getElementById('pitWallRadio');
    const textEl = document.getElementById('pitWallMessage');
    const counterEl = document.getElementById('pitWallCounter');
    if (!radio || !textEl || !counterEl) return;

    const messages = [
      'Box this lap. Fix the detail, not the excuse.',
      'Dedication is not an act, it is a habit. Build, debug, repeat.',
      'From Arduino ESCs to FAISS vector pipelines — measure what matters.',
      'Preparation is absolute. When the lights go out, execution is calm.'
    ];

    const formatCounter = (idx) =>
      `MSG ${String(idx + 1).padStart(2, '0')} / ${String(messages.length).padStart(2, '0')}`;

    if (isReducedMotion()) {
      textEl.textContent = messages[0];
      counterEl.textContent = formatCounter(0);
      return;
    }

    let msgIndex = 0;
    let charIndex = 0;
    let phase = 'typing'; // typing | holding | sent
    let timerId = null;
    let isVisible = true;
    let isTabActive = !document.hidden;

    const scheduleNext = (delay) => {
      clearTimeout(timerId);
      if (!isVisible || !isTabActive) return;
      timerId = setTimeout(tick, delay);
    };

    const tick = () => {
      if (!isVisible || !isTabActive) return;
      const current = messages[msgIndex];

      if (phase === 'typing') {
        radio.classList.remove('is-sent');
        counterEl.textContent = formatCounter(msgIndex);
        charIndex += 1;
        textEl.textContent = current.slice(0, charIndex);

        if (charIndex < current.length) {
          const lastChar = current[charIndex - 1];
          const extra = /[.!?,—]/.test(lastChar) ? CONFIG.RADIO_PUNCT_PAUSE_MS : 0;
          scheduleNext(CONFIG.RADIO_CHAR_MS + extra);
        } else {
          phase = 'holding';
          scheduleNext(CONFIG.RADIO_HOLD_MS);
        }
      } else if (phase === 'holding') {
        phase = 'sent';
        radio.classList.add('is-sent');
        scheduleNext(CONFIG.RADIO_SENT_MS);
      } else {
        radio.classList.remove('is-sent');
        msgIndex = (msgIndex + 1) % messages.length;
        charIndex = 0;
        phase = 'typing';
        textEl.textContent = '';
        scheduleNext(CONFIG.RADIO_CHAR_MS);
      }
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && isTabActive) scheduleNext(CONFIG.RADIO_CHAR_MS);
          else clearTimeout(timerId);
        });
      }, { threshold: 0.15 });
      obs.observe(radio);
    }

    document.addEventListener('visibilitychange', () => {
      isTabActive = !document.hidden;
      if (isVisible && isTabActive) scheduleNext(CONFIG.RADIO_CHAR_MS);
      else clearTimeout(timerId);
    });

    scheduleNext(350);
  }

  /* 8. Project Card 3D Flip Controller (Keyboard-Accessible) */
  function initProjectFlips() {
    const cards = Array.from(document.querySelectorAll('.project-flip-card'));
    if (!cards.length) return;

    const setCardOpen = (card, open) => {
      const btn = card.querySelector('.project-flip-btn');
      card.classList.toggle('is-open', open);
      if (btn) btn.setAttribute('aria-expanded', String(open));
    };

    cards.forEach((card) => {
      const btn = card.querySelector('.project-flip-btn');
      if (!btn) return;

      btn.addEventListener('click', () => {
        const nextOpen = !card.classList.contains('is-open');
        cards.forEach((other) => {
          if (other !== card) setCardOpen(other, false);
        });
        setCardOpen(card, nextOpen);
      });

      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && card.classList.contains('is-open')) {
          e.preventDefault();
          setCardOpen(card, false);
        }
      });

      btn.addEventListener('blur', () => {
        setTimeout(() => {
          if (!card.contains(document.activeElement)) {
            setCardOpen(card, false);
          }
        }, 0);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      cards.forEach((card) => setCardOpen(card, false));
    });
  }

  initScrollReveal();
  initScrollBackdrop();
  initScrollChrome();
  initPointerEffects();
  initStatsAndChart();
  initIdolFlip();
  initHeroBootAndNameplate();
  initHeroParallax();
  initPitWallRadio();
  initProjectFlips();
})();
<<<<<<< HEAD

/* ---------------- Indexed Journey Flip Cards ---------------- */
document.querySelectorAll('.journey-flip-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    const item = btn.closest('.journey-flip-item');
    if (!item) return;
    const flipped = item.classList.toggle('is-flipped');
    btn.setAttribute('aria-expanded', String(flipped));
  });
});
=======
>>>>>>> df842bcb1a83c813c2b84a72f5a33fc20599e411
