/*
 * NotesViz Bohr-model scenes (Chemistry 31-10: atomic structure).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Constants: CODATA 2022 (h, c, e exact; m_e, eps0, mass ratios adjusted).
 * Model (SI):
 *   r_n = n^2 a0 / Z,  v_n = Z alpha c / n,  E_n = -h c R Z^2 / n^2
 *   R_M = R_inf / (1 + m_e / M)            reduced-mass Rydberg constant
 *   1 / lambda = R_M Z^2 (1/n1^2 - 1/n2^2)
 *   classical spiral from r = a0:  r(t) = a0 (1 - t/tau)^(1/3),  tau = a0^3 / (4 r_e^2 c)
 * Balmer 1885: lambda = h m^2 / (m^2 - 4), h = 3645.6 x 10^-7 mm, with Angstrom's four wavelengths.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, seg = U.seg, smooth = U.smooth;
  var arrowMarker = U.arrowMarker, axes = U.axes, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', PAPER = 'var(--nv-paper)';
  var DARK = '#0c0c14', PALE = '#c9c9d6';

  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }
  function sci(v, d) {
    var p = Math.floor(Math.log10(Math.abs(v))), m = v / Math.pow(10, p);
    var sup = String(p).replace('-', '⁻').replace(/\d/g, function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; });
    return num(m, d) + ' × 10' + sup;
  }

  /* ---------- constants and formulas ---------- */

  var C = (function () {
    var h = 6.62607015e-34, c = 299792458, e = 1.602176634e-19;
    var me = 9.1093837139e-31, eps0 = 8.8541878188e-12, hbar = h / (2 * Math.PI);
    var k = 1 / (4 * Math.PI * eps0);
    var a0 = hbar * hbar / (me * k * e * e), alpha = k * e * e / (hbar * c);
    var Rinf = me * Math.pow(e, 4) / (8 * eps0 * eps0 * h * h * h * c);
    var re = k * e * e / (me * c * c);
    return { h: h, c: c, e: e, me: me, eps0: eps0, hbar: hbar, a0: a0, alpha: alpha, Rinf: Rinf, re: re,
      mp: 1836.152673426, md: 3670.482967655, ma: 7294.29954171,
      tau: a0 * a0 * a0 / (4 * re * re * c),          // s, classical fall from a0
      T1: 2 * Math.PI * a0 / (alpha * c) };            // s, period of the first orbit
  })();
  C.RH = C.Rinf / (1 + 1 / C.mp); C.RD = C.Rinf / (1 + 1 / C.md); C.RHe = C.Rinf / (1 + 1 / C.ma);
  C.EH = C.h * C.c * C.RH / C.e;                        // eV

  function lambdaNm(R, n1, n2, Z) { Z = Z || 1; return 1e9 / (R * Z * Z * (1 / (n1 * n1) - 1 / (n2 * n2))); }
  function levelEV(n) { return -C.EH / (n * n); }
  function orbit(n) {
    return { r: n * n * C.a0, v: C.alpha * C.c / n, T: C.T1 * n * n * n, E: -C.h * C.c * C.Rinf / C.e / (n * n) };
  }
  // frequency of the light for n -> n-1 over the orbital frequency before and after
  function correspondence(n) {
    var ft = C.c * C.RH * (1 / ((n - 1) * (n - 1)) - 1 / (n * n));
    var fa = 2 * C.c * C.RH / (n * n * n), fb = 2 * C.c * C.RH / Math.pow(n - 1, 3);
    return { light: ft, before: fa, after: fb };
  }
  var BALMER = { h: 3645.6, rows: [
    { m: 3, name: 'Hα', coef: '9/5', calc: '6562.08', obs: '6562.10' },
    { m: 4, name: 'Hβ', coef: '4/3', calc: '4860.8', obs: '4860.74' },
    { m: 5, name: 'Hγ', coef: '25/21', calc: '4340', obs: '4340.1' },
    { m: 6, name: 'Hδ', coef: '9/8', calc: '4101.3', obs: '4101.2' }] };
  function balmer(m) { return BALMER.h * m * m / (m * m - 4); }

  // approximate colour of a wavelength in nm, for lines on a dark strip
  function wlColor(w) {
    if (w < 380 || w > 780) return PALE;
    var r = 0, g = 0, b = 0;
    if (w < 440) { r = (440 - w) / 60; b = 1; }
    else if (w < 490) { g = (w - 440) / 50; b = 1; }
    else if (w < 510) { g = 1; b = (510 - w) / 20; }
    else if (w < 580) { r = (w - 510) / 70; g = 1; }
    else if (w < 645) { r = 1; g = (645 - w) / 65; }
    else { r = 1; }
    var s = w < 420 ? 0.55 + 0.45 * (w - 380) / 40 : w > 700 ? 0.55 + 0.45 * (780 - w) / 80 : 1;
    function ch(v) { return Math.round(255 * Math.pow(v * s, 0.8)); }
    return 'rgb(' + ch(r) + ',' + ch(g) + ',' + ch(b) + ')';
  }

  NV.bohr = { C: C, lambdaNm: lambdaNm, levelEV: levelEV, orbit: orbit, correspondence: correspondence,
    BALMER: BALMER, balmer: balmer, wlColor: wlColor };

  function show(node, on) { node.style.visibility = on ? 'visible' : 'hidden'; }
  function circlePath(cx, cy, r, a0, a1) {              // arc from a0 to a1 (radians, screen sense)
    var d = '', n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.12));
    for (var i = 0; i <= n; i++) {
      var a = a0 + (a1 - a0) * i / n;
      d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1);
    }
    return d;
  }
  function wavePath(x, y, ang, len, amp, wl) {          // a short wave train starting at (x, y) along ang
    var d = '', n = Math.ceil(len / 1.5), cx = Math.cos(ang), sy = Math.sin(ang);
    for (var i = 0; i <= n; i++) {
      var s = len * i / n, env = Math.sin(Math.PI * i / n), q = amp * env * Math.sin(2 * Math.PI * s / wl);
      d += (i ? 'L' : 'M') + (x + s * cx - q * sy).toFixed(1) + ' ' + (y + s * sy + q * cx).toFixed(1);
    }
    return d;
  }

  /* =====================================================================
     31-10-03 Fig. 1: Balmer's formula against Angstrom's four lines
     ===================================================================== */

  scenes['bohr-balmer'] = function () {
    var X0 = 3500, X1 = 6800, PX = 40, PW = 520, YS = 70, HS = 78;
    var STEP = 34, FAST = 7, MMAX = 22;
    var T5 = 4 * STEP, T6 = T5 + STEP + 10, TL = T6 + (MMAX - 7) * FAST, END = TL + 3 * FPS;
    var ui = {};
    function sx(a) { return PX + PW * (a - X0) / (X1 - X0); }
    function build(svg) {
      el('rect', { x: PX, y: YS, width: PW, height: HS, fill: DARK }, svg);
      [4000, 4500, 5000, 5500, 6000, 6500].forEach(function (t) {
        el('line', { x1: sx(t), x2: sx(t), y1: YS + HS, y2: YS + HS + 5, stroke: INK, 'stroke-width': 1.1 }, svg);
        txt(svg, sx(t), YS + HS + 17, 12, 'middle', String(t));
      });
      txt(svg, PX + PW / 2, YS + HS + 38, 13, 'middle', 'wavelength (10⁻⁷ mm)');
      ui.lines = []; ui.tags = [];
      for (var m = 3; m <= MMAX; m++) {
        var a = balmer(m);
        ui.lines.push(el('line', { x1: sx(a).toFixed(1), x2: sx(a).toFixed(1), y1: YS + 3, y2: YS + HS - 3,
          stroke: wlColor(a / 10), 'stroke-width': m < 8 ? 2.4 : 1.4 }, svg));
      }
      BALMER.rows.forEach(function (r) { ui.tags.push(txt(svg, sx(balmer(r.m)), YS - 14, 13, 'middle', r.name)); });
      ui.lim = el('line', { x1: sx(BALMER.h), x2: sx(BALMER.h), y1: YS - 24, y2: YS + HS + 6, stroke: ACC, 'stroke-width': 1.6, 'stroke-dasharray': '5 3' }, svg);
      ui.limTag = txt(svg, PX, YS - 34, 13, 'start', 'limit  h = 3645.6', { fill: ACC });
      [[60, 'line'], [122, 'm'], [170, 'm²/(m² − 4)'], [290, '× h']].forEach(function (c) { txt(svg, c[0], 232, 13, 'start', c[1], { 'fill-opacity': 0.8 }); });
      txt(svg, 420, 232, 13, 'start', 'Ångström', { 'fill-opacity': 0.8 });
      el('line', { x1: 56, x2: 520, y1: 246, y2: 246, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5 }, svg);
      ui.rows = BALMER.rows.map(function (r, i) {
        var g = el('g', null, svg), y = 266 + i * 28;
        txt(g, 60, y, 14, 'start', r.name);
        txt(g, 122, y, 14, 'start', String(r.m));
        txt(g, 170, y, 14, 'start', r.coef);
        txt(g, 290, y, 14, 'start', r.calc);
        txt(g, 420, y, 14, 'start', r.obs);
        return g;
      });
      ui.row5 = el('g', null, svg);
      txt(ui.row5, 60, 266 + 4 * 28, 14, 'start', 'fifth', { fill: ACC });
      txt(ui.row5, 122, 266 + 4 * 28, 14, 'start', '7', { fill: ACC });
      txt(ui.row5, 170, 266 + 4 * 28, 14, 'start', '49/45', { fill: ACC });
      txt(ui.row5, 290, 266 + 4 * 28, 14, 'start', '3969.65', { fill: ACC });
      txt(ui.row5, 420, 266 + 4 * 28, 14, 'start', 'predicted', { fill: ACC });
      ui.read = txt(svg, W / 2, 410, 15, 'middle', '');
    }
    function draw(f) {
      var shown = f < T5 ? Math.floor(f / STEP) + 1 : f < T6 ? 5 : Math.min(MMAX - 2, 5 + Math.floor((f - T6) / FAST) + 1);
      ui.lines.forEach(function (l, i) { show(l, i < shown); });
      ui.tags.forEach(function (t, i) { show(t, i < shown); });
      ui.rows.forEach(function (g, i) { show(g, i < shown); });
      show(ui.row5, shown >= 5);
      var lim = f >= TL; show(ui.lim, lim); show(ui.limTag, lim);
      var m = shown + 2;
      ui.read.textContent = lim ? 'm → ∞: the lines crowd toward h = 3645.6 and stop there'
        : 'm = ' + m + '  ·  ' + num(balmer(m), 2) + ' × 10⁻⁷ mm';
    }
    return { frames: END, poster: END - 1, height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     31-10-03 Fig. 2: the classical electron spirals into the nucleus
     ===================================================================== */

  scenes['bohr-collapse'] = function () {
    var CX = 165, CY = 205, SC = 125, RUN = 12 * FPS, END = RUN + 3 * FPS, TURNS = 12, SUB = 6;
    var TAU = C.tau * 1e12;                                  // ps
    var P = { x: 392, y: 80, w: 180, h: 250 };
    var pts = [], ui = {};
    function rOf(u) { return Math.pow(1 - u, 1 / 3); }
    function phiOf(u) { return -Math.PI / 2 + 2 * Math.PI * TURNS * (1 - Math.sqrt(1 - u)); }
    for (var i = 0; i <= RUN * SUB; i++) {
      var u = i / (RUN * SUB), r = rOf(u) * SC, a = phiOf(u);
      pts.push((CX + r * Math.cos(a)).toFixed(1) + ' ' + (CY + r * Math.sin(a)).toFixed(1));
    }
    function build(svg) {
      el('circle', { cx: CX, cy: CY, r: SC, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }, svg);
      txt(svg, CX, CY - SC - 14, 13, 'middle', 'r = a₀ at the start', { 'fill-opacity': 0.8 });
      ui.path = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.4, 'stroke-opacity': 0.75 }, svg);
      el('circle', { cx: CX, cy: CY, r: 5, fill: WARM }, svg);
      ui.e = el('circle', { r: 5, fill: ACC }, svg);
      var ax = axes(svg, P, { x0: 0, x1: 16, y0: 0, y1: 1.05, xticks: [0, 4, 8, 12, 16], yticks: [0, 0.5, 1], xlabel: 'time (ps)', ylabel: 'r / a₀' });
      ui.ax = ax;
      var d = '';
      for (var j = 0; j <= 200; j++) { var uu = j / 200; d += (j ? 'L' : 'M') + ax.sx(uu * TAU).toFixed(1) + ' ' + ax.sy(rOf(uu)).toFixed(1); }
      el('path', { d: d, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.35 }, svg);
      ui.curve = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2 }, svg);
      ui.dot = el('circle', { r: 4.5, fill: ACC }, svg);
      ui.end = txt(svg, ax.sx(TAU) - 4, ax.sy(0) - 14, 13, 'end', num(TAU, 1) + ' ps', halo({ fill: WARM }));
      ui.read = txt(svg, W / 2, 404, 15, 'middle', '');
    }
    function draw(f) {
      var u = clamp(f / RUN, 0, 1), n = Math.round(u * RUN * SUB), r = rOf(u), a = phiOf(u), ax = ui.ax;
      ui.path.setAttribute('d', 'M' + pts.slice(0, n + 1).join('L'));
      ui.e.setAttribute('cx', (CX + r * SC * Math.cos(a)).toFixed(1));
      ui.e.setAttribute('cy', (CY + r * SC * Math.sin(a)).toFixed(1));
      var d = '', m = Math.max(1, Math.round(u * 200));
      for (var j = 0; j <= m; j++) { var uu = u * j / m; d += (j ? 'L' : 'M') + ax.sx(uu * TAU).toFixed(1) + ' ' + ax.sy(rOf(uu)).toFixed(1); }
      ui.curve.setAttribute('d', d);
      ui.dot.setAttribute('cx', ax.sx(u * TAU).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(r).toFixed(1));
      show(ui.end, u >= 1);
      ui.read.textContent = u >= 1 ? 'the electron reaches the nucleus after ' + num(TAU, 1) + ' ps'
        : 't = ' + num(u * TAU, 1) + ' ps  ·  r = ' + num(r, 2) + ' a₀  ·  orbital frequency ' + sci(Math.pow(r, -1.5) / C.T1, 1) + ' Hz';
    }
    return { frames: END, poster: Math.round(RUN * 0.62), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     31-10-03 Fig. 3: the allowed orbits, one at a time, on one time scale
     ===================================================================== */

  scenes['bohr-orbits'] = function () {
    var CX = 185, CY = 228, A0 = 10.5, FS_PER_FRAME = 0.0125;
    var LEN = [60, 110, 110, 110], GAP = 14, starts = [], f0 = 0;
    LEN.forEach(function (l) { starts.push(f0); f0 += l + GAP; });
    var END = f0 + FPS, ui = {};
    function build(svg) {
      ui.rings = [1, 2, 3, 4].map(function (n) {
        return el('circle', { cx: CX, cy: CY, r: n * n * A0, fill: 'none', stroke: INK, 'stroke-width': 1.1, 'stroke-opacity': 0.45 }, svg);
      });
      [1, 2, 3, 4].forEach(function (n) {
        txt(svg, CX + n * n * A0 * 0.7071 + 5, CY + n * n * A0 * 0.7071 + 5, 12, 'start', 'n = ' + n, halo({ 'fill-opacity': 0.85 }));
      });
      ui.arc = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
      el('circle', { cx: CX, cy: CY, r: 4.5, fill: WARM }, svg);
      ui.e = el('circle', { r: 5, fill: ACC }, svg);
      ui.t = [0, 1, 2, 3, 4].map(function (i) { return txt(svg, 392, 150 + i * 30, i ? 14 : 16, 'start', ''); });
      ui.read = txt(svg, W / 2, 444, 15, 'middle', '');
    }
    function draw(f) {
      var k = 0, i;
      for (i = 0; i < 4; i++) if (f >= starts[i]) k = i;
      var n = k + 1, o = orbit(n), t = Math.min(f - starts[k], LEN[k]) * FS_PER_FRAME;       // fs
      var ang = 2 * Math.PI * t / (o.T * 1e15), r = n * n * A0, a = -Math.PI / 2 + ang;
      ui.rings.forEach(function (c, j) { c.style.strokeOpacity = j === k ? 0.9 : 0.35; });
      ui.arc.setAttribute('d', circlePath(CX, CY, r, -Math.PI / 2, -Math.PI / 2 + Math.min(ang, 2 * Math.PI)));
      ui.e.setAttribute('cx', (CX + r * Math.cos(a)).toFixed(1)); ui.e.setAttribute('cy', (CY + r * Math.sin(a)).toFixed(1));
      ui.t[0].textContent = 'n = ' + n;
      ui.t[1].textContent = 'r = ' + (n === 1 ? '' : n * n + ' ') + 'a₀ = ' + num(o.r * 1e12, 1) + ' pm';
      ui.t[2].textContent = 'v = αc' + (n === 1 ? '' : '/' + n) + ' = ' + num(o.v / 1e3, 0) + ' km/s';
      ui.t[3].textContent = 'T = ' + num(o.T * 1e15, 3) + ' fs';
      ui.t[4].textContent = 'E = ' + num(o.E, 3) + ' eV';
      ui.read.textContent = num(t, 2) + ' fs on this orbit  ·  ' + num(ang / (2 * Math.PI), 2) + ' turns';
    }
    return { frames: END, poster: starts[1] + 80, height: 480, build: build, draw: draw };
  };

  /* =====================================================================
     31-10-03 Fig. 4: jumps to n = 2 and the visible lines they give
     ===================================================================== */

  scenes['bohr-transitions'] = function () {
    var CX = 172, CY = 200, A0 = 4.6;
    var LX0 = 404, LX1 = 540, LY0 = 50, LYS = 300 / C.EH;              // level diagram, px per eV
    var SX0 = 380, SX1 = 700, PX = 40, PW = 520, YS = 428, HS = 52;
    var JUMPS = [{ a: 3, b: 2, ang: 2.5 }, { a: 4, b: 2, ang: 3.6 }, { a: 5, b: 2, ang: 1.9 }, { a: 6, b: 2, ang: 4.3 }, { a: 2, b: 1, ang: 3.0 }];
    var NAMES = ['Hα', 'Hβ', 'Hγ', 'Hδ', 'Lyman α'];
    var T_ORB = 34, T_JUMP = 8, T_FLY = 32, T_HOLD = 12, STEP = T_ORB + T_JUMP + T_FLY + T_HOLD;
    var END = JUMPS.length * STEP + 2 * FPS, ui = {};
    JUMPS.forEach(function (j) { j.lam = lambdaNm(C.RH, j.b, j.a); j.eV = levelEV(j.a) - levelEV(j.b); j.col = wlColor(j.lam); });
    function sx(w) { return PX + PW * (w - SX0) / (SX1 - SX0); }
    function ly(n) { return LY0 - levelEV(n) * LYS; }
    function build(svg) {
      for (var n = 1; n <= 6; n++) el('circle', { cx: CX, cy: CY, r: n * n * A0, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.4 }, svg);
      [2, 3, 4, 5, 6].forEach(function (m) { txt(svg, CX + m * m * A0 * 0.7071 + 3, CY - m * m * A0 * 0.7071 - 3, 11, 'start', String(m), halo({ 'fill-opacity': 0.8 })); });
      ui.photon = el('path', { fill: 'none', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg);
      el('circle', { cx: CX, cy: CY, r: 3, fill: WARM }, svg);
      ui.e = el('circle', { r: 4.5, fill: ACC }, svg);
      // level diagram, linear in energy
      el('line', { x1: LX0, x2: LX1, y1: LY0, y2: LY0, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 3' }, svg);
      txt(svg, LX1 + 8, LY0, 12, 'start', 'n = ∞'); txt(svg, LX0 - 8, LY0, 12, 'end', '0 eV');
      for (var k = 1; k <= 6; k++) {
        el('line', { x1: LX0, x2: LX1, y1: ly(k), y2: ly(k), stroke: INK, 'stroke-width': k === 1 ? 1.8 : 1.2 }, svg);
        if (k <= 3) { txt(svg, LX1 + 8, ly(k), 12, 'start', 'n = ' + k); txt(svg, LX0 - 8, ly(k), 12, 'end', num(levelEV(k), 2)); }
      }
      ui.arrows = JUMPS.map(function (j, i) {
        return el('line', { x1: LX0 + 18 + i * 25, x2: LX0 + 18 + i * 25, y1: ly(j.a), y2: ly(j.b) - 2, stroke: j.lam < 380 ? INK : j.col,
          'stroke-width': 2.2, 'marker-end': arrowMarker(svg, j.lam < 380 ? INK : j.col) }, svg);
      });
      // visible strip
      el('rect', { x: PX, y: YS, width: PW, height: HS, fill: DARK }, svg);
      [400, 450, 500, 550, 600, 650, 700].forEach(function (t) {
        el('line', { x1: sx(t), x2: sx(t), y1: YS + HS, y2: YS + HS + 5, stroke: INK, 'stroke-width': 1.1 }, svg);
        txt(svg, sx(t), YS + HS + 17, 12, 'middle', String(t));
      });
      txt(svg, PX + PW / 2, YS + HS + 36, 12, 'middle', 'wavelength (nm)', { 'fill-opacity': 0.8 });
      ui.lines = []; ui.tags = [];
      JUMPS.forEach(function (j, i) {
        if (j.lam < SX0) { ui.lines.push(null); ui.tags.push(txt(svg, PX, YS - 34, 12, 'start', '← Lyman α at 121.57 nm, ultraviolet, off this strip')); return; }
        ui.lines.push(el('line', { x1: sx(j.lam).toFixed(1), x2: sx(j.lam).toFixed(1), y1: YS + 3, y2: YS + HS - 3, stroke: j.col, 'stroke-width': 2.6 }, svg));
        ui.tags.push(txt(svg, sx(j.lam), YS - 12, 12, 'middle', NAMES[i]));
      });
      ui.read = txt(svg, W / 2, 546, 15, 'middle', '');
    }
    function draw(f) {
      var k = Math.min(JUMPS.length - 1, Math.floor(f / STEP)), g = f - k * STEP, j = JUMPS[k];
      var over = f >= JUMPS.length * STEP;
      if (over) g = STEP;
      var ra = j.a * j.a * A0, rb = j.b * j.b * A0, r, ang;
      if (g < T_ORB) { r = ra; ang = j.ang - (T_ORB - g) * 0.11 * 9 / (j.a * j.a); }
      else if (g < T_ORB + T_JUMP) { r = ra + (rb - ra) * smooth((g - T_ORB) / T_JUMP); ang = j.ang; }
      else { r = rb; ang = j.ang + (g - T_ORB - T_JUMP) * 0.11 * 9 / (j.b * j.b); }
      ui.e.setAttribute('cx', (CX + r * Math.cos(ang)).toFixed(1)); ui.e.setAttribute('cy', (CY + r * Math.sin(ang)).toFixed(1));
      var fly = g - T_ORB - T_JUMP * 0.5, flying = fly > 0 && fly < T_FLY;
      show(ui.photon, flying);
      if (flying) {
        var s0 = (ra + rb) / 2 + fly * 4.2, wl = clamp(j.lam / 40, 4, 16);
        ui.photon.setAttribute('d', wavePath(CX + s0 * Math.cos(j.ang), CY + s0 * Math.sin(j.ang), j.ang, 44, 5, wl));
        ui.photon.style.stroke = j.lam < 380 ? INK : j.col;
        ui.photon.style.strokeOpacity = 1 - 0.7 * fly / T_FLY;
      }
      for (var i = 0; i < JUMPS.length; i++) {
        var done = i < k || (i === k && g >= T_ORB + T_JUMP);
        show(ui.arrows[i], done); show(ui.tags[i], done);
        if (ui.lines[i]) show(ui.lines[i], done);
      }
      var label = NAMES[k] + '  ·  n = ' + j.a + ' → ' + j.b + '  ·  ' + num(j.eV, 3) + ' eV  ·  ' + num(j.lam, 2) + ' nm';
      ui.read.textContent = g < T_ORB ? 'electron on the orbit n = ' + j.a : label;
    }
    return { frames: END, poster: END - 1, height: 574, build: build, draw: draw };
  };

  /* =====================================================================
     31-10-03 Fig. 5: every series on one wavelength axis
     ===================================================================== */

  scenes['bohr-series'] = function () {
    var SER = [{ n: 1, name: 'Lyman', x: 110, top: 6 }, { n: 2, name: 'Balmer', x: 232, top: 7 },
               { n: 3, name: 'Paschen', x: 356, top: 7 }, { n: 4, name: 'Brackett', x: 456, top: 7 }];
    var DX = 20, YB = 362, YT = 62, NMAX = 7;
    var L0 = 80, L1 = 5000, PX = 46, PW = 508, YS = 446, HS = 50;
    var STEP = 13, list = [], ui = {};
    SER.forEach(function (s, si) {
      for (var m = s.n + 1; m <= s.top; m++) list.push({ s: si, a: m, b: s.n, lam: lambdaNm(C.RH, s.n, m), eV: levelEV(m) - levelEV(s.n) });
    });
    var T_LINES = list.length * STEP, END = T_LINES + 4 * FPS;
    function yl(n) { return YB - (YB - YT) * (1 - 1 / n); }
    function sx(w) { return PX + PW * Math.log(w / L0) / Math.log(L1 / L0); }
    function build(svg) {
      el('line', { x1: 70, x2: 530, y1: YT, y2: YT, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 3' }, svg);
      txt(svg, 62, YT, 12, 'end', 'n = ∞'); txt(svg, 538, YT, 12, 'start', '0');
      for (var n = 1; n <= NMAX; n++) {
        el('line', { x1: 70, x2: 530, y1: yl(n), y2: yl(n), stroke: INK, 'stroke-width': n === 1 ? 1.8 : 1.1, 'stroke-opacity': n > 5 ? 0.6 : 1 }, svg);
        if (n <= 5) { txt(svg, 62, yl(n), 12, 'end', 'n = ' + n); txt(svg, 538, yl(n), 12, 'start', num(levelEV(n), 2)); }
      }
      txt(svg, 538, YB + 20, 12, 'start', 'eV', { 'fill-opacity': 0.8 });
      SER.forEach(function (s) {
        var cnt = s.top - s.n;
        txt(svg, s.x + DX * (cnt - 1) / 2, yl(s.n) + 15, 13, 'middle', s.name, halo());
      });
      var defs = svg.querySelector('defs') || el('defs', null, svg);
      var gid = 'nvbohrvis' + Math.round(Math.random() * 1e9), gr = el('linearGradient', { id: gid, x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
      for (var q = 0; q <= 12; q++) {
        var w = 380 * Math.pow(750 / 380, q / 12);
        el('stop', { offset: (q / 12).toFixed(3), 'stop-color': wlColor(w) }, gr);
      }
      el('rect', { x: PX, y: YS, width: PW, height: HS, fill: DARK }, svg);
      el('rect', { x: sx(380), y: YS - 9, width: sx(750) - sx(380), height: 5, fill: 'url(#' + gid + ')' }, svg);
      txt(svg, (sx(380) + sx(750)) / 2, YS - 20, 11, 'middle', 'visible', { 'fill-opacity': 0.8 });
      [100, 200, 500, 1000, 2000, 5000].forEach(function (t) {
        el('line', { x1: sx(t), x2: sx(t), y1: YS + HS, y2: YS + HS + 5, stroke: INK, 'stroke-width': 1.1 }, svg);
        txt(svg, sx(t), YS + HS + 17, 12, 'middle', String(t));
      });
      txt(svg, PX + PW / 2, YS + HS + 38, 13, 'middle', 'wavelength (nm), logarithmic');
      ui.arrows = []; ui.lines = [];
      list.forEach(function (t) {
        var s = SER[t.s], x = s.x + (t.a - s.n - 1) * DX, col = t.lam >= 380 && t.lam <= 780 ? wlColor(t.lam) : INK;
        ui.arrows.push(el('line', { x1: x, x2: x, y1: yl(t.a), y2: yl(t.b) - 2, stroke: col, 'stroke-width': 1.9, 'marker-end': arrowMarker(svg, col) }, svg));
        ui.lines.push(el('line', { x1: sx(t.lam).toFixed(1), x2: sx(t.lam).toFixed(1), y1: YS + 3, y2: YS + HS - 3, stroke: wlColor(t.lam), 'stroke-width': 2 }, svg));
      });
      ui.lims = SER.map(function (s) {
        var g = el('g', null, svg), w = 1e9 * s.n * s.n / C.RH;
        el('line', { x1: sx(w), x2: sx(w), y1: YS, y2: YS + HS, stroke: '#8a8a99', 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, g);
        txt(g, (sx(w) + sx(lambdaNm(C.RH, s.n, s.n + 1))) / 2, YS - 34, 12, 'middle', s.name);
        return g;
      });
      ui.read = txt(svg, W / 2, 566, 15, 'middle', '');
    }
    function draw(f) {
      var k = Math.min(list.length - 1, Math.floor(f / STEP)), t = list[k], done = f >= T_LINES;
      ui.arrows.forEach(function (a, i) { show(a, i <= k); a.style.strokeOpacity = done || i === k ? 1 : 0.45; });
      ui.lines.forEach(function (l, i) { show(l, i <= k); });
      ui.lims.forEach(function (g, i) { show(g, done || t.s > i); });
      ui.read.textContent = done ? 'dashed: series limits  n²/R  =  91.18, 364.71, 820.59, 1458.82 nm'
        : SER[t.s].name + '  ·  n = ' + t.a + ' → ' + t.b + '  ·  ' + num(t.eV, 3) + ' eV  ·  ' + num(t.lam, t.lam < 1000 ? 2 : 1) + ' nm';
    }
    return { frames: END, poster: END - 1, height: 594, build: build, draw: draw };
  };

  /* =====================================================================
     31-10-03 Fig. 6: reduced mass. H, D and He+ on one axis, then zoomed on H-alpha
     ===================================================================== */

  scenes['bohr-isotope'] = function () {
    var PX = 80, PW = 480, ROWS = [{ name: 'H', y: 70 }, { name: 'D', y: 150 }, { name: 'He⁺', y: 230 }], HS = 56;
    var T_WIDE = 3 * FPS, T_ZOOM = T_WIDE + 6 * FPS, END = T_ZOOM + 4 * FPS;
    var W0 = 320, W1 = 0.56, C0 = 540, C1 = 656.34;
    var data = [[], [], []], n, ui = {};
    for (n = 3; n <= 12; n++) { data[0].push(lambdaNm(C.RH, 2, n)); data[1].push(lambdaNm(C.RD, 2, n)); }
    for (n = 5; n <= 24; n++) data[2].push(lambdaNm(C.RHe, 4, n, 2));
    var HA = data[0][0], DA = data[1][0], HEA = data[2][1];
    function build(svg) {
      var clip = clipFor(svg, { x: PX, y: 0, w: PW, h: 400 });
      ui.g = el('g', { 'clip-path': clip }, svg);
      ui.lines = ROWS.map(function (r, i) {
        el('rect', { x: PX, y: r.y, width: PW, height: HS, fill: DARK }, svg);
        txt(svg, PX - 12, r.y + HS / 2, 15, 'end', r.name);
        return data[i].map(function (w) { return { w: w, node: el('line', { y1: r.y + 3, y2: r.y + HS - 3, stroke: wlColor(w), 'stroke-width': 2.2 }, null) }; });
      });
      svg.appendChild(ui.g);
      ui.lines.forEach(function (row) { row.forEach(function (l) { ui.g.appendChild(l.node); }); });
      ui.note = txt(svg, PX, 30, 12, 'start', '', { 'fill-opacity': 0.85 });
      ui.left = txt(svg, PX, 306, 13, 'start', ''); ui.right = txt(svg, PX + PW, 306, 13, 'end', '');
      el('line', { x1: PX, x2: PX + PW, y1: 292, y2: 292, stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.mid = txt(svg, PX + PW / 2, 306, 13, 'middle', 'wavelength in vacuum (nm)', { 'fill-opacity': 0.8 });
      ui.tags = [txt(svg, 0, ROWS[0].y - 12, 13, 'middle', num(HA, 3)), txt(svg, 0, ROWS[1].y - 12, 13, 'middle', num(DA, 3)), txt(svg, 0, ROWS[2].y - 12, 13, 'middle', num(HEA, 3))];
      ui.read = txt(svg, W / 2, 352, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 380, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var s = smooth(seg(f, T_WIDE, T_ZOOM)), w = W0 * Math.pow(W1 / W0, s);
      var c = C0 + (C1 - C0) * (1 - w / W0) / (1 - W1 / W0), x0 = c - w / 2, x1 = c + w / 2;
      function sx(v) { return PX + PW * (v - x0) / (x1 - x0); }
      ui.lines.forEach(function (row) {
        row.forEach(function (l) { var x = clamp(sx(l.w), -50, W + 50).toFixed(1); l.node.setAttribute('x1', x); l.node.setAttribute('x2', x); });
      });
      var dp = w < 2 ? 2 : w < 20 ? 1 : 0;
      ui.left.textContent = num(x0, dp); ui.right.textContent = num(x1, dp);
      var zoomed = s >= 1;
      [HA, DA, HEA].forEach(function (v, i) { show(ui.tags[i], zoomed); ui.tags[i].setAttribute('x', sx(v).toFixed(1)); });
      ui.note.textContent = zoomed ? 'window ' + num(w, 2) + ' nm wide' : s > 0 ? 'zooming on the red line' : 'Balmer lines of H and D, and the n → 4 lines of He⁺';
      ui.read.textContent = zoomed ? 'H − D = ' + num(HA - DA, 3) + ' nm   ·   H − He⁺ = ' + num(HA - HEA, 3) + ' nm'
        : s > 0 ? '' : 'at this scale every second He⁺ line falls on a hydrogen line';
      ui.read2.textContent = zoomed ? 'R_D / R_H = ' + num(C.RD / C.RH, 6) + '   ·   R_He / R_H = ' + num(C.RHe / C.RH, 6) : '';
    }
    return { frames: END, poster: END - 1, height: 410, build: build, draw: draw };
  };

  /* =====================================================================
     31-10-03 Fig. 7: correspondence. Light frequency against orbital frequency
     ===================================================================== */

  scenes['bohr-correspondence'] = function () {
    var P = { x: 86, y: 44, w: 470, h: 280 };
    var NS = [2, 3, 5, 10, 30, 100, 300, 1000], STEP = 24, END = NS.length * STEP + 3 * FPS, ui = {};
    function ratios(n) { var q = correspondence(n); return { up: q.light / q.before, dn: q.light / q.after, q: q }; }
    function build(svg) {
      var ax = axes(svg, P, { x0: 1.6, x1: 1400, xlog: true, y0: 0, y1: 3.2, xticks: [2, 10, 100, 1000], yticks: [0, 1, 2, 3],
        xlabel: 'n  (jump n → n − 1)', ylabel: 'light frequency / orbital frequency' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(1), y2: ax.sy(1), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 }, svg);
      function curve(key, col) {
        var d = '';
        for (var i = 0; i <= 120; i++) { var n = 2 * Math.pow(700, i / 120); d += (i ? 'L' : 'M') + ax.sx(n).toFixed(1) + ' ' + ax.sy(ratios(n)[key]).toFixed(1); }
        return el('path', { d: d, fill: 'none', stroke: col, 'stroke-width': 1.3, 'stroke-opacity': 0.5 }, svg);
      }
      curve('up', ACC); curve('dn', WARM);
      txt(svg, ax.sx(3.4), ax.sy(2.25), 13, 'start', 'orbit before the jump (n)', halo({ fill: ACC }));
      txt(svg, ax.sx(4.2), ax.sy(0.42), 13, 'start', 'orbit after the jump (n − 1)', halo({ fill: WARM }));
      ui.up = NS.map(function (n) { return el('circle', { cx: ax.sx(n).toFixed(1), cy: ax.sy(ratios(n).up).toFixed(1), r: 4.5, fill: ACC }, svg); });
      ui.dn = NS.map(function (n) { return el('circle', { cx: ax.sx(n).toFixed(1), cy: ax.sy(ratios(n).dn).toFixed(1), r: 4.5, fill: WARM }, svg); });
      ui.read = txt(svg, W / 2, 386, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 412, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var k = Math.min(NS.length - 1, Math.floor(f / STEP)), n = NS[k], r = ratios(n);
      ui.up.forEach(function (c, i) { show(c, i <= k); }); ui.dn.forEach(function (c, i) { show(c, i <= k); });
      ui.read.textContent = 'n = ' + n + ' → ' + (n - 1) + '  ·  ratios ' + num(r.up, 4) + ' and ' + num(r.dn, 4);
      ui.read2.textContent = 'light ' + sci(r.q.light, 3) + ' Hz  ·  orbit ' + sci(r.q.before, 3) + ' to ' + sci(r.q.after, 3) + ' Hz';
    }
    return { frames: END, poster: END - 1, height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     31-10-03 Fig. 8: a wave on the orbit closes only for whole numbers
     ===================================================================== */

  scenes['bohr-standing'] = function () {
    var CX = 170, CY = 205, R = 110, AMP = 17;
    var P = { x: 360, y: 100, w: 210, h: 170 };
    var STOPS = [3, 4, 5, 6], HOLD = 30, MOVE = 36, END = STOPS.length * HOLD + (STOPS.length - 1) * MOVE + FPS, ui = {};
    function kOf(f) {
      var g = f, i;
      for (i = 0; i < STOPS.length; i++) {
        if (g < HOLD) return STOPS[i];
        g -= HOLD;
        if (i < STOPS.length - 1) { if (g < MOVE) return STOPS[i] + smooth(g / MOVE); g -= MOVE; }
      }
      return STOPS[STOPS.length - 1];
    }
    function ring(k, lap) {
      var d = '', n = 240;
      for (var i = 0; i <= n; i++) {
        var th = 2 * Math.PI * (lap + i / n), r = R + AMP * Math.sin(k * th), a = th - Math.PI / 2;
        d += (i ? 'L' : 'M') + (CX + r * Math.cos(a)).toFixed(1) + ' ' + (CY + r * Math.sin(a)).toFixed(1);
      }
      return d;
    }
    function flat(k, lap) {
      var d = '', n = 160;
      for (var i = 0; i <= n; i++) {
        var u = i / n;
        d += (i ? 'L' : 'M') + (P.x + P.w * u).toFixed(1) + ' ' + (P.y + P.h / 2 - P.h * 0.36 * Math.sin(k * 2 * Math.PI * (lap + u))).toFixed(1);
      }
      return d;
    }
    function build(svg) {
      el('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.55 }, svg);
      el('circle', { cx: CX, cy: CY, r: 4.5, fill: WARM }, svg);
      ui.r2 = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg);
      ui.r1 = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, svg);
      el('line', { x1: CX, x2: CX, y1: CY - R - AMP - 8, y2: CY - R + AMP + 8, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.6 }, svg);
      txt(svg, CX, CY - R - AMP - 20, 12, 'middle', 'start of each lap', { 'fill-opacity': 0.8 });
      el('rect', { x: P.x, y: P.y, width: P.w, height: P.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: P.y + P.h / 2, y2: P.y + P.h / 2, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.35 }, svg);
      ui.f2 = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg);
      ui.f1 = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, svg);
      txt(svg, P.x, P.y + P.h + 16, 12, 'start', '0'); txt(svg, P.x + P.w, P.y + P.h + 16, 12, 'end', '2πr');
      txt(svg, P.x + P.w / 2, P.y + P.h + 16, 12, 'middle', 'distance along the orbit', { 'fill-opacity': 0.8 });
      txt(svg, P.x, P.y - 34, 13, 'start', 'first lap', { fill: ACC });
      txt(svg, P.x, P.y - 14, 13, 'start', 'second lap', { fill: WARM });
      ui.read = txt(svg, W / 2, 392, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 418, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var k = kOf(f), whole = Math.abs(k - Math.round(k)) < 1e-9;
      ui.r1.setAttribute('d', ring(k, 0)); ui.r2.setAttribute('d', ring(k, 1));
      ui.f1.setAttribute('d', flat(k, 0)); ui.f2.setAttribute('d', flat(k, 1));
      ui.read.textContent = '2πr / λ = ' + num(k, 2) + (whole ? '  ·  the wave closes on itself' : '  ·  the second lap does not fall on the first');
      ui.read2.textContent = whole ? 'mvr = ' + Math.round(k) + ' ħ' : 'mvr = ' + num(k, 2) + ' ħ, not allowed';
    }
    return { frames: END, poster: HOLD + MOVE + 10, height: 440, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
