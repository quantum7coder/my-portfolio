(() => {
  'use strict';

  const CONFIG = {
    src: 'assets/footer-ascii-source.png',
    bgMode: 'blur',
    bgBlur: 1,
    bgOpacity: 0.47,
    cellSize: 15,
    charSet: 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789',
    brightness: -10,
    contrast: 33,
    grayscale: 100,
    styleBlend: 'overlay',
    pfx: {
      vignette: 0.94,
      scanLines: 0.62,
      bloom: 0.50,
      glitch: 0.28
    },
    animSpeed: 1.0,
    animIntensity: 0.60
  };

  const footer = document.getElementById('contact');
  const canvas = document.getElementById('footerAsciiCanvas');
  if (!footer || !canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const offscreen = document.createElement('canvas');
  const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
  const img = new Image();
  img.src = CONFIG.src;

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedQuery.matches;
  reducedQuery.addEventListener('change', () => { reduced = reducedQuery.matches; });

  let inView = false;
  let rafId = 0;
  let width = 0;
  let height = 0;
  let sampledGrid = [];

  function adjustChannel(v, b, c) {
    let val = v + b * 2.55;
    const factor = (259 * (c + 255)) / (255 * (259 - c));
    val = factor * (val - 128) + 128;
    return Math.max(0, Math.min(255, val));
  }

  function buildGrid() {
    if (!img.complete || !img.naturalWidth || !width || !height) return;
    const cols = Math.max(1, Math.floor(width / CONFIG.cellSize));
    const rows = Math.max(1, Math.floor(height / CONFIG.cellSize));
    offscreen.width = cols;
    offscreen.height = rows;

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    if (imgRatio > canvasRatio) {
      sw = img.naturalHeight * canvasRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / canvasRatio;
      sy = (img.naturalHeight - sh) / 2;
    }

    offCtx.clearRect(0, 0, cols, rows);
    offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
    const data = offCtx.getImageData(0, 0, cols, rows).data;

    sampledGrid = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const idx = (y * cols + x) * 4;
        const r = adjustChannel(data[idx], CONFIG.brightness, CONFIG.contrast);
        const g = adjustChannel(data[idx + 1], CONFIG.brightness, CONFIG.contrast);
        const b = adjustChannel(data[idx + 2], CONFIG.brightness, CONFIG.contrast);
        const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        sampledGrid.push({ x, y, luma });
      }
    }
  }

  function resize() {
    const host = canvas.parentElement || footer;
    const rect = host.getBoundingClientRect();
    width = Math.max(240, Math.floor(rect.width));
    height = Math.max(240, Math.floor(rect.height));
    canvas.width = width;
    canvas.height = height;
    buildGrid();
  }

  function render(now) {
    if (!inView && !reduced) {
      rafId = 0;
      return;
    }

    const t = (now * 0.001) * CONFIG.animSpeed;
    ctx.clearRect(0, 0, width, height);

    // 1. Background blurred photo layer
    if (img.complete && img.naturalWidth) {
      ctx.save();
      ctx.globalAlpha = CONFIG.bgOpacity;
      ctx.filter = `blur(${CONFIG.bgBlur}px) grayscale(${CONFIG.grayscale}%) contrast(${100 + CONFIG.contrast}%)`;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = width / height;
      let dw = width, dh = height, dx = 0, dy = 0;
      if (imgRatio > canvasRatio) {
        dw = height * imgRatio;
        dx = (width - dw) / 2;
      } else {
        dh = width / imgRatio;
        dy = (height - dh) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    }

    // 2. ASCII Matrix Characters with Wave Animation
    ctx.save();
    ctx.globalCompositeOperation = CONFIG.styleBlend;
    ctx.font = `600 ${Math.max(10, CONFIG.cellSize - 2)}px "IBM Plex Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const chars = CONFIG.charSet;
    const half = CONFIG.cellSize / 2;

    for (let i = 0; i < sampledGrid.length; i++) {
      const cell = sampledGrid[i];
      const wave = reduced ? 0 : Math.sin(cell.x * 0.28 + cell.y * 0.18 - t * 2.2) * CONFIG.animIntensity;
      const luma = Math.max(0.05, Math.min(1, cell.luma + wave * 0.22));
      const charIdx = Math.floor(luma * (chars.length - 1));
      const ch = chars[charIdx];

      const shade = Math.round(luma * 255);
      ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${(0.35 + luma * 0.65).toFixed(2)})`;
      ctx.fillText(ch, cell.x * CONFIG.cellSize + half, cell.y * CONFIG.cellSize + half);
    }
    ctx.restore();

    // 3. Post-effects: ScanLines + Vignette + Subtle Glitch
    if (CONFIG.pfx.scanLines > 0) {
      ctx.fillStyle = `rgba(0, 0, 0, ${(0.22 * CONFIG.pfx.scanLines).toFixed(2)})`;
      for (let y = 0; y < height; y += 4) {
        ctx.fillRect(0, y, width, 1);
      }
    }

    if (!reduced && CONFIG.pfx.glitch > 0 && Math.sin(t * 7.3) > 0.92) {
      const gy = Math.floor(Math.random() * height);
      const gh = 4 + Math.floor(Math.random() * 14);
      ctx.fillStyle = 'rgba(255, 72, 41, 0.14)';
      ctx.fillRect(0, gy, width, gh);
    }

    if (CONFIG.pfx.vignette > 0) {
      const grad = ctx.createRadialGradient(width / 2, height / 2, width * 0.2, width / 2, height / 2, width * 0.72);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, `rgba(0,0,0,${(0.75 * CONFIG.pfx.vignette).toFixed(2)})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    if (!reduced && inView) {
      rafId = requestAnimationFrame(render);
    }
  }

  img.addEventListener('load', () => {
    resize();
    if (inView || reduced) render(performance.now());
  });

  if (typeof IntersectionObserver !== 'undefined') {
    const io = new IntersectionObserver((entries) => {
      inView = entries.some((e) => e.isIntersecting);
      if (inView && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    }, { threshold: 0.05 });
    io.observe(footer);
  } else {
    inView = true;
    rafId = requestAnimationFrame(render);
  }

  window.addEventListener('resize', resize, { passive: true });
})();
