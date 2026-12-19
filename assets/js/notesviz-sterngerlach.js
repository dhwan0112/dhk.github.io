/*
 * NotesViz scenes for the Stern-Gerlach experiment (Physics 46-08).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Model (SI units unless noted):
 *   force on an atom with moment component mu_z:   F_z = mu_z dB/dz
 *   deflection at the end of a magnet of length L: z = mu_z (dB/dz) L^2 / (2 m v^2)
 *   reference deflection (v = alpha = sqrt(2kT/m)):  z0 = mu_B (dB/dz) L^2 / (4 k T)
 *   speeds in an effusive beam:  f(u) = 2 u^3 exp(-u^2),  u = v / alpha
 *   so s = z / z0 = 1 / u^2 has density g(s) = s^-3 exp(-1/s), with its maximum at s = 1/3
 *   classical moments (cos theta uniform on [-1, 1]):
 *     h(s) = (1/2) [2 - exp(-w) (w^2 + 2w + 2)],  w = 1 / |s|
 * Plate pattern: the knife edge is taken as a line pole, |B| = C / r, and each atom
 * follows F = sigma mu_B grad|B| (sigma = +1 towards the edge, -1 away from it).
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, seg = U.seg, smooth = U.smooth;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, fnD = U.fnD;
  var FPS = U.FPS, W = U.W, DEG = U.DEG;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', WARM2 = 'var(--nv-warm2)', PAPER = 'var(--nv-paper)';
  var TAU = 2 * Math.PI;

  var MUB = 9.2740100657e-24, KB = 1.380649e-23, AMU = 1.66053906892e-27, HPLANCK = 6.62607015e-34;
  var GE = 2.00231930436092;
  var M_AG = 107.8682 * AMU;
  var EXP = { T: 1273.15, L: 0.035, grad: 1000, B: 0.1, slitW: 0.035, slitL: 0.8 };

  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }

  function rng32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function alphaSpeed(T, m) { return Math.sqrt(2 * KB * T / m); }
  function deflection(mu, grad, L, m, v) { return mu * grad * L * L / (2 * m * v * v); }
  function z0(T, grad, L, mu) { return (mu === undefined ? MUB : mu) * grad * L * L / (4 * KB * T); }
  function gBeam(s) { return s > 0 ? Math.exp(-1 / s) / (s * s * s) : 0; }
  function hClassical(s) {
    var a = Math.abs(s); if (a < 1e-9) return 1;
    var w = 1 / a; return 0.5 * (2 - Math.exp(-w) * (w * w + 2 * w + 2));
  }
  function pQuantum(s) { return 0.5 * (gBeam(s) + gBeam(-s)); }
  function smear(p, s, half) {
    if (!half) return p(s);
    var n = 24, t = 0;
    for (var i = 0; i < n; i++) t += p(s - half + 2 * half * (i + 0.5) / n);
    return t / n;
  }
  function sampleS(rnd) { return 1 / -Math.log((1 - rnd()) * (1 - rnd())); }
  function larmor(B, g) { return (g === undefined ? GE : g) * MUB * B / HPLANCK; }
  function lande(J, L, S) { return J === 0 ? 0 : 1 + (J * (J + 1) + S * (S + 1) - L * (L + 1)) / (2 * J * (J + 1)); }
  function pUp(theta) { var c = Math.cos(theta / 2); return c * c; }

  // transverse motion past a line pole at (0, d); lengths in mm, xi = fraction of the magnet length
  function linePole(y, z, sigma, zdev, d) {
    var vy = 0, vz = 0, n = 60, h = 1 / n;
    function acc(py, pz) {
      var dy = -py, dz = d - pz, r2 = dy * dy + dz * dz, r = Math.sqrt(r2), k = sigma * 2 * zdev * d * d / (r2 * r);
      return [k * dy, k * dz];
    }
    var a = acc(y, z);
    for (var i = 0; i < n; i++) {
      vy += 0.5 * h * a[0]; vz += 0.5 * h * a[1];
      y += h * vy; z += h * vz;
      if (d - z < 0.02) return null;
      a = acc(y, z);
      vy += 0.5 * h * a[0]; vz += 0.5 * h * a[1];
    }
    return [y, z];
  }

  var Z0 = z0(EXP.T, EXP.grad, EXP.L) * 1e3;   // mm
  var ALPHA = alphaSpeed(EXP.T, M_AG);
  var VMEAN = ALPHA * 3 * Math.sqrt(Math.PI) / 4;

  /* =====================================================================
     46-08-01 Fig. 1: oven, slits, magnet and plate, field off then on
     ===================================================================== */

  scenes['sg-apparatus'] = function () {
    var N1 = 70, N2 = 170, GAP = 2, PAUSE = 50;
    var X0 = 92, XM0 = 214, XM1 = 452, XP = 506, CY = 170, A = 30, CAP = 30;
    var rnd = rng32(1922), atoms = [], i;
    for (i = 0; i < N1 + N2; i++) {
      var on = i >= N1, u = Math.sqrt(-Math.log((1 - rnd()) * (1 - rnd()))), sg = rnd() < 0.5 ? 1 : -1;
      var s = 1 / (u * u), off = (rnd() - 0.5) * 4;
      var dz = on ? sg * CAP * Math.tanh(A * s / CAP) : 0;
      var t0 = i * GAP + (on ? PAUSE : 0), sp = 7.5 * Math.max(u, 0.7);
      atoms.push({ t0: t0, sp: sp, dz: dz, off: off, sg: on ? sg : 0, hit: t0 + (XP - X0) / sp, zf: off - dz * (1 + 2 * (XP - XM1) / (XM1 - XM0)) });
    }
    var SWITCH = N1 * GAP + PAUSE - 8;
    var END = Math.ceil(Math.max.apply(null, atoms.map(function (a) { return a.hit; })) + FPS);
    var BIN = 4, NB = 41, ui = {};
    function build(svg) {
      el('rect', { x: 30, y: CY - 34, width: 58, height: 68, fill: WARM, 'fill-opacity': 0.18, stroke: INK, 'stroke-width': 1.2 }, svg);
      el('rect', { x: 86, y: CY - 5, width: 6, height: 10, fill: PAPER }, svg);
      txt(svg, 59, CY - 48, 13, 'middle', 'oven');
      txt(svg, 59, CY + 48, 12, 'middle', '1000 °C');
      [136, 180].forEach(function (x, k) {
        el('rect', { x: x, y: CY - 52, width: 5, height: 46, fill: INK }, svg);
        el('rect', { x: x, y: CY + 6, width: 5, height: 46, fill: INK }, svg);
        txt(svg, x + 2, CY - 64, 12, 'middle', k ? 'slit' : 'aperture');
      });
      ui.poleA = el('path', { d: 'M' + XM0 + ' ' + (CY - 96) + 'H' + XM1 + 'V' + (CY - 34) + 'H' + XM0 + 'Z', fill: ACC, 'fill-opacity': 0.12, stroke: INK, 'stroke-width': 1.2 }, svg);
      ui.poleB = el('path', { d: 'M' + XM0 + ' ' + (CY + 34) + 'H' + XM1 + 'V' + (CY + 96) + 'H' + XM0 + 'Z', fill: ACC, 'fill-opacity': 0.12, stroke: INK, 'stroke-width': 1.2 }, svg);
      txt(svg, (XM0 + XM1) / 2, CY - 66, 13, 'middle', 'knife-edge pole');
      txt(svg, (XM0 + XM1) / 2, CY + 66, 13, 'middle', 'grooved pole');
      ui.field = el('g', null, svg);
      for (var k = 0; k < 9; k++) {
        var fx = XM0 + 18 + k * 25.5;
        el('line', { x1: fx, x2: fx, y1: CY - 30, y2: CY + 28, stroke: ACC, 'stroke-width': 1, 'stroke-opacity': 0.55, 'marker-end': arrowMarker(svg, ACC) }, ui.field);
      }
      el('line', { x1: XM0, x2: XM1, y1: CY + 112, y2: CY + 112, stroke: INK, 'stroke-width': 1, 'marker-start': arrowMarker(svg, INK), 'marker-end': arrowMarker(svg, INK) }, svg);
      txt(svg, (XM0 + XM1) / 2, CY + 126, 12, 'middle', '3.5 cm');
      el('rect', { x: XP, y: CY - 84, width: 5, height: 168, fill: INK, 'fill-opacity': 0.75 }, svg);
      txt(svg, XP + 2, CY - 98, 13, 'middle', 'plate');
      el('line', { x1: 20, x2: 20, y1: CY + 20, y2: CY - 20, stroke: INK, 'stroke-width': 1.2, 'marker-end': arrowMarker(svg, INK) }, svg);
      txt(svg, 20, CY - 32, 13, 'middle', 'z');
      ui.bars0 = []; ui.bars1 = [];
      for (var b = 0; b < NB; b++) {
        var y = CY + (b - (NB - 1) / 2) * BIN - BIN / 2;
        ui.bars0.push(el('rect', { x: XP + 7, y: y, width: 0, height: BIN - 0.6, fill: INK, 'fill-opacity': 0.4 }, svg));
        ui.bars1.push(el('rect', { x: XP + 7, y: y, width: 0, height: BIN - 0.6, fill: ACC }, svg));
      }
      ui.dots = atoms.map(function (a) {
        return el('circle', { r: 2.6, fill: a.sg > 0 ? ACC : a.sg < 0 ? WARM : INK }, svg);
      });
      ui.state = txt(svg, XM0, CY - 112, 14, 'start', '');
      ui.r1 = txt(svg, 30, 330, 15, 'start', '');
      ui.r2 = txt(svg, 30, 356, 15, 'start', '', { fill: ACC });
      ui.r3 = txt(svg, 30, 382, 15, 'start', '', { fill: WARM });
    }
    function draw(f) {
      var on = f >= SWITCH, h0 = [], h1 = [], n0 = 0, up = 0, dn = 0, b;
      for (b = 0; b < NB; b++) { h0.push(0); h1.push(0); }
      atoms.forEach(function (a, k) {
        var c = ui.dots[k], t = f - a.t0;
        if (t < 0) { c.style.display = 'none'; return; }
        if (f >= a.hit) {
          c.style.display = 'none';
          var bi = clamp(Math.round(a.zf / BIN + (NB - 1) / 2), 0, NB - 1);
          if (a.sg === 0) { h0[bi]++; n0++; } else { h1[bi]++; if (a.sg > 0) up++; else dn++; }
          return;
        }
        var x = X0 + a.sp * t, xi = clamp((x - XM0) / (XM1 - XM0), 0, 1);
        var z = a.off - a.dz * (xi * xi + (x > XM1 ? 2 * (x - XM1) / (XM1 - XM0) : 0));
        var spread = clamp((x - 136) / 60, 0, 1);
        c.style.display = '';
        c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', (CY + (x < 180 ? a.off * spread : z)).toFixed(1));
      });
      for (b = 0; b < NB; b++) {
        ui.bars0[b].setAttribute('width', (h0[b] * 0.9).toFixed(1));
        ui.bars1[b].setAttribute('width', (h1[b] * 2.6).toFixed(1));
        ui.bars0[b].style.display = on ? 'none' : '';
      }
      ui.field.style.display = on ? '' : 'none';
      ui.poleA.style.fillOpacity = on ? 0.3 : 0.08; ui.poleB.style.fillOpacity = on ? 0.3 : 0.08;
      ui.state.textContent = on ? 'field on' : 'field off';
      ui.r1.textContent = 'field off: ' + n0 + ' atoms, one line';
      ui.r2.textContent = on ? 'towards the knife edge: ' + up : '';
      ui.r3.textContent = on ? 'away from the knife edge: ' + dn : '';
    }
    return { frames: END, poster: SWITCH + 150, height: 410, build: build, draw: draw,
      check: { up: atoms.filter(function (a) { return a.sg > 0; }).length, dn: atoms.filter(function (a) { return a.sg < 0; }).length } };
  };

  /* =====================================================================
     46-08-01 Fig. 2: a classical moment precesses and keeps its mu_z
     ===================================================================== */

  scenes['sg-precession'] = function () {
    var RUN = 12 * FPS, END = RUN + FPS;
    var CX = 170, CY = 210, R = 120, AZ = -28 * DEG, EL = 18 * DEG;
    var TH = [35 * DEG, 90 * DEG, 145 * DEG], COL = [ACC, WARM2, WARM];
    var PX = 400, PY0 = 90, PY1 = 330, ui = {};
    function proj(x, y, z) {
      var xr = x * Math.cos(AZ) + y * Math.sin(AZ), yr = -x * Math.sin(AZ) + y * Math.cos(AZ);
      return [CX + R * xr, CY - R * (z * Math.cos(EL) + yr * Math.sin(EL))];
    }
    function ring(th) {
      var p = [];
      for (var i = 0; i <= 72; i++) { var a = TAU * i / 72; p.push(proj(Math.sin(th) * Math.cos(a), Math.sin(th) * Math.sin(a), Math.cos(th))); }
      return polyD(p);
    }
    function build(svg) {
      var top = proj(0, 0, 1.25), bot = proj(0, 0, -1.2);
      el('line', { x1: bot[0], y1: bot[1], x2: top[0], y2: top[1], stroke: INK, 'stroke-width': 1.2, 'marker-end': arrowMarker(svg, INK) }, svg);
      txt(svg, top[0] + 12, top[1] + 4, 14, 'start', 'B, z');
      el('path', { d: ring(90 * DEG), fill: 'none', stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.35 }, svg);
      ui.rings = TH.map(function (th, k) { return el('path', { d: ring(th), fill: 'none', stroke: COL[k], 'stroke-width': 1.1, 'stroke-dasharray': '4 3' }, svg); });
      ui.vec = TH.map(function (th, k) { return el('line', { x1: CX, y1: CY, stroke: COL[k], 'stroke-width': 2.6, 'marker-end': arrowMarker(svg, COL[k]) }, svg); });
      ui.drop = TH.map(function (th, k) { return el('line', { stroke: COL[k], 'stroke-width': 1, 'stroke-dasharray': '2 3' }, svg); });
      el('circle', { cx: CX, cy: CY, r: 3, fill: INK }, svg);
      el('line', { x1: PX, x2: PX, y1: PY1 + 12, y2: PY0 - 16, stroke: INK, 'stroke-width': 1.2, 'marker-end': arrowMarker(svg, INK) }, svg);
      txt(svg, PX, PY0 - 34, 14, 'middle', 'μz / μ = cos θ');
      [[-1, '−1'], [0, '0'], [1, '1']].forEach(function (t) {
        var y = PY1 - (t[0] + 1) / 2 * (PY1 - PY0);
        el('line', { x1: PX - 5, x2: PX + 5, y1: y, y2: y, stroke: INK, 'stroke-width': 1.1 }, svg);
        txt(svg, PX - 12, y, 12, 'end', t[1]);
      });
      TH.forEach(function (th, k) {
        var c = Math.cos(th), y = PY1 - (c + 1) / 2 * (PY1 - PY0);
        el('circle', { cx: PX, cy: y, r: 6, fill: COL[k] }, svg);
        txt(svg, PX + 36, y - 10, 13, 'start', 'θ = ' + Math.round(th / DEG) + '°   cos θ = ' + num(c, 2), { fill: COL[k] });
        if (Math.abs(c) > 0.05) el('line', { x1: PX + 20, x2: PX + 20, y1: y + 17 * c, y2: y - 17 * c, stroke: COL[k], 'stroke-width': 2, 'marker-end': arrowMarker(svg, COL[k]) }, svg);
        txt(svg, PX + 36, y + 10, 12, 'start', Math.abs(c) > 0.05 ? 'Fz = μz ∂B/∂z' : 'Fz = 0', { fill: COL[k] });
      });
      ui.r1 = txt(svg, 30, 400, 15, 'start', '');
      txt(svg, 30, 426, 15, 'start', 'Larmor frequency at 0.1 T: ' + num(larmor(EXP.B) / 1e9, 2) + ' GHz');
      txt(svg, 30, 452, 15, 'start', 'turns in the magnet (' + num(EXP.L / VMEAN * 1e6, 0) + ' μs): ' + num(larmor(EXP.B) * EXP.L / VMEAN / 1e5, 1) + ' × 10⁵');
    }
    function draw(f) {
      var ph = 3 * TAU * clamp(f / RUN, 0, 1);
      TH.forEach(function (th, k) {
        var x = Math.sin(th) * Math.cos(ph), y = Math.sin(th) * Math.sin(ph), z = Math.cos(th);
        var p = proj(x * 0.95, y * 0.95, z * 0.95), q = proj(x, y, z), a = proj(0, 0, z);
        ui.vec[k].setAttribute('x2', p[0].toFixed(1)); ui.vec[k].setAttribute('y2', p[1].toFixed(1));
        ui.drop[k].setAttribute('x1', q[0].toFixed(1)); ui.drop[k].setAttribute('y1', q[1].toFixed(1));
        ui.drop[k].setAttribute('x2', a[0].toFixed(1)); ui.drop[k].setAttribute('y2', a[1].toFixed(1));
      });
      ui.r1.textContent = 'precession angle = ' + num(ph / TAU, 2) + ' turns, cos θ unchanged';
    }
    return { frames: END, poster: Math.round(0.1 * RUN), height: 480, build: build, draw: draw };
  };

  /* =====================================================================
     46-08-01 Fig. 3: deposit profile, classical prediction against two orientations
     ===================================================================== */

  var PROFILE = (function () {
    var n = 8000, rnd = rng32(8), c = [], q = [];
    for (var i = 0; i < n; i++) {
      var s = sampleS(rnd), slit = (rnd() - 0.5) * EXP.slitW, cs = 2 * rnd() - 1, sg = rnd() < 0.5 ? 1 : -1;
      c.push(slit + Z0 * s * cs); q.push(slit + Z0 * s * sg);
    }
    return { n: n, c: c, q: q };
  })();

  scenes['sg-profile'] = function () {
    var RUN = 14 * FPS, END = RUN + 2 * FPS;
    var PA = { x: 84, y: 44, w: 456, h: 170 }, PB = { x: 84, y: 280, w: 456, h: 170 };
    var ZM = 0.4, BW = 0.01, NB = Math.round(2 * ZM / BW), YM = 7.5, ui = {};
    var ticks = [-0.4, -0.2, 0, 0.2, 0.4].map(function (v) { return { v: v, l: num(v, 1) }; });
    function panel(svg, P, colour, p, label) {
      var ax = axes(svg, P, { x0: -ZM, x1: ZM, y0: 0, y1: YM, xticks: ticks, yticks: [0, 2, 4, 6], xlabel: 'z (mm)', ylabel: 'atoms per mm (norm.)' });
      var bars = [];
      for (var b = 0; b < NB; b++) bars.push(el('rect', { x: ax.sx(-ZM + b * BW) + 0.4, width: P.w / NB - 0.8, y: ax.sy(0), height: 0, fill: colour, 'fill-opacity': 0.7 }, svg));
      el('path', { d: fnD(function (z) { return smear(p, z / Z0, EXP.slitW / 2 / Z0) / Z0; }, -ZM, ZM, 400, ax.sx, ax.sy), fill: 'none', stroke: INK, 'stroke-width': 1.6, 'stroke-dasharray': '5 3' }, svg);
      txt(svg, P.x + 8, P.y - 14, 14, 'start', label, { fill: colour });
      return { ax: ax, bars: bars };
    }
    function build(svg) {
      ui.a = panel(svg, PA, WARM, hClassical, 'classical: every orientation');
      ui.b = panel(svg, PB, ACC, pQuantum, 'two orientations: μz = ±μB');
      [-1, 1].forEach(function (sg) {
        var x = ui.b.ax.sx(sg * Z0 / 3);
        el('line', { x1: x, x2: x, y1: PB.y, y2: PB.y + PB.h, stroke: INK, 'stroke-width': 0.8, 'stroke-dasharray': '2 3' }, svg);
      });
      txt(svg, ui.b.ax.sx(Z0 / 3) + 6, PB.y + 14, 12, 'start', '±z₀/3 = ±' + num(Z0 / 3, 3) + ' mm', halo());
      ui.r1 = txt(svg, PA.x, PB.y + PB.h + 64, 15, 'start', '');
      txt(svg, PA.x, PB.y + PB.h + 90, 15, 'start', 'z₀ = μB (∂B/∂z) L² / 4kT = ' + num(Z0, 3) + ' mm');
    }
    function fill(P, bars, z, n) {
      var h = [], b;
      for (b = 0; b < NB; b++) h.push(0);
      for (var i = 0; i < n; i++) { b = Math.floor((z[i] + ZM) / BW); if (b >= 0 && b < NB) h[b]++; }
      for (b = 0; b < NB; b++) {
        var d = n ? Math.min(h[b] / (n * BW), YM) : 0, y = P.ax.sy(d);
        bars[b].setAttribute('y', y.toFixed(1)); bars[b].setAttribute('height', (P.ax.sy(0) - y).toFixed(1));
      }
    }
    function draw(f) {
      var n = Math.round(PROFILE.n * Math.pow(seg(f, 0, RUN), 2.2));
      fill(ui.a, ui.a.bars, PROFILE.c, n); fill(ui.b, ui.b.bars, PROFILE.q, n);
      ui.r1.textContent = 'atoms: ' + n;
    }
    return { frames: END, poster: END - 1, height: 560, build: build, draw: draw };
  };

  /* =====================================================================
     46-08-01 Fig. 4: pattern on the plate, line-pole model
     ===================================================================== */

  var PLATE = (function () {
    var n = 3200, d = 0.5, rnd = rng32(1922), off = [], on = [], up = 0, dn = 0, lost = 0;
    while (on.length < n) {
      var y = (rnd() - 0.5) * 1.1, z = (rnd() - 0.5) * 0.06, s = sampleS(rnd), sg = rnd() < 0.5 ? 1 : -1;
      var p = linePole(y, z, sg, Z0 * s, d);
      if (off.length < n) off.push([y, z]);
      if (!p || Math.abs(p[1]) > 0.42 || Math.abs(p[0]) > 0.7) { lost++; continue; }
      on.push([p[0], p[1], sg]); if (sg > 0) up++; else dn++;
    }
    return { n: n, d: d, off: off, on: on, up: up, dn: dn, lost: lost };
  })();

  scenes['sg-plate'] = function () {
    var RUN1 = 5 * FPS, RUN2 = 10 * FPS, END = RUN1 + RUN2 + 2 * FPS;
    var S = 190, PL = { x: 22, y: 70, w: 268, h: 168 }, PR = { x: 310, y: 70, w: 268, h: 168 };
    var ui = { shown0: 0, shown1: 0 };
    function frame(svg, P, label) {
      el('rect', { x: P.x, y: P.y, width: P.w, height: P.h, fill: INK, 'fill-opacity': 0.05, stroke: INK, 'stroke-width': 1.1 }, svg);
      txt(svg, P.x + P.w / 2, P.y - 16, 14, 'middle', label);
    }
    function build(svg) {
      frame(svg, PL, 'field off'); frame(svg, PR, 'field on');
      var kx = PR.x + PR.w / 2;
      el('path', { d: 'M' + (kx - 16) + ' ' + (PR.y - 58) + 'L' + kx + ' ' + (PR.y - 34) + 'L' + (kx + 16) + ' ' + (PR.y - 58) + 'Z', fill: ACC, 'fill-opacity': 0.3, stroke: INK, 'stroke-width': 1.1 }, svg);
      txt(svg, kx + 24, PR.y - 48, 12, 'start', 'knife edge');
      ui.d0 = PLATE.off.map(function (p) { return el('circle', { cx: (PL.x + PL.w / 2 + S * p[0]).toFixed(1), cy: (PL.y + PL.h / 2 - S * p[1]).toFixed(1), r: 1.1, fill: INK, 'fill-opacity': 0.6 }, svg); });
      ui.d1 = PLATE.on.map(function (p) { return el('circle', { cx: (PR.x + PR.w / 2 + S * p[0]).toFixed(1), cy: (PR.y + PR.h / 2 - S * p[1]).toFixed(1), r: 1.1, fill: p[2] > 0 ? ACC : WARM, 'fill-opacity': 0.7 }, svg); });
      ui.d0.concat(ui.d1).forEach(function (c) { c.style.display = 'none'; });
      var bx = PL.x + 12, by = PL.y + PL.h + 22;
      el('line', { x1: bx, x2: bx + 0.2 * S, y1: by, y2: by, stroke: INK, 'stroke-width': 2 }, svg);
      txt(svg, bx + 0.2 * S + 8, by, 12, 'start', '0.2 mm');
      el('line', { x1: PL.x - 10, x2: PL.x - 10, y1: PL.y + PL.h / 2 + 22, y2: PL.y + PL.h / 2 - 22, stroke: INK, 'stroke-width': 1.1, 'marker-end': arrowMarker(svg, INK) }, svg);
      txt(svg, PL.x - 10, PL.y + PL.h / 2 - 34, 12, 'middle', 'z');
      ui.r1 = txt(svg, 30, 300, 15, 'start', '');
      ui.r2 = txt(svg, 30, 326, 15, 'start', '', { fill: ACC });
      ui.r3 = txt(svg, 30, 352, 15, 'start', '', { fill: WARM });
    }
    function show(list, from, to) {
      var i;
      if (to > from) for (i = from; i < to; i++) list[i].style.display = '';
      else for (i = to; i < from; i++) list[i].style.display = 'none';
      return to;
    }
    function draw(f) {
      var n0 = Math.round(PLATE.n * seg(f, 0, RUN1)), n1 = Math.round(PLATE.n * seg(f, RUN1, RUN1 + RUN2));
      ui.shown0 = show(ui.d0, ui.shown0, n0); ui.shown1 = show(ui.d1, ui.shown1, n1);
      var up = 0, dn = 0;
      for (var i = 0; i < n1; i++) { if (PLATE.on[i][2] > 0) up++; else dn++; }
      ui.r1.textContent = 'atoms on each plate: ' + n0 + ' / ' + n1;
      ui.r2.textContent = n1 ? 'pulled towards the knife edge: ' + up : '';
      ui.r3.textContent = n1 ? 'pushed away from it: ' + dn : '';
    }
    return { frames: END, poster: END - 1, height: 380, build: build, draw: draw };
  };

  /* =====================================================================
     46-08-01 Fig. 5: number of beams, 2J + 1, and their spacing g_J m_J
     ===================================================================== */

  var ATOMS = [
    { name: 'Hg', term: '¹S₀', J: 0, L: 0, S: 0, gs: '–' },
    { name: 'Ag', term: '²S₁/₂', J: 0.5, L: 0, S: 0.5, gs: '2' },
    { name: 'Tl', term: '²P₁/₂', J: 0.5, L: 1, S: 0.5, gs: '2/3' },
    { name: 'N', term: '⁴S₃/₂', J: 1.5, L: 0, S: 1.5, gs: '2' },
    { name: 'O', term: '³P₂', J: 2, L: 1, S: 1, gs: '3/2' }
  ];
  ATOMS.forEach(function (a) {
    a.g = lande(a.J, a.L, a.S); a.m = [];
    for (var m = -a.J; m <= a.J + 1e-9; m += 1) a.m.push(m);
  });

  scenes['sg-multiplet'] = function () {
    var STEP = 3 * FPS, END = ATOMS.length * STEP + 2 * FPS;
    var X0 = 226, X1 = 570, Y0 = 70, DY = 66, ui = { rows: [] };
    function sx(v) { return X0 + (X1 - X0) * (v + 3.4) / 6.8; }
    function build(svg) {
      txt(svg, (X0 + X1) / 2, 28, 14, 'middle', 'deflection ∝ gJ mJ (μB)');
      ATOMS.forEach(function (a, k) {
        var y = Y0 + k * DY, g = el('g', null, svg);
        el('rect', { x: X0, y: y - 20, width: X1 - X0, height: 40, fill: INK, 'fill-opacity': 0.05, stroke: INK, 'stroke-width': 1 }, g);
        txt(g, 30, y - 9, 15, 'start', a.name + '  ' + a.term);
        txt(g, 30, y + 11, 12, 'start', 'J = ' + (a.J % 1 ? (2 * a.J) + '/2' : a.J) + ', gJ = ' + a.gs + ', ' + a.m.length + (a.m.length === 1 ? ' beam' : ' beams'));
        var lines = a.m.map(function () { return el('line', { y1: y - 17, y2: y + 17, stroke: ACC, 'stroke-width': 4, 'stroke-linecap': 'round' }, g); });
        ui.rows.push({ g: g, lines: lines });
      });
      var ya = Y0 + (ATOMS.length - 1) * DY + 34;
      [-3, -2, -1, 0, 1, 2, 3].forEach(function (v) {
        el('line', { x1: sx(v), x2: sx(v), y1: ya, y2: ya + 6, stroke: INK, 'stroke-width': 1.1 }, svg);
        txt(svg, sx(v), ya + 18, 12, 'middle', num(v, 0));
        el('line', { x1: sx(v), x2: sx(v), y1: Y0 - 20, y2: ya, stroke: INK, 'stroke-width': 0.5, 'stroke-opacity': 0.25, 'stroke-dasharray': '2 4' }, svg);
      });
      ui.r1 = txt(svg, 30, ya + 52, 15, 'start', '');
    }
    function draw(f) {
      var cur = Math.min(Math.floor(f / STEP), ATOMS.length - 1);
      ATOMS.forEach(function (a, k) {
        var r = ui.rows[k], open = k < cur ? 1 : k > cur ? 0 : smooth(seg(f, k * STEP, k * STEP + 1.6 * FPS));
        r.g.style.opacity = k <= cur ? 1 : 0.3;
        a.m.forEach(function (m, i) { var x = sx(open * a.g * m); r.lines[i].setAttribute('x1', x.toFixed(1)); r.lines[i].setAttribute('x2', x.toFixed(1)); });
      });
      var a = ATOMS[cur];
      ui.r1.textContent = a.name + ': 2J + 1 = ' + a.m.length + (a.J ? ', gJ mJ = ' + a.m.map(function (m) { return num(a.g * m, 2).replace(/\.?0+$/, ''); }).join(', ') : ', no deflection');
    }
    return { frames: END, poster: END - 1, height: 430, build: build, draw: draw };
  };

  /* =====================================================================
     46-08-01 Fig. 6: three chains of analysers
     ===================================================================== */

  scenes['sg-sequential'] = function () {
    var N = 90, GAP = 3, SP = 7;
    var XS = 26, BX = [80, 250, 420], BW = 64, PORT = 24, XE = 566;
    var ROWS = [
      { y: 92, axes: ['z', 'z'], label: '(a)  z, then z' },
      { y: 242, axes: ['z', 'x'], label: '(b)  z, then x' },
      { y: 392, axes: ['z', 'x', 'z'], label: '(c)  z, then x, then z' }
    ];
    var rnd = rng32(46), ui = { rows: [] };
    ROWS.forEach(function (r) {
      r.atoms = [];
      for (var i = 0; i < N; i++) {
        var pts = [[XS, r.y]], prev = null, out = 0, blocked = false, y = r.y;
        for (var k = 0; k < r.axes.length; k++) {
          var up = (prev === r.axes[k]) ? true : rnd() < 0.5;
          pts.push([BX[k], y]); pts.push([BX[k] + BW, y + (up ? -PORT : PORT)]);
          prev = r.axes[k]; out = up ? 1 : -1;
          if (k < r.axes.length - 1) {
            if (!up) { pts.push([BX[k] + BW + 44, y + PORT]); blocked = true; break; }
            pts.push([BX[k + 1] - 40, y - PORT]);
          } else pts.push([XE, y + (up ? -PORT : PORT)]);
        }
        var len = 0, cum = [0];
        for (var j = 1; j < pts.length; j++) { len += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); cum.push(len); }
        r.atoms.push({ t0: i * GAP, pts: pts, cum: cum, len: len, out: blocked ? 0 : out, stages: (pts.length - 1) >> 1 });
      }
    });
    var END = Math.ceil(N * GAP + 640 / SP + 2 * FPS);
    function build(svg) {
      ROWS.forEach(function (r) {
        var row = { dots: [] };
        txt(svg, XS - 6, r.y - 58, 14, 'start', r.label);
        el('circle', { cx: XS, cy: r.y, r: 7, fill: WARM, 'fill-opacity': 0.3, stroke: INK, 'stroke-width': 1 }, svg);
        r.axes.forEach(function (a, k) {
          if (k < r.axes.length - 1) el('path', { d: 'M' + (BX[k] + BW) + ' ' + (r.y - PORT) + 'H' + (BX[k + 1] - 40) + 'L' + BX[k + 1] + ' ' + r.y, fill: 'none', stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.35 }, svg);
        });
        r.atoms.forEach(function () { row.dots.push(el('circle', { r: 2.8, fill: INK }, svg)); });
        r.axes.forEach(function (a, k) {
          var y = r.y;
          el('rect', { x: BX[k], y: y - 36, width: BW, height: 72, fill: PAPER }, svg);
          el('rect', { x: BX[k], y: y - 36, width: BW, height: 72, fill: ACC, 'fill-opacity': 0.14, stroke: INK, 'stroke-width': 1.2 }, svg);
          txt(svg, BX[k] + BW / 2, y, 15, 'middle', 'SG ' + a);
          txt(svg, BX[k] + BW + 6, y - PORT - 13, 12, 'start', '+' + a);
          txt(svg, BX[k] + BW + 6, y + PORT + 13, 12, 'start', '−' + a);
          if (k < r.axes.length - 1) {
            el('rect', { x: BX[k] + BW + 44, y: y + PORT - 12, width: 5, height: 24, fill: INK }, svg);
          }
        });
        row.up = txt(svg, XE + 4, r.y - PORT - 14, 14, 'end', '', { fill: ACC });
        row.dn = txt(svg, XE + 4, r.y + PORT + 14, 14, 'end', '', { fill: WARM });
        ui.rows.push(row);
      });
    }
    function draw(f) {
      ROWS.forEach(function (r, ri) {
        var row = ui.rows[ri], up = 0, dn = 0;
        r.atoms.forEach(function (a, i) {
          var c = row.dots[i], d = (f - a.t0) * SP;
          if (d < 0 || d >= a.len) { c.style.display = 'none'; if (d >= a.len) { if (a.out > 0) up++; else if (a.out < 0) dn++; } return; }
          var j = 1; while (a.cum[j] < d) j++;
          var u = (d - a.cum[j - 1]) / (a.cum[j] - a.cum[j - 1]);
          c.style.display = '';
          c.setAttribute('cx', (a.pts[j - 1][0] + u * (a.pts[j][0] - a.pts[j - 1][0])).toFixed(1));
          c.setAttribute('cy', (a.pts[j - 1][1] + u * (a.pts[j][1] - a.pts[j - 1][1])).toFixed(1));
        });
        var last = r.axes[r.axes.length - 1];
        row.up.textContent = '+' + last + ': ' + up; row.dn.textContent = '−' + last + ': ' + dn;
      });
    }
    return { frames: END, poster: END - 1, height: 470, build: build, draw: draw,
      check: ROWS.map(function (r) { return [r.atoms.filter(function (a) { return a.out > 0; }).length, r.atoms.filter(function (a) { return a.out < 0; }).length, r.atoms.filter(function (a) { return a.pts[2][1] < r.y && a.pts[1][0] === BX[0]; }).length]; }) };
  };

  /* =====================================================================
     46-08-01 Fig. 7: second analyser turned by theta, P = cos^2(theta/2)
     ===================================================================== */

  scenes['sg-angle'] = function () {
    var RUN = 14 * FPS, END = RUN + 2 * FPS, NS = 400;
    var CX = 104, CY = 170, R = 74;
    var P = { x: 312, y: 60, w: 250, h: 220 };
    var rnd = rng32(27), pts = [], ui = {};
    for (var d = 0; d <= 180; d += 15) {
      var k = 0; for (var i = 0; i < NS; i++) if (rnd() < pUp(d * DEG)) k++;
      pts.push({ d: d, f: k / NS });
    }
    function build(svg) {
      el('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.4 }, svg);
      el('line', { x1: CX, x2: CX, y1: CY + R + 14, y2: CY - R - 18, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.6 }, svg);
      txt(svg, CX, CY - R - 30, 13, 'middle', 'z');
      el('line', { x1: CX, y1: CY, x2: CX, y2: CY - R + 8, stroke: ACC, 'stroke-width': 3, 'marker-end': arrowMarker(svg, ACC) }, svg);
      txt(svg, CX - 12, CY - R / 2, 13, 'end', 'spin +z', { fill: ACC });
      ui.axis = el('line', { stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '6 4', 'marker-end': arrowMarker(svg, WARM) }, svg);
      ui.arc = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1 }, svg);
      ui.lab = txt(svg, 0, 0, 13, 'middle', 'n', halo({ fill: WARM }));
      ui.proj = el('line', { stroke: WARM, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, svg);
      var ax = axes(svg, P, { x0: 0, x1: 180, y0: 0, y1: 1, xticks: [0, 45, 90, 135, 180].map(function (v) { return { v: v, l: v + '°' }; }),
        yticks: [0, 0.5, 1], xlabel: 'θ', ylabel: 'probability' });
      ui.ax = ax;
      el('path', { d: fnD(function (t) { return pUp(t * DEG); }, 0, 180, 120, ax.sx, ax.sy), fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, svg);
      el('path', { d: fnD(function (t) { return 1 - pUp(t * DEG); }, 0, 180, 120, ax.sx, ax.sy), fill: 'none', stroke: WARM, 'stroke-width': 2.2 }, svg);
      txt(svg, ax.sx(28), ax.sy(0.86) + 16, 13, 'start', 'cos²(θ/2)', halo({ fill: ACC }));
      txt(svg, ax.sx(152), ax.sy(0.86) + 16, 13, 'end', 'sin²(θ/2)', halo({ fill: WARM }));
      ui.sup = pts.map(function (p) { return el('circle', { cx: ax.sx(p.d), cy: ax.sy(p.f), r: 4, fill: ACC, stroke: PAPER, 'stroke-width': 1 }, svg); });
      ui.sdn = pts.map(function (p) { return el('circle', { cx: ax.sx(p.d), cy: ax.sy(1 - p.f), r: 4, fill: WARM, stroke: PAPER, 'stroke-width': 1 }, svg); });
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      ui.r1 = txt(svg, 30, 350, 15, 'start', '');
      ui.r2 = txt(svg, 30, 376, 15, 'start', '', { fill: ACC });
      ui.r3 = txt(svg, 30, 402, 15, 'start', '', { fill: WARM });
      ui.r4 = txt(svg, 30, 428, 15, 'start', '');
    }
    function draw(f) {
      var th = 180 * seg(f, 0, RUN), t = th * DEG, ax = ui.ax;
      var x = CX + R * Math.sin(t), y = CY - R * Math.cos(t);
      ui.axis.setAttribute('x1', (CX - 0.5 * R * Math.sin(t)).toFixed(1)); ui.axis.setAttribute('y1', (CY + 0.5 * R * Math.cos(t)).toFixed(1));
      ui.axis.setAttribute('x2', (CX + (R + 10) * Math.sin(t)).toFixed(1)); ui.axis.setAttribute('y2', (CY - (R + 10) * Math.cos(t)).toFixed(1));
      ui.lab.setAttribute('x', (CX + (R + 28) * Math.sin(t)).toFixed(1)); ui.lab.setAttribute('y', (CY - (R + 28) * Math.cos(t)).toFixed(1));
      var a = [];
      for (var i = 0; i <= 30; i++) { var q = t * i / 30; a.push([CX + 30 * Math.sin(q), CY - 30 * Math.cos(q)]); }
      ui.arc.setAttribute('d', polyD(a));
      var c = Math.cos(t), px = CX + (R - 8) * c * Math.sin(t), py = CY - (R - 8) * c * Math.cos(t);
      ui.proj.setAttribute('x1', CX); ui.proj.setAttribute('y1', (CY - R + 8).toFixed(1));
      ui.proj.setAttribute('x2', px.toFixed(1)); ui.proj.setAttribute('y2', py.toFixed(1));
      ui.cur.setAttribute('x1', ax.sx(th).toFixed(1)); ui.cur.setAttribute('x2', ax.sx(th).toFixed(1));
      pts.forEach(function (p, k) { var on = p.d <= th + 1e-9; ui.sup[k].style.display = on ? '' : 'none'; ui.sdn[k].style.display = on ? '' : 'none'; });
      var last = null; pts.forEach(function (p) { if (p.d <= th + 1e-9) last = p; });
      ui.r1.textContent = 'θ = ' + num(th, 0) + '°';
      ui.r2.textContent = 'P(+n) = cos²(θ/2) = ' + num(pUp(t), 3);
      ui.r3.textContent = 'P(−n) = sin²(θ/2) = ' + num(1 - pUp(t), 3);
      ui.r4.textContent = 'sampled at ' + last.d + '° (' + NS + ' atoms): ' + Math.round(last.f * NS) + ' / ' + Math.round((1 - last.f) * NS);
    }
    return { frames: END, poster: Math.round(0.42 * RUN), height: 460, build: build, draw: draw, check: pts };
  };

  NV.sterngerlach = { MUB: MUB, KB: KB, M_AG: M_AG, GE: GE, EXP: EXP, Z0: Z0, ALPHA: ALPHA, VMEAN: VMEAN,
    alphaSpeed: alphaSpeed, deflection: deflection, z0: z0, gBeam: gBeam, hClassical: hClassical, pQuantum: pQuantum,
    smear: smear, sampleS: sampleS, larmor: larmor, lande: lande, pUp: pUp, linePole: linePole,
    PROFILE: PROFILE, PLATE: PLATE, ATOMS: ATOMS };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
