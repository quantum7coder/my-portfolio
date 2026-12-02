(() => {
  'use strict';

  const canvas = document.getElementById('beamsCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const MINIMUM_BEAMS = 20;
  const TOTAL_BEAMS = Math.round(MINIMUM_BEAMS * 1.5);
  const INTENSITY = 1; // strong

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedQuery.matches;
  reducedQuery.addEventListener('change', () => { reduced = reducedQuery.matches; });

  let beams = [];
  let rafId = 0;

  function createBeam(width, height) {
    const angle = -35 + Math.random() * 10;
    return {
      x: Math.random() * width * 1.5 - width * 0.25,
      y: Math.random() * height * 1.5 - height * 0.25,
      width: 30 + Math.random() * 60,
      length: height * 2.5,
      angle,
      speed: 0.55 + Math.random() * 1.0,
      opacity: 0.08 + Math.random() * 0.11,
      hue: Math.random() * 42, // red (0) -> orange/amber (25) -> gold (42)
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.025 + Math.random() * 0.035
    };
  }

  function resetBeam(beam, index, totalBeams) {
    const column = index % 3;
    const spacing = window.innerWidth / 3;
    beam.y = window.innerHeight + 100;
    beam.x = column * spacing + spacing / 2 + (Math.random() - 0.5) * spacing * 0.5;
    beam.width = 100 + Math.random() * 100;
    beam.speed = 0.45 + Math.random() * 0.4;
    beam.hue = (index * 42) / totalBeams;
    beam.opacity = 0.1 + Math.random() * 0.09;
    return beam;
  }

  function updateCanvasSize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    beams = Array.from({ length: TOTAL_BEAMS }, () => createBeam(w, h));
  }

  function drawBeam(beam) {
    ctx.save();
    ctx.translate(beam.x, beam.y);
    ctx.rotate((beam.angle * Math.PI) / 180);

    const wavePop = 0.65 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(beam.pulse), 2);
    const pulsingOpacity = beam.opacity * wavePop * INTENSITY;
    const gradient = ctx.createLinearGradient(0, 0, 0, beam.length);
    gradient.addColorStop(0, `hsla(${beam.hue}, 92%, 52%, 0)`);
    gradient.addColorStop(0.15, `hsla(${beam.hue}, 92%, 54%, ${pulsingOpacity * 0.45})`);
    gradient.addColorStop(0.45, `hsla(${beam.hue}, 95%, 56%, ${pulsingOpacity})`);
    gradient.addColorStop(0.65, `hsla(${beam.hue + 10}, 95%, 58%, ${pulsingOpacity * 0.9})`);
    gradient.addColorStop(0.9, `hsla(${beam.hue}, 90%, 50%, ${pulsingOpacity * 0.4})`);
    gradient.addColorStop(1, `hsla(${beam.hue}, 90%, 50%, 0)`);

    ctx.fillStyle = gradient;
    ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.filter = 'blur(35px)';

    for (let i = 0; i < beams.length; i++) {
      const beam = beams[i];
      if (!reduced) {
        beam.y -= beam.speed;
        beam.pulse += beam.pulseSpeed;
        if (beam.y + beam.length < -100) {
          resetBeam(beam, i, beams.length);
        }
      }
      drawBeam(beam);
    }

    if (!reduced) {
      rafId = requestAnimationFrame(animate);
    }
  }

  updateCanvasSize();
  window.addEventListener('resize', updateCanvasSize, { passive: true });
  animate();
})();
