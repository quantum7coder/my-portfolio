(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const PATH_COUNT = 36;
  const POSITIONS = [1, -1];
  const VIEWBOX = '0 0 696 316';
  const INK_COLOR = '#171412';
  const ACCENT_COLOR = '#ff4829';

  const container = document.getElementById('bgPathsLayer');
  if (!container) return;

  function buildPathData(i, position) {
    const x1 = 380 - i * 5 * position;
    const y1 = 189 + i * 6;
    const x2 = 312 - i * 5 * position;
    const y2 = 216 - i * 6;
    const x3 = 152 - i * 5 * position;
    const y3 = 343 - i * 6;
    const x4 = 616 - i * 5 * position;
    const y4 = 470 - i * 6;
    const x5 = 684 - i * 5 * position;
    const y5 = 875 - i * 6;
    return `M-${x1} -${y1}C-${x1} -${y1} -${x2} ${y2} ${x3} ${y3}C${x4} ${y4} ${x5} ${y5} ${x5} ${y5}`;
  }

  function createFloatingPaths(position) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'bg-paths-svg');
    svg.setAttribute('viewBox', VIEWBOX);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');

    const frag = document.createDocumentFragment();
    for (let i = 0; i < PATH_COUNT; i += 2) {
      const path = document.createElementNS(SVG_NS, 'path');
      const isAccent = i % 6 === 0;
      const baseOpacity = 0.04 + i * 0.0045;
      const duration = 20 + ((i * 7 + (position > 0 ? 3 : 11)) % 10);
      const delay = -((i * 1.3) % duration);

      path.setAttribute('class', 'bg-path-line');
      path.setAttribute('d', buildPathData(i, position));
      path.setAttribute('stroke', isAccent ? ACCENT_COLOR : INK_COLOR);
      path.setAttribute('stroke-width', (0.5 + i * 0.03).toFixed(2));
      path.setAttribute('stroke-dasharray', '1200');
      path.style.setProperty('--path-len', '1200');
      path.style.setProperty('--path-dur', `${duration}s`);
      path.style.setProperty('--path-delay', `${delay.toFixed(2)}s`);
      path.style.setProperty('--path-op-low', baseOpacity.toFixed(3));
      path.style.setProperty('--path-op-high', (baseOpacity * 2.1).toFixed(3));

      frag.appendChild(path);
    }

    svg.appendChild(frag);
    return svg;
  }

  POSITIONS.forEach((pos) => {
    container.appendChild(createFloatingPaths(pos));
  });
})();
