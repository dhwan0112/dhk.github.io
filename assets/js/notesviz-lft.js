/*
 * NotesViz ligand-field scenes (Chemistry 36-10-02).
 * Load after notesviz.js and notesviz-cft.js (uses NotesViz.util and NotesViz.ligand).
 *
 * Angular overlap model: a ligand at polar angle theta from z, in the xz plane, raises
 *   d(z2)     by e_sigma [(3 cos^2 theta - 1)/2]^2
 *   d(x2-y2)  by e_sigma (3/4) sin^4 theta
 * Octahedron: e_g* at 3 e_sigma, t2g at 4 e_pi, so  Delta_o = 3 e_sigma - 4 e_pi.
 * Tetrahedron: t2 at (4/3) e_sigma + (8/9) e_pi, e at (8/3) e_pi, so Delta_t = (4/9) Delta_o.
 *
 * Kohn-Sham levels: RKS B3LYP/def2-SVP, PySCF (files/blog/ligand-field-theory/mo_levels.py).
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util || !NV.ligand) return;
  var U = NV.util, scenes = NV.scenes, LG = NV.ligand;
  var el = U.el, txt = LG.txt, st = LG.st, halo = U.halo, clamp = U.clamp, seg = U.seg, smooth = U.smooth;
  var axes = U.axes, FPS = U.FPS, W = U.W;
  var num = LG.num, show = LG.show, lerp = LG.lerp, orbRow = LG.orbRow, proj = LG.proj, place = LG.place;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', AMB = 'var(--nv-warm2)', PAPER = 'var(--nv-paper)';

  function fSigmaZ2(th) { var c = Math.cos(th); return (3 * c * c - 1) / 2; }
  function fSigmaX2(th) { var s = Math.sin(th); return Math.sqrt(3) / 2 * s * s; }
  // AOM energies in units where e_sigma and e_pi are given
  function aom(es, ep) {
    return { oh: { eg: 3 * es, t2g: 4 * ep, delta: 3 * es - 4 * ep },
      td: { t2: 4 / 3 * es + 8 / 9 * ep, e: 8 / 3 * ep, delta: 4 / 3 * es - 16 / 9 * ep } };
  }
  // B3LYP/def2-SVP orbital sets: energy in eV and Mulliken shares
  var KS = [
    { name: '[Co(NH₃)₆]³⁺', lig: 'N + H', sets: [
      { lab: 'e_g*', e: -15.064, d: 0.654, l: 0.346, occ: 0 },
      { lab: 't₂g', e: -21.798, d: 0.943, l: 0.057, occ: 2 },
      { lab: 'e_g', e: -24.321, d: 0.344, l: 0.656, occ: 2 }] },
    { name: 'Cr(CO)₆', lig: 'C + O', sets: [
      { lab: 'e_g*', e: 0.553, d: 0.629, l: 0.371, occ: 0 },
      { lab: 't₂g*', e: -0.349, d: 0.372, l: 0.628, occ: 0 },
      { lab: 't₂g', e: -6.917, d: 0.627, l: 0.373, occ: 2 },
      { lab: 'e_g', e: -12.276, d: 0.285, l: 0.715, occ: 2 }] }
  ];
  LG.aom = aom; LG.fSigmaZ2 = fSigmaZ2; LG.fSigmaX2 = fSigmaX2; LG.KS = KS;

  // an ellipse lobe from the centre toward the projected direction
  function lobe3(parent, pr, dir, len, positive, colour) {
    var o = pr(0, 0, 0), p = pr(dir[0] * len, dir[1] * len, dir[2] * len);
    var dx = p[0] - o[0], dy = p[1] - o[1], L = Math.sqrt(dx * dx + dy * dy), ang = Math.atan2(dy, dx) * 180 / Math.PI;
    return el('ellipse', { cx: ((o[0] + p[0]) / 2).toFixed(1), cy: ((o[1] + p[1]) / 2).toFixed(1), rx: (L / 2).toFixed(1), ry: (L * 0.3).toFixed(1),
      transform: 'rotate(' + ang.toFixed(1) + ' ' + ((o[0] + p[0]) / 2).toFixed(1) + ' ' + ((o[1] + p[1]) / 2).toFixed(1) + ')',
      fill: colour, 'fill-opacity': positive ? 0.5 : 0.07, stroke: colour, 'stroke-width': 1.4, 'stroke-dasharray': positive ? 'none' : '4 3' }, parent);
  }

  /* =====================================================================
     36-10-02 Fig. 1: the six sigma combinations and their metal partners
     ===================================================================== */

  scenes['lf-salc'] = function () {
    var STEP = Math.round(2.6 * FPS), pr = proj(170, 215, 104), ui = { g: [] };
    var DIR = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    var r3 = Math.SQRT1_2;
    var ITEMS = [
      { sym: 'a₁g', metal: '4s', c: [1, 1, 1, 1, 1, 1], norm: '(σ₁ + σ₂ + σ₃ + σ₄ + σ₅ + σ₆)/√6',
        draw: function (g) { var o = pr(0, 0, 0); el('circle', { cx: o[0], cy: o[1], r: 30, fill: ACC, 'fill-opacity': 0.5, stroke: ACC, 'stroke-width': 1.4 }, g); } },
      { sym: 't₁u', metal: '4p(z)', c: [0, 0, 0, 0, 1, -1], norm: '(σ₅ − σ₆)/√2, and two more along x and y',
        draw: function (g) { lobe3(g, pr, [0, 0, 1], 0.55, true, ACC); lobe3(g, pr, [0, 0, -1], 0.55, false, ACC); } },
      { sym: 'e_g', metal: '3d(z²)', c: [-1, -1, -1, -1, 2, 2], norm: '(2σ₅ + 2σ₆ − σ₁ − σ₂ − σ₃ − σ₄)/√12',
        draw: function (g) {
          var o = pr(0, 0, 0);
          el('ellipse', { cx: o[0], cy: o[1], rx: 40, ry: 13, fill: ACC, 'fill-opacity': 0.07, stroke: ACC, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, g);
          lobe3(g, pr, [0, 0, 1], 0.6, true, ACC); lobe3(g, pr, [0, 0, -1], 0.6, true, ACC);
        } },
      { sym: 'e_g', metal: '3d(x²−y²)', c: [1, 1, -1, -1, 0, 0], norm: '(σ₁ + σ₂ − σ₃ − σ₄)/2',
        draw: function (g) {
          lobe3(g, pr, [-1, 0, 0], 0.6, true, ACC); lobe3(g, pr, [0, 1, 0], 0.6, false, ACC); lobe3(g, pr, [0, -1, 0], 0.6, false, ACC); lobe3(g, pr, [1, 0, 0], 0.6, true, ACC);
        } },
      { sym: 't₂g', metal: '3d(xy)', c: [1, 1, 1, 1, 0, 0], none: true, norm: 'each σ orbital meets a + lobe and a − lobe equally: overlap 0',
        draw: function (g) {
          lobe3(g, pr, [-r3, -r3, 0], 0.6, true, AMB); lobe3(g, pr, [-r3, r3, 0], 0.6, false, AMB);
          lobe3(g, pr, [r3, -r3, 0], 0.6, false, AMB); lobe3(g, pr, [r3, r3, 0], 0.6, true, AMB);
        } }
    ];
    var END = ITEMS.length * STEP;
    function build(svg) {
      var o = pr(0, 0, 0);
      DIR.forEach(function (v) { var p = pr(v[0], v[1], v[2]); el('line', { x1: o[0], y1: o[1], x2: p[0], y2: p[1], stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.35 }, svg); });
      [['x', [1.22, 0, 0]], ['y', [0, 1.2, 0]], ['z', [0, 0, 1.22]]].forEach(function (a) { var p = pr(a[1][0], a[1][1], a[1][2]); txt(svg, p[0], p[1], 12, 'middle', a[0], { 'fill-opacity': 0.7 }); });
      ITEMS.forEach(function (it) {
        var g = el('g', null, svg);
        // back ligand first, then metal orbital, then the rest
        function lig(i) {
          var v = DIR[i], c = it.c[i], p = pr(v[0], v[1], v[2]); if (!c) { el('circle', { cx: p[0], cy: p[1], r: 4, fill: INK, 'fill-opacity': 0.35 }, g); return; }
          var r = 9 + 5 * Math.abs(c), pos = c > 0, col = it.none ? INK : WARM;
          el('circle', { cx: p[0], cy: p[1], r: r, fill: col, 'fill-opacity': pos ? 0.55 : 0.07, stroke: col, 'stroke-width': 1.5, 'stroke-dasharray': pos ? 'none' : '4 3' }, g);
          txt(g, p[0], p[1], 13, 'middle', pos ? '+' : '−', { fill: pos ? PAPER : col });
        }
        lig(1); it.draw(g); [2, 3, 4, 5, 0].forEach(lig);
        ui.g.push(g);
      });
      var TX = 352;
      txt(svg, TX, 70, 13, 'start', 'ligand σ set', { 'fill-opacity': 0.75 });
      txt(svg, TX + 104, 70, 13, 'start', 'metal orbital', { 'fill-opacity': 0.75 });
      el('line', { x1: TX, x2: 588, y1: 84, y2: 84, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5 }, svg);
      var rows = [['a₁g  (1)', '4s'], ['t₁u  (3)', '4p:  x, y, z'], ['e_g  (2)', '3d:  z², x²−y²'], ['none', '3d:  xy, xz, yz']];
      ui.rows = rows.map(function (r, i) {
        var g = el('g', null, svg), y = 108 + i * 30;
        txt(g, TX, y, 14, 'start', r[0]); txt(g, TX + 104, y, 13, 'start', r[1]);
        return g;
      });
      ui.mark = el('rect', { x: TX - 8, width: 244, height: 26, fill: ACC, 'fill-opacity': 0.12 }, svg);
      txt(svg, TX, 250, 12, 'start', 'filled circle: + sign', { 'fill-opacity': 0.75 });
      txt(svg, TX, 270, 12, 'start', 'dashed circle: − sign', { 'fill-opacity': 0.75 });
      txt(svg, TX, 290, 12, 'start', 'size: weight in the combination', { 'fill-opacity': 0.75 });
      ui.read = txt(svg, W / 2, 398, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 424, 13, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var k = clamp(Math.floor(f / STEP), 0, ITEMS.length - 1), it = ITEMS[k], row = [0, 1, 2, 2, 3][k];
      ui.g.forEach(function (g, i) { show(g, i === k); });
      ui.mark.setAttribute('y', 108 + row * 30 - 13);
      st(ui.read, it.none ? it.metal + '  ·  no σ partner, symmetry ' + it.sym : it.sym + ' combination  ↔  metal ' + it.metal);
      st(ui.read2, it.norm);
    }
    return { frames: END, poster: 3 * STEP + 5, height: 446, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-02 Fig. 2: sigma-only molecular orbital diagram of ML6
     ===================================================================== */

  scenes['lf-mo'] = function () {
    var XM = 96, XC = 300, XL = 508;
    var M = { d: 268, s: 176, p: 118 }, LY = 372;
    var MO = [
      { k: 'a1g', lab: 'a₁g', n: 1, y: 452, from: ['s'], bond: true }, { k: 't1u', lab: 't₁u', n: 3, y: 428, from: ['p'], bond: true },
      { k: 'eg', lab: 'e_g', n: 2, y: 402, from: ['d'], bond: true }, { k: 't2g', lab: 't₂g', n: 3, y: 282, from: ['d'], non: true },
      { k: 'egs', lab: 'e_g*', n: 2, y: 208, from: ['d'] }, { k: 'a1gs', lab: 'a₁g*', n: 1, y: 112, from: ['s'] },
      { k: 't1us', lab: 't₁u*', n: 3, y: 66, from: ['p'] }];
    var T1 = 2 * FPS, TS = Math.round(1.3 * FPS), T2 = T1 + 4 * TS, T3 = T2 + 2 * FPS, T4 = T3 + 2 * FPS, END = T4 + 4 * FPS;
    var ui = { mo: {}, links: {} };
    function build(svg) {
      txt(svg, XM, 28, 13, 'middle', 'metal', { 'fill-opacity': 0.8 });
      txt(svg, XC, 28, 13, 'middle', 'ML₆ molecular orbitals', { 'fill-opacity': 0.8 });
      txt(svg, XL, 28, 13, 'middle', 'six ligand σ orbitals', { 'fill-opacity': 0.8 });
      ui.md = orbRow(svg, XM, M.d, 5, { w: 18, gap: 5 }); txt(svg, XM - 66, M.d, 13, 'end', '3d');
      ui.ms = orbRow(svg, XM, M.s, 1, { w: 18 }); txt(svg, XM - 66, M.s, 13, 'end', '4s');
      ui.mp = orbRow(svg, XM, M.p, 3, { w: 18, gap: 5 }); txt(svg, XM - 66, M.p, 13, 'end', '4p');
      ui.lig = orbRow(svg, XL, LY, 6, { w: 18, gap: 5, colour: WARM });
      txt(svg, XL, LY + 24, 12, 'middle', 'a₁g + t₁u + e_g', { fill: WARM });
      var rows = { d: ui.md, s: ui.ms, p: ui.mp };
      MO.forEach(function (m) {
        var g = el('g', null, svg), col = m.non ? AMB : m.bond ? WARM : ACC;
        if (!m.non) {
          var r = rows[m.from[0]];
          el('line', { x1: r.x1 + 4, y1: r.y, x2: XC - 52, y2: m.y, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.45 }, g);
          el('line', { x1: ui.lig.x0 - 4, y1: LY, x2: XC + 52, y2: m.y, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.45 }, g);
        } else {
          el('line', { x1: ui.md.x1 + 4, y1: M.d, x2: XC - 52, y2: m.y, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.45 }, g);
        }
        var row = orbRow(g, XC, m.y, m.n, { w: 22, gap: 6, colour: col });
        txt(g, row.x1 + 10, m.y, 13, 'start', m.lab, halo({ fill: col }));
        ui.mo[m.k] = row; ui.links[m.k] = g;
      });
      ui.brace = el('g', null, svg);
      el('line', { x1: XC - 70, x2: XC - 70, y1: 208, y2: 282, stroke: INK, 'stroke-width': 1.3 }, ui.brace);
      el('line', { x1: XC - 75, x2: XC - 65, y1: 208, y2: 208, stroke: INK, 'stroke-width': 1.3 }, ui.brace);
      el('line', { x1: XC - 75, x2: XC - 65, y1: 282, y2: 282, stroke: INK, 'stroke-width': 1.3 }, ui.brace);
      txt(ui.brace, XC - 78, 245, 14, 'end', 'Δo', halo());
      ui.read = txt(svg, W / 2, 492, 15, 'middle', '');
    }
    function draw(f) {
      var groups = [['a1g', 'a1gs'], ['t1u', 't1us'], ['eg', 'egs'], ['t2g']];
      groups.forEach(function (ks, i) { ks.forEach(function (k) { show(ui.links[k], f >= T1 + i * TS); }); });
      var filled = f >= T2, dfill = f >= T3;
      ui.lig.occ(filled ? [0, 0, 0, 0, 0, 0] : [2, 2, 2, 2, 2, 2]);
      ui.md.occ(dfill ? [0, 0, 0, 0, 0] : [2, 2, 2, 0, 0]);
      ui.mo.a1g.occ(filled ? [2] : [0]); ui.mo.t1u.occ(filled ? [2, 2, 2] : [0, 0, 0]); ui.mo.eg.occ(filled ? [2, 2] : [0, 0]);
      ui.mo.t2g.occ(dfill ? [2, 2, 2] : [0, 0, 0]);
      show(ui.brace, f >= T4);
      var step = f < T1 ? -1 : Math.min(3, Math.floor((f - T1) / TS));
      st(ui.read, f < T1 ? 'metal 3d⁶ (Co³⁺) and twelve σ electrons on six ligands'
        : f < T2 ? ['4s with the a₁g combination', '4p with the t₁u combinations', 'd(z²), d(x²−y²) with the e_g combinations', 'd(xy), d(xz), d(yz): no partner, left as they are'][step]
        : f < T3 ? 'twelve ligand electrons fill the six bonding orbitals'
        : f < T4 ? 'six metal electrons go into t₂g: 18 electrons in all'
        : 'the gap between t₂g and e_g* is the Δo of crystal field theory');
    }
    return { frames: END, poster: END - 1, height: 516, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-02 Fig. 3: pi donors lower the gap, pi acceptors raise it
     ===================================================================== */

  scenes['lf-pi'] = function () {
    var HOLD = 3 * FPS, MOVE = 2 * FPS, END = 3 * HOLD + 3 * MOVE;
    var XM = 120, XC = 300, XL = 480, YE = 110, YT = 250, SH = 46, YD = 340, YA = 160, ui = {};
    // p = +1 donor, 0 sigma only, -1 acceptor
    function pOf(f) {
      if (f < HOLD) return 0;
      if (f < HOLD + MOVE) return smooth(seg(f, HOLD, HOLD + MOVE));
      if (f < 2 * HOLD + MOVE) return 1;
      if (f < 2 * HOLD + 3 * MOVE) return 1 - 2 * smooth(seg(f, 2 * HOLD + MOVE, 2 * HOLD + 3 * MOVE));
      return -1;
    }
    function build(svg) {
      txt(svg, XM, 40, 13, 'middle', 'after σ bonding', { 'fill-opacity': 0.8 });
      txt(svg, XC, 40, 13, 'middle', 'with π bonding', { 'fill-opacity': 0.8 });
      txt(svg, XL, 40, 13, 'middle', 'ligand π orbitals', { 'fill-opacity': 0.8 });
      orbRow(svg, XM, YE, 2, { colour: ACC }); txt(svg, XM - 50, YE, 13, 'end', 'e_g*', { fill: ACC });
      orbRow(svg, XM, YT, 3, { colour: AMB }); txt(svg, XM - 62, YT, 13, 'end', 't₂g', { fill: AMB });
      orbRow(svg, XC, YE, 2, { colour: ACC });
      el('line', { x1: XM + 42, y1: YE, x2: XC - 42, y2: YE, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.45 }, svg);
      ui.t = orbRow(svg, XC, YT, 3, { colour: AMB });
      ui.partner = orbRow(svg, XC, YT, 3, { colour: WARM });
      ui.don = orbRow(svg, XL, YD, 3, { colour: WARM }); ui.don.occ([2, 2, 2]);
      ui.acc = orbRow(svg, XL, YA, 3, { colour: WARM });
      ui.donTag = txt(svg, XL, YD + 24, 12, 'middle', 'filled π (Cl⁻, OH⁻)', { fill: WARM });
      ui.accTag = txt(svg, XL, YA - 22, 12, 'middle', 'empty π* (CO, CN⁻)', { fill: WARM });
      ui.l1 = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.45 }, svg);
      ui.l2 = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.45 }, svg);
      ui.l3 = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.45 }, svg);
      ui.l4 = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.45 }, svg);
      ui.bar = el('line', { x1: XC + 70, x2: XC + 70, y1: YE, stroke: INK, 'stroke-width': 1.4 }, svg);
      ui.barTag = txt(svg, XC + 78, 0, 14, 'start', 'Δo', halo());
      ui.ref = el('line', { x1: XC - 50, x2: XC + 50, y1: YT, y2: YT, stroke: AMB, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, svg);
      ui.read = txt(svg, W / 2, 404, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 430, 13, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function link(l, x1, y1, x2, y2) { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); }
    function draw(f) {
      var p = pOf(f), yt = YT - SH * p, don = Math.max(p, 0), acc = Math.max(-p, 0);
      ui.t.moveTo(yt);
      // partner orbital: mostly ligand; below the donor level for a donor, above the acceptor level for an acceptor
      var yp = p >= 0 ? YD + 26 * don : YA - 26 * acc;
      ui.partner.moveTo(yp); ui.partner.occ(p > 0 ? [2, 2, 2] : [0, 0, 0]);
      ui.partner.g.style.opacity = Math.abs(p).toFixed(2);
      [ui.don.g, ui.donTag].forEach(function (n) { n.style.opacity = don.toFixed(2); });
      [ui.acc.g, ui.accTag].forEach(function (n) { n.style.opacity = acc.toFixed(2); });
      link(ui.l1, XM + 54, YT, XC - 54, yt);
      var ly = p >= 0 ? YD : YA;
      link(ui.l2, XL - 54, ly, XC + 54, yt); link(ui.l3, XL - 54, ly, XC + 54, yp); link(ui.l4, XM + 54, YT, XC - 54, yp);
      [ui.l2, ui.l3, ui.l4].forEach(function (l) { l.style.opacity = Math.abs(p).toFixed(2); });
      ui.bar.setAttribute('y2', yt); ui.barTag.setAttribute('y', (YE + yt) / 2);
      st(ui.read, Math.abs(p) < 0.02 ? 'σ only (NH₃): t₂g stays on the metal  ·  Δo = 3e_σ'
        : p > 0 ? 'π donor: t₂g is the antibonding partner and rises'
        : 'π acceptor: t₂g is the bonding partner and falls');
      st(ui.read2, Math.abs(p) < 0.02 ? '' : p > 0 ? 'Δo = 3e_σ − 4e_π with e_π > 0  ·  the filled ligand π level goes down'
        : 'Δo = 3e_σ − 4e_π with e_π < 0  ·  t₂g electrons spread onto π* (back-donation)');
    }
    return { frames: END, poster: END - 1, height: 452, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-02 Fig. 4: angular overlap of one sigma ligand with d(z2) and d(x2-y2)
     ===================================================================== */

  scenes['lf-aom'] = function () {
    var CX = 150, CY = 205, L = 96, RL = 128, RUN = 8 * FPS, HOLD = 5 * FPS, END = RUN + HOLD;
    var P = { x: 356, y: 66, w: 200, h: 250 }, ui = {};
    var MAGIC = Math.acos(1 / Math.sqrt(3));
    function build(svg) {
      txt(svg, CX, 40, 13, 'middle', 'xz plane, d(z²)', { 'fill-opacity': 0.8 });
      el('line', { x1: CX, x2: CX, y1: CY - 150, y2: CY + 150, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, svg);
      el('line', { x1: CX - 140, x2: CX + 140, y1: CY, y2: CY, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, svg);
      txt(svg, CX + 8, CY - 146, 12, 'start', 'z', { 'fill-opacity': 0.7 }); txt(svg, CX + 140, CY + 12, 12, 'end', 'x', { 'fill-opacity': 0.7 });
      // angular function of z2 in the xz plane; angle a measured from +x, theta from +z
      LG.lobes(svg, CX, CY, L, function (a) { var c = Math.sin(a); return (3 * c * c - 1) / 2; }, ACC);
      [MAGIC, Math.PI - MAGIC].forEach(function (t) {
        el('line', { x1: CX - 150 * Math.sin(t), y1: CY + 150 * Math.cos(t), x2: CX + 150 * Math.sin(t), y2: CY - 150 * Math.cos(t), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.5 }, svg);
      });
      el('circle', { cx: CX, cy: CY, r: RL, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.2 }, svg);
      ui.ray = el('line', { x1: CX, y1: CY, stroke: WARM, 'stroke-width': 1.4 }, svg);
      ui.lig = LG.ligandDot(svg);
      ui.th = txt(svg, CX + 16, CY - 26, 13, 'start', '', halo());
      var ax = axes(svg, P, { x0: 0, x1: 90, y0: 0, y1: 1.05, xticks: [0, 30, 60, 90], yticks: [0, 0.25, 0.5, 0.75, 1], xlabel: 'θ from the z axis (degrees)', ylabel: 'energy / e_σ' });
      ui.ax = ax; LG.subs(svg);
      var d1 = '', d2 = '';
      for (var i = 0; i <= 90; i++) {
        var t = i * Math.PI / 180;
        d1 += (i ? 'L' : 'M') + ax.sx(i).toFixed(1) + ' ' + ax.sy(Math.pow(fSigmaZ2(t), 2)).toFixed(1);
        d2 += (i ? 'L' : 'M') + ax.sx(i).toFixed(1) + ' ' + ax.sy(Math.pow(fSigmaX2(t), 2)).toFixed(1);
      }
      el('path', { d: d1, fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, svg);
      el('path', { d: d2, fill: 'none', stroke: AMB, 'stroke-width': 2.2 }, svg);
      txt(svg, ax.sx(8), ax.sy(0.9), 12, 'start', 'd(z²)', halo({ fill: ACC }));
      txt(svg, ax.sx(86), ax.sy(0.86), 12, 'end', 'd(x²−y²)', halo({ fill: AMB }));
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5 }, svg);
      ui.p1 = el('circle', { r: 4.5, fill: ACC }, svg); ui.p2 = el('circle', { r: 4.5, fill: AMB }, svg);
      ui.read = txt(svg, W / 2, 392, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 418, 14, 'middle', '', { 'fill-opacity': 0.9 });
      ui.read3 = txt(svg, W / 2, 442, 14, 'middle', '', { 'fill-opacity': 0.9 });
    }
    function draw(f) {
      var u = clamp(f / RUN, 0, 1), deg = 90 * u, t = deg * Math.PI / 180, ax = ui.ax;
      var x = CX + RL * Math.sin(t), y = CY - RL * Math.cos(t);
      place(ui.lig, [x, y]); ui.ray.setAttribute('x2', x); ui.ray.setAttribute('y2', y);
      st(ui.th, 'θ = ' + num(deg, 1) + '°');
      var a = Math.pow(fSigmaZ2(t), 2), b = Math.pow(fSigmaX2(t), 2);
      ui.cur.setAttribute('x1', ax.sx(deg)); ui.cur.setAttribute('x2', ax.sx(deg));
      ui.p1.setAttribute('cx', ax.sx(deg)); ui.p1.setAttribute('cy', ax.sy(a));
      ui.p2.setAttribute('cx', ax.sx(deg)); ui.p2.setAttribute('cy', ax.sy(b));
      st(ui.read, 'one ligand raises d(z²) by ' + num(a, 3) + ' e_σ and d(x²−y²) by ' + num(b, 3) + ' e_σ');
      var done = f >= RUN;
      st(ui.read2, done ? 'octahedron:  d(z²) = 2 × 1 + 4 × ¼ = 3 e_σ   ·   d(x²−y²) = 4 × ¾ = 3 e_σ' : Math.abs(deg - 54.74) < 2 ? 'θ = 54.7°: the ligand sits on the node of d(z²)' : '');
      st(ui.read3, done ? 'tetrahedron: every ligand at 54.7° from z, so d(z²) gets nothing from σ' : '');
    }
    return { frames: END, poster: END - 1, height: 464, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-02 Fig. 5: Kohn-Sham levels and metal d share of two d6 complexes
     ===================================================================== */

  scenes['lf-computed'] = function () {
    var STEP = Math.round(1.5 * FPS), NS = KS[0].sets.length + KS[1].sets.length, END = NS * STEP + 4 * FPS;
    var Y0 = 290, SC = 21, PX = [34, 334], ui = { rows: [] };
    function build(svg) {
      KS.forEach(function (c, ci) {
        var x = PX[ci], ref = c.sets.filter(function (s) { return s.lab === 't₂g'; })[0].e;
        txt(svg, x + 116, 34, 15, 'middle', c.name);
        txt(svg, x + 44, 60, 11, 'middle', 'eV from t₂g', { 'fill-opacity': 0.75 });
        txt(svg, x + 158, 60, 11, 'middle', 'metal d  |  ' + c.lig, { 'fill-opacity': 0.75 });
        c.sets.forEach(function (s) {
          var g = el('g', null, svg), y = Y0 - (s.e - ref) * SC, col = s.lab.indexOf('*') > 0 && s.lab[0] === 'e' ? ACC : s.lab[0] === 't' ? AMB : WARM;
          el('line', { x1: x + 20, x2: x + 68, y1: y, y2: y, stroke: col, 'stroke-width': 2.4 }, g);
          if (s.occ) { LG.spin(g, x + 39, y, true); LG.spin(g, x + 49, y, false); }
          txt(g, x + 14, y, 13, 'end', s.lab, { fill: col });
          txt(g, x + 74, y - 12, 11, 'start', LG.sgn(s.e - ref, 2), { 'fill-opacity': 0.8 });
          var bx = x + 108, bw = 100;
          el('rect', { x: bx, y: y - 8, width: (bw * s.d).toFixed(1), height: 16, fill: ACC }, g);
          el('rect', { x: (bx + bw * s.d).toFixed(1), y: y - 8, width: (bw * s.l).toFixed(1), height: 16, fill: WARM, 'fill-opacity': 0.55 }, g);
          el('rect', { x: bx, y: y - 8, width: bw, height: 16, fill: 'none', stroke: INK, 'stroke-width': 0.8 }, g);
          txt(g, bx + bw + 6, y, 12, 'start', Math.round(100 * s.d) + ' %');
          ui.rows.push({ g: g, c: c, s: s, ref: ref });
        });
      });
      el('line', { x1: W / 2 + 6, x2: W / 2 + 6, y1: 24, y2: 410, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.25 }, svg);
      ui.read = txt(svg, W / 2, 436, 15, 'middle', '');
    }
    function draw(f) {
      // reveal from the bottom level upward within each complex
      var order = [2, 1, 0, 6, 5, 4, 3], n = clamp(Math.floor(f / STEP) + 1, 1, NS);
      ui.rows.forEach(function (r) { show(r.g, false); });
      for (var i = 0; i < n; i++) show(ui.rows[order[i]].g, true);
      var r = ui.rows[order[n - 1]];
      st(ui.read, f >= NS * STEP ? 't₂g: 94 % metal d with NH₃, 63 % with CO (the rest is on CO π*)'
        : r.c.name + '  ' + r.s.lab + ':  ' + num(r.s.e, 2) + ' eV, ' + Math.round(100 * r.s.d) + ' % metal d');
    }
    return { frames: END, poster: END - 1, height: 462, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
