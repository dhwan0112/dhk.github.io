/*
 * NotesViz nuclear scenes (Physics 47-10: the neutron).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Numbers are those of Chadwick, Proc. R. Soc. A 136, 692 (1932):
 *   protons from paraffin wax    u_p = 3.3e9 cm/s  (5.7 MeV, range just over 40 cm of air)
 *   nitrogen recoils (Feather)   u_N = 4.7e8 cm/s  (range 3.5 mm of air)
 *   nitrogen recoil energy used for the quantum estimate: 1.2 MeV
 *   largest quantum from Be9 + alpha -> C13: about 14 MeV
 * Model:
 *   head-on elastic collision   u_A = 2 M V / (M + A)
 *   Compton recoil of a mass m  T_max = 2 E^2 / (m c^2 + 2 E)
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', PAPER = 'var(--nv-paper)';

  var UP = 3.3e9, UN = 4.7e8;                 // cm/s, measured maximum recoil speeds
  var TP = 5.7, TN = 1.2;                     // MeV, recoil energies used in the quantum estimate
  var MP = 938.272, MN14 = 13043.8;           // MeV, rest energies of H-1 and N-14
  var EQ_MAX = 14;                            // MeV

  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }
  function px(v) { return (+v).toFixed(1); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function recoilMax(E, m) { return 2 * E * E / (m + 2 * E); }
  function quantumFor(T, m) { return (T + Math.sqrt(T * T + 2 * T * m)) / 2; }
  function ratio(M) { return (M + 14) / (M + 1); }
  function massFromRatio(r) { return (14 - r) / (r - 1); }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  NV.chadwick = { recoilMax: recoilMax, quantumFor: quantumFor, ratio: ratio, massFromRatio: massFromRatio };

  /* =====================================================================
     47-10-01 Fig. 1: source vessel, screens and the valve counter
     ===================================================================== */

  scenes['chadwick-apparatus'] = function () {
    var SA = 5 * FPS, SB = 10 * FPS, END = 17 * FPS;   // no screen | lead | paraffin wax
    var Y = 150, XS = 92, XL = 230, XWAX = 384, XC0 = 400, XC1 = 480;
    var VPX = 8, EVERY = 4, POOL = 24, LIFE = 62;
    var TR = { x: 40, y: 300, w: 520, h: 70 };
    var ev = [], ui = {};

    // which neutrons give a deflection: nitrogen recoils in the chamber gas in every
    // stage (about the same number with and without lead), protons from the wax in the last
    (function () {
      var n = Math.floor(END / EVERY), i, f;
      for (i = 0; i < n; i++) {
        f = i * EVERY;
        var arrive = f + (XC0 - XS) / VPX, kind = null;
        if (i % 7 === 0) kind = 'N';
        else if (arrive > SB + 14 && i % 7 % 2 === 1) kind = 'p';
        if (kind && arrive < END - 6) ev.push({ i: i, kind: kind, at: Math.round(arrive + (kind === 'N' ? 3 : 0)) });
      }
    })();
    function evOf(i) { for (var k = 0; k < ev.length; k++) if (ev[k].i === i) return ev[k]; return null; }
    function slope(i) { return (rnd(i + 3) - 0.5) * 0.13; }

    function build(svg) {
      var g = el('g', null, svg);
      // source vessel
      el('rect', { x: 34, y: Y - 44, width: 72, height: 88, rx: 6, fill: 'none', stroke: INK, 'stroke-width': 1.3 }, g);
      el('rect', { x: 60, y: Y - 22, width: 5, height: 44, fill: WARM }, g);
      el('rect', { x: 82, y: Y - 32, width: 9, height: 64, fill: INK, 'fill-opacity': 0.75 }, g);
      txt(g, 62, Y + 58, 12, 'middle', 'Po');
      txt(g, 87, Y + 58, 12, 'middle', 'Be');
      txt(g, 70, Y - 58, 12, 'middle', 'evacuated vessel', { 'fill-opacity': 0.8 });
      ui.al = [];
      for (var a = 0; a < 3; a++) ui.al.push(el('circle', { r: 2, fill: WARM }, g));
      // counter
      el('rect', { x: XC0, y: Y - 38, width: XC1 - XC0, height: 76, fill: ACC, 'fill-opacity': 0.07, stroke: INK, 'stroke-width': 1.3 }, g);
      txt(g, (XC0 + XC1) / 2, Y - 52, 12, 'middle', 'ionisation chamber', { 'fill-opacity': 0.8 });
      el('path', { d: 'M' + XC1 + ' ' + Y + 'H516', stroke: INK, 'stroke-width': 1.1, fill: 'none' }, g);
      el('rect', { x: 516, y: Y - 16, width: 56, height: 32, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, g);
      txt(g, 544, Y, 11, 'middle', 'amplifier');
      el('path', { d: 'M544 ' + (Y + 16) + 'V' + TR.y, stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '3 3', fill: 'none' }, g);
      // screens
      ui.lead = el('g', null, g);
      el('rect', { x: XL, y: Y - 60, width: 44, height: 120, fill: INK, 'fill-opacity': 0.28, stroke: INK, 'stroke-width': 1.1 }, ui.lead);
      txt(ui.lead, XL + 22, Y + 74, 12, 'middle', '2 cm lead');
      ui.wax = el('g', null, g);
      el('rect', { x: XWAX - 7, y: Y - 44, width: 7, height: 88, fill: 'var(--nv-warm2)', 'fill-opacity': 0.55, stroke: INK, 'stroke-width': 1 }, ui.wax);
      txt(ui.wax, XWAX - 6, Y + 58, 12, 'end', '2 mm paraffin wax');
      // particles
      ui.n = []; ui.p = [];
      for (var i = 0; i < POOL; i++) {
        ui.n.push(el('circle', { r: 3, fill: PAPER, stroke: INK, 'stroke-width': 1.2 }, g));
        ui.p.push(el('circle', { r: 3.4, fill: ACC }, g));
      }
      ui.rec = [];
      for (var k = 0; k < 4; k++) ui.rec.push(el('line', { stroke: WARM, 'stroke-width': 3.4, 'stroke-linecap': 'round' }, g));
      // legend
      el('circle', { cx: 150, cy: 30, r: 3, fill: PAPER, stroke: INK, 'stroke-width': 1.2 }, g);
      txt(g, 160, 30, 12, 'start', 'beryllium radiation');
      el('circle', { cx: 300, cy: 30, r: 3.4, fill: ACC }, g);
      txt(g, 310, 30, 12, 'start', 'proton');
      el('line', { x1: 372, x2: 384, y1: 30, y2: 30, stroke: WARM, 'stroke-width': 3.4, 'stroke-linecap': 'round' }, g);
      txt(g, 392, 30, 12, 'start', 'nitrogen recoil atom');
      // oscillograph record
      el('rect', { x: TR.x, y: TR.y, width: TR.w, height: TR.h, fill: 'none', stroke: INK, 'stroke-width': 1 }, g);
      [SA, SB].forEach(function (f) {
        var x = TR.x + TR.w * f / END;
        el('line', { x1: x, x2: x, y1: TR.y, y2: TR.y + TR.h, stroke: INK, 'stroke-width': 0.8, 'stroke-dasharray': '3 3' }, g);
      });
      txt(g, TR.x + TR.w * SA / END / 2, TR.y - 12, 12, 'middle', 'no screen');
      txt(g, TR.x + TR.w * (SA + SB) / END / 2, TR.y - 12, 12, 'middle', 'lead');
      txt(g, TR.x + TR.w * (SB + END) / END / 2, TR.y - 12, 12, 'middle', 'paraffin wax');
      ui.trace = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, g);
      ui.read = txt(svg, W / 2, 410, 15, 'middle', '');
    }

    function draw(f) {
      var i, k;
      ui.lead.setAttribute('transform', 'translate(0 ' + px(-170 * (1 - smooth(seg(f, SA - 8, SA)) + smooth(seg(f, SB - 8, SB)))) + ')');
      ui.lead.style.opacity = f >= SA - 8 && f < SB ? 1 : 0;
      ui.wax.setAttribute('transform', 'translate(0 ' + px(-150 * (1 - smooth(seg(f, SB, SB + 8)))) + ')');
      ui.wax.style.opacity = f >= SB ? 1 : 0;
      for (k = 0; k < 3; k++) {
        var ph = ((f + 5 * k) % 15) / 15;
        ui.al[k].setAttribute('cx', px(65 + 17 * ph));
        ui.al[k].setAttribute('cy', px(Y - 14 + 14 * k));
      }
      for (i = 0; i < POOL; i++) { ui.n[i].style.visibility = 'hidden'; ui.p[i].style.visibility = 'hidden'; }
      for (k = 0; k < 4; k++) ui.rec[k].style.visibility = 'hidden';
      var first = Math.max(0, Math.ceil((f - LIFE) / EVERY)), last = Math.floor(f / EVERY), nr = 0;
      for (i = first; i <= last; i++) {
        var age = f - i * EVERY, x = XS + VPX * age, y = Y + slope(i) * (x - XS), e = evOf(i), slot = i % POOL;
        if (e && e.kind === 'p' && x >= XWAX - 4) {
          if (x <= XC1 - 4) {
            ui.p[slot].style.visibility = 'visible';
            ui.p[slot].setAttribute('cx', px(x)); ui.p[slot].setAttribute('cy', px(y));
          }
          continue;
        }
        if (e && e.kind === 'N' && f >= e.at && f < e.at + 8 && nr < 4) {
          var xe = XS + VPX * (e.at - i * EVERY), ye = Y + slope(i) * (xe - XS), r = ui.rec[nr++];
          r.style.visibility = 'visible';
          r.setAttribute('x1', px(xe)); r.setAttribute('y1', px(ye));
          r.setAttribute('x2', px(xe + 9)); r.setAttribute('y2', px(ye + 3));
        }
        if (x > 508) continue;
        ui.n[slot].style.visibility = 'visible';
        ui.n[slot].setAttribute('cx', px(x)); ui.n[slot].setAttribute('cy', px(y));
      }
      // record: a tall kick for a nitrogen recoil, a small one for a proton
      var base = TR.y + TR.h - 10, pts = [[TR.x, base]], c = [0, 0, 0];
      ev.forEach(function (e) {
        if (e.at > f) return;
        var x = TR.x + TR.w * e.at / END, h = e.kind === 'N' ? 48 : 20;
        pts.push([x - 1.5, base], [x, base - h], [x + 1.5, base]);
        c[e.at < SA ? 0 : e.at < SB ? 1 : 2]++;
      });
      pts.push([TR.x + TR.w * Math.min(f, END) / END, base]);
      ui.trace.setAttribute('d', polyD(pts));
      ui.read.textContent = 'deflections:  no screen ' + c[0] + '  ·  lead ' + (f >= SA ? c[1] : '–') + '  ·  paraffin wax ' + (f >= SB ? c[2] : '–');
    }
    return { frames: END, poster: Math.round(14.5 * FPS), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     47-10-01 Fig. 2: the same particle strikes hydrogen and nitrogen head-on
     ===================================================================== */

  scenes['chadwick-recoil'] = function () {
    var M = 1, V = 6, X0 = 70, XT = 300, RN = 9, HIT, END = 9 * FPS;
    var LANES = [
      { A: 1, y: 135, r: 9, col: ACC, name: 'H', lab: 'u_p = V' },
      { A: 14, y: 285, r: 21.7, col: WARM, name: 'N', lab: 'u_N = 2V/15' }
    ];
    var ui = { n: [], t: [], an: [], at: [], ln: [], lt: [] };
    function build(svg) {
      var arr = arrowMarker(svg, INK);
      LANES.forEach(function (L, j) {
        L.hit = (XT - X0 - RN - L.r) / V;
        L.ut = 2 * M / (M + L.A) * V; L.un = (M - L.A) / (M + L.A) * V;
        el('line', { x1: 30, x2: 570, y1: L.y + 34, y2: L.y + 34, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.4 }, svg);
        txt(svg, 34, L.y - 62, 13, 'start', j === 0 ? 'hydrogen (mass 1)' : 'nitrogen (mass 14)', { 'fill-opacity': 0.85 });
        ui.an.push(el('line', { stroke: INK, 'stroke-width': 1.4, 'marker-end': arr }, svg));
        ui.at.push(el('line', { stroke: INK, 'stroke-width': 1.4, 'marker-end': arr }, svg));
        ui.t.push(el('circle', { cy: L.y, r: L.r, fill: L.col }, svg));
        ui.n.push(el('circle', { cy: L.y, r: RN, fill: PAPER, stroke: INK, 'stroke-width': 1.8 }, svg));
        ui.ln.push(txt(svg, 0, L.y - 34, 13, 'middle', '', halo()));
        ui.lt.push(txt(svg, 0, L.y - 40, 13, 'middle', '', halo({ fill: L.col })));
      });
      txt(svg, 34, 30, 13, 'start', 'incident particle: mass M = 1, speed V = 3.3 × 10⁹ cm/s', { 'fill-opacity': 0.85 });
      ui.read = txt(svg, W / 2, 410, 15, 'middle', '');
    }
    function arrow(node, x, y, v, r) {
      var len = 9 * Math.abs(v), s = v < 0 ? -1 : 1;
      if (len < 5) { node.style.visibility = 'hidden'; return; }
      node.style.visibility = 'visible';
      node.setAttribute('x1', px(x + s * (r + 4))); node.setAttribute('x2', px(x + s * (r + 4 + len)));
      node.setAttribute('y1', y); node.setAttribute('y2', y);
    }
    function draw(f) {
      var done = true;
      LANES.forEach(function (L, j) {
        var after = f > L.hit, dt = f - L.hit;
        var xn = after ? XT - L.r - RN + L.un * dt : X0 + V * f;
        var xt = after ? XT + L.ut * dt : XT;
        if (!after) done = false;
        var seen = xt < W + 30;
        ui.n[j].setAttribute('cx', px(xn));
        ui.t[j].setAttribute('cx', px(xt));
        ui.t[j].style.visibility = seen ? 'visible' : 'hidden';
        arrow(ui.an[j], xn, L.y, after ? L.un : V, RN);
        arrow(ui.at[j], xt, L.y, after ? L.ut : 0, L.r);
        if (!seen) ui.at[j].style.visibility = 'hidden';
        ui.ln[j].setAttribute('x', px(clamp(xn, 60, 540)));
        ui.ln[j].textContent = !after ? 'V' : j === 0 ? 'stops' : xn > -10 ? '−13V/15' : '';
        ui.lt[j].setAttribute('x', px(clamp(xt + (j === 0 ? 0 : 30), 60, 500)));
        ui.lt[j].textContent = after && seen ? L.lab : '';
      });
      ui.read.textContent = done
        ? 'u_p = 3.3 × 10⁹ cm/s,  u_N = 0.44 × 10⁹ cm/s  →  u_p / u_N = 7.5'
        : 'head-on elastic collisions:  u = 2MV / (M + A)';
    }
    HIT = (XT - X0 - RN - 9) / V;
    return { frames: END, poster: Math.round(HIT + 26), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     47-10-01 Fig. 3: the ratio of the two recoil speeds fixes the mass
     ===================================================================== */

  scenes['chadwick-mass'] = function () {
    var M0 = 0.2, M1 = 3, SWEEP = 9 * FPS, END = SWEEP + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 300 };
    var R = UP / UN, RLO = UP / (UN * 1.1), RHI = UP / (UN * 0.9), MFIT = massFromRatio(R);
    var ui = {};
    function MAt(f) { return lerp(M0, M1, seg(f, 0, SWEEP)); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 3, y0: 0, y1: 14,
        xticks: [0, 0.5, 1, 1.5, 2, 2.5, 3], yticks: [0, 2, 4, 6, 8, 10, 12, 14],
        xlabel: 'mass of the incident particle, M (proton = 1)', ylabel: 'u_p / u_N' });
      ui.ax = ax;
      var clip = clipFor(svg, P);
      el('rect', { x: P.x, y: ax.sy(RHI), width: P.w, height: ax.sy(RLO) - ax.sy(RHI), fill: WARM, 'fill-opacity': 0.16 }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(R), y2: ax.sy(R), stroke: WARM, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, svg);
      txt(svg, P.x + P.w - 8, ax.sy(RHI) - 12, 12, 'end', 'measured 3.3 × 10⁹ / 4.7 × 10⁸ = ' + num(R, 2) + ' (u_N ± 10 %)', halo({ fill: WARM }));
      var pts = [];
      for (var i = 0; i <= 280; i++) { var m = 3 * i / 280; pts.push([ax.sx(m), ax.sy(ratio(m))]); }
      el('path', { d: polyD(pts), fill: 'none', stroke: ACC, 'stroke-width': 2.2, 'clip-path': clip }, svg);
      txt(svg, ax.sx(2.2), ax.sy(ratio(2.2)) + 16, 13, 'middle', '(M + 14) / (M + 1)', halo({ fill: ACC }));
      el('line', { x1: ax.sx(MFIT), x2: ax.sx(MFIT), y1: ax.sy(R), y2: P.y + P.h, stroke: WARM, 'stroke-width': 1.2, 'stroke-dasharray': '2 3' }, svg);
      el('circle', { cx: ax.sx(MFIT), cy: ax.sy(R), r: 5, fill: PAPER, stroke: WARM, 'stroke-width': 2 }, svg);
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1.2 }, svg);
      ui.dot = el('circle', { r: 4.5, fill: ACC }, svg);
      ui.read = txt(svg, W / 2, P.y + P.h + 72, 15, 'middle', '');
    }
    function draw(f) {
      var m = MAt(f), ax = ui.ax, x = ax.sx(m), r = ratio(m);
      ui.cur.setAttribute('x1', px(x)); ui.cur.setAttribute('x2', px(x));
      ui.dot.setAttribute('cx', px(x)); ui.dot.setAttribute('cy', px(ax.sy(r)));
      var inBand = r <= RHI && r >= RLO;
      ui.read.textContent = 'M = ' + num(m, 2) + ':  u_p / u_N = ' + num(r, 2) + (inBand ? '  ·  within the measured range' : '');
    }
    return { frames: END, poster: Math.round(SWEEP * (MFIT - M0) / (M1 - M0)), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     47-10-01 Fig. 4: no single quantum energy gives both recoils
     ===================================================================== */

  scenes['chadwick-quantum'] = function () {
    var E0 = 2, E1 = 100, SWEEP = 10 * FPS, END = SWEEP + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 300 };
    var EH = quantumFor(TP, MP), EN = quantumFor(TN, MN14), ui = {};
    function EAt(f) { return lerp(E0, E1, seg(f, 0, SWEEP)); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 100, y0: 0, y1: 8,
        xticks: [0, 20, 40, 60, 80, 100], yticks: [0, 2, 4, 6, 8],
        xlabel: 'quantum energy hν (MeV)', ylabel: 'largest recoil energy (MeV)' });
      ui.ax = ax;
      var clip = clipFor(svg, P);
      el('rect', { x: P.x, y: P.y, width: ax.sx(EQ_MAX) - P.x, height: P.h, fill: INK, 'fill-opacity': 0.08 }, svg);
      txt(svg, ax.sx(EQ_MAX) + 6, P.y + 16, 12, 'start', '≤ 14 MeV from Be⁹ + α → C¹³', halo({ 'fill-opacity': 0.85 }));
      [[MP, ACC], [MN14, WARM]].forEach(function (c) {
        var pts = [];
        for (var i = 0; i <= 200; i++) { var e = 100 * i / 200; pts.push([ax.sx(e), ax.sy(recoilMax(e, c[0]))]); }
        el('path', { d: polyD(pts), fill: 'none', stroke: c[1], 'stroke-width': 2.2, 'clip-path': clip }, svg);
      });
      txt(svg, ax.sx(46), ax.sy(recoilMax(46, MP)) - 22, 13, 'end', 'hydrogen', halo({ fill: ACC }));
      txt(svg, ax.sx(50), ax.sy(recoilMax(50, MN14)) - 13, 13, 'middle', 'nitrogen', halo({ fill: WARM }));
      el('line', { x1: P.x, x2: ax.sx(EH), y1: ax.sy(TP), y2: ax.sy(TP), stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, svg);
      el('line', { x1: P.x, x2: ax.sx(EN), y1: ax.sy(TN), y2: ax.sy(TN), stroke: WARM, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, svg);
      txt(svg, ax.sx(EQ_MAX) + 6, ax.sy(TP) - 11, 12, 'start', 'observed 5.7 MeV', halo({ fill: ACC }));
      txt(svg, ax.sx(EQ_MAX) + 6, ax.sy(TN) - 11, 12, 'start', 'observed 1.2 MeV', halo({ fill: WARM }));
      el('circle', { cx: ax.sx(EH), cy: ax.sy(TP), r: 5, fill: PAPER, stroke: ACC, 'stroke-width': 2 }, svg);
      el('circle', { cx: ax.sx(EN), cy: ax.sy(TN), r: 5, fill: PAPER, stroke: WARM, 'stroke-width': 2 }, svg);
      txt(svg, ax.sx(EH), ax.sy(TP) - 16, 12, 'middle', num(EH, 0) + ' MeV', halo({ fill: ACC }));
      txt(svg, ax.sx(EN), ax.sy(TN) - 16, 12, 'middle', num(EN, 0) + ' MeV', halo({ fill: WARM }));
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1.2 }, svg);
      ui.dh = el('circle', { r: 4.5, fill: ACC }, svg);
      ui.dn = el('circle', { r: 4.5, fill: WARM }, svg);
      ui.read = txt(svg, W / 2, P.y + P.h + 72, 15, 'middle', '');
    }
    function draw(f) {
      var e = EAt(f), ax = ui.ax, x = ax.sx(e), th = recoilMax(e, MP), tn = recoilMax(e, MN14);
      ui.cur.setAttribute('x1', px(x)); ui.cur.setAttribute('x2', px(x));
      ui.dh.setAttribute('cx', px(x)); ui.dh.setAttribute('cy', px(ax.sy(th)));
      ui.dh.style.visibility = th <= 8 ? 'visible' : 'hidden';
      ui.dn.setAttribute('cx', px(x)); ui.dn.setAttribute('cy', px(ax.sy(tn)));
      ui.read.textContent = 'hν = ' + num(e, 0) + ' MeV:   hydrogen ≤ ' + num(th, th < 1 ? 2 : 1) + ' MeV   nitrogen ≤ ' + num(tn, 2) + ' MeV';
    }
    return { frames: END, poster: Math.round(SWEEP * (55 - E0) / (E1 - E0)), height: 440, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
