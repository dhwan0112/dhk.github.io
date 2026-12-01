/*
 * NotesViz X-ray diffraction scenes (Chemistry 44: crystallography).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Every number on screen is computed here:
 *  - wavelength Cu K-alpha1 = 1.540593 A (International Tables Vol. C, Table 4.2.2.1)
 *  - NaCl a = 5.6402 A (Swanson & Fuyat 1953, NBS Circular 539 vol. II, p. 41)
 *  - KCl  a = 6.2931 A (Swanson & Tatge 1953, NBS Circular 539 vol. I, p. 65)
 *  - ionic form factors Na+, Cl-, K+: Waasmaier & Kirfel (1995), Acta Cryst. A51, 416-431
 *    (coefficients as tabulated in the xraydb package 4.6.2)
 *  - observed powder intensities: the NBS tables above (Cu, 1.5405 A)
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, fnD = U.fnD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W, H = U.H, BOX = U.BOX, PLOT = U.PLOT, DEG = U.DEG;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', WARM2 = 'var(--nv-warm2)';
  var LAM = 1.540593;
  var A_NACL = 5.6402, A_KCL = 6.2931;
  var WK = {
    'Na+': { c: 0.0453, a: [3.14869, 4.073989, 0.767888, 0.995612, 0.968249], b: [2.594987, 6.046925, 0.070139, 14.122657, 0.217037] },
    'Cl-': { c: -34.916603, a: [1.061802, 7.139886, 6.524271, 2.355626, 35.829403], b: [0.144727, 1.171795, 19.467655, 60.320301, 0.000436] },
    'K+': { c: 0.257164, a: [-17.609339, 1.494873, 7.150305, 10.899569, 15.808228], b: [18.840979, 0.053453, 0.81294, 22.264105, 14.351593] }
  };
  // observed relative intensities, NBS Circular 539 (Cu 1.5405 A)
  var NBS = {
    NaCl: { '111': 13, '200': 100, '220': 55, '311': 2, '222': 15, '400': 6, '331': 1, '420': 11, '422': 7 },
    KCl: { '200': 100, '220': 59, '222': 23, '400': 8, '420': 20, '422': 13 }
  };
  // isotropic B (A^2), same for both ions.
  // KCl: 2.15 +/- 0.07 at 298 K, single-crystal X-ray (Jayalakshmi & Viswamitra 1970, Phys. Lett. A 32, 83).
  // NaCl: no literature value checked; 2.2 is fitted to the NBS intensities above.
  var BVAL = { NaCl: 2.2, KCl: 2.15 };

  /* ---------- helpers ---------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function setLine(n, x1, y1, x2, y2) { n.setAttribute('x1', x1.toFixed(1)); n.setAttribute('y1', y1.toFixed(1)); n.setAttribute('x2', x2.toFixed(1)); n.setAttribute('y2', y2.toFixed(1)); }
  function setPos(n, x, y) { n.setAttribute('cx', x.toFixed(1)); n.setAttribute('cy', y.toFixed(1)); }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function f0(ion, s) { var w = WK[ion], f = w.c; for (var i = 0; i < 5; i++) f += w.a[i] * Math.exp(-w.b[i] * s * s); return f; }
  function twoTheta(d) { var x = LAM / (2 * d); return x < 1 ? 2 * Math.asin(x) / DEG : NaN; }
  function hklStr(h) { return h.map(function (v) { return v < 0 ? '−' + (-v) : String(v); }).join(' '); }
  function rng(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  // rock-salt structure factor: all even -> 4(fc + fa), all odd -> 4(fc - fa), mixed -> 0
  function rockSaltF(hkl, a, cat, an) {
    var s = Math.sqrt(hkl[0] * hkl[0] + hkl[1] * hkl[1] + hkl[2] * hkl[2]) / (2 * a);
    var ev = hkl.every(function (v) { return v % 2 === 0; }), od = hkl.every(function (v) { return Math.abs(v % 2) === 1; });
    if (ev) return 4 * (f0(cat, s) + f0(an, s));
    if (od) return 4 * (f0(cat, s) - f0(an, s));
    return 0;
  }
  // families {h>=k>=l>=0} with multiplicity, d, 2theta (deg) up to tt max
  function families(a, ttMax) {
    var out = {}, n = 8;
    for (var h = -n; h <= n; h++) for (var k = -n; k <= n; k++) for (var l = -n; l <= n; l++) {
      if (!h && !k && !l) continue;
      var d = a / Math.sqrt(h * h + k * k + l * l), tt = twoTheta(d);
      if (!(tt <= ttMax)) continue;
      var key = [Math.abs(h), Math.abs(k), Math.abs(l)].sort(function (x, y) { return y - x; });
      var id = key.join('');
      if (!out[id]) out[id] = { hkl: key, id: id, m: 0, d: d, tt: tt, vecs: [] };
      out[id].m += 1; out[id].vecs.push([h, k, l]);
    }
    return Object.keys(out).map(function (k) { return out[k]; }).sort(function (x, y) { return x.tt - y.tt; });
  }
  function lp(tt) { var th = tt / 2 * DEG; return (1 + Math.pow(Math.cos(2 * th), 2)) / (Math.sin(th) * Math.sin(th) * Math.cos(th)); }
  // relative powder intensities (Bragg-Brentano Lorentz-polarisation), max = 100
  function powderPattern(a, cat, an, B, ttMax) {
    var fam = families(a, ttMax), mx = 0;
    fam.forEach(function (r) {
      r.F = rockSaltF(r.hkl, a, cat, an);
      var s = 1 / (2 * r.d);
      r.I = r.m * r.F * r.F * lp(r.tt) * Math.exp(-2 * B * s * s);
      mx = Math.max(mx, r.I);
    });
    fam.forEach(function (r) { r.rel = 100 * r.I / mx; });
    return fam.filter(function (r) { return r.F !== 0; });
  }

  /* =====================================================================
     44-10-01 Bragg's law: path difference between two planes, N-plane sum
     ===================================================================== */

  scenes['bragg-path'] = function () {
    var D = A_NACL / 2;              // d(200) of NaCl
    var NPL = 5;                     // planes drawn and summed
    var T0 = 10, T1 = 120;           // 2theta sweep (deg)
    var SWEEP = 16 * FPS, END = SWEEP + 2 * FPS;
    var tt1 = twoTheta(D);
    var POSTER = Math.round(SWEEP * (tt1 - T0) / (T1 - T0));
    var DPX = 46, LPX = LAM / D * DPX;   // pixels per d and per wavelength
    var AX = 250, AY = 150;              // reflection point on the top plane
    var ui = {};
    function ttAt(f) { return lerp(T0, T1, clamp(f / SWEEP, 0, 1)); }
    function intensity(tt) {
      var phi = 2 * Math.PI * 2 * D * Math.sin(tt / 2 * DEG) / LAM, re = 0, im = 0;
      for (var n = 0; n < NPL; n++) { re += Math.cos(n * phi); im += Math.sin(n * phi); }
      return (re * re + im * im) / (NPL * NPL);
    }
    // wavy ray from p0 along unit u for length L, phase offset ph0 (radians at p0)
    function waveD(p0, u, L, ph0, amp) {
      var nx = -u[1], ny = u[0], d = '', n = Math.max(2, Math.ceil(L / 3));
      for (var i = 0; i <= n; i++) {
        var s = L * i / n, w = amp * Math.sin(ph0 + 2 * Math.PI * s / LPX);
        d += (i ? 'L' : 'M') + (p0[0] + u[0] * s + nx * w).toFixed(1) + ' ' + (p0[1] + u[1] * s + ny * w).toFixed(1);
      }
      return d;
    }
    function build(svg) {
      var clip = clipFor(svg, { x: 30, y: 40, w: 540, h: 330 });
      var g = el('g', { 'clip-path': clip }, svg);
      for (var j = 0; j < NPL; j++) {
        var y = AY + j * DPX;
        el('line', { x1: 40, x2: 560, y1: y, y2: y, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.35 }, g);
        for (var x = AX - 7 * 30; x <= 560; x += 30) el('circle', { cx: x, cy: y, r: 4.2, fill: INK, 'fill-opacity': 0.55 }, g);
      }
      ui.in1 = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.8 }, g);
      ui.out1 = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.8 }, g);
      ui.in2 = el('path', { fill: 'none', stroke: WARM2, 'stroke-width': 1.8 }, g);
      ui.out2 = el('path', { fill: 'none', stroke: WARM2, 'stroke-width': 1.8 }, g);
      ui.pd1 = el('line', { stroke: WARM, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-opacity': 0.8 }, g);
      ui.pd2 = el('line', { stroke: WARM, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-opacity': 0.8 }, g);
      ui.perp1 = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, g);
      ui.perp2 = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, g);
      ui.dmark = el('line', { x1: AX + 16, x2: AX + 16, y1: AY, y2: AY + DPX, stroke: INK, 'stroke-width': 1.2, 'marker-start': arrowMarker(svg), 'marker-end': arrowMarker(svg) }, g);
      txt(g, AX + 22, AY + DPX / 2, 13, 'start', 'd', halo({ 'font-style': 'italic' }));
      ui.thArc = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, g);
      ui.thLab = txt(g, 0, 0, 12, 'start', 'θ', halo());
      txt(svg, 40, 30, 13, 'start', 'NaCl (200) planes, d = ' + num(D, 3) + ' Å    Cu Kα1, λ = ' + num(LAM, 4) + ' Å', halo());
      // two-wave inset
      var IX = 380, IY = 382, IW = 180, IH = 92;
      el('rect', { x: IX, y: IY, width: IW, height: IH, fill: 'var(--nv-paper)', stroke: INK, 'stroke-width': 0.8 }, svg);
      ui.w1 = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.4 }, svg);
      ui.w2 = el('path', { fill: 'none', stroke: WARM2, 'stroke-width': 1.4 }, svg);
      ui.ws = el('path', { fill: 'none', stroke: INK, 'stroke-width': 2 }, svg);
      txt(svg, IX + 4, IY + 10, 10, 'start', 'waves 1, 2 and their sum', { 'fill-opacity': 0.7 });
      ui.inset = { x: IX, y: IY, w: IW, h: IH };
      ui.r1 = txt(svg, 40, 392, 14, 'start', '');
      ui.r2 = txt(svg, 40, 416, 14, 'start', '');
      ui.r3 = txt(svg, 40, 440, 14, 'start', '');
      ui.r4 = txt(svg, 40, 464, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: T0, x1: T1, y0: 0, y1: 1.05, xticks: [20, 40, 60, 80, 100, 120], yticks: [0, 0.5, 1], xlabel: '2θ (deg)', ylabel: 'I / I max' });
      ui.ax = ax;
      [1, 2, 3].forEach(function (n) {
        var t = 2 * Math.asin(n * LAM / (2 * D)) / DEG;
        el('line', { x1: ax.sx(t), x2: ax.sx(t), y1: PLOT.y, y2: PLOT.y + PLOT.h, stroke: INK, 'stroke-width': 0.8, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }, svg);
        txt(svg, ax.sx(t) + 4, PLOT.y - 10, 11, 'start', 'n = ' + n + '  (' + (2 * n) + '00)  ' + num(t, 2) + '°', halo());
      });
      ui.curve = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.8 }, svg);
      ui.cur = el('circle', { r: 4.5, fill: WARM }, svg);
      txt(svg, PLOT.x, PLOT.y + PLOT.h + 62, 12, 'start', 'sum over the ' + NPL + ' planes drawn: I = |Σ exp(i n φ)|² / N²,  φ = 2π · 2d sinθ / λ', { 'fill-opacity': 0.75 });
    }
    function draw(f) {
      var tt = ttAt(f), th = tt / 2 * DEG;
      var uin = [Math.cos(th), Math.sin(th)], uout = [Math.cos(th), -Math.sin(th)];
      var A = [AX, AY], B = [AX, AY + DPX], L = 320;
      var pd = DPX * Math.sin(th);                       // half path difference (px)
      var P = [B[0] - uin[0] * pd, B[1] - uin[1] * pd], Q = [B[0] + uout[0] * pd, B[1] + uout[1] * pd];
      // phases: both waves share the incoming wavefront through A, perpendicular to uin
      var s1 = [A[0] - uin[0] * L, A[1] - uin[1] * L];
      var s2 = [P[0] - uin[0] * L, P[1] - uin[1] * L];
      ui.in1.setAttribute('d', waveD(s1, uin, L, 0, 4));
      ui.out1.setAttribute('d', waveD(A, uout, L, 2 * Math.PI * L / LPX, 4));
      ui.in2.setAttribute('d', waveD(s2, uin, L + pd, 0, 4));
      ui.out2.setAttribute('d', waveD(B, uout, L, 2 * Math.PI * (L + pd) / LPX, 4));
      setLine(ui.pd1, P[0], P[1], B[0], B[1]); setLine(ui.pd2, B[0], B[1], Q[0], Q[1]);
      setLine(ui.perp1, A[0], A[1], P[0], P[1]); setLine(ui.perp2, A[0], A[1], Q[0], Q[1]);
      var R = 30;
      ui.thArc.setAttribute('d', 'M' + (B[0] - R) + ' ' + B[1] + 'A' + R + ' ' + R + ' 0 0 0 ' + (B[0] - R * Math.cos(th)).toFixed(1) + ' ' + (B[1] - R * Math.sin(th)).toFixed(1));
      ui.thLab.setAttribute('x', (B[0] - R - 14).toFixed(1)); ui.thLab.setAttribute('y', (B[1] - 8).toFixed(1));
      var ratio = 2 * D * Math.sin(th) / LAM, phi = 2 * Math.PI * ratio;
      var wrapped = ((phi / DEG) % 360 + 360) % 360;
      ui.r1.textContent = '2θ = ' + num(tt, 2) + '°    θ = ' + num(tt / 2, 2) + '°';
      ui.r2.textContent = 'path difference 2d sinθ = ' + num(ratio, 3) + ' λ';
      ui.r2.style.fill = WARM;
      ui.r3.textContent = 'phase difference = ' + num(wrapped, 0) + '° (mod 360°)';
      var near = Math.abs(ratio - Math.round(ratio)) < 0.03 && Math.round(ratio) >= 1;
      ui.r4.textContent = near ? 'in phase: 2d sinθ = ' + Math.round(ratio) + 'λ  (Bragg condition, n = ' + Math.round(ratio) + ')' : 'out of step: the waves partly cancel';
      ui.r4.style.fill = near ? ACC : INK;
      // inset waves
      var r = ui.inset, mid = r.y + r.h / 2 + 6, d1 = '', d2 = '', ds = '';
      for (var i = 0; i <= 90; i++) {
        var x = r.x + 6 + (r.w - 12) * i / 90, a = 2 * Math.PI * 2 * i / 90;
        var y1 = Math.sin(a), y2 = Math.sin(a - phi);
        d1 += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (mid - 13 * y1).toFixed(1);
        d2 += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (mid - 13 * y2).toFixed(1);
        ds += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (mid - 13 * (y1 + y2)).toFixed(1);
      }
      ui.w1.setAttribute('d', d1); ui.w2.setAttribute('d', d2); ui.ws.setAttribute('d', ds);
      var ax = ui.ax;
      ui.curve.setAttribute('d', fnD(intensity, T0, tt, Math.max(2, Math.ceil((tt - T0) * 8)), ax.sx, ax.sy));
      setPos(ui.cur, ax.sx(tt), ax.sy(intensity(tt)));
    }
    return { frames: END, poster: POSTER, build: build, draw: draw };
  };

  /* =====================================================================
     44-10-01 Miller indices and d-spacing in a square lattice (view along c)
     ===================================================================== */

  scenes['miller-planes'] = function () {
    var LIST = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [3, 1], [2, 0]];
    var STEP = 3.2 * FPS, END = STEP * LIST.length + FPS;
    var CELL = 60, NC = 7;
    var OX = BOX.x + 18, OY = BOX.y + BOX.h - 18;
    var ui = {};
    function sx(u) { return OX + u * CELL; }
    function sy(v) { return OY - v * CELL; }
    function build(svg) {
      var clip = clipFor(svg, { x: OX - 14, y: OY - NC * CELL - 14, w: NC * CELL + 28, h: NC * CELL + 28 });
      ui.planes = el('g', { 'clip-path': clip }, svg);
      for (var i = 0; i <= NC; i++) for (var j = 0; j <= NC; j++)
        el('circle', { cx: sx(i), cy: sy(j), r: 4.5, fill: INK, 'fill-opacity': 0.75 }, svg);
      el('line', { x1: sx(0), y1: sy(0), x2: sx(1), y2: sy(0), stroke: INK, 'stroke-width': 2, 'marker-end': arrowMarker(svg) }, svg);
      el('line', { x1: sx(0), y1: sy(0), x2: sx(0), y2: sy(1), stroke: INK, 'stroke-width': 2, 'marker-end': arrowMarker(svg) }, svg);
      txt(svg, sx(1) + 4, sy(0) - 13, 13, 'start', 'a', halo({ 'font-weight': 600 }));
      txt(svg, sx(0) + 10, sy(1) - 4, 13, 'start', 'b', halo({ 'font-weight': 600 }));
      ui.ix = el('circle', { r: 6, fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, svg);
      ui.iy = el('circle', { r: 6, fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, svg);
      ui.ixl = txt(svg, 0, 0, 12, 'middle', '', halo({ fill: WARM }));
      ui.iyl = txt(svg, 0, 0, 12, 'end', '', halo({ fill: WARM }));
      ui.dn = el('line', { stroke: ACC, 'stroke-width': 2.4, 'marker-end': arrowMarker(svg, ACC) }, svg);
      ui.dnl = txt(svg, 0, 0, 13, 'start', '', halo({ fill: ACC, 'font-style': 'italic' }));
      ui.title = txt(svg, 40, 24, 16, 'start', '', halo({ 'font-weight': 600 }));
      ui.r1 = txt(svg, 40, 530, 14, 'start', '');
      ui.r2 = txt(svg, 40, 556, 14, 'start', '');
      ui.r3 = txt(svg, 40, 582, 14, 'start', '');
      ui.r4 = txt(svg, 40, 608, 13, 'start', '', { 'fill-opacity': 0.8 });
      // running table of what has been shown
      txt(svg, 40, 650, 12, 'start', 'cubic, a = 5.6402 Å (NaCl), Cu Kα1', { 'fill-opacity': 0.7 });
      ui.rows = LIST.map(function (hk, i) {
        var x = 40 + (i % 4) * 135, y = 680 + Math.floor(i / 4) * 26;
        var d = A_NACL / Math.sqrt(hk[0] * hk[0] + hk[1] * hk[1]);
        return txt(svg, x, y, 12, 'start', '(' + hk[0] + ' ' + hk[1] + ' 0)  d = ' + num(d, 3) + ' Å');
      });
      ui.caption = txt(svg, 40, 760, 12, 'start', '', { 'fill-opacity': 0.8 });
    }
    function draw(f) {
      var i = clamp(Math.floor(f / STEP), 0, LIST.length - 1), part = (f - i * STEP) / STEP;
      var hk = LIST[i], h = hk[0], k = hk[1];
      while (ui.planes.firstChild) ui.planes.removeChild(ui.planes.firstChild);
      var op = smooth(part * 4);
      // planes: h*u + k*v = m  (u, v fractional coordinates)
      for (var m = -12; m <= 24; m++) {
        var pts = [];
        if (k === 0) pts = [[m / h, -1], [m / h, NC + 1]];
        else pts = [[-1, (m + h) / k], [NC + 1, (m - h * (NC + 1)) / k]];
        var empty = (h % 2 === 0 && k % 2 === 0 && m % 2 !== 0) || (h === 2 && k === 0 && m % 2 !== 0);
        el('line', { x1: sx(pts[0][0]), y1: sy(pts[0][1]), x2: sx(pts[1][0]), y2: sy(pts[1][1]),
          stroke: m === 1 ? WARM : ACC, 'stroke-width': m === 1 ? 2.4 : 1.3,
          'stroke-opacity': (m === 1 ? 1 : 0.55) * op, 'stroke-dasharray': empty ? '6 5' : 'none' }, ui.planes);
      }
      // intercepts of the m = 1 plane
      show(ui.ix, h !== 0); show(ui.ixl, h !== 0); show(ui.iy, k !== 0); show(ui.iyl, k !== 0);
      if (h) { setPos(ui.ix, sx(1 / h), sy(0)); ui.ixl.setAttribute('x', sx(1 / h)); ui.ixl.setAttribute('y', sy(0) + 22); ui.ixl.textContent = h === 1 ? 'a' : 'a/' + h; }
      if (k) { setPos(ui.iy, sx(0), sy(1 / k)); ui.iyl.setAttribute('x', sx(0) - 24); ui.iyl.setAttribute('y', sy(1 / k)); ui.iyl.textContent = k === 1 ? 'b' : 'b/' + k; }
      // normal from origin to the m = 1 plane: foot = (h, k) / (h^2 + k^2)
      var q = h * h + k * k, fx = h / q, fy = k / q;
      setLine(ui.dn, sx(0), sy(0), sx(fx), sy(fy));
      ui.dnl.setAttribute('x', (sx(fx / 2) + 8).toFixed(1)); ui.dnl.setAttribute('y', (sy(fy / 2) - 8).toFixed(1));
      ui.dnl.textContent = 'd';
      var d = A_NACL / Math.sqrt(q), tt = twoTheta(d);
      ui.title.textContent = '(' + h + ' ' + k + ' 0) planes, viewed along c';
      ui.r1.textContent = 'intercepts:  ' + (h ? (h === 1 ? 'a' : 'a/' + h) : '∞ (parallel to a)') + ',  ' + (k ? (k === 1 ? 'b' : 'b/' + k) : '∞ (parallel to b)') + ',  ∞ along c';
      ui.r2.textContent = 'reciprocals of the intercepts → (h k l) = (' + h + ' ' + k + ' 0)';
      ui.r3.textContent = 'd = a / √(h² + k² + l²) = a / √' + q + ' = ' + num(d, 3) + ' Å   →   2θ = ' + num(tt, 2) + '°';
      ui.r4.textContent = (h === 2 && k === 0) ? 'dashed: (2 0 0) planes halfway between atoms of this primitive lattice; in NaCl they hold atoms' :
        'the arrow is the plane normal: it points along (h, k) and its length is d';
      ui.rows.forEach(function (r, j) { r.style.fill = j === i ? WARM : INK; r.style.fillOpacity = j <= i ? 1 : 0.3; r.style.fontWeight = j === i ? 600 : 400; });
      ui.caption.textContent = '(2 0 0) planes: parallel to (1 0 0), spaced d/2 → second order of (1 0 0)';
    }
    return { frames: END, poster: STEP * 3 + STEP - 1, build: build, draw: draw };
  };

  /* =====================================================================
     44-10-02 Real lattice planes and the reciprocal lattice vector G_hk
     ===================================================================== */

  scenes['real-reciprocal'] = function () {
    var a = 1.0, b = 1.3, gam = 108 * DEG;
    var A = [a, 0], B = [b * Math.cos(gam), b * Math.sin(gam)];
    var det = A[0] * B[1] - A[1] * B[0];
    var As = [B[1] / det, -B[0] / det], Bs = [-A[1] / det, A[0] / det];   // a*.a = 1, a*.b = 0
    var LIST = [[1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2]];
    var STEP = 3 * FPS, END = STEP * LIST.length + FPS;
    var SR = 62, OR = [250, 215];           // real space: px per unit, origin
    var SK = 92, OK = [300, 590];           // reciprocal: px per 1/unit, origin
    var ui = {};
    function rs(u, v) { return [OR[0] + (u * A[0] + v * B[0]) * SR, OR[1] - (u * A[1] + v * B[1]) * SR]; }
    function ks(h, k) { return [OK[0] + (h * As[0] + k * Bs[0]) * SK, OK[1] - (h * As[1] + k * Bs[1]) * SK]; }
    function build(svg) {
      var clipR = clipFor(svg, { x: 40, y: 44, w: 520, h: 320 }), clipK = clipFor(svg, { x: 40, y: 420, w: 520, h: 330 });
      txt(svg, 40, 28, 14, 'start', 'real lattice: a = 1, b = 1.3, γ = 108°', halo({ 'font-weight': 600 }));
      txt(svg, 40, 404, 14, 'start', 'reciprocal lattice: a*·a = 1, a*·b = 0, b*·a = 0, b*·b = 1', halo({ 'font-weight': 600 }));
      ui.planes = el('g', { 'clip-path': clipR }, svg);
      var gR = el('g', { 'clip-path': clipR }, svg), gK = el('g', { 'clip-path': clipK }, svg);
      for (var u = -6; u <= 6; u++) for (var v = -4; v <= 4; v++) { var p = rs(u, v); el('circle', { cx: p[0], cy: p[1], r: 4.2, fill: INK, 'fill-opacity': 0.8 }, gR); }
      var p1 = rs(1, 0), p2 = rs(0, 1);
      el('line', { x1: OR[0], y1: OR[1], x2: p1[0], y2: p1[1], stroke: INK, 'stroke-width': 2, 'marker-end': arrowMarker(svg) }, svg);
      el('line', { x1: OR[0], y1: OR[1], x2: p2[0], y2: p2[1], stroke: INK, 'stroke-width': 2, 'marker-end': arrowMarker(svg) }, svg);
      txt(svg, p1[0] + 4, p1[1] + 14, 13, 'start', 'a', halo({ 'font-weight': 600 }));
      txt(svg, p2[0] - 14, p2[1], 13, 'end', 'b', halo({ 'font-weight': 600 }));
      ui.labs = [];
      for (var h = -5; h <= 5; h++) for (var k = -4; k <= 4; k++) {
        var q = ks(h, k);
        el('circle', { cx: q[0], cy: q[1], r: (h || k) ? 4.2 : 5.5, fill: (h || k) ? INK : 'none', stroke: INK, 'stroke-width': 1.4, 'fill-opacity': 0.8 }, gK);
        if (Math.abs(h) <= 2 && Math.abs(k) <= 2 && (h || k)) txt(gK, q[0] + 6, q[1] - 9, 10, 'start', hklStr([h, k]), { 'fill-opacity': 0.6 });
      }
      var q1 = ks(1, 0), q2 = ks(0, 1);
      el('line', { x1: OK[0], y1: OK[1], x2: q1[0], y2: q1[1], stroke: INK, 'stroke-width': 1.6, 'marker-end': arrowMarker(svg) }, svg);
      el('line', { x1: OK[0], y1: OK[1], x2: q2[0], y2: q2[1], stroke: INK, 'stroke-width': 1.6, 'marker-end': arrowMarker(svg) }, svg);
      txt(svg, q1[0] + 6, q1[1] + 16, 13, 'start', 'a*', halo({ 'font-weight': 600 }));
      txt(svg, q2[0] - 8, q2[1] - 12, 13, 'end', 'b*', halo({ 'font-weight': 600 }));
      ui.dArr = el('line', { stroke: WARM, 'stroke-width': 2.6, 'marker-end': arrowMarker(svg, WARM) }, svg);
      ui.dLab = txt(svg, 0, 0, 13, 'start', 'd', halo({ fill: WARM, 'font-style': 'italic' }));
      ui.G = el('line', { stroke: WARM, 'stroke-width': 3, 'marker-end': arrowMarker(svg, WARM) }, svg);
      ui.GLab = txt(svg, 0, 0, 13, 'start', '', halo({ fill: WARM, 'font-weight': 600 }));
      ui.r1 = txt(svg, 40, 376, 13, 'start', '');
      ui.r2 = txt(svg, 40, 770, 13, 'start', '');
    }
    function draw(f) {
      var i = clamp(Math.floor(f / STEP), 0, LIST.length - 1), part = (f - i * STEP) / STEP;
      var h = LIST[i][0], k = LIST[i][1];
      while (ui.planes.firstChild) ui.planes.removeChild(ui.planes.firstChild);
      var op = smooth(part * 4);
      // planes h u + k v = m in fractional coordinates
      for (var m = -14; m <= 14; m++) {
        var p, q;
        if (k === 0) { p = rs(m / h, -6); q = rs(m / h, 6); }
        else { p = rs(-8, (m + 8 * h) / k); q = rs(8, (m - 8 * h) / k); }
        el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: m === 1 ? WARM : ACC, 'stroke-width': m === 1 ? 2.2 : 1.2, 'stroke-opacity': (m === 1 ? 1 : 0.55) * op }, ui.planes);
      }
      var G = [h * As[0] + k * Bs[0], h * As[1] + k * Bs[1]], g2 = G[0] * G[0] + G[1] * G[1], g = Math.sqrt(g2);
      var foot = [G[0] / g2, G[1] / g2];  // nearest point of plane m = 1 to the origin: d * unit(G)
      var e = [OR[0] + foot[0] * SR, OR[1] - foot[1] * SR];
      setLine(ui.dArr, OR[0], OR[1], e[0], e[1]);
      ui.dLab.setAttribute('x', ((OR[0] + e[0]) / 2 + 8).toFixed(1)); ui.dLab.setAttribute('y', ((OR[1] + e[1]) / 2 - 8).toFixed(1));
      var t = smooth(clamp(part * 2.5 - 0.3, 0, 1)), qq = ks(h, k);
      setLine(ui.G, OK[0], OK[1], lerp(OK[0], qq[0], t), lerp(OK[1], qq[1], t));
      ui.GLab.setAttribute('x', qq[0] + 8); ui.GLab.setAttribute('y', qq[1] + 16);
      ui.GLab.textContent = 'G(' + hklStr([h, k]) + ')';
      show(ui.GLab, t > 0.95);
      ui.r1.textContent = '(' + hklStr([h, k]) + ') planes:  d = ' + num(1 / g, 3) + '   (red arrow: normal from the origin to the first plane)';
      ui.r2.textContent = 'G = ' + h + 'a* + ' + k + 'b*  →  |G| = ' + num(g, 3) + ' = 1/d,  and G points along the plane normal';
      ui.r2.textContent = ui.r2.textContent.replace('+ -', '− ');
    }
    return { frames: END, poster: STEP * 4 + STEP - 1, build: build, draw: draw };
  };

  /* =====================================================================
     44-10-02 Ewald construction: a rotating crystal (2D reciprocal lattice)
     ===================================================================== */

  scenes['ewald-rotation'] = function () {
    var R = 100;                 // 1/lambda in px
    var AS = R / 3.15;           // a* in px (square reciprocal lattice)
    var O = [330, 262], C = [O[0] - R, O[1]];
    var W0 = 0, W1 = 180, SWEEP = 18 * FPS, END = SWEEP + 3 * FPS;
    var NMAX = 7;
    var pts = [];
    for (var h = -NMAX; h <= NMAX; h++) for (var k = -NMAX; k <= NMAX; k++) if (h || k) pts.push({ h: h, k: k, r: Math.sqrt(h * h + k * k) * AS });
    // events: omega at which a point crosses the sphere, found on a fine grid then refined by bisection
    function rot(p, w) { var c = Math.cos(w * DEG), s = Math.sin(w * DEG); return [p.h * AS * c - p.k * AS * s, p.h * AS * s + p.k * AS * c]; }
    function dist(p, w) { var g = rot(p, w); return Math.hypot(g[0] + R, g[1]) - R; }
    var events = [];
    pts.forEach(function (p) {
      if (p.r > 2 * R) return;
      var prev = dist(p, W0);
      for (var w = W0 + 0.25; w <= W1 + 1e-9; w += 0.25) {
        var cur = dist(p, w);
        if ((prev < 0) !== (cur < 0)) {
          var lo = w - 0.25, hi = w;
          for (var it = 0; it < 30; it++) { var mid = (lo + hi) / 2; if ((dist(p, lo) < 0) === (dist(p, mid) < 0)) lo = mid; else hi = mid; }
          var g = rot(p, hi), kx = g[0] + R, ky = g[1];
          var tt = Math.atan2(ky, kx) / DEG;      // math y up: positive 2theta = upward on screen
          events.push({ p: p, w: hi, tt: tt });
        }
        prev = cur;
      }
    });
    events.sort(function (x, y) { return x.w - y.w; });
    var ui = {};
    function wAt(f) { return lerp(W0, W1, clamp(f / SWEEP, 0, 1)); }
    function build(svg) {
      var clip = clipFor(svg, { x: 30, y: 40, w: 540, h: 440 });
      txt(svg, 40, 24, 14, 'start', 'Ewald construction, crystal rotating about the origin O', halo({ 'font-weight': 600 }));
      el('circle', { cx: O[0], cy: O[1], r: 2 * R, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '6 5', 'stroke-opacity': 0.6 }, svg);
      txt(svg, O[0] + 2 * R * 0.72, O[1] + 2 * R * 0.72 + 8, 11, 'start', 'limiting sphere 2/λ', halo({ 'fill-opacity': 0.75 }));
      el('circle', { cx: C[0], cy: C[1], r: R, fill: ACC, 'fill-opacity': 0.06, stroke: ACC, 'stroke-width': 2 }, svg);
      txt(svg, C[0] - R * 0.7, C[1] - R * 0.78, 12, 'end', 'Ewald sphere 1/λ', halo({ fill: ACC }));
      el('line', { x1: 40, y1: C[1], x2: O[0] - 4, y2: C[1], stroke: INK, 'stroke-width': 1.6, 'marker-end': arrowMarker(svg) }, svg);
      txt(svg, 46, C[1] - 12, 12, 'start', 'incident beam k₀', halo());
      el('circle', { cx: C[0], cy: C[1], r: 3, fill: INK }, svg);
      txt(svg, C[0] - 6, C[1] + 14, 11, 'end', 'C', halo());
      ui.lat = el('g', { 'clip-path': clip }, svg);
      ui.dots = pts.map(function (p) { return el('circle', { r: 3.4, fill: INK }, ui.lat); });
      el('circle', { cx: O[0], cy: O[1], r: 5, fill: 'none', stroke: INK, 'stroke-width': 1.6 }, svg);
      txt(svg, O[0] + 8, O[1] + 14, 11, 'start', 'O', halo());
      ui.axA = el('line', { stroke: INK, 'stroke-width': 1.8, 'marker-end': arrowMarker(svg) }, svg);
      ui.rays = el('g', null, svg);
      ui.flash = el('g', null, svg);
      ui.r1 = txt(svg, 40, 500, 14, 'start', '');
      ui.r2 = txt(svg, 40, 524, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: W0, x1: W1, y0: -180, y1: 180, xticks: [0, 30, 60, 90, 120, 150, 180], yticks: [-180, -90, 0, 90, 180], xlabel: 'crystal rotation ω (deg)', ylabel: '2θ (deg)' });
      ui.ax = ax;
      el('line', { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, svg);
      ui.marks = events.map(function (e) { return el('circle', { cx: ax.sx(e.w), cy: ax.sy(e.tt), r: 2.6, fill: WARM }, svg); });
      ui.cursor = el('line', { y1: PLOT.y, y2: PLOT.y + PLOT.h, stroke: ACC, 'stroke-width': 1.2 }, svg);
    }
    function draw(f) {
      var w = wAt(f);
      pts.forEach(function (p, i) {
        var g = rot(p, w), x = O[0] + g[0], y = O[1] - g[1];
        setPos(ui.dots[i], x, y);
        var near = Math.abs(Math.hypot(g[0] + R, g[1]) - R) < 3;
        ui.dots[i].setAttribute('r', near ? 6 : 3.4);
        ui.dots[i].style.fill = near ? WARM : INK;
        ui.dots[i].style.fillOpacity = p.r > 2 * R ? 0.25 : 0.85;
      });
      var ga = rot({ h: 1, k: 0 }, w);
      setLine(ui.axA, O[0], O[1], O[0] + ga[0], O[1] - ga[1]);
      while (ui.rays.firstChild) ui.rays.removeChild(ui.rays.firstChild);
      var shown = 0, last = null;
      events.forEach(function (e, i) {
        show(ui.marks[i], e.w <= w);
        var age = (w - e.w) / (W1 - W0) * SWEEP / FPS;   // seconds since the crossing
        if (age >= 0 && age < 1.2) {
          var a = e.tt * DEG, L = 230, op = 1 - age / 1.2;
          el('line', { x1: C[0], y1: C[1], x2: C[0] + L * Math.cos(a), y2: C[1] - L * Math.sin(a), stroke: WARM, 'stroke-width': 2, 'stroke-opacity': op }, ui.rays);
          shown++; last = e;
        }
      });
      setLine(ui.cursor, ui.ax.sx(w), PLOT.y, ui.ax.sx(w), PLOT.y + PLOT.h);
      var count = 0; events.forEach(function (e) { if (e.w <= w) count++; });
      ui.r1.textContent = 'ω = ' + num(w, 1) + '°    reflections recorded: ' + count + ' / ' + events.length;
      ui.r2.textContent = last ? '(' + hklStr([last.p.h, last.p.k]) + ') on the sphere: |G| = 2 sinθ / λ, diffracted beam at 2θ = ' + num(Math.abs(last.tt), 1) + '°' :
        'a reciprocal lattice point on the sphere means k = k₀ + G: the Bragg condition holds';
    }
    return { frames: END, poster: END - 1, build: build, draw: draw, events: events };
  };

  /* =====================================================================
     44-10-03 Structure factor as a phasor sum: BCC, FCC, NaCl
     ===================================================================== */

  scenes['structure-factor-phasors'] = function () {
    var HKL = [[1, 0, 0], [1, 1, 0], [1, 1, 1], [2, 0, 0], [2, 1, 0], [2, 1, 1], [2, 2, 0]];
    var STRUCTS = [
      { name: 'body-centred cubic (BCC), f = 1', atoms: [[0, 0, 0, 1, 'A'], [0.5, 0.5, 0.5, 1, 'A']] },
      { name: 'face-centred cubic (FCC), f = 1', atoms: [[0, 0, 0, 1, 'A'], [0.5, 0.5, 0, 1, 'A'], [0.5, 0, 0.5, 1, 'A'], [0, 0.5, 0.5, 1, 'A']] },
      { name: 'NaCl: Na⁺ on FCC + Cl⁻ shifted by (½ 0 0), f(sinθ/λ) for each ion', nacl: true,
        atoms: [[0, 0, 0, 0, 'Na'], [0.5, 0.5, 0, 0, 'Na'], [0.5, 0, 0.5, 0, 'Na'], [0, 0.5, 0.5, 0, 'Na'],
                [0.5, 0, 0, 0, 'Cl'], [0, 0.5, 0, 0, 'Cl'], [0, 0, 0.5, 0, 'Cl'], [0.5, 0.5, 0.5, 0, 'Cl']] }
    ];
    var STEP = 1.5 * FPS, PAUSE = 1.5 * FPS, PER = STEP * HKL.length + PAUSE, END = PER * STRUCTS.length;
    var ui = {};
    function fOf(st, at, hkl) {
      if (!st.nacl) return at[3];
      var s = Math.sqrt(hkl[0] * hkl[0] + hkl[1] * hkl[1] + hkl[2] * hkl[2]) / (2 * A_NACL);
      return f0(at[4] === 'Na' ? 'Na+' : 'Cl-', s);
    }
    function Fsum(st, hkl) {
      var re = 0, im = 0, parts = [];
      st.atoms.forEach(function (at) {
        var ph = 2 * Math.PI * (hkl[0] * at[0] + hkl[1] * at[1] + hkl[2] * at[2]), f = fOf(st, at, hkl);
        parts.push({ f: f, ph: ph, kind: at[4] });
        re += f * Math.cos(ph); im += f * Math.sin(ph);
      });
      return { re: re, im: im, abs: Math.hypot(re, im), parts: parts };
    }
    STRUCTS.forEach(function (st) {
      st.F = HKL.map(function (h) { return Fsum(st, h); });
      st.maxF2 = Math.max.apply(null, st.F.map(function (x) { return x.abs * x.abs; }));
    });
    // oblique projection of the unit cube
    var S = 150, CX = 70, CY = 300;
    function pr(x, y, z) { return [CX + x * S + y * S * 0.42, CY - z * S - y * S * 0.32]; }
    var PX = 445, PY = 190;   // phasor diagram origin
    function build(svg) {
      ui.title = txt(svg, 40, 24, 15, 'start', '', halo({ 'font-weight': 600 }));
      var E = [[0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 1, 0], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 1, 0], [1, 0, 0, 1, 0, 1], [0, 1, 0, 1, 1, 0], [0, 1, 0, 0, 1, 1], [0, 0, 1, 1, 0, 1], [0, 0, 1, 0, 1, 1], [1, 1, 0, 1, 1, 1], [1, 0, 1, 1, 1, 1], [0, 1, 1, 1, 1, 1]];
      E.forEach(function (e) { var p = pr(e[0], e[1], e[2]), q = pr(e[3], e[4], e[5]); el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5 }, svg); });
      txt(svg, pr(1, 0, 0)[0] + 6, pr(1, 0, 0)[1] + 12, 12, 'start', 'x', halo());
      txt(svg, pr(0, 1, 0)[0] - 6, pr(0, 1, 0)[1] - 8, 12, 'end', 'y', halo());
      txt(svg, pr(0, 0, 1)[0] - 8, pr(0, 0, 1)[1], 12, 'end', 'z', halo());
      ui.cell = el('g', null, svg);
      // phasor axes
      el('line', { x1: PX - 120, x2: PX + 120, y1: PY, y2: PY, stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.4 }, svg);
      el('line', { x1: PX, x2: PX, y1: PY - 130, y2: PY + 130, stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.4 }, svg);
      txt(svg, PX + 118, PY + 12, 10, 'end', 'Re', { 'fill-opacity': 0.6 });
      txt(svg, PX + 6, PY - 124, 10, 'start', 'Im', { 'fill-opacity': 0.6 });
      txt(svg, PX, 48, 12, 'middle', 'F = Σ f exp(2πi(hx + ky + lz))', halo());
      ui.ph = el('g', null, svg);
      ui.mk = { Na: arrowMarker(svg, WARM2), Cl: arrowMarker(svg, ACC), A: arrowMarker(svg, INK) };
      ui.res = el('line', { stroke: WARM, 'stroke-width': 3.2, 'marker-end': arrowMarker(svg, WARM) }, svg);
      ui.hkl = txt(svg, 40, 362, 18, 'start', '', { 'font-weight': 600 });
      ui.r1 = txt(svg, 40, 390, 13, 'start', '');
      ui.r2 = txt(svg, 40, 414, 13, 'start', '');
      ui.rule = txt(svg, 40, 446, 13, 'start', '', { fill: ACC });
      // bar chart of |F|^2
      var bx = 84, by = 520, bw = 432, bh = 190;
      ui.bars = { x: bx, y: by, w: bw, h: bh };
      el('line', { x1: bx, x2: bx + bw, y1: by + bh, y2: by + bh, stroke: INK, 'stroke-width': 1.1 }, svg);
      txt(svg, bx - 10, by + bh / 2, 12, 'middle', '|F|² (rel.)', { transform: 'rotate(-90 ' + (bx - 10) + ' ' + (by + bh / 2) + ')' });
      ui.barEls = HKL.map(function (h, i) {
        var x = bx + (i + 0.5) * bw / HKL.length;
        txt(svg, x, by + bh + 16, 12, 'middle', h.join(''));
        return { rect: el('rect', { x: x - 18, width: 36, fill: ACC, 'fill-opacity': 0.75 }, svg), x: x,
          cross: txt(svg, x, by + bh - 12, 16, 'middle', '×', { fill: WARM, 'font-weight': 600 }),
          val: txt(svg, x, 0, 11, 'middle', '') };
      });
      ui.cap = txt(svg, 40, 770, 12, 'start', '', { 'fill-opacity': 0.8 });
    }
    function draw(f) {
      var si = clamp(Math.floor(f / PER), 0, STRUCTS.length - 1), st = STRUCTS[si];
      var g = f - si * PER, hi = clamp(Math.floor(g / STEP), 0, HKL.length - 1), part = clamp((g - hi * STEP) / STEP, 0, 1);
      if (g >= STEP * HKL.length) { hi = HKL.length - 1; part = 1; }
      var hkl = HKL[hi], F = st.F[hi];
      ui.title.textContent = st.name;
      while (ui.cell.firstChild) ui.cell.removeChild(ui.cell.firstChild);
      while (ui.ph.firstChild) ui.ph.removeChild(ui.ph.firstChild);
      // atoms with their phase hands (drawn back to front)
      var all = [];
      st.atoms.forEach(function (at, j) {
        [0, 1].forEach(function (dx) { [0, 1].forEach(function (dy) { [0, 1].forEach(function (dz) {
          var x = at[0] + dx, y = at[1] + dy, z = at[2] + dz;
          if (x > 1 + 1e-9 || y > 1 + 1e-9 || z > 1 + 1e-9) return;
          if ((dx && at[0] !== 0) || (dy && at[1] !== 0) || (dz && at[2] !== 0)) return;
          all.push({ x: x, y: y, z: z, kind: at[4], main: !dx && !dy && !dz, j: j });
        }); }); });
      });
      all.sort(function (p, q) { return q.y - p.y; });
      all.forEach(function (p) {
        var c = pr(p.x, p.y, p.z), big = p.kind === 'Cl';
        var col = p.kind === 'Na' ? WARM2 : (p.kind === 'Cl' ? ACC : INK);
        el('circle', { cx: c[0], cy: c[1], r: big ? 13 : 10, fill: col, 'fill-opacity': p.main ? 0.85 : 0.3, stroke: 'var(--nv-paper)', 'stroke-width': 1.5 }, ui.cell);
        if (p.main) {
          var ph = 2 * Math.PI * (hkl[0] * p.x + hkl[1] * p.y + hkl[2] * p.z) * smooth(part * 3);
          el('line', { x1: c[0], y1: c[1], x2: c[0] + 11 * Math.cos(ph), y2: c[1] - 11 * Math.sin(ph), stroke: 'var(--nv-paper)', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, ui.cell);
        }
      });
      if (st.nacl) {
        el('circle', { cx: 300, cy: 330, r: 7, fill: WARM2 }, ui.cell); txt(ui.cell, 312, 330, 12, 'start', 'Na⁺');
        el('circle', { cx: 300, cy: 352, r: 9, fill: ACC }, ui.cell); txt(ui.cell, 312, 352, 12, 'start', 'Cl⁻');
      }
      // phasors head to tail
      var sc = st.nacl ? 1.1 : 26, x = PX, y = PY, t = smooth(clamp(part * 3 - 0.6, 0, 1));
      F.parts.forEach(function (p) {
        var ang = p.ph * smooth(part * 3);
        var nx = x + p.f * sc * Math.cos(ang) * t, ny = y - p.f * sc * Math.sin(ang) * t;
        var col = p.kind === 'Na' ? WARM2 : (p.kind === 'Cl' ? ACC : INK);
        el('line', { x1: x, y1: y, x2: nx, y2: ny, stroke: col, 'stroke-width': 2, 'marker-end': ui.mk[p.kind] }, ui.ph);
        x = nx; y = ny;
      });
      var showRes = part > 0.7 || g >= STEP * HKL.length;
      show(ui.res, showRes && F.abs > 1e-6);
      setLine(ui.res, PX, PY, x, y);
      ui.hkl.textContent = '(' + hkl.join(' ') + ')';
      var s = Math.sqrt(hkl[0] * hkl[0] + hkl[1] * hkl[1] + hkl[2] * hkl[2]) / (2 * A_NACL);
      ui.r1.textContent = st.nacl ? 'sinθ/λ = ' + num(s, 3) + ' Å⁻¹:  f(Na⁺) = ' + num(f0('Na+', s), 2) + ',  f(Cl⁻) = ' + num(f0('Cl-', s), 2) : 'phase of each atom: 2π(hx + ky + lz)';
      ui.r2.textContent = showRes ? '|F| = ' + num(F.abs, 2) + (F.abs < 1e-6 ? '   → systematically absent' : '') : '';
      ui.rule.textContent = si === 0 ? 'BCC: F = f[1 + (−1)^(h+k+l)] → present only if h + k + l is even' :
        si === 1 ? 'FCC: present only if h, k, l are all even or all odd' :
        'NaCl: all even → 4(f_Na + f_Cl), all odd → 4(f_Na − f_Cl), mixed → 0';
      var B = ui.bars;
      ui.barEls.forEach(function (b, i) {
        var done = i < hi || (i === hi && showRes);
        var v = st.F[i].abs * st.F[i].abs / st.maxF2, hpx = done ? v * (B.h - 20) : 0;
        b.rect.setAttribute('y', (B.y + B.h - hpx).toFixed(1)); b.rect.setAttribute('height', hpx.toFixed(1));
        show(b.cross, done && v < 1e-9);
        b.val.setAttribute('x', b.x); b.val.setAttribute('y', (B.y + B.h - hpx - 10).toFixed(1));
        b.val.textContent = done && v > 1e-9 ? num(st.F[i].abs, 1) : '';
        b.rect.style.fill = i === hi ? WARM : ACC;
      });
      ui.cap.textContent = 'bars: |F|² relative to the largest in this list; × = F is exactly zero';
    }
    return { frames: END, poster: PER * 2 + STEP * HKL.length, build: build, draw: draw };
  };

  /* =====================================================================
     44-10-03 NaCl vs KCl: form factors and computed vs observed powder patterns
     ===================================================================== */

  scenes['nacl-kcl-patterns'] = function () {
    var S1 = 0.5, SWEEP = 12 * FPS, END = SWEEP + 3 * FPS;
    var pats = {
      NaCl: powderPattern(A_NACL, 'Na+', 'Cl-', BVAL.NaCl, 92),
      KCl: powderPattern(A_KCL, 'K+', 'Cl-', BVAL.KCl, 92)
    };
    var ui = {};
    var TOP = { x: 84, y: 50, w: 432, h: 190 };
    var P1 = { x: 84, y: 360, w: 432, h: 140 }, P2 = { x: 84, y: 580, w: 432, h: 140 };
    function sAt(f) { return S1 * clamp(f / SWEEP, 0, 1); }
    function build(svg) {
      var ax = axes(svg, TOP, { x0: 0, x1: S1, y0: 0, y1: 20, xticks: [0, 0.1, 0.2, 0.3, 0.4, 0.5], yticks: [0, 5, 10, 15, 20], xlabel: 'sinθ / λ (Å⁻¹)', ylabel: 'f (electrons)' });
      ui.ax = ax;
      [['Na+', WARM2, 'Na⁺ (10 e)'], ['Cl-', ACC, 'Cl⁻ (18 e)'], ['K+', WARM, 'K⁺ (18 e)']].forEach(function (c, i) {
        el('path', { d: fnD(function (s) { return f0(c[0], s); }, 0, S1, 120, ax.sx, ax.sy), fill: 'none', stroke: c[1], 'stroke-width': 2, 'stroke-dasharray': c[0] === 'K+' ? '7 4' : 'none' }, svg);
        txt(svg, TOP.x + TOP.w - 8, TOP.y + 16 + i * 18, 12, 'end', c[2], halo({ fill: c[1] }));
      });
      ui.cur = el('line', { y1: TOP.y, y2: TOP.y + TOP.h, stroke: INK, 'stroke-width': 1.2 }, svg);
      ui.r1 = txt(svg, 40, 302, 13, 'start', '');
      ui.r2 = txt(svg, 40, 324, 13, 'start', '');
      ui.p = {};
      [['NaCl', P1], ['KCl', P2]].forEach(function (pp) {
        var key = pp[0], r = pp[1];
        var a2 = axes(svg, r, { x0: 20, x1: 92, y0: 0, y1: 110, xticks: [20, 30, 40, 50, 60, 70, 80, 90], yticks: [0, 50, 100], xlabel: key === 'KCl' ? '2θ (deg), Cu Kα1' : '', ylabel: 'I (rel.)' });
        txt(svg, r.x + 118, r.y + 14, 14, 'start', key + (key === 'NaCl' ? '  a = 5.6402 Å' : '  a = 6.2931 Å'), halo({ 'font-weight': 600 }));
        var items = pats[key].map(function (pk) {
          var x = a2.sx(pk.tt);
          var bar = el('rect', { x: x - 2.5, width: 5, fill: ACC }, svg);
          var obs = NBS[key][pk.id];
          var o = obs !== undefined ? el('circle', { cx: x, cy: a2.sy(obs), r: 4.5, fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg) : null;
          var lab = txt(svg, x, 0, 10, 'middle', pk.id, halo());
          return { pk: pk, bar: bar, obs: o, lab: lab, s: 1 / (2 * pk.d) };
        });
        ui.p[key] = { ax: a2, items: items };
        if (key === 'NaCl') {
          el('rect', { x: r.x + r.w - 112, y: r.y + 8, width: 8, height: 12, fill: ACC }, svg);
          txt(svg, r.x + r.w - 100, r.y + 14, 11, 'start', 'computed', halo());
          el('circle', { cx: r.x + r.w - 108, cy: r.y + 32, r: 4.5, fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg);
          txt(svg, r.x + r.w - 100, r.y + 32, 11, 'start', 'NBS observed', halo());
        }
      });
      // where 111 would be for KCl
      var k111 = twoTheta(A_KCL / Math.sqrt(3));
      ui.k111 = txt(svg, ui.p.KCl.ax.sx(k111), P2.y + P2.h - 24, 11, 'middle', '111 ≈ 0', halo({ fill: WARM }));
      ui.note = txt(svg, 40, 778, 11, 'start', 'computed: m |F|² LP exp(−2B s²); B = 2.15 Å² for KCl (literature), 2.2 Å² for NaCl (fitted)', { 'fill-opacity': 0.75 });
    }
    function draw(f) {
      var s = sAt(f), ax = ui.ax;
      setLine(ui.cur, ax.sx(s), TOP.y, ax.sx(s), TOP.y + TOP.h);
      var fn = f0('Na+', s), fc = f0('Cl-', s), fk = f0('K+', s);
      ui.r1.textContent = 'sinθ/λ = ' + num(s, 3) + ' Å⁻¹:   all-odd hkl (111, 311, ...) scatter with f_cation − f_Cl';
      ui.r2.textContent = 'NaCl: ' + num(fn, 2) + ' − ' + num(fc, 2) + ' = ' + num(fn - fc, 2) + '        KCl: ' + num(fk, 2) + ' − ' + num(fc, 2) + ' = ' + num(fk - fc, 2);
      ['NaCl', 'KCl'].forEach(function (key) {
        var P = ui.p[key];
        P.items.forEach(function (it) {
          var on = it.s <= s, h = on ? Math.max(0, P.ax.sy(0) - P.ax.sy(it.pk.rel)) : 0;
          it.bar.setAttribute('y', (P.ax.sy(0) - h).toFixed(1)); it.bar.setAttribute('height', h.toFixed(1));
          if (it.obs) show(it.obs, on);
          show(it.lab, on && it.pk.rel > 3);
          it.lab.setAttribute('y', (P.ax.sy(Math.max(it.pk.rel, NBS[key][it.pk.id] || 0)) - 10).toFixed(1));
        });
      });
      show(ui.k111, s >= Math.sqrt(3) / (2 * A_KCL));
    }
    return { frames: END, poster: END - 1, build: build, draw: draw, pats: pats };
  };

  /* =====================================================================
     44-20-01 Powder: random crystallites -> Debye-Scherrer rings -> 1D pattern
     ===================================================================== */

  scenes['powder-rings'] = function () {
    var K0 = 1 / LAM;                 // |k0| (1/A)
    var EPS = 0.0016;                 // shell half-thickness around the Ewald sphere (1/A)
    var NG = 20000, GROW = 14 * FPS, END = GROW + 4 * FPS;
    var fam = families(A_NACL, 60).filter(function (r) { return rockSaltF(r.hkl, A_NACL, 'Na+', 'Cl-') !== 0; });
    fam.forEach(function (r) {
      r.F = rockSaltF(r.hkl, A_NACL, 'Na+', 'Cl-');
      var c = Math.cos(r.tt * DEG);
      r.w = r.F * r.F * (1 + c * c) / 2;          // spot weight: |F|^2 x polarisation (unpolarised beam)
      r.G = 1 / r.d;
      r.expect = r.m * (EPS / r.G) * r.w;          // expected weighted spots per grain (ring total)
    });
    var wmax = Math.max.apply(null, fam.map(function (r) { return r.w; }));
    var rnd = rng(20261130);
    // random rotation matrices from uniform quaternions (Shoemake)
    function randRot() {
      var u1 = rnd(), u2 = rnd() * 2 * Math.PI, u3 = rnd() * 2 * Math.PI;
      var a = Math.sqrt(1 - u1), b = Math.sqrt(u1);
      var x = a * Math.sin(u2), y = a * Math.cos(u2), z = b * Math.sin(u3), w = b * Math.cos(u3);
      return [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w),
              2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w),
              2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)];
    }
    var spots = [], slab = [], SLABMAX = 900;
    for (var gi = 0; gi < NG; gi++) {
      var Rm = randRot();
      fam.forEach(function (r, fi) {
        r.vecs.forEach(function (v) {
          var gx = (Rm[0] * v[0] + Rm[1] * v[1] + Rm[2] * v[2]) / A_NACL;
          var gy = (Rm[3] * v[0] + Rm[4] * v[1] + Rm[5] * v[2]) / A_NACL;
          var gz = (Rm[6] * v[0] + Rm[7] * v[1] + Rm[8] * v[2]) / A_NACL;
          if (gi < SLABMAX && Math.abs(gy) < 0.012) slab.push({ g: gi, x: gx, z: gz, fi: fi });
          var kx = K0 + gx, kk = Math.sqrt(kx * kx + gy * gy + gz * gz);
          if (Math.abs(kk - K0) < EPS && kx > 0) {
            var tt = Math.acos(kx / kk) / DEG;
            spots.push({ g: gi, fi: fi, y: gy / kx, z: gz / kx, tt: tt });
          }
        });
      });
    }
    var ui = {};
    var LP = { x: 40, y: 52, w: 250, h: 250 };      // reciprocal-space slice
    var DP = { x: 312, y: 52, w: 250, h: 250 };     // flat detector
    var DSC = DP.w / 2 / 1.62;                      // px per unit of tan(2theta)
    var KS = 125;                                   // px per 1/A in the slice
    var KO = [LP.x + LP.w - 85, LP.y + LP.h / 2];   // reciprocal origin O
    var BIN = 0.25, B0 = 20, B1 = 60, NB = Math.round((B1 - B0) / BIN);
    function nAt(f) { var t = clamp(f / GROW, 0, 1); return Math.max(1, Math.round(Math.exp(Math.log(NG) * t))); }
    function build(svg) {
      txt(svg, LP.x, 28, 13, 'start', 'reciprocal space, slice', halo({ 'font-weight': 600 }));
      txt(svg, DP.x, 28, 13, 'start', 'flat detector', halo({ 'font-weight': 600 }));
      var cl = clipFor(svg, LP), cd = clipFor(svg, DP);
      el('rect', { x: LP.x, y: LP.y, width: LP.w, height: LP.h, fill: 'none', stroke: INK, 'stroke-width': 1 }, svg);
      el('rect', { x: DP.x, y: DP.y, width: DP.w, height: DP.h, fill: 'none', stroke: INK, 'stroke-width': 1 }, svg);
      var gl = el('g', { 'clip-path': cl }, svg);
      ui.shells = fam.map(function (r) { return el('circle', { cx: KO[0], cy: KO[1], r: r.G * KS, fill: 'none', stroke: INK, 'stroke-width': 1.2, 'stroke-opacity': 0 }, gl); });
      el('circle', { cx: KO[0] - K0 * KS, cy: KO[1], r: K0 * KS, fill: 'none', stroke: ACC, 'stroke-width': 2 }, gl);
      txt(gl, KO[0] - K0 * KS, KO[1] - K0 * KS - 6 + 18, 11, 'middle', 'Ewald sphere', halo({ fill: ACC }));
      el('line', { x1: LP.x + 4, y1: KO[1], x2: KO[0] - 6, y2: KO[1], stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5 }, gl);
      ui.slab = el('path', { fill: INK, 'fill-opacity': 0.7 }, gl);
      el('circle', { cx: KO[0], cy: KO[1], r: 3.5, fill: INK }, gl);
      txt(gl, KO[0] + 6, KO[1] + 12, 11, 'start', 'O', halo());
      ui.hits = el('g', null, gl);
      var gd = el('g', { 'clip-path': cd }, svg);
      ui.dc = [DP.x + DP.w / 2, DP.y + DP.h / 2];
      el('circle', { cx: ui.dc[0], cy: ui.dc[1], r: 5, fill: INK }, gd);
      ui.spotPaths = fam.map(function (r) { return el('path', { fill: WARM, 'fill-opacity': (0.3 + 0.7 * r.w / wmax).toFixed(2) }, gd); });
      ui.ringLab = fam.map(function (r) {
        var rr = Math.tan(r.tt * DEG) * DSC;
        var ang = [-0.75, -0.25, -0.62, -0.38, -0.5][fam.indexOf(r) % 5] * Math.PI;
        return txt(gd, ui.dc[0] + rr * Math.cos(ang), ui.dc[1] + rr * Math.sin(ang), 10, 'middle', r.id, halo({ 'font-weight': 600 }));
      });
      ui.r1 = txt(svg, 40, 330, 14, 'start', '');
      ui.r2 = txt(svg, 40, 354, 12, 'start', '');
      ui.r3 = txt(svg, 40, 374, 12, 'start', '');
      var BP = { x: 84, y: 420, w: 432, h: 300 };
      var ax = axes(svg, BP, { x0: B0, x1: B1, y0: 0, y1: 1.1, xticks: [20, 25, 30, 35, 40, 45, 50, 55, 60], yticks: [0, 0.5, 1], xlabel: '2θ (deg), Cu Kα1', ylabel: 'ring total (rel.)' });
      ui.ax = ax; ui.BP = BP;
      ui.hist = el('path', { fill: ACC, 'fill-opacity': 0.8 }, svg);
      var emax = Math.max.apply(null, fam.map(function (r) { return r.expect; }));
      ui.emax = emax;
      fam.forEach(function (r) {
        el('circle', { cx: ax.sx(r.tt), cy: ax.sy(r.expect / emax), r: 5, fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg);
        txt(svg, ax.sx(r.tt), ax.sy(r.expect / emax) - 14, 11, 'middle', r.id, halo());
      });
      el('circle', { cx: BP.x + BP.w - 196, cy: BP.y + 14, r: 5, fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg);
      txt(svg, BP.x + BP.w - 186, BP.y + 14, 11, 'start', 'expected m|F|²P / sinθ', halo());
      el('rect', { x: BP.x + BP.w - 200, y: BP.y + 28, width: 8, height: 12, fill: ACC }, svg);
      txt(svg, BP.x + BP.w - 186, BP.y + 34, 11, 'start', 'counted spots, summed per ring', halo());
      ui.cap = txt(svg, 40, 778, 11, 'start', 'NaCl, Cu Kα1; spot when |k₀ + G| is within ±' + EPS + ' Å⁻¹ of 1/λ', { 'fill-opacity': 0.75 });
    }
    var cacheN = -1;
    function draw(f) {
      var N = nAt(f);
      if (N === cacheN) return;
      cacheN = N;
      // slice dots (first SLABMAX grains), then shells fade in
      var d = '';
      for (var i = 0; i < slab.length && slab[i].g < Math.min(N, SLABMAX); i++) {
        var p = slab[i]; d += 'M' + (KO[0] + p.x * KS - 1.6).toFixed(1) + ' ' + (KO[1] - p.z * KS - 1.6).toFixed(1) + 'h3.2v3.2h-3.2z';
      }
      ui.slab.setAttribute('d', d);
      var sh = clamp((Math.log(N) - Math.log(200)) / (Math.log(5000) - Math.log(200)), 0, 1);
      ui.shells.forEach(function (c) { c.style.strokeOpacity = (0.12 + 0.55 * sh).toFixed(2); });
      // spots and histogram
      var paths = fam.map(function () { return ''; }), hist = new Float64Array(NB), count = 0;
      while (ui.hits.firstChild) ui.hits.removeChild(ui.hits.firstChild);
      var sz = N < 100 ? 4 : N < 2000 ? 2.6 : 1.8;
      for (var j = 0; j < spots.length && spots[j].g < N; j++) {
        var s = spots[j], x = ui.dc[0] + s.y * DSC, y = ui.dc[1] - s.z * DSC;
        paths[s.fi] += 'M' + (x - sz / 2).toFixed(1) + ' ' + (y - sz / 2).toFixed(1) + 'h' + sz + 'v' + sz + 'h-' + sz + 'z';
        var b = Math.floor((fam[s.fi].tt - B0) / BIN);
        if (b >= 0 && b < NB) hist[b] += fam[s.fi].w;
        count++;
      }
      ui.spotPaths.forEach(function (p, i) { p.setAttribute('d', paths[i]); });
      // Ewald intersections of the shells (where the rings come from)
      if (sh > 0.3) fam.forEach(function (r) {
        var th = Math.asin(r.G / (2 * K0)), ang = Math.PI / 2 + th;   // angle at O between +x and G for a point on the sphere
        [1, -1].forEach(function (sg) {
          var gx = r.G * Math.cos(ang), gz = sg * r.G * Math.sin(ang);
          el('circle', { cx: KO[0] + gx * KS, cy: KO[1] - gz * KS, r: 4, fill: WARM }, ui.hits);
        });
      });
      // histogram scaled so that its expected totals match the open circles
      var scale = 1 / (ui.emax * N), hd = '', ax = ui.ax, y0 = ax.sy(0);
      for (var k = 0; k < NB; k++) {
        if (!hist[k]) continue;
        var v = Math.min(hist[k] * scale, 1.1), x0 = ax.sx(B0 + k * BIN), x1 = ax.sx(B0 + (k + 1) * BIN);
        hd += 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + 'V' + ax.sy(v).toFixed(1) + 'H' + x1.toFixed(1) + 'V' + y0.toFixed(1) + 'z';
      }
      ui.hist.setAttribute('d', hd);
      ui.r1.textContent = N.toLocaleString('en-US') + (N === 1 ? ' crystallite: ' : ' crystallites: ') + count.toLocaleString('en-US') + ' diffraction spots';
      var msg = N < 30 ? ['a single crystal gives isolated spots:', 'only a few G vectors touch the Ewald sphere'] :
        N < 3000 ? ['random orientations spread each G over a sphere of radius 1/d;', 'spots line up on cones of half-angle 2θ'] :
        ['the spots merge into Debye–Scherrer rings;', 'summing around each ring gives the 1D pattern'];
      ui.r2.textContent = msg[0]; ui.r3.textContent = msg[1];
    }
    return { frames: END, poster: END - 1, build: build, draw: draw, fam: fam, spots: spots, NG: NG };
  };

  /* =====================================================================
     44-20-01 Peak width and crystallite size: the Scherrer equation
     ===================================================================== */

  scenes['scherrer-width'] = function () {
    var D = A_NACL / 2, TT = twoTheta(D), TH = TT / 2 * DEG;
    var N0 = 60, N1 = 4, RUN = 14 * FPS, END = RUN + 3 * FPS;
    var X0 = TT - 6, X1 = TT + 6;
    var ui = {};
    function nAt(f) { var t = smooth(clamp(f / RUN, 0, 1)); return Math.round(Math.exp(lerp(Math.log(N0), Math.log(N1), t))); }
    function prof(N) { return function (tt) {
      var phi = 2 * Math.PI * 2 * D * Math.sin(tt / 2 * DEG) / LAM, s = Math.sin(phi / 2);
      if (Math.abs(s) < 1e-12) return 1;
      var v = Math.sin(N * phi / 2) / (N * s); return v * v;
    }; }
    function fwhm(N) {
      var p = prof(N);
      function half(sg) { var lo = 0, hi = 10; for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (p(TT + sg * m) > 0.5) lo = m; else hi = m; } return lo; }
      return half(1) + half(-1);
    }
    function build(svg) {
      txt(svg, 40, 26, 14, 'start', 'crystallite as a column of N (200) planes of NaCl, d = ' + num(D, 3) + ' Å', halo({ 'font-weight': 600 }));
      ui.col = el('g', null, svg);
      ui.r1 = txt(svg, 40, 380, 15, 'start', '', { 'font-weight': 600 });
      ui.r2 = txt(svg, 40, 408, 13, 'start', '');
      ui.r3 = txt(svg, 40, 432, 13, 'start', '');
      ui.r4 = txt(svg, 40, 456, 13, 'start', '', { fill: ACC });
      var R = { x: 84, y: 500, w: 432, h: 230 };
      var ax = axes(svg, R, { x0: X0, x1: X1, y0: 0, y1: 1.05, xticks: [26, 28, 30, 32, 34, 36].map(function (v) { return v; }), yticks: [0, 0.5, 1], xlabel: '2θ (deg), Cu Kα1', ylabel: 'I / I max' });
      ui.ax = ax;
      el('path', { d: fnD(prof(N0), X0, X1, 600, ax.sx, ax.sy), fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.35 }, svg);
      txt(svg, ax.sx(TT) + 10, ax.sy(1) + 4, 11, 'start', 'N = ' + N0, { 'fill-opacity': 0.6 });
      ui.curve = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2 }, svg);
      ui.half = el('line', { stroke: WARM, 'stroke-width': 2.2, 'marker-start': arrowMarker(svg, WARM), 'marker-end': arrowMarker(svg, WARM) }, svg);
      ui.halfLab = txt(svg, 0, 0, 12, 'start', 'FWHM', halo({ fill: WARM }));
    }
    function draw(f) {
      var N = nAt(f), ax = ui.ax;
      while (ui.col.firstChild) ui.col.removeChild(ui.col.firstChild);
      var sp = Math.min(5.2, 300 / N), x0 = 300 - 120, y0 = 60;
      for (var i = 0; i < N; i++) el('line', { x1: x0, x2: x0 + 240, y1: y0 + i * sp, y2: y0 + i * sp, stroke: INK, 'stroke-width': Math.max(0.6, Math.min(2, sp / 3)) }, ui.col);
      el('line', { x1: x0 - 16, x2: x0 - 16, y1: y0, y2: y0 + (N - 1) * sp, stroke: WARM, 'stroke-width': 1.6 }, ui.col);
      txt(ui.col, x0 - 22, y0 + (N - 1) * sp / 2, 13, 'end', 'L = N d', halo({ fill: WARM }));
      var p = prof(N);
      ui.curve.setAttribute('d', fnD(p, X0, X1, 900, ax.sx, ax.sy));
      var b = fwhm(N), L = N * D, sch = 0.886 * LAM / (L * Math.cos(TH)) / DEG;
      // FWHM is symmetric to within rounding here; draw it centred on the peak
      setLine(ui.half, ax.sx(TT - b / 2), ax.sy(0.5), ax.sx(TT + b / 2), ax.sy(0.5));
      ui.halfLab.setAttribute('x', ax.sx(TT + b / 2) + 8); ui.halfLab.setAttribute('y', ax.sy(0.5));
      ui.r1.textContent = 'N = ' + N + '   L = ' + num(L / 10, 2) + ' nm';
      ui.r2.textContent = 'computed FWHM β = ' + num(b, 3) + '°  (in 2θ)';
      ui.r3.textContent = 'Scherrer with K = 0.886:  β = K λ / (L cosθ) = ' + num(sch, 3) + '°';
      ui.r4.textContent = 'K from this profile = β L cosθ / λ = ' + num(b * DEG * L * Math.cos(TH) / LAM, 3);
    }
    return { frames: END, poster: Math.round(RUN * 0.55), build: build, draw: draw, fwhm: fwhm };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
