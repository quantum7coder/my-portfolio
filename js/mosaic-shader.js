(() => {
  'use strict';

  const root = document.getElementById('mosaicShaderBg');
  if (!root) return;

  const ACCENT = [1.0, 0.62, 0.4]; // ember
  const VERT = 'attribute vec2 aPos;void main(){gl_Position=vec4(aPos,0.0,1.0);}';
  const FRAG = `precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uMix;
uniform vec2 uPtr;
uniform float uPtrOn;
uniform vec3 uAccent;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){ float v = 0.0; float a = 0.5; for (int i = 0; i < 4; i++){ v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; } return v; }

vec3 mosaic(vec2 frag){
  float cell = max(uRes.y / 30.0, 9.0);
  vec2 id = floor(frag / cell);
  vec2 f = fract(frag / cell);
  vec2 p = (id + 0.5) * cell / uRes.y;
  float ax = uRes.x / uRes.y;
  float t = uTime * 0.07;
  vec2 l1 = vec2(ax * 0.5 + 0.38 * sin(t * 2.1), 0.56 + 0.14 * cos(t * 1.7));
  vec2 l2 = vec2(ax * 0.5 - 0.55 * cos(t * 1.3), 0.2 + 0.1 * sin(t * 2.3));
  vec2 l3 = vec2(ax * 0.5 + 0.62 * cos(t * 0.9 + 2.0), 0.86 + 0.08 * sin(t * 1.1));
  float L = 0.62 * exp(-2.6 * dot(p - l1, p - l1)) + 0.42 * exp(-3.8 * dot(p - l2, p - l2)) + 0.3 * exp(-5.0 * dot(p - l3, p - l3));
  L += uPtrOn * 0.5 * exp(-14.0 * dot(p - uPtr, p - uPtr));
  float n = fbm(p * 3.0 + vec2(t * 1.6, -t * 1.1));
  L *= 0.45 + n;
  float h = hash(id);
  L *= 0.8 + 0.28 * sin(uTime * (0.5 + h * 1.4) + h * 40.0);
  L = clamp(L, 0.0, 1.0);
  L = floor(L * 8.0 + h * 0.6) / 8.0;
  vec2 q = abs(f - 0.5);
  float tile = smoothstep(0.47, 0.41, max(q.x, q.y));
  vec3 cool = vec3(0.60, 0.70, 0.86);
  vec3 warm = vec3(0.96, 0.88, 0.78);
  vec3 col = mix(cool, warm, smoothstep(0.25, 0.75, n)) * L * 0.6;
  col = mix(col, uAccent * L * 0.75, 0.2 * L);
  col *= tile * (0.82 + 0.36 * f.y);
  return col + vec3(0.010, 0.010, 0.014);
}

void main(){
  vec2 frag = gl_FragCoord.xy;
  vec3 col = mosaic(frag);
  vec2 uv = frag / uRes;
  float vig = smoothstep(1.25, 0.25, length((uv - 0.5) * vec2(1.0, 1.15)));
  col *= 0.55 + 0.45 * vig;
  col += (hash(frag + fract(uTime)) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}`;

  const canvas = document.createElement('canvas');
  canvas.className = 'msb-canvas';
  root.prepend(canvas);

  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
  const fail = () => {
    root.dataset.sky = 'fallback';
    canvas.remove();
  };
  if (!gl) return fail();

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  const prog = gl.createProgram();
  if (!vs || !fs || !prog) return fail();

  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return fail();

  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = {
    res: gl.getUniformLocation(prog, 'uRes'),
    time: gl.getUniformLocation(prog, 'uTime'),
    mix: gl.getUniformLocation(prog, 'uMix'),
    ptr: gl.getUniformLocation(prog, 'uPtr'),
    ptrOn: gl.getUniformLocation(prog, 'uPtrOn'),
    accent: gl.getUniformLocation(prog, 'uAccent')
  };

  gl.uniform3f(U.accent, ACCENT[0], ACCENT[1], ACCENT[2]);
  root.dataset.sky = 'webgl';

  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedQuery.matches;
  reducedQuery.addEventListener('change', () => { reduced = reducedQuery.matches; });

  let w = 0;
  let h = 0;
  let ptrX = 0.5;
  let ptrY = 0.5;
  let ptrOnTarget = 0;
  let ptrOn = 0;
  let dirty = true;

  function size() {
    const r = root.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.75;
    w = Math.max(1, Math.round(r.width * scale));
    h = Math.max(1, Math.round(r.height * scale));
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    dirty = true;
  }

  size();
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(size).observe(root);
  } else {
    window.addEventListener('resize', size, { passive: true });
  }

  window.addEventListener('pointermove', (e) => {
    const r = root.getBoundingClientRect();
    ptrX = (e.clientX - r.left) / Math.max(1, r.height);
    ptrY = (r.bottom - e.clientY) / Math.max(1, r.height);
    ptrOnTarget = 1;
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    ptrOnTarget = 0;
  });

  const t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (reduced && !dirty) return;
    dirty = false;
    ptrOn += (ptrOnTarget - ptrOn) * 0.08;
    gl.uniform2f(U.res, w, h);
    gl.uniform1f(U.time, reduced ? 12.0 : (now - t0) / 1000);
    gl.uniform1f(U.mix, 0.0);
    gl.uniform2f(U.ptr, ptrX, ptrY);
    gl.uniform1f(U.ptrOn, reduced ? 0.0 : ptrOn);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  requestAnimationFrame(frame);
})();
