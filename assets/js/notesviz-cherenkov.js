/*
 * NotesViz Cherenkov scenes (Physics 41-40: radiation from a charge in a medium).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Model: a point charge on a straight line at constant speed v = beta c in a
 * transparent medium of constant refractive index n. Every point of the track
 * sends out a spherical wavelet at the phase speed c/n (Huygens construction).
 *   cos(theta_c) = 1 / (beta n)                       Cherenkov angle
 *   I(theta) ~ sin^2(theta) [sin X / X]^2,            track of finite length L
 *   X = (pi L / lambda) (1 / (beta n) - cos(theta)),  lambda = wavelength in the medium
 * Water: n = 1.333 (Daimon & Masumura 2007, 589 nm, 20 C: 1.33335).
 * Rest energies in MeV (CODATA 2022): e 0.51099895, mu 105.6583755, p 938.27208816.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W, DEG = U.DEG;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', WARM2 = 'var(--nv-warm2)';
  var N_WATER = 1.333;

  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function setLine(node, x1, y1, x2, y2) {
    node.setAttribute('x1', x1.toFixed(1)); node.setAttribute('y1', y1.toFixed(1));
    node.setAttribute('x2', x2.toFixed(1)); node.setAttribute('y2', y2.toFixed(1));
  }
  function thetaC(bn) { return bn > 1 ? Math.acos(1 / bn) : NaN; }

  /* =====================================================================
     41-40-01 Fig. 1: wavelets from a charge faster than c/n add up on a cone
     ===================================================================== */

  scenes['cherenkov-wavefronts'] = function () {
    var BN = N_WATER;                          // beta = 1 in water
    var Y = 215, XA = 70, XB = 530;
    var RUN = 8 * FPS, END = RUN + 3 * FPS, STEP = FPS, NW = 8;
    var VQ = (XB - XA) / RUN, VW = VQ / BN;    // px per frame: charge, wavelet
    var TH = thetaC(BN), CT = Math.cos(TH), ST = Math.sin(TH);
    var ui = {};
    function build(svg) {
      var clip = clipFor(svg, { x: 20, y: 44, w: 560, h: 342 });
      var g = el('g', { 'clip-path': clip }, svg);
      el('line', { x1: 20, x2: 580, y1: Y, y2: Y, stroke: INK, 'stroke-width': 0.8, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, g);
      ui.c = []; ui.d = [];
      for (var i = 0; i < NW; i++) {
        ui.c.push(el('circle', { cy: Y, r: 0, fill: 'none', stroke: ACC, 'stroke-width': 1.3, 'stroke-opacity': 0.75 }, g));
        ui.d.push(el('circle', { cy: Y, cx: XA + VQ * STEP * i, r: 2.4, fill: INK, 'fill-opacity': 0 }, g));
      }
      ui.e1 = el('line', { stroke: WARM, 'stroke-width': 2.2 }, g);
      ui.e2 = el('line', { stroke: WARM, 'stroke-width': 2.2 }, g);
      ui.ray = el('line', { stroke: INK, 'stroke-width': 1.4, 'marker-end': arrowMarker(svg, INK) }, g);
      ui.arc = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1 }, g);
      ui.lab = txt(g, 0, 0, 14, 'start', 'θc', halo());
      ui.q = el('circle', { cy: Y, r: 6, fill: WARM }, g);
      txt(svg, 24, 24, 13, 'start', 'charge at v = c in water: βn = ' + num(BN, 3), { 'fill-opacity': 0.8 });
      ui.read = txt(svg, W / 2, 410, 15, 'middle', '');
    }
    function draw(f) {
      var t = Math.min(f, RUN), xc = XA + VQ * t;
      ui.q.setAttribute('cx', xc.toFixed(1));
      for (var i = 0; i < NW; i++) {
        var age = t - STEP * i, xe = XA + VQ * STEP * i;
        ui.c[i].setAttribute('cx', xe.toFixed(1));
        ui.c[i].setAttribute('r', Math.max(0, age * VW).toFixed(1));
        ui.d[i].style.fillOpacity = age >= 0 ? 0.55 : 0;
      }
      var r0 = t * VW, tx = XA + r0 * CT, dy = r0 * ST;
      setLine(ui.e1, xc, Y, tx, Y - dy);
      setLine(ui.e2, xc, Y, tx, Y + dy);
      // the ray and the angle mark sit on the oldest wavelet that still fits in the frame
      var j = 0;
      while (j < NW - 1 && (t - STEP * j) * VW > 200) j++;
      var rj = (t - STEP * j) * VW, xj = XA + VQ * STEP * j;
      var show = rj > 40;
      ui.ray.style.visibility = ui.arc.style.visibility = ui.lab.style.visibility = show ? 'visible' : 'hidden';
      if (show) {
        setLine(ui.ray, xj, Y, xj + (rj - 3) * CT, Y - (rj - 3) * ST);
        var ra = 34;
        ui.arc.setAttribute('d', 'M' + (xj + ra).toFixed(1) + ' ' + Y + 'A' + ra + ' ' + ra + ' 0 0 0 ' + (xj + ra * CT).toFixed(1) + ' ' + (Y - ra * ST).toFixed(1));
        ui.lab.setAttribute('x', (xj + ra + 8).toFixed(1)); ui.lab.setAttribute('y', Y - 16);
      }
      ui.read.textContent = 'cos θc = 1/βn  →  θc = ' + num(TH / DEG, 1) + '°';
    }
    return { frames: END, poster: Math.round(0.8 * RUN), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     41-40-01 Fig. 2: below beta n = 1 the wavelets never meet
     ===================================================================== */

  scenes['cherenkov-threshold'] = function () {
    var B0 = 0.6, B1 = 1.5, Y = 215, XC = 470, DR = 22, NW = 7;
    var SWEEP = 9 * FPS, END = SWEEP + 2 * FPS;
    var ui = {};
    function bnAt(f) { return lerp(B0, B1, seg(f, 0, SWEEP)); }
    function build(svg) {
      var clip = clipFor(svg, { x: 20, y: 44, w: 560, h: 342 });
      var g = el('g', { 'clip-path': clip }, svg);
      el('line', { x1: 20, x2: 580, y1: Y, y2: Y, stroke: INK, 'stroke-width': 0.8, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, g);
      ui.c = []; ui.d = [];
      for (var i = 1; i <= NW; i++) {
        ui.c.push(el('circle', { cy: Y, r: DR * i, fill: 'none', stroke: ACC, 'stroke-width': 1.3, 'stroke-opacity': 0.75 }, g));
        ui.d.push(el('circle', { cy: Y, r: 2.4, fill: INK, 'fill-opacity': 0.55 }, g));
      }
      ui.e1 = el('line', { stroke: WARM, 'stroke-width': 2.2 }, g);
      ui.e2 = el('line', { stroke: WARM, 'stroke-width': 2.2 }, g);
      el('circle', { cx: XC, cy: Y, r: 6, fill: WARM }, g);
      txt(svg, 24, 24, 13, 'start', 'same instant, charge speed changed', { 'fill-opacity': 0.8 });
      ui.read = txt(svg, W / 2, 410, 15, 'middle', '');
    }
    function draw(f) {
      var bn = bnAt(f);
      for (var i = 1; i <= NW; i++) {
        var xe = XC - bn * DR * i;
        ui.c[i - 1].setAttribute('cx', xe.toFixed(1));
        ui.d[i - 1].setAttribute('cx', xe.toFixed(1));
      }
      var cone = bn > 1.002;
      ui.e1.style.visibility = ui.e2.style.visibility = cone ? 'visible' : 'hidden';
      if (cone) {
        var th = thetaC(bn), r = DR * NW, tx = XC - bn * r + r * Math.cos(th), dy = r * Math.sin(th);
        setLine(ui.e1, XC, Y, tx, Y - dy);
        setLine(ui.e2, XC, Y, tx, Y + dy);
      }
      ui.read.textContent = 'βn = ' + num(bn, 2) + (cone ? '  ·  θc = ' + num(thetaC(bn) / DEG, 1) + '°' : '  ·  no common wavefront');
    }
    return { frames: END, poster: Math.round(SWEEP * (1.333 - B0) / (B1 - B0)), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     41-40-01 Fig. 3: a longer track gives a sharper cone
     ===================================================================== */

  scenes['cherenkov-track-length'] = function () {
    var BN = N_WATER, TH = thetaC(BN) / DEG;
    var L0 = 1, L1 = 100, SWEEP = 9 * FPS, END = SWEEP + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 300 };
    var NS = 1800, ui = {};
    function LAt(f) { return L0 * Math.pow(L1 / L0, seg(f, 0, SWEEP)); }
    function inten(thDeg, Lw) {
      var th = thDeg * DEG, X = Math.PI * Lw * (1 / BN - Math.cos(th));
      var s = Math.abs(X) < 1e-9 ? 1 : Math.sin(X) / X, st = Math.sin(th);
      return st * st * s * s;
    }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 90, y0: 0, y1: 1.08,
        xticks: [0, 15, 30, 45, 60, 75, 90].map(function (v) { return { v: v, l: v + '°' }; }),
        yticks: [0, 0.5, 1], xlabel: 'angle from the track, θ', ylabel: 'I(θ) / peak' });
      ui.ax = ax;
      el('line', { x1: ax.sx(TH), x2: ax.sx(TH), y1: P.y, y2: P.y + P.h, stroke: WARM, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, svg);
      txt(svg, ax.sx(TH) + 8, P.y + 14, 13, 'start', 'θc = ' + num(TH, 1) + '°', halo({ fill: WARM }));
      ui.p = el('path', { fill: ACC, 'fill-opacity': 0.18, stroke: ACC, 'stroke-width': 2, 'clip-path': clipFor(svg, P) }, svg);
      ui.read = txt(svg, W / 2, P.y + P.h + 72, 15, 'middle', '');
    }
    function draw(f) {
      var Lw = LAt(f), ax = ui.ax, v = [], mx = 0, im = 0, i;
      for (i = 0; i <= NS; i++) { var y = inten(90 * i / NS, Lw); v.push(y); if (y > mx) { mx = y; im = i; } }
      var pts = [[ax.sx(0), ax.sy(0)]];
      for (i = 0; i <= NS; i++) pts.push([ax.sx(90 * i / NS), ax.sy(v[i] / mx)]);
      pts.push([ax.sx(90), ax.sy(0)]);
      ui.p.setAttribute('d', polyD(pts) + 'Z');
      var a = im, b = im;
      while (a > 0 && v[a] > mx / 2) a--;
      while (b < NS && v[b] > mx / 2) b++;
      ui.read.textContent = 'track length L = ' + num(Lw, Lw < 10 ? 1 : 0) + ' λ  ·  FWHM = ' + num((b - a) * 90 / NS, 1) + '°';
    }
    return { frames: END, poster: Math.round(SWEEP * Math.log(10) / Math.log(L1 / L0)), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     41-40-01 Fig. 4: the threshold energy scales with the rest mass
     ===================================================================== */

  scenes['cherenkov-particles'] = function () {
    var NN = N_WATER, TMAX = thetaC(NN) / DEG;
    var PART = [
      { name: 'e', m: 0.51099895, col: ACC },
      { name: 'μ', m: 105.6583755, col: WARM },
      { name: 'p', m: 938.27208816, col: WARM2 }
    ];
    var LT0 = -1, LT1 = 4;                    // log10 of kinetic energy in MeV
    var SWEEP = 10 * FPS, END = SWEEP + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 300 };
    var GT = 1 / Math.sqrt(1 - 1 / (NN * NN)), ui = {};
    function ang(T, m) {
      var g = 1 + T / m, b = Math.sqrt(1 - 1 / (g * g));
      return b * NN > 1 ? Math.acos(1 / (b * NN)) / DEG : NaN;
    }
    function tStr(T) { return T < 1 ? num(T, 2) + ' MeV' : T < 1000 ? num(T, T < 10 ? 1 : 0) + ' MeV' : num(T / 1000, 1) + ' GeV'; }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0.1, x1: 1e4, xlog: true, y0: 0, y1: 48,
        xticks: [{ v: 0.1, l: '0.1' }, { v: 1, l: '1' }, { v: 10, l: '10' }, { v: 100, l: '100' }, { v: 1000, l: '10³' }, { v: 1e4, l: '10⁴' }],
        yticks: [0, 10, 20, 30, 40].map(function (v) { return { v: v, l: v + '°' }; }),
        xlabel: 'kinetic energy (MeV)', ylabel: 'θc in water' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(TMAX), y2: ax.sy(TMAX), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.6 }, svg);
      txt(svg, P.x + 8, ax.sy(TMAX) - 12, 12, 'start', 'β → 1: ' + num(TMAX, 1) + '°', halo({ 'fill-opacity': 0.8 }));
      PART.forEach(function (p) {
        var Tth = (GT - 1) * p.m, l0 = Math.log10(Tth), pts = [[ax.sx(Tth), ax.sy(0)]];
        for (var i = 1; i <= 240; i++) {
          var T = Math.pow(10, l0 + (LT1 - l0) * Math.pow(i / 240, 2));
          pts.push([ax.sx(T), ax.sy(ang(T, p.m))]);
        }
        el('path', { d: polyD(pts), fill: 'none', stroke: p.col, 'stroke-width': 2.2 }, svg);
        txt(svg, ax.sx(Tth) + 6, ax.sy(0) - 12, 14, 'start', p.name, halo({ fill: p.col }));
      });
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1.2 }, svg);
      ui.dots = PART.map(function (p) { return el('circle', { r: 4.5, fill: p.col }, svg); });
      ui.read = txt(svg, W / 2, P.y + P.h + 72, 15, 'middle', '');
    }
    function draw(f) {
      var T = Math.pow(10, lerp(LT0, LT1, seg(f, 0, SWEEP))), ax = ui.ax, x = ax.sx(T);
      ui.cur.setAttribute('x1', x.toFixed(1)); ui.cur.setAttribute('x2', x.toFixed(1));
      var parts = [];
      PART.forEach(function (p, i) {
        var a = ang(T, p.m), on = isFinite(a);
        ui.dots[i].style.visibility = on ? 'visible' : 'hidden';
        if (on) { ui.dots[i].setAttribute('cx', x.toFixed(1)); ui.dots[i].setAttribute('cy', ax.sy(a).toFixed(1)); }
        parts.push(p.name + ' ' + (on ? num(a, 1) + '°' : 'none'));
      });
      ui.read.textContent = tStr(T) + ':   ' + parts.join('   ');
    }
    return { frames: END, poster: Math.round(SWEEP * (Math.log10(200) - LT0) / (LT1 - LT0)), height: 440, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
