/* Live figures for the linear algebra lectures: <div class="widget" data-la="name">. */
(function () {
  'use strict';
  const C = { ink: '#1d2733', grid: '#ece8df', a: '#0f8a5f', b: '#2563eb', c: '#c2410c', soft: '#8a96a3' };
  const el = (t, a, h) => { const e = Object.assign(document.createElement(t), a || {}); if (h != null) e.innerHTML = h; return e; };
  function setup(root) {
    root.appendChild(el('div', { className: 'w-head' }, root.dataset.title || 'Figure'));
    const W = 720, H = 340, cv = el('canvas'), dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.aspectRatio = W + ' / ' + H;
    const g = cv.getContext('2d'); g.scale(dpr, dpr); root.appendChild(cv);
    return { g, W, H };
  }
  function sliders(root, defs, draw) {
    const bar = el('div', { className: 'w-ctrl' }), v = {}; root.appendChild(bar);
    const out = el('div', { className: 'w-out' }); root.appendChild(out);
    defs.forEach(([key, label, min, max, step, val]) => {
      const lab = el('label', {}, label + ' '), i = el('input', { type: 'range', min, max, step }), s = el('span', { className: 'val' });
      i.value = val; v[key] = val; s.textContent = val;
      i.oninput = () => { v[key] = +i.value; s.textContent = i.value; draw(v, out); };
      lab.append(i, s); bar.appendChild(lab);
    });
    draw(v, out);
  }
  function arrow(g, x0, y0, x1, y1, col, dash) {
    g.save(); g.strokeStyle = g.fillStyle = col; g.lineWidth = 2.5; if (dash) g.setLineDash([6, 5]);
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]);
    const a = Math.atan2(y1 - y0, x1 - x0);
    if (Math.hypot(x1 - x0, y1 - y0) > 8) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - 10 * Math.cos(a - .4), y1 - 10 * Math.sin(a - .4)); g.lineTo(x1 - 10 * Math.cos(a + .4), y1 - 10 * Math.sin(a + .4)); g.fill(); }
    g.restore();
  }
  function plane(f, s, cx, cy) {
    const { g, W, H } = f; g.clearRect(0, 0, W, H); g.strokeStyle = C.grid; g.lineWidth = 1;
    for (let k = -12; k <= 12; k++) { g.beginPath(); g.moveTo(cx + k * s, 0); g.lineTo(cx + k * s, H); g.moveTo(0, cy + k * s); g.lineTo(W, cy + k * s); g.stroke(); }
    return (x, y) => [cx + x * s, cy - y * s];
  }
  const text = (g, t, p, col) => { g.fillStyle = col || C.ink; g.font = '13px Inter, system-ui, sans-serif'; g.fillText(t, p[0] + 6, p[1] - 6); };
  const L = {};

  L.projection = (root) => {
    const f = setup(root);
    sliders(root, [['x', 'b₁', -4, 5, .1, 1], ['y', 'b₂', -2, 4, .1, 3], ['t', 'line angle°', 0, 180, 1, 20]], (v, out) => {
      const P = plane(f, 55, 300, 230), g = f.g, a = [Math.cos(v.t * Math.PI / 180), Math.sin(v.t * Math.PI / 180)];
      const c = v.x * a[0] + v.y * a[1], p = [c * a[0], c * a[1]], e = [v.x - p[0], v.y - p[1]];
      g.strokeStyle = C.soft; g.lineWidth = 2; g.beginPath(); g.moveTo(...P(-9 * a[0], -9 * a[1])); g.lineTo(...P(9 * a[0], 9 * a[1])); g.stroke();
      arrow(g, ...P(0, 0), ...P(v.x, v.y), C.b); arrow(g, ...P(0, 0), ...P(...p), C.a); arrow(g, ...P(...p), ...P(v.x, v.y), C.c, true);
      text(g, 'b', P(v.x, v.y), C.b); text(g, 'p', P(...p), C.a); text(g, 'e', P((p[0] + v.x) / 2, (p[1] + v.y) / 2), C.c);
      out.textContent = `p = (${p[0].toFixed(2)}, ${p[1].toFixed(2)})   |e| = ${Math.hypot(...e).toFixed(2)}   a·e = ${(a[0] * e[0] + a[1] * e[1]).toFixed(6).replace('-0.000000', '0.000000')}`;
    });
  };

  L.gramschmidt = (root) => {
    const f = setup(root);
    sliders(root, [['x', 'a₂ x', -3, 3, .1, 2], ['y', 'a₂ y', -3, 3, .1, 2]], (v, out) => {
      const P = plane(f, 55, 300, 200), g = f.g, a1 = [3, 0.8], q1 = [a1[0] / Math.hypot(...a1), a1[1] / Math.hypot(...a1)];
      const r = q1[0] * v.x + q1[1] * v.y, proj = [r * q1[0], r * q1[1]], u = [v.x - proj[0], v.y - proj[1]], n = Math.hypot(...u);
      arrow(g, ...P(0, 0), ...P(...a1), C.soft); arrow(g, ...P(0, 0), ...P(v.x, v.y), C.b); arrow(g, ...P(0, 0), ...P(...proj), C.c, true);
      arrow(g, ...P(0, 0), ...P(...u), C.a); arrow(g, ...P(...u), ...P(v.x, v.y), C.c, true);
      text(g, 'a₁', P(...a1), C.soft); text(g, 'a₂', P(v.x, v.y), C.b); text(g, 'u₂', P(...u), C.a);
      out.textContent = n < 0.05 ? 'a₂ is (almost) on the line of a₁: the leftover vanishes, so the columns are dependent.' : `leftover u₂ = (${u[0].toFixed(2)}, ${u[1].toFixed(2)}), length ${n.toFixed(2)}`;
    });
  };

  L.eigen = (root) => {
    const f = setup(root);
    sliders(root, [['a', 'a', -2, 3, .1, 2], ['b', 'b', -2, 2, .1, 1], ['d', 'd', -2, 3, .1, 2]], (v, out) => {
      const P = plane(f, 42, 360, 170), g = f.g, { a, b, d } = v;
      const ring = (map, col) => { g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 200; i++) { const t = i / 200 * 2 * Math.PI, q = P(...map(Math.cos(t), Math.sin(t))); i ? g.lineTo(...q) : g.moveTo(...q); } g.stroke(); };
      ring((x, y) => [x, y], C.soft); ring((x, y) => [a * x + b * y, b * x + d * y], C.a);
      const m = (a + d) / 2, h = Math.hypot((a - d) / 2, b), th = 0.5 * Math.atan2(2 * b, a - d);
      [[m + h, th, C.b], [m - h, th + Math.PI / 2, C.c]].forEach(([l, t, col]) => { arrow(g, ...P(0, 0), ...P(Math.cos(t) * l, Math.sin(t) * l), col); });
      out.textContent = `S = [[${a}, ${b}], [${b}, ${d}]]   λ₁ = ${(m + h).toFixed(2)}   λ₂ = ${(m - h).toFixed(2)}   ${m - h > 0 ? 'positive definite' : 'not positive definite'}`;
    });
  };

  L.lowrank = (root) => {
    const f = setup(root);
    const n = 24, A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => {
      const x = j / (n - 1) * 2 - 1, y = i / (n - 1) * 2 - 1, r = Math.hypot(x, y);
      return (r < .85 && r > .6 ? 1 : 0) + (Math.abs(x) < .12 && Math.abs(y) < .6 ? 1 : 0) + .15;
    }));
    // power iteration with deflation
    const R = A.map((r) => r.slice()), terms = [];
    for (let k = 0; k < n; k++) {
      let v = Array.from({ length: n }, (_, i) => Math.sin(i * 1.7 + k + 1)), u, s = 0;
      for (let it = 0; it < 200; it++) {
        u = R.map((row) => row.reduce((t, x, j) => t + x * v[j], 0)); s = Math.hypot(...u) || 1; u = u.map((x) => x / s);
        v = v.map((_, j) => u.reduce((t, x, i) => t + x * R[i][j], 0)); const nv = Math.hypot(...v) || 1; v = v.map((x) => x / nv); s = nv;
      }
      terms.push({ u, s, v }); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) R[i][j] -= s * u[i] * v[j];
    }
    const total = A.flat().reduce((t, x) => t + x * x, 0);
    sliders(root, [['k', 'rank k', 1, 12, 1, 2]], ({ k }, out) => {
      const g = f.g; g.clearRect(0, 0, f.W, f.H);
      const Ak = A.map((r, i) => r.map((_, j) => terms.slice(0, k).reduce((t, q) => t + q.s * q.u[i] * q.v[j], 0)));
      const paint = (M, x0, label) => { M.forEach((r, i) => r.forEach((x, j) => { const c = Math.round(255 - Math.max(0, Math.min(1, x / 1.2)) * 220); g.fillStyle = `rgb(${c},${c},${c})`; g.fillRect(x0 + j * 12, 36 + i * 12, 12, 12); })); text(g, label, [x0 - 6, 28]); };
      paint(A, 40, 'original A'); paint(Ak, 392, 'rank-' + k + ' approximation');
      const err = Ak.reduce((t, r, i) => t + r.reduce((s, x, j) => s + (x - A[i][j]) ** 2, 0), 0);
      out.textContent = `energy kept ${(100 * (1 - err / total)).toFixed(1)}%   numbers stored ${k * (2 * n + 1)} instead of ${n * n}`;
    });
  };

  L.pagerank = (root) => {
    const f = setup(root);
    const pos = [[180, 80], [380, 60], [520, 190], [330, 270], [150, 230]], links = [[0, 1], [1, 2], [2, 0], [3, 2], [4, 3], [4, 0], [1, 3]];
    sliders(root, [['al', 'damping α', 0, 0.99, .01, 0.85], ['k', 'iterations', 0, 40, 1, 20]], ({ al, k }, out) => {
      const n = pos.length; let r = Array(n).fill(1 / n);
      const outd = pos.map((_, i) => links.filter((l) => l[0] === i).length);
      for (let t = 0; t < k; t++) { const nx = Array(n).fill((1 - al) / n); links.forEach(([i, j]) => { nx[j] += al * r[i] / outd[i]; }); r = nx; }
      const g = f.g; g.clearRect(0, 0, f.W, f.H);
      links.forEach(([i, j]) => { const [x0, y0] = pos[i], [x1, y1] = pos[j], a = Math.atan2(y1 - y0, x1 - x0), pad = 14 + 60 * r[j]; arrow(g, x0, y0, x1 - pad * Math.cos(a), y1 - pad * Math.sin(a), C.soft); });
      pos.forEach(([x, y], i) => { g.beginPath(); g.arc(x, y, 12 + 60 * r[i], 0, 7); g.fillStyle = C.a; g.fill(); g.fillStyle = '#fff'; g.font = 'bold 13px Inter, sans-serif'; g.textAlign = 'center'; g.fillText(i + 1, x, y + 4); g.textAlign = 'left'; });
      out.textContent = r.map((x, i) => `node ${i + 1}: ${x.toFixed(3)}`).join('   ');
    });
  };

  document.querySelectorAll('.widget[data-la]').forEach((w) => { const fn = L[w.dataset.la]; if (fn) fn(w); });
})();
