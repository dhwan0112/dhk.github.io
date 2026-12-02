/*
 * NotesViz scenes for the Schrödinger equation (Physics 46-07).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Units: nm, fs, eV for an electron.
 *   hbar        = 0.658 211 957 eV fs
 *   hbar^2/2m   = 0.038 099 82 eV nm^2
 *   hbar/m      = 0.115 767 6 nm^2/fs
 * Free particle:  E = (hbar k)^2 / 2m,  v_g = hbar k / m,  v_ph = v_g / 2.
 * Free Gaussian packet (width s0 at t = 0, mean wavenumber k0, tau = hbar t / 2 m s0^2):
 *   psi = (2 pi s0^2)^(-1/4) (1 + i tau)^(-1/2)
 *         exp[-(x - v t)^2 / (4 s0^2 (1 + i tau))] exp[i k0 (x - v t / 2)]
 * Infinite well of width L:  phi_n = sqrt(2/L) sin(n pi x / L),  E_n = n^2 pi^2 hbar^2 / 2 m L^2.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, fnD = U.fnD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)';
  var TAU = 2 * Math.PI;

  var HBAR_J = 1.054571817e-34, ME = 9.1093837139e-31, EV = 1.602176634e-19;
  var HBAR = HBAR_J / EV * 1e15;                    // eV fs
  var H2M = HBAR_J * HBAR_J / (2 * ME) / EV * 1e18;  // eV nm^2
  var HM = HBAR_J / ME * 1e18 * 1e-15;               // nm^2 / fs

  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }

  function energy(k) { return H2M * k * k; }          // eV, k in 1/nm
  function vGroup(k) { return HM * k; }               // nm/fs
  function vPhase(k) { return HM * k / 2; }

  // free Gaussian packet; returns [Re psi, Im psi]
  function packet(x, t, s0, k0) {
    var tau = HM * t / (2 * s0 * s0), v = HM * k0, d = x - v * t;
    var den = 4 * s0 * s0 * (1 + tau * tau);
    var amp = Math.pow(TAU * s0 * s0, -0.25) * Math.pow(1 + tau * tau, -0.25) * Math.exp(-d * d / den);
    var ph = d * d * tau / den + k0 * (x - v * t / 2) - 0.5 * Math.atan(tau);
    return [amp * Math.cos(ph), amp * Math.sin(ph)];
  }
  function packetWidth(t, s0) { var tau = HM * t / (2 * s0 * s0); return s0 * Math.sqrt(1 + tau * tau); }
  function packetNorm(t, s0, k0) {
    var a = -12, b = 28, n = 4000, h = (b - a) / n, s = 0;
    for (var i = 0; i <= n; i++) {
      var p = packet(a + i * h, t, s0, k0), w = (i === 0 || i === n) ? 0.5 : 1;
      s += w * (p[0] * p[0] + p[1] * p[1]);
    }
    return s * h;
  }

  function wellEnergy(n, L) { return H2M * Math.pow(n * Math.PI / L, 2); }
  // state sum_n c_n phi_n e^{-i E_n t / hbar} in units of sqrt(2/L); returns [Re, Im]
  function wellPsi(x, t, L, c) {
    var re = 0, im = 0;
    for (var n = 1; n <= c.length; n++) {
      if (!c[n - 1]) continue;
      var a = c[n - 1] * Math.sin(n * Math.PI * x / L), ph = -wellEnergy(n, L) * t / HBAR;
      re += a * Math.cos(ph); im += a * Math.sin(ph);
    }
    return [re, im];
  }

  /* =====================================================================
     46-07-01 Fig. 1: a complex plane wave and its time derivative
     ===================================================================== */

  scenes['se-plane-wave'] = function () {
    var RUN = 12 * FPS, END = RUN + FPS;
    var P = { x: 84, y: 40, w: 456, h: 160 };
    var CX = 170, CY = 350, R = 84, X0 = 1;
    var ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 3, y0: -1.3, y1: 1.3,
        xticks: [{ v: 0, l: '0' }, { v: 1, l: 'λ' }, { v: 2, l: '2λ' }, { v: 3, l: '3λ' }],
        yticks: [{ v: -1, l: '−1' }, { v: 0, l: '0' }, { v: 1, l: '1' }], xlabel: 'x', ylabel: 'ψ' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, svg);
      el('line', { x1: ax.sx(X0), x2: ax.sx(X0), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      ui.im = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
      ui.re = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      ui.dre = el('circle', { r: 5, fill: ACC }, svg);
      ui.dim = el('circle', { r: 5, fill: WARM }, svg);
      txt(svg, P.x + P.w - 150, P.y - 14, 13, 'start', 'Re ψ', { fill: ACC });
      txt(svg, P.x + P.w - 70, P.y - 14, 13, 'start', 'Im ψ', { fill: WARM });
      txt(svg, ax.sx(X0), P.y - 14, 12, 'middle', 'x₀');

      el('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.45 }, svg);
      el('line', { x1: CX - R - 16, x2: CX + R + 16, y1: CY, y2: CY, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.6 }, svg);
      el('line', { x1: CX, x2: CX, y1: CY - R - 16, y2: CY + R + 16, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.6 }, svg);
      txt(svg, CX + R + 22, CY, 12, 'start', 'Re');
      txt(svg, CX, CY - R - 26, 12, 'middle', 'Im');
      ui.pr = el('line', { stroke: ACC, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, svg);
      ui.pi = el('line', { stroke: WARM, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, svg);
      ui.vel = el('line', { stroke: INK, 'stroke-width': 1.6, 'stroke-dasharray': '5 3', 'marker-end': arrowMarker(svg, INK) }, svg);
      ui.psi = el('line', { x1: CX, y1: CY, stroke: INK, 'stroke-width': 2.4, 'marker-end': arrowMarker(svg, INK) }, svg);
      ui.cr = el('circle', { cy: CY, r: 5, fill: ACC }, svg);
      ui.ci = el('circle', { cx: CX, r: 5, fill: WARM }, svg);
      ui.lvel = txt(svg, 0, 0, 13, 'middle', '∂ψ/∂t', halo());

      el('line', { x1: 320, x2: 350, y1: 270, y2: 270, stroke: INK, 'stroke-width': 2.4, 'marker-end': arrowMarker(svg, INK) }, svg);
      txt(svg, 362, 270, 14, 'start', 'ψ(x₀, t)');
      el('line', { x1: 320, x2: 350, y1: 296, y2: 296, stroke: INK, 'stroke-width': 1.6, 'stroke-dasharray': '5 3', 'marker-end': arrowMarker(svg, INK) }, svg);
      txt(svg, 362, 296, 14, 'start', '∂ψ/∂t = −iω ψ');
      ui.r1 = txt(svg, 320, 340, 15, 'start', '');
      ui.r2 = txt(svg, 320, 368, 15, 'start', '', { fill: ACC });
      ui.r3 = txt(svg, 320, 396, 15, 'start', '', { fill: WARM });
    }
    function draw(f) {
      var wt = 2 * TAU * clamp(f / RUN, 0, 1), ax = ui.ax;
      ui.re.setAttribute('d', fnD(function (x) { return Math.cos(TAU * x - wt); }, 0, 3, 150, ax.sx, ax.sy));
      ui.im.setAttribute('d', fnD(function (x) { return Math.sin(TAU * x - wt); }, 0, 3, 150, ax.sx, ax.sy));
      var ph = TAU * X0 - wt, c = Math.cos(ph), s = Math.sin(ph);
      ui.dre.setAttribute('cx', ax.sx(X0)); ui.dre.setAttribute('cy', ax.sy(c).toFixed(1));
      ui.dim.setAttribute('cx', ax.sx(X0)); ui.dim.setAttribute('cy', ax.sy(s).toFixed(1));
      var tx = CX + R * c, ty = CY - R * s;
      ui.psi.setAttribute('x2', (CX + (R - 8) * c).toFixed(1)); ui.psi.setAttribute('y2', (CY - (R - 8) * s).toFixed(1));
      // -i psi: psi turned by a quarter turn clockwise
      var vx = s, vy = -c, VL = 58;
      ui.vel.setAttribute('x1', tx.toFixed(1)); ui.vel.setAttribute('y1', ty.toFixed(1));
      ui.vel.setAttribute('x2', (tx + VL * vx).toFixed(1)); ui.vel.setAttribute('y2', (ty - VL * vy).toFixed(1));
      ui.pr.setAttribute('x1', tx.toFixed(1)); ui.pr.setAttribute('y1', ty.toFixed(1)); ui.pr.setAttribute('x2', tx.toFixed(1)); ui.pr.setAttribute('y2', CY);
      ui.pi.setAttribute('x1', tx.toFixed(1)); ui.pi.setAttribute('y1', ty.toFixed(1)); ui.pi.setAttribute('x2', CX); ui.pi.setAttribute('y2', ty.toFixed(1));
      ui.cr.setAttribute('cx', tx.toFixed(1)); ui.ci.setAttribute('cy', ty.toFixed(1));
      ui.lvel.setAttribute('x', (tx + (VL + 26) * vx).toFixed(1)); ui.lvel.setAttribute('y', (ty - (VL + 20) * vy).toFixed(1));
      ui.r1.textContent = 'ωt = ' + num(wt / Math.PI, 2) + 'π';
      ui.r2.textContent = 'Re ψ = cos(kx₀ − ωt) = ' + num(c, 2);
      ui.r3.textContent = 'Im ψ = sin(kx₀ − ωt) = ' + num(s, 2);
    }
    return { frames: END, poster: Math.round(0.07 * RUN), height: 480, build: build, draw: draw };
  };

  /* =====================================================================
     46-07-01 Fig. 2: E = (hbar k)^2 / 2m, phase and group velocity
     ===================================================================== */

  scenes['se-dispersion'] = function () {
    var SWEEP = 10 * FPS, END = SWEEP + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 320 };
    var K1 = 12, E1 = 6, KA = 1.5, KB = 11.5;
    var ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: K1, y0: 0, y1: E1, xticks: [0, 2, 4, 6, 8, 10, 12], yticks: [0, 1, 2, 3, 4, 5, 6],
        xlabel: 'wavenumber k (nm⁻¹)', ylabel: 'E = ħω (eV)' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('path', { d: fnD(energy, 0, K1, 120, ax.sx, ax.sy), fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, g);
      ui.chord = el('line', { stroke: INK, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, g);
      ui.tan = el('line', { stroke: WARM, 'stroke-width': 2 }, g);
      ui.dot = el('circle', { r: 5.5, fill: ACC, stroke: 'var(--nv-paper)', 'stroke-width': 1.5 }, svg);
      el('line', { x1: P.x + 14, x2: P.x + 44, y1: P.y + 20, y2: P.y + 20, stroke: ACC, 'stroke-width': 2.4 }, svg);
      txt(svg, P.x + 52, P.y + 20, 13, 'start', 'E = ħ²k²/2m', halo());
      el('line', { x1: P.x + 14, x2: P.x + 44, y1: P.y + 42, y2: P.y + 42, stroke: INK, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, svg);
      txt(svg, P.x + 52, P.y + 42, 13, 'start', 'chord from origin: slope ∝ ω/k', halo());
      el('line', { x1: P.x + 14, x2: P.x + 44, y1: P.y + 64, y2: P.y + 64, stroke: WARM, 'stroke-width': 2 }, svg);
      txt(svg, P.x + 52, P.y + 64, 13, 'start', 'tangent: slope ∝ dω/dk', halo());
      ui.r1 = txt(svg, P.x, P.y + P.h + 68, 15, 'start', '');
      ui.r2 = txt(svg, P.x, P.y + P.h + 94, 15, 'start', '');
    }
    function draw(f) {
      var ax = ui.ax, k = KA + (KB - KA) * clamp(f / SWEEP, 0, 1), E = energy(k);
      ui.dot.setAttribute('cx', ax.sx(k).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(E).toFixed(1));
      ui.chord.setAttribute('x1', ax.sx(0)); ui.chord.setAttribute('y1', ax.sy(0));
      ui.chord.setAttribute('x2', ax.sx(K1).toFixed(1)); ui.chord.setAttribute('y2', ax.sy(E / k * K1).toFixed(1));
      ui.tan.setAttribute('x1', ax.sx(k / 2).toFixed(1)); ui.tan.setAttribute('y1', ax.sy(0));
      ui.tan.setAttribute('x2', ax.sx(K1).toFixed(1)); ui.tan.setAttribute('y2', ax.sy(E + 2 * E / k * (K1 - k)).toFixed(1));
      ui.r1.textContent = 'k = ' + num(k, 1) + ' nm⁻¹ · λ = ' + num(TAU / k, 3) + ' nm · E = ' + num(E, 3) + ' eV';
      ui.r2.textContent = 'ω/k = ' + num(vPhase(k), 3) + ' · dω/dk = ' + num(vGroup(k), 3) + ' (×10⁶ m/s)';
    }
    return { frames: END, poster: Math.round(0.55 * SWEEP), height: 470, build: build, draw: draw };
  };

  /* =====================================================================
     46-07-01 Fig. 3: a free Gaussian packet moves at hbar k0 / m and spreads
     ===================================================================== */

  var PK = { s0: 0.5, k0: 10, T: 8 };

  scenes['se-packet'] = function () {
    var RUN = 12 * FPS, END = RUN + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 300 };
    var XA = -3, XB = 15, N = 720;
    var A0 = Math.pow(TAU * PK.s0 * PK.s0, -0.25);
    var ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: XA, x1: XB, y0: -1.2, y1: 1.2, xticks: [-3, 0, 3, 6, 9, 12, 15],
        yticks: [{ v: -1, l: '−1' }, { v: 0, l: '0' }, { v: 1, l: '1' }], xlabel: 'x (nm)', ylabel: 'relative to the peak at t = 0' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, g);
      el('path', { d: fnD(function (x) { var p = packet(x, 0, PK.s0, PK.k0); return (p[0] * p[0] + p[1] * p[1]) / (A0 * A0); }, XA, XB, 360, ax.sx, ax.sy),
        fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.7 }, g);
      ui.den = el('path', { fill: WARM, 'fill-opacity': 0.28, stroke: WARM, 'stroke-width': 2 }, g);
      ui.re = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.5 }, g);
      ui.cen = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4' }, g);
      ui.bar = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.6 }, g);
      ui.lbar = txt(g, 0, ax.sy(-0.84), 13, 'middle', '2σ', halo());
      txt(svg, P.x + P.w - 270, P.y - 14, 13, 'start', 'Re ψ', { fill: ACC });
      txt(svg, P.x + P.w - 205, P.y - 14, 13, 'start', '|ψ|²', { fill: WARM });
      el('line', { x1: P.x + P.w - 150, x2: P.x + P.w - 122, y1: P.y - 14, y2: P.y - 14, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      txt(svg, P.x + P.w - 114, P.y - 14, 13, 'start', '|ψ|² at t = 0');
      ui.r1 = txt(svg, P.x, P.y + P.h + 68, 15, 'start', '');
      ui.r2 = txt(svg, P.x, P.y + P.h + 94, 15, 'start', '');
    }
    function draw(f) {
      var ax = ui.ax, t = PK.T * clamp(f / RUN, 0, 1);
      var re = [], den = [[ax.sx(XA), ax.sy(0)]];
      for (var i = 0; i <= N; i++) {
        var x = XA + (XB - XA) * i / N, p = packet(x, t, PK.s0, PK.k0);
        re.push([ax.sx(x), ax.sy(p[0] / A0)]);
        den.push([ax.sx(x), ax.sy((p[0] * p[0] + p[1] * p[1]) / (A0 * A0))]);
      }
      den.push([ax.sx(XB), ax.sy(0)]);
      ui.re.setAttribute('d', polyD(re)); ui.den.setAttribute('d', polyD(den) + 'Z');
      var xc = vGroup(PK.k0) * t, s = packetWidth(t, PK.s0), y = ax.sy(-0.66);
      ui.cen.setAttribute('x1', ax.sx(xc).toFixed(1)); ui.cen.setAttribute('x2', ax.sx(xc).toFixed(1));
      var xl = ax.sx(xc - s), xr = ax.sx(xc + s);
      ui.bar.setAttribute('d', 'M' + xl.toFixed(1) + ' ' + (y - 6) + 'v12M' + xl.toFixed(1) + ' ' + y + 'H' + xr.toFixed(1) + 'M' + xr.toFixed(1) + ' ' + (y - 6) + 'v12');
      ui.lbar.setAttribute('x', ax.sx(xc).toFixed(1));
      ui.r1.textContent = 't = ' + num(t, 2) + ' fs · ⟨x⟩ = (ħk₀/m)t = ' + num(xc, 2) + ' nm';
      ui.r2.textContent = 'σ = ' + num(s, 3) + ' nm · ∫|ψ|² dx = ' + num(packetNorm(t, PK.s0, PK.k0), 4);
    }
    return { frames: END, poster: Math.round(0.45 * RUN), height: 450, build: build, draw: draw };
  };

  /* =====================================================================
     46-07-01 Fig. 4: stationary states and a superposition in an infinite well
     ===================================================================== */

  var WELL = { L: 1 };

  scenes['se-stationary'] = function () {
    var L = WELL.L, E1 = wellEnergy(1, L), E2 = wellEnergy(2, L);
    var T1 = TAU * HBAR / E1, TB = TAU * HBAR / (E2 - E1), R2 = Math.SQRT1_2;
    var STAGES = [
      { name: 'n = 1', c: [1, 0], dur: T1, frames: 5 * FPS },
      { name: 'n = 2', c: [0, 1], dur: T1 / 2, frames: 5 * FPS },
      { name: '(φ₁ + φ₂)/√2', c: [R2, R2], dur: 2 * TB, frames: 8 * FPS }
    ];
    var END = STAGES[0].frames + STAGES[1].frames + STAGES[2].frames;
    var PA = { x: 84, y: 40, w: 456, h: 190 }, PB = { x: 84, y: 262, w: 456, h: 150 };
    var ui = {};
    function build(svg) {
      var xt = [{ v: 0, l: '0' }, { v: L / 2, l: 'L/2' }, { v: L, l: 'L' }];
      var a = axes(svg, PA, { x0: 0, x1: L, y0: -1.5, y1: 1.5, xticks: [], yticks: [{ v: -1, l: '−1' }, { v: 0, l: '0' }, { v: 1, l: '1' }], ylabel: 'ψ / √(2/L)' });
      var b = axes(svg, PB, { x0: 0, x1: L, y0: 0, y1: 1.8, xticks: xt, yticks: [0, 1], xlabel: 'x', ylabel: '|ψ|² / (2/L)' });
      ui.a = a; ui.b = b;
      el('line', { x1: PA.x, x2: PA.x + PA.w, y1: a.sy(0), y2: a.sy(0), stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, svg);
      ui.im = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
      ui.re = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      ui.den = el('path', { fill: INK, 'fill-opacity': 0.14, stroke: INK, 'stroke-width': 2 }, svg);
      ui.mean = el('line', { y1: PB.y, y2: PB.y + PB.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4' }, svg);
      txt(svg, PA.x + PA.w - 150, PA.y - 14, 13, 'start', 'Re ψ', { fill: ACC });
      txt(svg, PA.x + PA.w - 70, PA.y - 14, 13, 'start', 'Im ψ', { fill: WARM });
      ui.name = txt(svg, PA.x, PA.y - 14, 14, 'start', '');
      ui.r1 = txt(svg, PB.x, PB.y + PB.h + 66, 15, 'start', '');
      ui.r2 = txt(svg, PB.x, PB.y + PB.h + 92, 15, 'start', '');
    }
    function at(f) {
      var f0 = 0;
      for (var i = 0; i < STAGES.length; i++) {
        var s = STAGES[i];
        if (f < f0 + s.frames || i === STAGES.length - 1) return { s: s, t: s.dur * seg(f, f0, f0 + s.frames - 1) };
        f0 += s.frames;
      }
    }
    function draw(f) {
      var st = at(f), s = st.s, t = st.t, a = ui.a, b = ui.b, n = 160;
      var re = [], im = [], den = [[b.sx(0), b.sy(0)]], mx = 0, nm = 0;
      for (var i = 0; i <= n; i++) {
        var x = L * i / n, p = wellPsi(x, t, L, s.c), d = p[0] * p[0] + p[1] * p[1];
        re.push([a.sx(x), a.sy(p[0])]); im.push([a.sx(x), a.sy(p[1])]); den.push([b.sx(x), b.sy(d)]);
        var w = (i === 0 || i === n) ? 0.5 : 1; mx += w * x * d; nm += w * d;
      }
      den.push([b.sx(L), b.sy(0)]);
      ui.re.setAttribute('d', polyD(re)); ui.im.setAttribute('d', polyD(im)); ui.den.setAttribute('d', polyD(den) + 'Z');
      var mean = mx / nm;
      ui.mean.setAttribute('x1', b.sx(mean).toFixed(1)); ui.mean.setAttribute('x2', b.sx(mean).toFixed(1));
      ui.name.textContent = 'ψ: ' + s.name;
      ui.r1.textContent = 't = ' + num(t, 2) + ' fs · ⟨x⟩ = ' + num(mean / L, 3) + ' L';
      ui.r2.textContent = 'E₁ = ' + num(E1, 3) + ' eV · E₂ = ' + num(E2, 3) + ' eV · h/(E₂ − E₁) = ' + num(TB, 2) + ' fs';
    }
    return { frames: END, poster: STAGES[0].frames + STAGES[1].frames + Math.round(0.3 * STAGES[2].frames), height: 530, build: build, draw: draw };
  };

  NV.schrodinger = { HBAR: HBAR, H2M: H2M, HM: HM, energy: energy, vGroup: vGroup, vPhase: vPhase,
    packet: packet, packetWidth: packetWidth, packetNorm: packetNorm, wellEnergy: wellEnergy, wellPsi: wellPsi, PK: PK };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
