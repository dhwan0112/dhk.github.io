/*
 * NotesViz Millikan scenes (Chemistry 31-10: atomic structure).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Data: R. A. Millikan, Phys. Rev. 2, 109 (1913).
 *   Table IV  (drop No. 6): fall distance 1.021 cm, plate distance 1.6 cm,
 *             mean fall time 11.880 s, corrected 1/t_F of 13 ascents.
 *   Table XX  (58 drops): 1/(p a) with p in cm Hg and a in cm, and e1^(2/3) x 10^8.
 * Model for one drop (cgs, esu):
 *   e_n = (4 pi / 3) (9 eta / 2)^(3/2) [g (sigma - rho)]^(-1/2) v1^(1/2) (v1 + v2) / F    eq. (1)
 *   v1 + v2 = d (1/t_g + 1/t_F), so the charge is proportional to 1/t_g + 1/t_F.
 *   e^(2/3) (1 + b / (p a)) = e1^(2/3)                                                eq. (14)
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)';

  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }

  /* ---------- drop No. 6 (Table IV) ---------- */

  var D6 = {
    d: 1.021,            // cm between the cross-hairs
    plate: 1.6,          // cm between the plates
    volts: 5085,         // mean of 5088.8 and 5081.2
    tg: 11.880,          // s, mean time of fall
    eta: 1.825e-4,       // poise, the value the tables were computed with
    sigma: 0.9199,       // g/cm^3, oil at 23 C
    rho: 0.001187,       // g/cm^3, air at 75.62 cm Hg and 22.82 C
    g: 980.3,            // cm/s^2
    invTF: [0.01236, 0.04470, 0.007192, 0.01254, 0.02870, 0.03414, 0.007268,
            0.02884, 0.04507, 0.002000, 0.05079, 0.01285, 0.02364]
  };

  // charge in units of 1e-10 esu for a given 1/t_g + 1/t_F, eq. (1)
  function chargeOf(s) {
    var v1 = D6.d / D6.tg, F = D6.volts / 299.792458 / D6.plate;
    var K = 4 / 3 * Math.PI * Math.pow(9 * D6.eta / 2, 1.5) / Math.sqrt(D6.g * (D6.sigma - D6.rho));
    return K * Math.sqrt(v1) * D6.d * s / F * 1e10;
  }

  // least-squares unit of a set of values that are near-integer multiples of a first guess
  function unitOf(vals, guess) {
    var sn = 0, sv = 0;
    vals.forEach(function (v) { var n = Math.round(v / guess); sn += n * n; sv += n * v; });
    return sv / sn;
  }

  function drop6() {
    var s = D6.invTF.map(function (t) { return 1 / D6.tg + t; });
    var s0 = unitOf(s, 0.005384);
    var q = s.map(chargeOf), e1 = chargeOf(s0);
    return { s: s, s0: s0, q: q, e1: e1, n: s.map(function (v) { return Math.round(v / s0); }) };
  }

  /* ---------- Table XX ---------- */

  var T20X = [22.52, 40.85, 44.88, 45.92, 46.85, 48.11, 48.44, 49.52, 51.73, 54.09, 55.52, 56.15, 59.94, 60.78, 61.03,
    61.33, 61.69, 71.74, 74.77, 78.40, 85.08, 88.70, 89.35, 101.8, 107.2, 124.4, 130.4, 130.3, 156.8, 160.2,
    176.5, 195.0, 196.6, 199.8, 209.5, 222.0, 227.5, 247.5, 251.8, 278.3, 289.6, 308.8, 311.0, 360.6, 364.2,
    403.3, 432.8, 433.8, 448.8, 466.7, 470.7, 498.5, 551.3, 587.8, 591.5, 614.2, 619.7, 620.2];
  var T20Y = [61.90, 62.82, 62.75, 63.00, 62.82, 62.93, 62.82, 63.12, 63.13, 63.08, 63.12, 63.24, 63.35, 63.53, 63.33,
    63.54, 63.43, 63.82, 64.00, 64.22, 64.36, 64.40, 64.59, 65.24, 65.28, 66.06, 66.16, 66.14, 67.36, 67.18,
    68.12, 68.67, 68.64, 68.84, 69.07, 69.71, 69.72, 70.61, 70.41, 71.72, 72.03, 73.04, 72.83, 74.77, 75.30,
    76.71, 77.66, 77.85, 78.36, 78.67, 79.02, 80.40, 82.19, 83.73, 83.82, 84.57, 84.54, 84.83];

  function fitLine(n) {
    var sx = 0, sy = 0, sxx = 0, sxy = 0, i;
    for (i = 0; i < n; i++) { sx += T20X[i]; sy += T20Y[i]; sxx += T20X[i] * T20X[i]; sxy += T20X[i] * T20Y[i]; }
    var m = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    return { m: m, c: (sy - m * sx) / n };
  }

  NV.millikan = { D6: D6, chargeOf: chargeOf, drop6: drop6, T20X: T20X, T20Y: T20Y, fitLine: fitLine };

  /* =====================================================================
     31-10-02 Fig. 1: one drop timed down under gravity and up in the field
     ===================================================================== */

  scenes['millikan-drop'] = function () {
    var SPF = 0.4;                                  // seconds of the experiment per frame
    var YT = 70, YB = 350, Y1 = 130, Y2 = 290, XL = 50, XR = 370, XD = 210;
    var RISES = [{ n: 24, t: 1 / 0.04470 }, { n: 22, t: 1 / 0.03414 }, { n: 20, t: 1 / 0.02364 }];
    var HOLD = 12, steps = [], f0 = 0;
    RISES.forEach(function (r) {
      steps.push({ kind: 'fall', a: f0, b: f0 + D6.tg / SPF, t: D6.tg }); f0 = steps[steps.length - 1].b + HOLD;
      steps.push({ kind: 'rise', a: f0, b: f0 + r.t / SPF, t: r.t, n: r.n }); f0 = steps[steps.length - 1].b + HOLD;
    });
    var END = Math.round(f0 + FPS);
    var UNIT = 34, ui = {};
    function arrow(svg, col) { return el('line', { x1: 0, x2: 0, stroke: col, 'stroke-width': 2.2, 'marker-end': arrowMarker(svg, col) }, svg); }
    function setArrow(node, x, y, len) {           // len > 0 points up
      node.style.visibility = Math.abs(len) < 2 ? 'hidden' : 'visible';
      node.setAttribute('x1', x); node.setAttribute('x2', x);
      node.setAttribute('y1', y.toFixed(1)); node.setAttribute('y2', (y - len).toFixed(1));
    }
    function build(svg) {
      el('line', { x1: XL, x2: XR, y1: YT, y2: YT, stroke: INK, 'stroke-width': 5 }, svg);
      el('line', { x1: XL, x2: XR, y1: YB, y2: YB, stroke: INK, 'stroke-width': 5 }, svg);
      ui.vt = txt(svg, XL, YT - 20, 13, 'start', '');
      txt(svg, XL, YB + 20, 13, 'start', 'plate distance 16 mm', { 'fill-opacity': 0.8 });
      ui.field = el('g', null, svg);
      for (var i = 0; i < 7; i++) {
        var x = XL + 25 + i * 45;
        if (Math.abs(x - XD) < 30) continue;
        el('line', { x1: x, x2: x, y1: YT + 8, y2: YB - 8, stroke: ACC, 'stroke-width': 1, 'stroke-opacity': 0.4 }, ui.field);
      }
      [Y1, Y2].forEach(function (y) {
        el('line', { x1: XL + 40, x2: XR - 40, y1: y, y2: y, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 }, svg);
      });
      txt(svg, XR + 14, (Y1 + Y2) / 2, 13, 'middle', '10.21 mm', { 'fill-opacity': 0.8, transform: 'rotate(-90 ' + (XR + 14) + ' ' + ((Y1 + Y2) / 2) + ')' });
      el('line', { x1: XR + 2, x2: XR + 2, y1: Y1, y2: Y2, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.6 }, svg);
      ui.fe = arrow(svg, ACC); ui.fd = arrow(svg, INK); ui.fg = arrow(svg, WARM);
      ui.drop = el('circle', { cx: XD, r: 5.5, fill: WARM }, svg);
      ui.le = txt(svg, XD - 34, 0, 12, 'end', 'neF', halo({ fill: ACC }));
      ui.lg = txt(svg, XD - 34, 0, 12, 'end', 'mg', halo({ fill: WARM }));
      ui.ld = txt(svg, XD + 22, 0, 12, 'start', 'drag', halo());
      txt(svg, 412, YT - 20, 13, 'start', 'timings', { 'fill-opacity': 0.8 });
      ui.log = steps.map(function (s, i) { return txt(svg, 412, YT + 12 + i * 28, 13, 'start', ''); });
      ui.read = txt(svg, W / 2, 410, 15, 'middle', '');
    }
    function draw(f) {
      var cur = null, i, s;
      for (i = 0; i < steps.length; i++) if (f >= steps[i].a) cur = i;
      s = steps[cur];
      var u = seg(f, s.a, s.b), moving = f < s.b;
      var y = s.kind === 'fall' ? Y1 + (Y2 - Y1) * u : Y2 - (Y2 - Y1) * u;
      var on = s.kind === 'rise';
      ui.drop.setAttribute('cy', y.toFixed(1));
      ui.field.style.visibility = on && moving ? 'visible' : 'hidden';
      ui.vt.textContent = on && moving ? 'field on: 5085 V across the plates' : 'field off: plates shorted';
      var qe = on ? 1 + D6.tg / s.t : 0;           // electric force in units of mg
      var drag = !moving ? 0 : on ? -(qe - 1) : 1;  // up when falling, down when rising
      if (!moving) qe = 0;
      setArrow(ui.fg, XD - 12, y, -UNIT);
      setArrow(ui.fe, XD - 12, y, qe * UNIT);
      setArrow(ui.fd, XD + 12, y, drag * UNIT);
      ui.lg.setAttribute('y', (y + UNIT * 0.6).toFixed(1));
      ui.le.setAttribute('y', (y - qe * UNIT * 0.6).toFixed(1));
      ui.ld.setAttribute('y', (y - drag * UNIT * 0.6).toFixed(1));
      ui.le.style.visibility = qe ? 'visible' : 'hidden';
      ui.ld.style.visibility = drag ? 'visible' : 'hidden';
      for (i = 0; i < steps.length; i++) {
        var done = f >= steps[i].b;
        ui.log[i].textContent = !done ? '' : steps[i].kind === 'fall'
          ? 'fall   t_g = ' + num(steps[i].t, 2) + ' s'
          : 'rise   t_F = ' + num(steps[i].t, 2) + ' s   n = ' + steps[i].n;
      }
      var clock = num(u * s.t, 1) + ' s';
      ui.read.textContent = s.kind === 'fall'
        ? (moving ? 'falling under gravity' : 'fell 10.21 mm') + '  ·  ' + clock
        : (moving ? 'rising in the field with ' : 'rose 10.21 mm with ') + s.n + ' charges  ·  ' + clock;
    }
    return { frames: END, poster: Math.round(steps[1].a + 0.6 * (steps[1].b - steps[1].a)), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     31-10-02 Fig. 2: the charges of one drop fall on multiples of one unit
     ===================================================================== */

  scenes['millikan-multiples'] = function () {
    var R = drop6(), N = R.q.length;
    var X0 = 76, X1 = 128, PX = 40, PW = 520, YA = 220;
    var STEP = 10, T_PTS = N * STEP, T_COMB = T_PTS + FPS, T_DONE = T_COMB + 2 * FPS, END = T_DONE + 3 * FPS;
    var ui = {};
    function sx(q) { return PX + PW * (q - X0) / (X1 - X0); }
    function build(svg) {
      el('line', { x1: PX, x2: PX + PW, y1: YA, y2: YA, stroke: INK, 'stroke-width': 1.2 }, svg);
      for (var v = 80; v <= 125; v += 5) {
        el('line', { x1: sx(v), x2: sx(v), y1: YA, y2: YA + 6, stroke: INK, 'stroke-width': 1.1 }, svg);
        txt(svg, sx(v), YA + 20, 12, 'middle', String(v));
      }
      txt(svg, PX + PW / 2, YA + 46, 14, 'middle', 'charge on the drop (10⁻¹⁰ esu)');
      ui.comb = el('g', null, svg);
      for (var n = 16; n <= 25; n++) {
        var x = sx(n * R.e1);
        el('line', { x1: x, x2: x, y1: 96, y2: YA, stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }, ui.comb);
        txt(ui.comb, x, 78, 13, 'middle', String(n), { fill: ACC });
      }
      txt(ui.comb, PX, 50, 13, 'start', 'n × ' + num(R.e1, 3) + ' × 10⁻¹⁰ esu', { fill: ACC });
      var seen = {};
      ui.dots = R.q.map(function (q, i) {
        var k = seen[R.n[i]] || 0; seen[R.n[i]] = k + 1;
        return el('circle', { cx: sx(q).toFixed(1), cy: YA - 16 - 18 * k, r: 5.5, fill: WARM, 'fill-opacity': 0 }, svg);
      });
      txt(svg, 24, 24, 13, 'start', 'drop No. 6, 13 ascents in 45 min', { 'fill-opacity': 0.8 });
      ui.read = txt(svg, W / 2, 310, 15, 'middle', '');
    }
    function draw(f) {
      var shown = clamp(Math.floor(f / STEP) + 1, 1, N);
      ui.dots.forEach(function (d, i) { d.style.fillOpacity = i < shown ? 0.9 : 0; });
      ui.comb.style.opacity = seg(f, T_PTS, T_COMB).toFixed(2);
      if (f < T_PTS) {
        var i = shown - 1;
        ui.read.textContent = 'ascent ' + shown + ':  t_F = ' + num(1 / D6.invTF[i], 1) + ' s   →   ' + num(R.q[i], 1) + ' × 10⁻¹⁰ esu';
      } else {
        var worst = 0;
        R.q.forEach(function (q) { worst = Math.max(worst, Math.abs(q / R.e1 - Math.round(q / R.e1))); });
        ui.read.textContent = 'every charge within ' + num(worst, 2) + ' e₁ of a multiple of e₁ = ' + num(R.e1, 3) + ' × 10⁻¹⁰ esu';
      }
    }
    return { frames: END, poster: T_DONE, height: 340, build: build, draw: draw };
  };

  /* =====================================================================
     31-10-02 Fig. 3: 58 drops extrapolated to no correction of Stokes's law
     ===================================================================== */

  scenes['millikan-stokes'] = function () {
    var N = T20X.length, P = { x: 84, y: 40, w: 456, h: 300 };
    var STEP = 3, T_PTS = N * STEP, END = T_PTS + 4 * FPS;
    var ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 650, y0: 58, y1: 86,
        xticks: [0, 100, 200, 300, 400, 500, 600], yticks: [60, 65, 70, 75, 80, 85],
        xlabel: '1 / (p a)   (p in cm Hg, a in cm)', ylabel: 'e₁^(2/3) × 10⁸' });
      ui.ax = ax;
      ui.line = el('line', { stroke: ACC, 'stroke-width': 1.8, 'clip-path': clipFor(svg, P) }, svg);
      ui.dots = T20X.map(function (x, i) {
        return el('circle', { cx: ax.sx(x).toFixed(1), cy: ax.sy(T20Y[i]).toFixed(1), r: 3.4, fill: WARM, 'fill-opacity': 0 }, svg);
      });
      ui.icpt = el('circle', { cx: ax.sx(0), r: 5, fill: 'var(--nv-paper)', stroke: ACC, 'stroke-width': 2 }, svg);
      ui.lab = txt(svg, ax.sx(0) + 12, 0, 13, 'start', '', halo({ fill: ACC }));
      ui.read = txt(svg, W / 2, P.y + P.h + 72, 15, 'middle', '');
    }
    function draw(f) {
      var n = clamp(Math.floor(f / STEP) + 1, 1, N), ax = ui.ax;
      ui.dots.forEach(function (d, i) { d.style.fillOpacity = i < n ? 0.85 : 0; });
      var ok = n >= 8;
      ui.line.style.visibility = ui.icpt.style.visibility = ui.lab.style.visibility = ok ? 'visible' : 'hidden';
      if (!ok) { ui.read.textContent = n + ' of 58 drops'; return; }
      var L = fitLine(n);
      ui.line.setAttribute('x1', ax.sx(0)); ui.line.setAttribute('y1', ax.sy(L.c).toFixed(1));
      ui.line.setAttribute('x2', ax.sx(650)); ui.line.setAttribute('y2', ax.sy(L.c + 650 * L.m).toFixed(1));
      ui.icpt.setAttribute('cy', ax.sy(L.c).toFixed(1));
      ui.lab.setAttribute('y', (ax.sy(L.c) + 16).toFixed(1));
      ui.lab.textContent = num(L.c, 2);
      ui.read.textContent = n + ' of 58 drops  ·  intercept ' + num(L.c, 2) + '  ·  b = ' + num(L.m / L.c * 1e4, 2) + ' × 10⁻⁴';
    }
    return { frames: END, poster: END - 1, height: 440, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
