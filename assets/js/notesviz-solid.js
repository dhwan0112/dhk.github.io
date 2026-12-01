/*
 * NotesViz solid-state scenes (Physics 45: solid state physics).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Model: one electron in the 1D potential V(x) = 2 q E_R cos(2 pi x / a),
 * E_R = hbar^2 pi^2 / (2 m a^2). q < 0 puts the potential minima (the ions) at x = n a.
 * Energies are in E_R, k in pi/a, x in a. Bands come from the plane-wave
 * (central) equation with 2M+1 waves:
 *   (k + 2m)^2 c_m + q (c_{m-1} + c_{m+1}) = E c_m
 * which is the Mathieu equation y'' + (A - 2q cos 2z) y = 0 with z = pi x / a, A = E / E_R.
 * Band edges therefore equal the Mathieu characteristic values (DLMF 28.2, 28.6):
 * at k = 0 they are a_0, b_2, a_2, ..., at k = pi/a they are b_1, a_1, ...
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, fnD = U.fnD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', WARM2 = 'var(--nv-warm2)';
  var M = 6;                         // plane waves m = -M..M (13 waves)

  /* ---------- helpers ---------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }

  // eigenvalues and eigenvectors of a real symmetric matrix (cyclic Jacobi), sorted ascending
  function eigSym(A) {
    var n = A.length, a = A.map(function (r) { return r.slice(); }), v = [], i, j, p, q;
    for (i = 0; i < n; i++) { v.push([]); for (j = 0; j < n; j++) v[i].push(i === j ? 1 : 0); }
    for (var sweep = 0; sweep < 60; sweep++) {
      var off = 0;
      for (p = 0; p < n; p++) for (q = p + 1; q < n; q++) off += a[p][q] * a[p][q];
      if (off < 1e-24) break;
      for (p = 0; p < n; p++) for (q = p + 1; q < n; q++) {
        if (Math.abs(a[p][q]) < 1e-300) continue;
        var th = (a[q][q] - a[p][p]) / (2 * a[p][q]);
        var t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        var c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (var r = 0; r < n; r++) {
          var arp = a[r][p], arq = a[r][q];
          a[r][p] = c * arp - s * arq; a[r][q] = s * arp + c * arq;
        }
        for (r = 0; r < n; r++) {
          var apr = a[p][r], aqr = a[q][r];
          a[p][r] = c * apr - s * aqr; a[q][r] = s * apr + c * aqr;
        }
        for (r = 0; r < n; r++) {
          var vrp = v[r][p], vrq = v[r][q];
          v[r][p] = c * vrp - s * vrq; v[r][q] = s * vrp + c * vrq;
        }
      }
    }
    var idx = []; for (i = 0; i < n; i++) idx.push(i);
    idx.sort(function (x, y) { return a[x][x] - a[y][y]; });
    return idx.map(function (k) { return { E: a[k][k], c: v.map(function (row) { return row[k]; }) }; });
  }

  // bands at wave number k (units pi/a) for coupling q
  function bands(k, q) {
    var n = 2 * M + 1, H = [];
    for (var i = 0; i < n; i++) {
      H.push([]);
      for (var j = 0; j < n; j++) H[i].push(0);
      var g = k + 2 * (i - M);
      H[i][i] = g * g;
      if (i > 0) H[i][i - 1] = q;
      if (i < n - 1) H[i][i + 1] = q;
    }
    return eigSym(H);
  }

  // psi(x) = sum_m c_m exp(i pi (k + 2m) x), x in units of a; returns [re, im]
  function psiAt(c, k, x) {
    var re = 0, im = 0;
    for (var i = 0; i < c.length; i++) {
      var ph = Math.PI * (k + 2 * (i - M)) * x;
      re += c[i] * Math.cos(ph); im += c[i] * Math.sin(ph);
    }
    return [re, im];
  }

  // potential in E_R, minima at x = n
  function Vx(q, x) { return 2 * q * Math.cos(2 * Math.PI * x); }

  /* =====================================================================
     45-10-01 Fig. 1: psi changes by the phase e^{ika} from one cell to the next
     ===================================================================== */

  scenes['bloch-phase'] = function () {
    var Q = -0.6, NC = 8;
    var X0 = 50, X1 = 560, SX = (X1 - X0) / NC;
    var SWEEP = 10 * FPS, END = SWEEP + 2 * FPS;
    var ui = {};
    function kAt(f) { return clamp(f / SWEEP, 0, 1); }
    function sx(x) { return X0 + SX * x; }
    function build(svg) {
      // potential and ions
      var VY = 70, VA = 22;
      el('path', { d: fnD(function (x) { return Vx(Q, x); }, 0, NC, 400, sx, function (v) { return VY - VA * v / (2 * Math.abs(Q)); }),
        fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.45 }, svg);
      for (var n = 0; n <= NC; n++) {
        el('circle', { cx: sx(n), cy: VY + VA + 10, r: 5, fill: INK, 'fill-opacity': 0.6 }, svg);
        el('line', { x1: sx(n), x2: sx(n), y1: 120, y2: 470, stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.18 }, svg);
      }
      txt(svg, X0, 28, 13, 'start', 'ions at x = 0, a, 2a, … · V(x) ∝ −cos(2πx/a)', { 'fill-opacity': 0.75 });
      // Re psi and envelope
      ui.mid = 200;
      el('line', { x1: X0, x2: X1, y1: ui.mid, y2: ui.mid, stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, svg);
      ui.envP = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }, svg);
      ui.envM = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }, svg);
      ui.re = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2 }, svg);
      txt(svg, X0, 135, 13, 'start', 'Re ψ (dashed: ±|ψ|)', halo({ fill: ACC }));
      // phasors at the ions
      ui.PY = 320; ui.PR = 20;
      txt(svg, X0, 280, 13, 'start', 'ψ(na) / ψ(0): one turn of ka per cell', halo());
      ui.ph = [];
      for (n = 0; n <= NC; n++) {
        el('circle', { cx: sx(n), cy: ui.PY, r: ui.PR, fill: 'none', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.4 }, svg);
        ui.ph.push(el('line', { stroke: WARM, 'stroke-width': 2, 'marker-end': arrowMarker(svg, WARM) }, svg));
      }
      // density
      ui.DB = 450; ui.DH = 60;
      el('line', { x1: X0, x2: X1, y1: ui.DB, y2: ui.DB, stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, svg);
      ui.dens = el('path', { fill: WARM2, 'fill-opacity': 0.35, stroke: WARM2, 'stroke-width': 1.6 }, svg);
      txt(svg, X0, 372, 13, 'start', '|ψ|²: the same in every cell', halo());
      ui.read = txt(svg, W / 2, 500, 15, 'middle', '');
    }
    function draw(f) {
      var k = kAt(f), b = bands(k, Q)[0], c = b.c;
      // fix the global phase so that psi(0) is real and positive
      var p0 = psiAt(c, k, 0), n0 = Math.hypot(p0[0], p0[1]);
      var cr = p0[0] / n0, ci = -p0[1] / n0;
      var pts = [], env = [], i, N = 480, amax = 0;
      for (i = 0; i <= N; i++) {
        var x = NC * i / N, p = psiAt(c, k, x);
        var re = p[0] * cr - p[1] * ci, im = p[0] * ci + p[1] * cr;
        pts.push([x, re, Math.hypot(re, im)]);
        amax = Math.max(amax, Math.hypot(re, im));
      }
      var A = 52 / amax;
      ui.re.setAttribute('d', polyD(pts.map(function (r) { return [sx(r[0]), ui.mid - A * r[1]]; })));
      ui.envP.setAttribute('d', polyD(pts.map(function (r) { return [sx(r[0]), ui.mid - A * r[2]]; })));
      ui.envM.setAttribute('d', polyD(pts.map(function (r) { return [sx(r[0]), ui.mid + A * r[2]]; })));
      var dd = 'M' + sx(0).toFixed(1) + ' ' + ui.DB;
      pts.forEach(function (r) { dd += 'L' + sx(r[0]).toFixed(1) + ' ' + (ui.DB - ui.DH * r[2] * r[2] / (amax * amax)).toFixed(1); });
      dd += 'L' + sx(NC).toFixed(1) + ' ' + ui.DB + 'Z';
      ui.dens.setAttribute('d', dd);
      for (var n = 0; n <= NC; n++) {
        var ang = Math.PI * k * n, r = ui.PR - 3;
        var x1 = sx(n), y1 = ui.PY;
        ui.ph[n].setAttribute('x1', x1.toFixed(1)); ui.ph[n].setAttribute('y1', y1.toFixed(1));
        ui.ph[n].setAttribute('x2', (x1 + r * Math.cos(ang)).toFixed(1)); ui.ph[n].setAttribute('y2', (y1 - r * Math.sin(ang)).toFixed(1));
      }
      ui.read.textContent = 'k = ' + num(k, 2) + ' π/a · ka = ' + num(180 * k, 0) + '°';
    }
    return { frames: END, poster: Math.round(0.4 * SWEEP), height: 530, build: build, draw: draw };
  };

  /* =====================================================================
     45-10-01 Fig. 2: k and k + G label the same state (zone folding)
     ===================================================================== */

  scenes['zone-folding'] = function () {
    var HOLD0 = 2 * FPS, SLIDE = 5 * FPS, END = HOLD0 + SLIDE + 3 * FPS;
    var P = { x: 84, y: 50, w: 456, h: 380 };
    var ui = {};
    // free-electron parabola pieces: band n covers n-1 < |k| < n (units pi/a); shift = multiple of 2 that maps it into [-1, 1]
    var PIECES = [
      { k0: -1, k1: 1, s: 0, col: ACC },
      { k0: 1, k1: 2, s: -2, col: WARM }, { k0: -2, k1: -1, s: 2, col: WARM },
      { k0: 2, k1: 3, s: -2, col: WARM2 }, { k0: -3, k1: -2, s: 2, col: WARM2 }
    ];
    function build(svg) {
      var ax = axes(svg, P, { x0: -3, x1: 3, y0: 0, y1: 9.4,
        xticks: [{ v: -3, l: '−3π/a' }, { v: -2, l: '−2π/a' }, { v: -1, l: '−π/a' }, { v: 0, l: '0' }, { v: 1, l: 'π/a' }, { v: 2, l: '2π/a' }, { v: 3, l: '3π/a' }],
        yticks: [0, 1, 4, 9], xlabel: 'k', ylabel: 'E / E_R' });
      ui.ax = ax;
      el('rect', { x: ax.sx(-1), y: P.y, width: ax.sx(1) - ax.sx(-1), height: P.h, fill: ACC, 'fill-opacity': 0.06 }, svg);
      [-1, 1].forEach(function (v) {
        el('line', { x1: ax.sx(v), x2: ax.sx(v), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.6 }, svg);
      });
      txt(svg, ax.sx(0), P.y + 14, 13, 'middle', 'first Brillouin zone', halo({ 'fill-opacity': 0.8 }));
      el('path', { d: fnD(function (k) { return k * k; }, -3, 3, 300, ax.sx, ax.sy), fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.5 }, svg);
      ui.p = PIECES.map(function (pc) { return el('path', { fill: 'none', stroke: pc.col, 'stroke-width': 2.6 }, svg); });
      ui.read = txt(svg, W / 2, P.y + P.h + 62, 14, 'middle', '');
    }
    function draw(f) {
      var t = smooth(seg(f, HOLD0, HOLD0 + SLIDE)), ax = ui.ax;
      PIECES.forEach(function (pc, i) {
        var sh = pc.s * t;
        ui.p[i].setAttribute('d', fnD(function (k) { var kk = k - sh; return kk * kk; }, pc.k0 + sh, pc.k1 + sh, 60, ax.sx, ax.sy));
      });
      ui.read.textContent = t < 0.01 ? 'free electron: E = ħ²k²/2m'
        : t < 0.99 ? 'shift each piece by G = ±2π/a' : 'same states, labelled by k inside the zone';
    }
    return { frames: END, poster: END - 1, height: 520, build: build, draw: draw };
  };

  /* =====================================================================
     45-10-01 Fig. 3: a periodic potential opens gaps at k = ±pi/a and k = 0
     ===================================================================== */

  scenes['band-gap'] = function () {
    var QMAX = 1.0, RAMP = 8 * FPS, END = RAMP + 3 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 400 };
    var NK = 80, ui = {};
    function qAt(f) { return -QMAX * smooth(seg(f, FPS, RAMP)); }
    function build(svg) {
      var ax = axes(svg, P, { x0: -1, x1: 1, y0: -0.6, y1: 9.4,
        xticks: [{ v: -1, l: '−π/a' }, { v: 0, l: '0' }, { v: 1, l: 'π/a' }],
        yticks: [0, 1, 4, 9], xlabel: 'k', ylabel: 'E / E_R' });
      ui.ax = ax;
      // free-electron bands, folded
      [0, 1, -1].forEach(function (m) {
        el('path', { d: fnD(function (k) { var g = k + 2 * m; return g * g; }, -1, 1, 100, ax.sx, ax.sy, -1, 9.4),
          fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.5 }, svg);
      });
      ui.gap1 = el('rect', { x: P.x, width: P.w, fill: WARM, 'fill-opacity': 0.12 }, svg);
      ui.gap2 = el('rect', { x: P.x, width: P.w, fill: WARM2, 'fill-opacity': 0.16 }, svg);
      ui.b = [0, 1, 2].map(function () { return el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg); });
      ui.r1 = txt(svg, P.x, P.y + P.h + 62, 14, 'start', '');
      ui.r2 = txt(svg, P.x, P.y + P.h + 86, 14, 'start', '');
      ui.r3 = txt(svg, P.x, P.y + P.h + 110, 14, 'start', '');
    }
    function draw(f) {
      var q = qAt(f), ax = ui.ax, rows = [[], [], []];
      for (var i = 0; i <= NK; i++) {
        var k = -1 + 2 * i / NK, ev = bands(k, q);
        for (var n = 0; n < 3; n++) rows[n].push([ax.sx(k), ax.sy(ev[n].E)]);
      }
      rows.forEach(function (r, n) { ui.b[n].setAttribute('d', polyD(r)); });
      var e1 = bands(1, q), e0 = bands(0, q);
      var g1lo = e1[0].E, g1hi = e1[1].E, g2lo = e0[1].E, g2hi = e0[2].E;
      ui.gap1.setAttribute('y', ax.sy(g1hi).toFixed(1)); ui.gap1.setAttribute('height', Math.max(0, ax.sy(g1lo) - ax.sy(g1hi)).toFixed(1));
      ui.gap2.setAttribute('y', ax.sy(g2hi).toFixed(1)); ui.gap2.setAttribute('height', Math.max(0, ax.sy(g2lo) - ax.sy(g2hi)).toFixed(1));
      ui.r1.textContent = '|V₁| = ' + num(-q, 2) + ' E_R (V(x) = −2|V₁| cos 2πx/a)';
      ui.r2.textContent = 'gap at k = π/a: ' + num(g1hi - g1lo, 3) + ' E_R (first order: 2|V₁| = ' + num(-2 * q, 3) + ')';
      ui.r2.style.fill = WARM;
      ui.r3.textContent = 'gap at k = 0: ' + num(g2hi - g2lo, 3) + ' E_R (second order: |V₁|²/2E_R = ' + num(q * q / 2, 3) + ')';
      ui.r3.style.fill = WARM2;
    }
    return { frames: END, poster: Math.round(FPS + 0.5 * (RAMP - FPS)), height: 570, build: build, draw: draw };
  };

  /* =====================================================================
     45-10-01 Fig. 4: near k = pi/a the two lowest bands turn into standing waves
     ===================================================================== */

  scenes['zone-boundary-waves'] = function () {
    var Q = -0.3, K0 = 0.5, NC = 4;
    var SWEEP = 8 * FPS, END = SWEEP + 3 * FPS;
    var X0 = 60, X1 = 560, SX = (X1 - X0) / NC;
    var ui = {};
    function kAt(f) { return lerp(K0, 1, smooth(f / SWEEP)); }
    function sx(x) { return X0 + SX * x; }
    function panel(svg, y0, label, col) {
      el('line', { x1: X0, x2: X1, y1: y0, y2: y0, stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, svg);
      for (var n = 0; n <= NC; n++) el('circle', { cx: sx(n), cy: y0 + 12, r: 5, fill: INK, 'fill-opacity': 0.6 }, svg);
      var p = el('path', { fill: col, 'fill-opacity': 0.3, stroke: col, 'stroke-width': 1.8 }, svg);
      var lab = txt(svg, X0, y0 - 112, 14, 'start', label, halo({ fill: col }));
      return { y0: y0, p: p, lab: lab };
    }
    function build(svg) {
      txt(svg, X0, 26, 13, 'start', 'dots: ions (potential minima) · |V₁| = ' + num(-Q, 2) + ' E_R', { 'fill-opacity': 0.75 });
      ui.a = panel(svg, 180, '', ACC);
      ui.b = panel(svg, 360, '', WARM);
      ui.read = txt(svg, W / 2, 420, 15, 'middle', '');
      ui.note = txt(svg, W / 2, 448, 14, 'middle', '');
    }
    function dens(c, k) {
      var pts = [], mx = 0;
      for (var i = 0; i <= 400; i++) {
        var x = NC * i / 400, p = psiAt(c, k, x), d = p[0] * p[0] + p[1] * p[1];
        pts.push([x, d]); mx = Math.max(mx, d);
      }
      // normalise to the cell average so that the panels compare directly
      var avg = 0; pts.forEach(function (r) { avg += r[1]; }); avg /= pts.length;
      return pts.map(function (r) { return [r[0], r[1] / avg]; });
    }
    function fill(pn, pts) {
      var d = 'M' + sx(0).toFixed(1) + ' ' + pn.y0;
      pts.forEach(function (r) { d += 'L' + sx(r[0]).toFixed(1) + ' ' + (pn.y0 - 45 * r[1]).toFixed(1); });
      pn.p.setAttribute('d', d + 'L' + sx(NC).toFixed(1) + ' ' + pn.y0 + 'Z');
    }
    function draw(f) {
      var k = kAt(f), ev = bands(k, Q);
      fill(ui.a, dens(ev[0].c, k)); fill(ui.b, dens(ev[1].c, k));
      ui.a.lab.textContent = 'band 1, |ψ|² · E = ' + num(ev[0].E, 3) + ' E_R';
      ui.b.lab.textContent = 'band 2, |ψ|² · E = ' + num(ev[1].E, 3) + ' E_R';
      ui.read.textContent = 'k = ' + num(k, 2) + ' π/a · λ = 2π/k = ' + num(2 / k, 2) + ' a';
      ui.note.textContent = k > 0.995 ? 'λ = 2a: Bragg reflection, two standing waves, gap ' + num(ev[1].E - ev[0].E, 3) + ' E_R' : '';
    }
    return { frames: END, poster: END - 1, height: 470, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
