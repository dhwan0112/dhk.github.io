/*
 * NotesViz cosmology scenes (Earth Science 21-20: cosmic microwave background).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Constants are the exact SI values (2019 redefinition). T0, eta and Yp are from the
 * PDG 2024 table of astrophysical constants: T0 = 2.7255 K, eta = 6.04e-10, Yp = 0.2448.
 * FIRAS holds the COBE/FIRAS monopole spectrum distributed by NASA LAMBDA
 * (firas_monopole_spec_v1.txt; Fixsen et al. 1996, Table 4): wavenumber in cm^-1, intensity in MJy/sr.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var axes = U.axes, polyD = U.polyD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', WARM2 = 'var(--nv-warm2)';

  var H = 6.62607015e-34, C = 299792458, KB = 1.380649e-23, EV = 1.602176634e-19, ME = 9.1093837015e-31;
  var HBAR = H / (2 * Math.PI), ZETA3 = 1.2020569031595943;
  var T0 = 2.7255, ZSTAR = 1089.92, ETA = 6.04e-10, YP = 0.2448, RYD = 13.605693;
  var XPEAK = 2.821439372;           // root of x = 3 (1 - e^-x): maximum of B_nu

  var FIRAS = [
    [2.27, 200.723], [2.72, 249.508], [3.18, 293.024], [3.63, 327.770], [4.08, 354.081], [4.54, 372.079],
    [4.99, 381.493], [5.45, 383.478], [5.90, 378.901], [6.35, 368.833], [6.81, 354.063], [7.26, 336.278],
    [7.71, 316.076], [8.17, 293.924], [8.62, 271.432], [9.08, 248.239], [9.53, 225.940], [9.98, 204.327],
    [10.44, 183.262], [10.89, 163.830], [11.34, 145.750], [11.80, 128.835], [12.25, 113.568], [12.71, 99.451],
    [13.16, 87.036], [13.61, 75.876], [14.07, 65.766], [14.52, 57.008], [14.97, 49.223], [15.43, 42.267],
    [15.88, 36.352], [16.34, 31.062], [16.79, 26.580], [17.24, 22.644], [17.70, 19.255], [18.15, 16.391],
    [18.61, 13.811], [19.06, 11.716], [19.51, 9.921], [19.97, 8.364], [20.42, 7.087], [20.87, 5.801], [21.33, 4.523]
  ];

  function lerp(a, b, t) { return a + (b - a) * t; }
  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }

  // Planck law B_nu(T) in W m^-2 Hz^-1 sr^-1
  function planck(nu, T) { return 2 * H * nu * nu * nu / (C * C) / Math.expm1(H * nu / (KB * T)); }
  // same for a wavenumber in cm^-1, in MJy/sr (1 Jy = 1e-26 W m^-2 Hz^-1)
  function planckMJy(sigma, T) { return planck(sigma * 100 * C, T) * 1e20; }
  function rmsFiras(T) {
    var s = 0;
    FIRAS.forEach(function (p) { var d = p[1] - planckMJy(p[0], T); s += d * d; });
    return Math.sqrt(s / FIRAS.length);
  }

  // photon number density of a blackbody, m^-3
  function nGamma(T) { var q = KB * T / (H * C); return 16 * Math.PI * ZETA3 * q * q * q; }
  // Saha ionised fraction of hydrogen with n_H = (1 - Yp) eta n_gamma(T)
  function saha(T) {
    var nH = (1 - YP) * ETA * nGamma(T);
    var S = Math.pow(ME * KB * T / (2 * Math.PI * HBAR * HBAR), 1.5) * Math.exp(-RYD * EV / (KB * T)) / nH;
    return 2 / (1 + Math.sqrt(1 + 4 / S));          // root of x^2 / (1 - x) = S, stable for large S
  }

  /* =====================================================================
     21-20-01 Fig. 1: one temperature fits the measured spectrum
     ===================================================================== */

  scenes['cmb-spectrum'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 330 };
    var TA = 3.5, TB = 2.2, TFIT = 2.725;
    var F1 = 5 * FPS, F2 = 9 * FPS, END = F2 + 3 * FPS;
    var ui = {};
    function tAt(f) {
      if (f <= F1) return lerp(TA, TB, smooth(f / F1));
      return lerp(TB, TFIT, smooth((f - F1) / (F2 - F1)));
    }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 22, y0: 0, y1: 450, xticks: [0, 5, 10, 15, 20], yticks: [0, 100, 200, 300, 400],
        xlabel: 'wavenumber 1/λ (cm⁻¹)', ylabel: 'intensity (MJy/sr)' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      ui.curve = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, g);
      FIRAS.forEach(function (p) {
        el('circle', { cx: ax.sx(p[0]).toFixed(1), cy: ax.sy(p[1]).toFixed(1), r: 3, fill: 'var(--nv-paper)', stroke: WARM, 'stroke-width': 1.6 }, g);
      });
      txt(svg, P.x + P.w - 10, P.y + 20, 13, 'end', 'circles: COBE/FIRAS, 43 channels', halo({ fill: WARM }));
      txt(svg, P.x + P.w - 10, P.y + 40, 13, 'end', 'line: Planck law at temperature T', halo({ fill: ACC }));
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 16, 'middle', '');
      ui.rms = txt(svg, W / 2, P.y + P.h + 94, 14, 'middle', '');
    }
    function draw(f) {
      var T = tAt(f), ax = ui.ax, pts = [];
      for (var i = 0; i <= 220; i++) { var s = 22 * i / 220 + 1e-6; pts.push([ax.sx(s), ax.sy(planckMJy(s, T))]); }
      ui.curve.setAttribute('d', polyD(pts));
      ui.read.textContent = 'T = ' + num(T, 3) + ' K';
      var r = rmsFiras(T);
      ui.rms.textContent = 'rms distance from the 43 points: ' + (r < 1 ? num(r, 2) : num(r, 1)) + ' MJy/sr';
    }
    return { frames: END, poster: END - 1, height: 480, build: build, draw: draw, rms: rmsFiras, planck: planckMJy };
  };

  /* =====================================================================
     21-20-01 Fig. 2: expansion slides the blackbody curve, T = T0 (1 + z)
     ===================================================================== */

  scenes['cmb-redshift'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 380 };
    var X0 = 1e9, X1 = 1e16, Y0 = 1e-22, Y1 = 1e-7;
    var RUN = 9 * FPS, END = RUN + 3 * FPS;
    var LZ = Math.log(1 + ZSTAR);
    var ui = {};
    function opzAt(f) { return Math.exp(LZ * (1 - smooth(seg(f, FPS, RUN)))); }
    function curve(T) {
      var ax = ui.ax, pts = [];
      for (var i = 0; i <= 280; i++) {
        var nu = Math.pow(10, 9 + 7 * i / 280), b = planck(nu, T);
        if (b < Y0 * 1e-3) break;
        pts.push([ax.sx(nu), ax.sy(b)]);
      }
      return polyD(pts);
    }
    function build(svg) {
      var sup = { '-21': '10⁻²¹', '-18': '10⁻¹⁸', '-15': '10⁻¹⁵', '-12': '10⁻¹²', '-9': '10⁻⁹' };
      var ax = axes(svg, P, { x0: X0, x1: X1, y0: Y0, y1: Y1, xlog: true, ylog: true,
        xticks: [{ v: 1e9, l: '1 GHz' }, { v: 1e10, l: '' }, { v: 1e11, l: '100 GHz' }, { v: 1e12, l: '' }, { v: 1e13, l: '10 THz' },
          { v: 1e14, l: '' }, { v: 1e15, l: '1000 THz' }],
        yticks: [-21, -18, -15, -12, -9].map(function (e) { return { v: Math.pow(10, e), l: sup[String(e)] }; }),
        xlabel: 'frequency ν', ylabel: 'B_ν (W m⁻² Hz⁻¹ sr⁻¹)' });
      ui.ax = ax;
      // visible light, 400 to 790 THz
      el('rect', { x: ax.sx(4.0e14), width: ax.sx(7.9e14) - ax.sx(4.0e14), y: P.y, height: P.h, fill: WARM2, 'fill-opacity': 0.22 }, svg);
      txt(svg, ax.sx(5.6e14), P.y + P.h - 14, 12, 'middle', 'visible', halo());
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      // line of maxima: nu = XPEAK k T / h, B ∝ T^3
      var pk = [T0, T0 * (1 + ZSTAR)].map(function (T) { var nu = XPEAK * KB * T / H; return [ax.sx(nu), ax.sy(planck(nu, T))]; });
      el('path', { d: polyD(pk), fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.6 }, g);
      el('path', { d: curve(T0 * (1 + ZSTAR)), fill: 'none', stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.55 }, g);
      el('path', { d: curve(T0), fill: 'none', stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.55 }, g);
      ui.curve = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, g);
      ui.dot = el('circle', { r: 4.5, fill: ACC }, g);
      txt(svg, pk[1][0] - 12, pk[1][1] - 16, 13, 'end', 'z = 1090 · 2973 K', halo());
      txt(svg, pk[0][0] - 4, pk[0][1] - 16, 13, 'middle', 'today · 2.7255 K', halo());
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 16, 'middle', '');
      ui.peak = txt(svg, W / 2, P.y + P.h + 94, 14, 'middle', '');
    }
    function draw(f) {
      var opz = opzAt(f), T = T0 * opz, ax = ui.ax;
      ui.curve.setAttribute('d', curve(T));
      var nu = XPEAK * KB * T / H;
      ui.dot.setAttribute('cx', ax.sx(nu).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(planck(nu, T)).toFixed(1));
      ui.read.textContent = '1 + z = ' + (opz >= 100 ? num(opz, 0) : opz >= 10 ? num(opz, 1) : num(opz, 2)) +
        '  ·  T = T₀(1 + z) = ' + (T >= 100 ? num(T, 0) : T >= 10 ? num(T, 1) : T > T0 * 1.0005 ? num(T, 3) : num(T, 4)) + ' K';
      var lam = C / nu;
      ui.peak.textContent = 'maximum of B_ν at ' + (nu >= 1e12 ? num(nu / 1e12, nu >= 1e13 ? 0 : 1) + ' THz' : num(nu / 1e9, 0) + ' GHz') +
        ' (λ = ' + (lam < 1e-4 ? num(lam * 1e6, 1) + ' μm' : num(lam * 1e3, 2) + ' mm') + ')';
    }
    return { frames: END, poster: Math.round(FPS + 0.55 * (RUN - FPS)), height: 530, build: build, draw: draw };
  };

  /* =====================================================================
     21-20-01 Fig. 3: Saha ionised fraction of hydrogen as the universe cools
     ===================================================================== */

  scenes['cmb-recombination'] = function () {
    var P = { x: 84, y: 84, w: 456, h: 300 };
    var TH = 5000, TL = 2500, ND = 40;
    var RUN = 10 * FPS, END = RUN + 2 * FPS;
    var ui = {};
    function tAt(f) { return lerp(TH, TL, clamp(f / RUN, 0, 1)); }
    function build(svg) {
      var ax = axes(svg, P, { x0: TH, x1: TL, y0: 0, y1: 1.05,
        xticks: [5000, 4500, 4000, 3500, 3000, 2500], yticks: [0, 0.5, 1], ylabel: 'ionised fraction x' });
      txt(svg, P.x + P.w / 2, P.y + P.h + 50, 13, 'middle', 'temperature T (upper row) and redshift z (lower row)', { 'fill-opacity': 0.8 });
      ui.ax = ax;
      [5000, 4500, 4000, 3500, 3000, 2500].forEach(function (T) {
        txt(svg, ax.sx(T), P.y + P.h + 32, 12, 'middle', String(Math.round(T / T0 - 1)), { 'fill-opacity': 0.75 });
      });
      txt(svg, P.x + P.w + 22, P.y + P.h + 14, 12, 'start', 'K');
      txt(svg, P.x + P.w + 22, P.y + P.h + 32, 12, 'start', 'z', { 'fill-opacity': 0.75 });
      var pts = [];
      for (var i = 0; i <= 250; i++) { var T = lerp(TH, TL, i / 250); pts.push([ax.sx(T), ax.sy(saha(T))]); }
      el('path', { d: polyD(pts), fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, svg);
      var xs = ax.sx(T0 * (1 + ZSTAR));
      el('line', { x1: xs, x2: xs, y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }, svg);
      txt(svg, xs - 8, P.y + 18, 12, 'end', 'z = 1090 (Planck)', halo());
      ui.vline = el('line', { y1: P.y, y2: P.y + P.h, stroke: WARM, 'stroke-width': 1.2, 'stroke-opacity': 0.7 }, svg);
      ui.dot = el('circle', { r: 5.5, fill: WARM }, svg);
      // 40 hydrogen nuclei: filled = ionised, open = neutral atom
      ui.dots = [];
      var step = P.w / ND;
      for (i = 0; i < ND; i++) ui.dots.push(el('circle', { cx: (P.x + step * (i + 0.5)).toFixed(1), cy: 50, r: 4.2, stroke: WARM, 'stroke-width': 1.4 }, svg));
      txt(svg, P.x, 24, 13, 'start', '40 hydrogen nuclei · filled: ionised (p + e⁻) · open: neutral atom', { 'fill-opacity': 0.8 });
      ui.read = txt(svg, W / 2, P.y + P.h + 82, 16, 'middle', '');
    }
    function draw(f) {
      var T = tAt(f), x = saha(T), ax = ui.ax, n = Math.round(ND * x);
      ui.vline.setAttribute('x1', ax.sx(T).toFixed(1)); ui.vline.setAttribute('x2', ax.sx(T).toFixed(1));
      ui.dot.setAttribute('cx', ax.sx(T).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(x).toFixed(1));
      ui.dots.forEach(function (d, i) { d.style.setProperty('fill', i < n ? WARM : 'var(--nv-paper)'); });
      ui.read.textContent = 'T = ' + num(T, 0) + ' K  ·  z = ' + num(T / T0 - 1, 0) + '  ·  x = ' + (x < 0.1 ? num(x, 3) : num(x, 2));
    }
    return { frames: END, poster: Math.round(RUN * (TH - 3735) / (TH - TL)), height: 490, build: build, draw: draw, saha: saha };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
