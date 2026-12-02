/*
 * NotesViz blackbody scenes (Physics 46-05: blackbody radiation, the Rayleigh-Jeans law, the Planck constant).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * h, c, k_B are the exact SI values (2019 redefinition). The derived radiation constants
 * (sigma, b, b') are computed from them and agree with the CODATA 2022 listing.
 * The 1901 inputs in planck-hk are the ones printed in Planck, Ann. Phys. 309, 553 (1901), sections 11-12:
 * S_100 - S_0 = 7.31e5 erg cm^-2 s^-1 (Kurlbaum), lambda_m T = 0.294 cm K (Lummer and Pringsheim), c = 3e10 cm/s.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var axes = U.axes, polyD = U.polyD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', WARM2 = 'var(--nv-warm2)', PAPER = 'var(--nv-paper)';

  var H = 6.62607015e-34, C = 299792458, KB = 1.380649e-23;
  var X5 = 4.965114231744276;        // root of x = 5 (1 - e^-x): maximum of B_lambda
  var X3 = 2.821439372122079;        // root of x = 3 (1 - e^-x): maximum of B_nu
  var SIGMA = 2 * Math.pow(Math.PI, 5) * Math.pow(KB, 4) / (15 * H * H * H * C * C);
  var BWIEN = H * C / (X5 * KB);
  var ZETA4 = Math.pow(Math.PI, 4) / 90;

  function lerp(a, b, t) { return a + (b - a) * t; }
  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }

  // Planck law per unit wavelength, W m^-3 sr^-1
  function planckLam(lam, T) { return 2 * H * C * C / Math.pow(lam, 5) / Math.expm1(H * C / (lam * KB * T)); }
  // Planck law per unit frequency with a scaled constant h' = s h, W m^-2 Hz^-1 sr^-1
  function planckNu(nu, T, s) { var hh = H * (s || 1); return 2 * hh * nu * nu * nu / (C * C) / Math.expm1(hh * nu / (KB * T)); }
  // dimensionless spectrum x^3 / (e^x - 1) and its integral from 0 to x (Simpson)
  function px(x) { return x < 1e-9 ? x * x : x * x * x / Math.expm1(x); }
  function pxInt(x) {
    if (x <= 0) return 0;
    var n = 400, hstep = x / n, s = px(0) + px(x);
    for (var i = 1; i < n; i++) s += px(i * hstep) * (i % 2 ? 4 : 2);
    return s * hstep / 3;
  }
  // mean energy of a Planck oscillator in units of k_B T, x = h nu / k_B T
  function meanE(x) { return x < 1e-9 ? 1 : x / Math.expm1(x); }

  /* =====================================================================
     46-05-01 Fig. 1: a hole in a cavity absorbs almost everything that enters
     ===================================================================== */

  scenes['bb-cavity'] = function () {
    var CX = 310, CY = 205, R = 150, GAP = 0.11, STEP = 2.2, NB = 12, A = 0.3;
    var PER = Math.round(0.8 * FPS), END = (NB + 1) * PER + 2 * FPS;
    var ui = { segs: [] };
    function pt(n) { var th = Math.PI + n * STEP; return [CX + R * Math.cos(th), CY - R * Math.sin(th)]; }
    function build(svg) {
      var a0 = Math.PI + GAP, a1 = Math.PI - GAP;
      var p0 = [CX + R * Math.cos(a0), CY - R * Math.sin(a0)], p1 = [CX + R * Math.cos(a1), CY - R * Math.sin(a1)];
      el('path', { d: 'M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + 'A' + R + ' ' + R + ' 0 1 0 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1),
        fill: 'none', stroke: INK, 'stroke-width': 7, 'stroke-linecap': 'butt' }, svg);
      txt(svg, CX - R - 16, CY + 34, 13, 'end', 'hole');
      var P = [], i;
      for (i = 0; i <= NB; i++) P.push(pt(i));
      var dx = P[1][0] - P[0][0], dy = P[1][1] - P[0][1], L = Math.sqrt(dx * dx + dy * dy);
      var start = [P[0][0] - dx / L * 110, P[0][1] - dy / L * 110];
      ui.pts = [start].concat(P);
      for (i = 0; i < ui.pts.length - 1; i++) {
        var w = Math.pow(1 - A, i);
        ui.segs.push(el('line', { x1: ui.pts[i][0].toFixed(1), y1: ui.pts[i][1].toFixed(1), x2: ui.pts[i][0].toFixed(1), y2: ui.pts[i][1].toFixed(1),
          stroke: WARM, 'stroke-width': (0.8 + 3.4 * w).toFixed(2), 'stroke-opacity': (0.25 + 0.75 * w).toFixed(2), 'stroke-linecap': 'round' }, svg));
      }
      txt(svg, start[0] - 4, start[1] - 14, 13, 'start', 'light in', { fill: WARM });
      ui.read = txt(svg, W / 2, CY + R + 46, 16, 'middle', '');
      ui.sub = txt(svg, W / 2, CY + R + 72, 14, 'middle', 'each reflection absorbs 30 % of what arrives', { 'fill-opacity': 0.8 });
    }
    function draw(f) {
      var done = Math.min(f / PER, ui.segs.length);
      ui.segs.forEach(function (s, i) {
        var t = clamp(done - i, 0, 1), a = ui.pts[i], b = ui.pts[i + 1];
        s.setAttribute('x2', lerp(a[0], b[0], t).toFixed(1)); s.setAttribute('y2', lerp(a[1], b[1], t).toFixed(1));
        s.style.display = t > 0 ? '' : 'none';
      });
      var n = clamp(Math.floor(done) - 1, 0, NB);
      ui.read.textContent = 'reflections: ' + n + '  ·  light left: ' + num(100 * Math.pow(1 - A, n), 1) + ' %';
    }
    return { frames: END, poster: END - 1, height: 450, build: build, draw: draw };
  };

  /* =====================================================================
     46-05-01 Fig. 3: Wien displacement, lambda_max T = b
     ===================================================================== */

  scenes['bb-wien-shift'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 330 };
    var TA = 3000, TB = 6000, RUN = 9 * FPS, END = RUN + 2 * FPS;
    var SC = 1e-12;                       // W m^-3 sr^-1  ->  kW m^-2 sr^-1 nm^-1
    var ui = {};
    function tAt(f) { return lerp(TA, TB, smooth(f / RUN)); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 3, y0: 0, y1: 35, xticks: [0, 0.5, 1, 1.5, 2, 2.5, 3], yticks: [0, 10, 20, 30],
        xlabel: 'wavelength λ (μm)', ylabel: 'B_λ (kW m⁻² sr⁻¹ nm⁻¹)' });
      ui.ax = ax;
      el('rect', { x: ax.sx(0.38), width: ax.sx(0.75) - ax.sx(0.38), y: P.y, height: P.h, fill: WARM2, 'fill-opacity': 0.2 }, svg);
      txt(svg, ax.sx(0.565), P.y + 14, 12, 'middle', 'visible', halo());
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      var pk = [];
      for (var T = 2400; T <= 6200; T += 100) pk.push([ax.sx(BWIEN / T * 1e6), ax.sy(planckLam(BWIEN / T, T) * SC)]);
      el('path', { d: polyD(pk), fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.65 }, g);
      ui.curve = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.3 }, g);
      ui.dot = el('circle', { r: 4.5, fill: ACC }, g);
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 16, 'middle', '');
    }
    function draw(f) {
      var T = tAt(f), ax = ui.ax, pts = [];
      for (var i = 1; i <= 300; i++) { var lam = 3e-6 * i / 300; pts.push([ax.sx(lam * 1e6), ax.sy(planckLam(lam, T) * SC)]); }
      ui.curve.setAttribute('d', polyD(pts));
      var lm = BWIEN / T;
      ui.dot.setAttribute('cx', ax.sx(lm * 1e6).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(planckLam(lm, T) * SC).toFixed(1));
      ui.read.textContent = 'T = ' + num(T, 0) + ' K  ·  λ_max = b/T = ' + num(lm * 1e9, 0) + ' nm';
    }
    return { frames: END, poster: Math.round(RUN * 0.55), height: 455, build: build, draw: draw };
  };

  /* =====================================================================
     46-05-01 Fig. 2: Stefan-Boltzmann law, M = sigma T^4
     ===================================================================== */

  scenes['bb-stefan'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 300 };
    var TA = 1000, TB = 6000, RUN = 8 * FPS, END = RUN + 2 * FPS, TSUN = 5772;
    var ui = {};
    function tAt(f) { return lerp(TA, TB, clamp(f / RUN, 0, 1)); }
    function M(T) { return SIGMA * T * T * T * T / 1e6; }      // MW m^-2
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 6500, y0: 0, y1: 80, xticks: [0, 1000, 2000, 3000, 4000, 5000, 6000], yticks: [0, 20, 40, 60, 80],
        xlabel: 'temperature T (K)', ylabel: 'M = σT⁴ (MW m⁻²)' });
      ui.ax = ax;
      var pts = [];
      for (var i = 0; i <= 200; i++) { var T = 6500 * i / 200; pts.push([ax.sx(T), ax.sy(M(T))]); }
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('path', { d: polyD(pts), fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, g);
      [[TSUN / 2, '½ T: 1/16'], [TSUN, 'Sun, 5772 K']].forEach(function (m) {
        el('circle', { cx: ax.sx(m[0]).toFixed(1), cy: ax.sy(M(m[0])).toFixed(1), r: 4, fill: PAPER, stroke: INK, 'stroke-width': 1.4 }, svg);
        txt(svg, ax.sx(m[0]) - 10, ax.sy(M(m[0])) - 14, 13, 'end', m[1], halo());
      });
      ui.dot = el('circle', { r: 5.5, fill: WARM }, svg);
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 16, 'middle', '');
    }
    function draw(f) {
      var T = tAt(f), ax = ui.ax, m = M(T);
      ui.dot.setAttribute('cx', ax.sx(T).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(m).toFixed(1));
      ui.read.textContent = 'T = ' + num(T, 0) + ' K  ·  M = ' + (m < 10 ? num(m, 2) : num(m, 1)) + ' MW m⁻²';
    }
    return { frames: END, poster: Math.round(RUN * (TSUN - TA) / (TB - TA)), height: 425, build: build, draw: draw };
  };

  /* =====================================================================
     46-05-02 Fig. 1: standing-wave modes below a frequency, k_B T each
     ===================================================================== */

  scenes['rj-modes'] = function () {
    var X0 = 96, X1 = 430, Y0 = 44, ROW = 36, NM = 10;
    var PER = FPS, END = NM * PER + 3 * FPS;
    var ui = { rows: [] };
    function build(svg) {
      el('line', { x1: X0, x2: X0, y1: Y0 - 18, y2: Y0 + ROW * (NM - 1) + 18, stroke: INK, 'stroke-width': 3 }, svg);
      el('line', { x1: X1, x2: X1, y1: Y0 - 18, y2: Y0 + ROW * (NM - 1) + 18, stroke: INK, 'stroke-width': 3 }, svg);
      for (var n = 1; n <= NM; n++) {
        var y = Y0 + ROW * (n - 1);
        var g = el('g', null, svg);
        txt(g, X0 - 14, y, 13, 'end', 'n = ' + n);
        var p = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2 }, g);
        txt(g, X1 + 16, y, 13, 'start', 'k_BT', { fill: WARM });
        ui.rows.push({ g: g, p: p, y: y, n: n });
      }
      txt(svg, (X0 + X1) / 2, Y0 + ROW * NM + 6, 13, 'middle', 'cavity length L, mode frequency ν = n c / 2L', { 'fill-opacity': 0.8 });
      ui.read = txt(svg, W / 2, Y0 + ROW * NM + 40, 16, 'middle', '');
    }
    function draw(f) {
      var shown = clamp(Math.floor(f / PER) + 1, 1, NM), ph = 2 * Math.PI * f / (FPS * 6);
      ui.rows.forEach(function (r) {
        r.g.style.display = r.n <= shown ? '' : 'none';
        if (r.n > shown) return;
        var amp = 13 * Math.cos(r.n * ph), pts = [];
        for (var i = 0; i <= 120; i++) { var s = i / 120; pts.push([lerp(X0, X1, s), r.y - amp * Math.sin(r.n * Math.PI * s)]); }
        r.p.setAttribute('d', polyD(pts));
      });
      ui.read.textContent = 'modes: ' + shown + '  ·  classical energy: ' + shown + ' k_BT';
    }
    return { frames: END, poster: END - 1, height: 470, build: build, draw: draw };
  };

  /* =====================================================================
     46-05-02 Fig. 2: the energy below a cutoff grows without bound
     ===================================================================== */

  scenes['rj-catastrophe'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 300 };
    var XM = 12, RUN = 10 * FPS, END = RUN + 2 * FPS;
    var ui = {};
    function xAt(f) { return XM * clamp(f / RUN, 0, 1); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: XM, y0: 0, y1: 4, xticks: [0, 2, 4, 6, 8, 10, 12], yticks: [0, 1, 2, 3, 4],
        xlabel: 'x = hν / k_BT', ylabel: 'energy per unit x' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      ui.fillRJ = el('path', { fill: WARM, 'fill-opacity': 0.22, stroke: 'none' }, g);
      ui.fillPl = el('path', { fill: ACC, 'fill-opacity': 0.35, stroke: 'none' }, g);
      var rj = [], pl = [];
      for (var i = 0; i <= 240; i++) { var x = XM * i / 240; rj.push([ax.sx(x), ax.sy(Math.min(x * x, 6))]); pl.push([ax.sx(x), ax.sy(px(x))]); }
      el('path', { d: polyD(rj), fill: 'none', stroke: WARM, 'stroke-width': 2.2 }, g);
      el('path', { d: polyD(pl), fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, g);
      ui.cut = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }, g);
      txt(svg, ax.sx(2.25), P.y + 22, 13, 'start', 'Rayleigh–Jeans, x²', halo({ fill: WARM }));
      txt(svg, ax.sx(5.2), ax.sy(0.95), 13, 'start', 'Planck, x³/(eˣ − 1)', halo({ fill: ACC }));
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 15, 'middle', '');
      ui.sub = txt(svg, W / 2, P.y + P.h + 94, 15, 'middle', '');
    }
    function area(fn, xc, cap) {
      var ax = ui.ax, d = 'M' + ax.sx(0).toFixed(1) + ' ' + ax.sy(0).toFixed(1);
      for (var i = 0; i <= 160; i++) { var x = xc * i / 160; d += 'L' + ax.sx(x).toFixed(1) + ' ' + ax.sy(Math.min(fn(x), cap)).toFixed(1); }
      return d + 'L' + ax.sx(xc).toFixed(1) + ' ' + ax.sy(0).toFixed(1) + 'Z';
    }
    function draw(f) {
      var xc = xAt(f), ax = ui.ax;
      ui.fillRJ.setAttribute('d', area(function (x) { return x * x; }, xc, 6));
      ui.fillPl.setAttribute('d', area(px, xc, 6));
      ui.cut.setAttribute('x1', ax.sx(xc).toFixed(1)); ui.cut.setAttribute('x2', ax.sx(xc).toFixed(1));
      var rj = xc * xc * xc / 3, pl = pxInt(xc);
      ui.read.textContent = 'area up to x = ' + num(xc, 1) + '  ·  Rayleigh–Jeans: ' + (rj < 100 ? num(rj, 2) : num(rj, 0));
      ui.sub.textContent = 'Planck: ' + num(pl, 3) + '  (limit π⁴/15 = 6.494)';
    }
    return { frames: END, poster: Math.round(RUN * 0.5), height: 455, build: build, draw: draw, pxInt: pxInt };
  };

  /* =====================================================================
     46-05-02 Fig. 3: where the Rayleigh-Jeans and Wien forms agree with Planck
     ===================================================================== */

  scenes['rj-validity'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 300 };
    var LA = -2, LB = 1, RUN = 10 * FPS, END = RUN + 2 * FPS;
    var MARKS = [[0.0718, 'CMB, 4080 MHz'], [0.158, '51.2 μm, 1773 K'], [4.99, 'Sun, 500 nm']];
    var ui = {};
    function xAt(f) { return Math.pow(10, lerp(LA, LB, clamp(f / RUN, 0, 1))); }
    function rRJ(x) { return Math.expm1(x) / x; }
    function rW(x) { return -Math.expm1(-x); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0.01, x1: 10, y0: 0, y1: 2, xlog: true,
        xticks: [{ v: 0.01, l: '0.01' }, { v: 0.1, l: '0.1' }, { v: 1, l: '1' }, { v: 10, l: '10' }], yticks: [0, 0.5, 1, 1.5, 2],
        xlabel: 'x = hν / k_BT', ylabel: 'ratio to Planck' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(1), y2: ax.sy(1), stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.6 }, g);
      MARKS.forEach(function (m, i) {
        var xx = ax.sx(m[0]);
        el('line', { x1: xx, x2: xx, y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.55 }, g);
        txt(svg, xx + (i === 1 ? 6 : -6), i === 1 ? P.y + 16 : P.y + P.h - 14, 12, i === 1 ? 'start' : 'end', m[1], halo());
      });
      var a = [], b = [];
      for (var i = 0; i <= 240; i++) { var x = Math.pow(10, lerp(LA, LB, i / 240)); a.push([ax.sx(x), ax.sy(Math.min(rRJ(x), 3))]); b.push([ax.sx(x), ax.sy(rW(x))]); }
      el('path', { d: polyD(a), fill: 'none', stroke: WARM, 'stroke-width': 2.2 }, g);
      el('path', { d: polyD(b), fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, g);
      txt(svg, ax.sx(0.012), ax.sy(1.3), 13, 'start', 'Rayleigh–Jeans / Planck', halo({ fill: WARM }));
      txt(svg, ax.sx(1.5), ax.sy(0.5), 13, 'start', 'Wien / Planck', halo({ fill: ACC }));
      ui.d1 = el('circle', { r: 5, fill: WARM }, g);
      ui.d2 = el('circle', { r: 5, fill: ACC }, g);
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 15, 'middle', '');
    }
    function draw(f) {
      var x = xAt(f), ax = ui.ax, r1 = rRJ(x), r2 = rW(x);
      ui.d1.setAttribute('cx', ax.sx(x).toFixed(1)); ui.d1.setAttribute('cy', ax.sy(r1).toFixed(1));
      ui.d2.setAttribute('cx', ax.sx(x).toFixed(1)); ui.d2.setAttribute('cy', ax.sy(r2).toFixed(1));
      ui.read.textContent = 'x = ' + (x < 0.1 ? num(x, 3) : num(x, 2)) + '  ·  Rayleigh–Jeans: ' + (r1 < 100 ? num(r1, 3) : num(r1, 0)) + '  ·  Wien: ' + num(r2, 3);
    }
    return { frames: END, poster: Math.round(RUN * 0.4), height: 425, build: build, draw: draw };
  };

  /* =====================================================================
     46-05-03 Fig. 1: energy steps of h nu and the mean energy of one oscillator
     ===================================================================== */

  scenes['planck-ladder'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 330 };
    var EM = 8, XA = 0.25, XB = 6, RUN = 10 * FPS, END = RUN + 2 * FPS, NL = 32;
    var ui = { lev: [] };
    function xAt(f) { return Math.exp(lerp(Math.log(XA), Math.log(XB), smooth(f / RUN))); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 1, y0: -0.8, y1: EM, xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [0, 2, 4, 6, 8],
        xlabel: 'probability of the level', ylabel: 'energy / k_BT' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      for (var n = 0; n <= NL; n++) ui.lev.push(el('line', { x1: P.x, stroke: ACC, 'stroke-width': 5 }, g));
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(1), y2: ax.sy(1), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 }, g);
      txt(svg, P.x + P.w - 8, ax.sy(1) - 13, 13, 'end', 'classical mean, k_BT', halo());
      ui.mean = el('line', { x1: P.x, x2: P.x + P.w, stroke: WARM, 'stroke-width': 2 }, g);
      ui.mlab = txt(svg, P.x + P.w - 8, 0, 13, 'end', 'mean energy', halo({ fill: WARM }));
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 16, 'middle', '');
    }
    function draw(f) {
      var x = xAt(f), ax = ui.ax, p0 = -Math.expm1(-x), m = meanE(x);
      ui.lev.forEach(function (ln, n) {
        var E = n * x, y = ax.sy(E), pr = p0 * Math.exp(-n * x);
        ln.setAttribute('y1', y.toFixed(1)); ln.setAttribute('y2', y.toFixed(1));
        ln.setAttribute('x2', Math.max(ax.sx(pr), P.x + 1.5).toFixed(1));
        ln.style.display = E <= EM ? '' : 'none';
      });
      var ym = ax.sy(m);
      ui.mean.setAttribute('y1', ym.toFixed(1)); ui.mean.setAttribute('y2', ym.toFixed(1));
      ui.mlab.setAttribute('y', (ym + 15).toFixed(1));
      ui.read.textContent = 'hν = ' + num(x, 2) + ' k_BT  ·  mean energy = ' + num(m, 3) + ' k_BT';
    }
    return { frames: END, poster: Math.round(RUN * 0.62), height: 455, build: build, draw: draw };
  };

  /* =====================================================================
     46-05-03 Fig. 2: h sets where the spectrum turns over; h -> 0 gives Rayleigh-Jeans
     ===================================================================== */

  scenes['planck-h-limit'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 330 };
    var T = 5772, SA = 1.5, SB = 0.4, RUN = 9 * FPS, END = RUN + 2 * FPS, YS = 1e8;
    var ui = {};
    function sAt(f) { return Math.exp(lerp(Math.log(SA), Math.log(SB), smooth(f / RUN))); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 1200, y0: 0, y1: 25, xticks: [0, 200, 400, 600, 800, 1000, 1200], yticks: [0, 5, 10, 15, 20, 25],
        xlabel: 'frequency ν (THz)', ylabel: 'B_ν (10⁻⁸ W m⁻² Hz⁻¹ sr⁻¹)' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      var rj = [], ref = [];
      for (var i = 0; i <= 240; i++) {
        var nu = 1.2e15 * i / 240;
        rj.push([ax.sx(nu / 1e12), ax.sy(Math.min(2 * nu * nu * KB * T / (C * C) * YS, 40))]);
        ref.push([ax.sx(nu / 1e12), ax.sy(i ? planckNu(nu, T, 1) * YS : 0)]);
      }
      el('path', { d: polyD(rj), fill: 'none', stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, g);
      el('path', { d: polyD(ref), fill: 'none', stroke: INK, 'stroke-width': 1.2, 'stroke-opacity': 0.6 }, g);
      ui.curve = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, g);
      txt(svg, ax.sx(640), P.y + 20, 13, 'end', 'Rayleigh–Jeans (no h)', halo({ fill: WARM }));
      txt(svg, ax.sx(520), ax.sy(1.6), 13, 'start', 'measured h', halo());
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 16, 'middle', '');
      ui.sub = txt(svg, W / 2, P.y + P.h + 94, 14, 'middle', '');
    }
    function draw(f) {
      var s = sAt(f), ax = ui.ax, pts = [[ax.sx(0), ax.sy(0)]];
      for (var i = 1; i <= 240; i++) { var nu = 1.2e15 * i / 240; pts.push([ax.sx(nu / 1e12), ax.sy(Math.min(planckNu(nu, T, s) * YS, 40))]); }
      ui.curve.setAttribute('d', polyD(pts));
      ui.read.textContent = 'h′ = ' + num(s, 2) + ' h  ·  T = 5772 K';
      ui.sub.textContent = 'maximum at ' + num(X3 * KB * T / (H * s) / 1e12, 0) + ' THz  ·  total energy × ' + num(1 / (s * s * s), 2);
    }
    return { frames: END, poster: Math.round(RUN * 0.72), height: 480, build: build, draw: draw };
  };

  /* =====================================================================
     46-05-03 Fig. 3: two measured numbers fix h and k (Planck 1901)
     ===================================================================== */

  var P1901 = (function () {
    var c = 3e10, S = 7.31e5, lmT = 0.294;                 // cgs, as printed in the 1901 paper
    var a = 4 * S / (c * (Math.pow(373, 4) - Math.pow(273, 4)));
    var k4h3 = a * c * c * c / (48 * Math.PI * 1.0823);       // 1.0823 and 4.9651 as printed
    var hk = 4.9651 * lmT / c;
    var k = k4h3 * hk * hk * hk, h = hk * k;
    return { a: a, k4h3: k4h3, hk: hk, h: h, k: k };       // erg s, erg/K
  })();

  scenes['planck-hk'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 330 };
    var HA = 5.6, HB = 7.4, RUN = 8 * FPS, END = RUN + 3 * FPS;
    var hP = P1901.h * 1e27, ui = {};
    // k (1e-16 erg/K = 1e-23 J/K) on each curve as a function of h (1e-27 erg s = 1e-34 J s)
    function kWien(h) { return h * 1e-27 / P1901.hk * 1e16; }
    function kStefan(h) { return Math.pow(P1901.k4h3 * Math.pow(h * 1e-27, 3), 0.25) * 1e16; }
    function hAt(f) { return lerp(HA, hP, smooth(f / RUN)); }
    function build(svg) {
      var ax = axes(svg, P, { x0: HA, x1: HB, y0: 1.15, y1: 1.55, xticks: [5.6, 6.0, 6.4, 6.8, 7.2].map(function (v) { return { v: v, l: v.toFixed(1) }; }),
        yticks: [1.2, 1.3, 1.4, 1.5].map(function (v) { return { v: v, l: v.toFixed(1) }; }),
        xlabel: 'h (10⁻³⁴ J s)', ylabel: 'k (10⁻²³ J K⁻¹)' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      var a = [], b = [];
      for (var i = 0; i <= 100; i++) { var h = lerp(HA, HB, i / 100); a.push([ax.sx(h), ax.sy(kWien(h))]); b.push([ax.sx(h), ax.sy(kStefan(h))]); }
      el('path', { d: polyD(a), fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, g);
      el('path', { d: polyD(b), fill: 'none', stroke: WARM, 'stroke-width': 2.2 }, g);
      txt(svg, ax.sx(7.02), ax.sy(kWien(7.02)) - 26, 13, 'end', 'λ_max T = 0.294 cm K', halo({ fill: ACC }));
      txt(svg, ax.sx(7.3), ax.sy(kStefan(7.3)) + 24, 13, 'end', 'total radiation (Kurlbaum)', halo({ fill: WARM }));
      el('circle', { cx: ax.sx(6.62607015).toFixed(1), cy: ax.sy(1.380649).toFixed(1), r: 5, fill: PAPER, stroke: INK, 'stroke-width': 1.6 }, svg);
      txt(svg, ax.sx(6.62607015) - 10, ax.sy(1.380649) - 14, 13, 'end', 'SI (2019)', halo());
      ui.dot = el('circle', { r: 5.5, fill: ACC }, svg);
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 16, 'middle', '');
      ui.sub = txt(svg, W / 2, P.y + P.h + 94, 14, 'middle', '');
    }
    function draw(f) {
      var h = hAt(f), k = kWien(h), ax = ui.ax;
      ui.dot.setAttribute('cx', ax.sx(h).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(k).toFixed(1));
      // Stefan-Boltzmann constant implied by this (h, k) with c = 3e10 cm/s, in 1e-8 W m^-2 K^-4
      var sig = 12 * Math.PI * ZETA4 * Math.pow(k * 1e-16, 4) / (Math.pow(h * 1e-27, 3) * 9e20) * 1e-3 * 1e8;
      ui.read.textContent = 'h = ' + num(h, 2) + '  ·  k = ' + num(k, 3);
      ui.sub.textContent = 'σ from this pair: ' + num(sig, 2) + ' × 10⁻⁸ W m⁻² K⁻⁴  (Kurlbaum: 5.30)';
    }
    return { frames: END, poster: END - 1, height: 480, build: build, draw: draw };
  };

  NV.blackbody = { SIGMA: SIGMA, BWIEN: BWIEN, X3: X3, X5: X5, planckLam: planckLam, planckNu: planckNu, pxInt: pxInt, meanE: meanE, P1901: P1901 };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
