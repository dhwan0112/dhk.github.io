/*
 * NotesViz Jahn-Teller scenes (Chemistry 36-10-03).
 * Load after notesviz.js and notesviz-cft.js (uses NotesViz.util and NotesViz.ligand).
 *
 * Tetragonal distortion at fixed mean bond length: axial = R0 + 2d, equatorial = R0 - d.
 * Level energies in jt-tetragonal: point-charge model of notesviz-cft.js with the Cu2+ UHF
 * radial averages and six unit charges (a model, not a fit to any complex).
 *
 * E x e problem in the plane of the two e_g distortions (Q_theta, Q_epsilon) = rho (cos phi, sin phi):
 *   E = K rho^2 / 2  -+  A rho  -  beta cos(3 phi) on the lower sheet
 *   rho0 = A / K,  E_JT = A^2 / (2K),  three minima at phi = 0, 120, 240 degrees for beta > 0
 *   bond changes: dz ~ cos(phi), dx ~ cos(phi - 120 deg), dy ~ cos(phi + 120 deg)
 *
 * jt-scan reads files/blog/jahn-teller-effect/cu_aqua_scan.json (UKS B3LYP/def2-SVP, PySCF).
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util || !NV.ligand) return;
  var U = NV.util, scenes = NV.scenes, LG = NV.ligand;
  var el = U.el, txt = LG.txt, st = LG.st, halo = U.halo, clamp = U.clamp, seg = U.seg, smooth = U.smooth;
  var axes = U.axes, FPS = U.FPS, W = U.W;
  var num = LG.num, sgn = LG.sgn, show = LG.show, lerp = LG.lerp, orbRow = LG.orbRow, proj = LG.proj, place = LG.place, sup = LG.sup;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', AMB = 'var(--nv-warm2)', PAPER = 'var(--nv-paper)';
  var HCM = 219474.6313632;

  // strength of the first-order effect for n d electrons in an octahedron
  function classify(n, lowSpin) {
    var s = LG.fill(n, lowSpin);
    var egUneven = s.nHi === 1 || s.nHi === 3, t2Uneven = [1, 2, 4, 5].indexOf(s.nLo) >= 0;
    return { fill: s, kind: egUneven ? 'strong' : t2Uneven ? 'weak' : 'none' };
  }
  function bondChange(phi) { return { z: Math.cos(phi), x: Math.cos(phi - 2 * Math.PI / 3), y: Math.cos(phi + 2 * Math.PI / 3) }; }
  // vertex of the parabola through three points
  function vertex(p) {
    var x1 = p[0][0], x2 = p[1][0], x3 = p[2][0], y1 = p[0][1], y2 = p[1][1], y3 = p[2][1];
    var d = (x1 - x2) * (x1 - x3) * (x2 - x3);
    var a = (x3 * (y2 - y1) + x2 * (y1 - y3) + x1 * (y3 - y2)) / d, b = (x3 * x3 * (y1 - y2) + x2 * x2 * (y3 - y1) + x1 * x1 * (y2 - y3)) / d;
    var c = (x2 * x3 * (x2 - x3) * y1 + x3 * x1 * (x3 - x1) * y2 + x1 * x2 * (x1 - x2) * y3) / d;
    var xv = -b / (2 * a);
    return { x: xv, y: c - b * b / (4 * a) };
  }
  function minimum(rows) {
    var k = 0; rows.forEach(function (r, i) { if (r.e < rows[k].e) k = i; });
    k = clamp(k, 1, rows.length - 2);
    return vertex([[rows[k - 1].d, rows[k - 1].e], [rows[k].d, rows[k].e], [rows[k + 1].d, rows[k + 1].e]]);
  }
  LG.classify = classify; LG.bondChange = bondChange; LG.vertex = vertex;

  // octahedron with adjustable bond lengths; returns update(lz, lx, ly)
  function octahedron(svg, cx, cy, s) {
    var pr = proj(cx, cy, s), o = pr(0, 0, 0);
    var DIR = [[-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [1, 0, 0]];
    var bonds = [], dots = [];
    DIR.forEach(function (v, i) {
      if (i === 5) el('circle', { cx: o[0], cy: o[1], r: 7, fill: INK }, svg);
      bonds.push(el('line', { x1: o[0], y1: o[1], stroke: INK, 'stroke-width': 1.6 }, svg));
      dots.push(LG.ligandDot(svg, 8));
    });
    return function (lz, lx, ly) {
      DIR.forEach(function (v, i) {
        var len = v[2] ? lz : v[0] ? lx : ly, p = pr(v[0] * len, v[1] * len, v[2] * len);
        bonds[i].setAttribute('x2', p[0].toFixed(1)); bonds[i].setAttribute('y2', p[1].toFixed(1));
        place(dots[i], p);
      });
    };
  }

  /* =====================================================================
     36-10-03 Fig. 2: tetragonal distortion and the d9 levels
     ===================================================================== */

  scenes['jt-tetragonal'] = function () {
    var R0 = 2.09, DMAX = 0.12, PERIOD = 12 * FPS, END = PERIOD + FPS;
    var X = 452, Y0 = 215, SC = 150 / 12000, ui = {};
    var ROWS = [{ k: 'x2y2', lab: 'x²−y²', n: 1, col: ACC, dx: -34 }, { k: 'z2', lab: 'z²', n: 1, col: ACC, dx: 34 },
      { k: 'xy', lab: 'xy', n: 1, col: AMB, dx: -34 }, { k: 'xz', lab: 'xz, yz', n: 2, col: AMB, dx: 34 }];
    function dOf(f) { return DMAX * Math.sin(2 * Math.PI * clamp(f, 0, PERIOD) / PERIOD); }
    function build(svg) {
      ui.oct = octahedron(svg, 150, 215, 62);
      ui.geo = txt(svg, 150, 386, 13, 'middle', '');
      el('line', { x1: 330, x2: 330, y1: 50, y2: 380, stroke: INK, 'stroke-width': 1.1 }, svg);
      txt(svg, 316, 215, 13, 'middle', 'energy', { transform: 'rotate(-90 316 215)' });
      el('line', { x1: 330, x2: 574, y1: Y0, y2: Y0, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 3', 'stroke-opacity': 0.5 }, svg);
      ui.rows = ROWS.map(function (r) {
        var row = orbRow(svg, X + r.dx, Y0, r.n, { colour: r.col, w: 24, gap: 6 });
        row.tag = txt(svg, X + r.dx, 0, 12, 'middle', r.lab, halo({ fill: r.col }));
        row.def = r;
        return row;
      });
      var yb = Y0 + 2000 * SC;
      el('line', { x1: 584, x2: 584, y1: Y0, y2: yb, stroke: INK, 'stroke-width': 1.4 }, svg);
      el('line', { x1: 580, x2: 588, y1: yb, y2: yb, stroke: INK, 'stroke-width': 1.4 }, svg);
      el('line', { x1: 580, x2: 588, y1: Y0, y2: Y0, stroke: INK, 'stroke-width': 1.4 }, svg);
      txt(svg, 590, Y0 - 7, 11, 'end', '2000 cm⁻¹', { 'fill-opacity': 0.8 });
      ui.read = txt(svg, W / 2, 418, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 442, 13, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var d = dOf(f), ax = R0 + 2 * d, eq = R0 - d, e = LG.tetragonalCm(LG.RAD.Cu2, eq, ax);
      ui.oct(1.3 * ax / R0, 1.3 * eq / R0, 1.3 * eq / R0);
      var holeX = e.x2y2 >= e.z2, top = holeX ? e.x2y2 : e.z2;
      ui.rows.forEach(function (row) {
        var k = row.def.k, y = Y0 - e[k] * SC;
        row.moveTo(y);
        row.tag.setAttribute('y', y + (k === 'z2' || k === 'x2y2' ? -18 : 20));
        var single = (k === 'x2y2' && holeX) || (k === 'z2' && !holeX);
        row.occ(row.def.n === 2 ? [2, 2] : [single ? 1 : 2]);
      });
      st(ui.geo, 'axial ' + num(ax, 2) + ' Å  ·  equatorial ' + num(eq, 2) + ' Å');
      var eg0 = LG.tetragonalCm(LG.RAD.Cu2, R0, R0).z2;
      st(ui.read, Math.abs(d) < 0.004 ? 'regular octahedron: x²−y² and z² degenerate'
        : (d > 0 ? 'elongated' : 'compressed') + ': the single electron is in ' + (holeX ? 'x²−y²' : 'z²') + ', the pair in ' + (holeX ? 'z²' : 'x²−y²'));
      st(ui.read2, 'd⁹ energy from the split of the upper pair: ' + sgn(-(top - eg0), 0) + ' cm⁻¹ (point-charge model)');
    }
    return { frames: END, poster: Math.round(PERIOD / 4), height: 462, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-03 Fig. 1: which d counts are degenerate in an octahedron
     ===================================================================== */

  scenes['jt-configs'] = function () {
    var CELLS = [], n;
    for (n = 1; n <= 9; n++) CELLS.push({ n: n, low: false });
    for (n = 4; n <= 7; n++) CELLS.push({ n: n, low: true });
    var STEP = Math.round(1.3 * FPS), END = CELLS.length * STEP + 4 * FPS;
    var X0 = 74, CW = 58, YR = [128, 286], COL = { strong: WARM, weak: AMB, none: INK }, ui = { cells: [] };
    var TEXT = { strong: 'e_g unevenly filled: strong effect', weak: 't₂g unevenly filled: weak effect', none: 'both sets evenly filled: no first-order effect' };
    function build(svg) {
      txt(svg, 26, YR[0], 13, 'middle', 'high spin', { transform: 'rotate(-90 26 ' + YR[0] + ')' });
      txt(svg, 26, YR[1], 13, 'middle', 'low spin', { transform: 'rotate(-90 26 ' + YR[1] + ')' });
      for (var k = 1; k <= 9; k++) txt(svg, X0 + (k - 1) * CW, 44, 14, 'middle', 'd' + sup(k));
      CELLS.forEach(function (c) {
        var x = X0 + (c.n - 1) * CW, y = YR[c.low ? 1 : 0], cl = classify(c.n, c.low), g = el('g', null, svg);
        var box = el('rect', { x: x - CW / 2 + 3, y: y - 62, width: CW - 6, height: 124, rx: 4, fill: COL[cl.kind], 'fill-opacity': cl.kind === 'none' ? 0 : 0.1,
          stroke: COL[cl.kind], 'stroke-width': cl.kind === 'none' ? 0.8 : 2, 'stroke-opacity': cl.kind === 'none' ? 0.4 : 1 }, g);
        var e = orbRow(svg, x, y - 30, 2, { w: 14, gap: 6, colour: ACC, sp: 3 }), t = orbRow(svg, x, y + 30, 3, { w: 12, gap: 6, colour: AMB, sp: 3 });
        e.occ(cl.fill.hi); t.occ(cl.fill.lo);
        ui.cells.push({ c: c, cl: cl, box: g, x: x, y: y });
      });
      ui.cur = el('rect', { width: CW - 2, height: 132, rx: 5, fill: 'none', stroke: INK, 'stroke-width': 1.6, 'stroke-dasharray': '5 3' }, svg);
      [['strong', 70], ['weak', 250], ['none', 420]].forEach(function (l) {
        el('rect', { x: l[1], y: 372, width: 16, height: 16, rx: 3, fill: COL[l[0]], 'fill-opacity': l[0] === 'none' ? 0 : 0.1, stroke: COL[l[0]], 'stroke-width': l[0] === 'none' ? 0.8 : 2 }, svg);
        txt(svg, l[1] + 24, 380, 12, 'start', l[0] === 'strong' ? 'e_g uneven' : l[0] === 'weak' ? 't₂g uneven' : 'no degeneracy');
      });
      ui.read = txt(svg, W / 2, 420, 15, 'middle', '');
    }
    function draw(f) {
      var k = Math.floor(f / STEP), done = k >= CELLS.length; k = clamp(k, 0, CELLS.length - 1);
      ui.cells.forEach(function (o, i) { show(o.box, done || i <= k); });
      var o = ui.cells[k];
      show(ui.cur, !done);
      ui.cur.setAttribute('x', o.x - CW / 2 + 1); ui.cur.setAttribute('y', o.y - 66);
      st(ui.read, done ? 'strong: high-spin d⁴, low-spin d⁷, d⁹  ·  none: d³, high-spin d⁵, low-spin d⁶, d⁸'
        : 'd' + sup(o.c.n) + (o.c.n >= 4 && o.c.n <= 7 ? (o.c.low ? ' low spin' : ' high spin') : '') + ', t₂g' + sup(o.cl.fill.nLo) + ' e_g' + sup(o.cl.fill.nHi) + ':  ' + TEXT[o.cl.kind]);
    }
    return { frames: END, poster: END - 1, height: 446, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-03 Fig. 3: the two energy sheets and the warped trough
     ===================================================================== */

  scenes['jt-hat'] = function () {
    var T1 = 3 * FPS, T2 = T1 + 4 * FPS, T3 = T2 + 2 * FPS, LAP = 12 * FPS, END = T3 + LAP + FPS;
    var P = { x: 62, y: 60, w: 226, h: 250 }, CX = 450, CY = 170, R = 78, BETA = 0.12, ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: -2.6, x1: 2.6, y0: -0.8, y1: 3.2, xticks: [{ v: -2, l: '−2' }, { v: -1, l: '−1' }, 0, 1, 2], yticks: [{ v: -0.5, l: '−E_JT' }, 0, 1, 2, 3],
        xlabel: 'Q_θ / ρ₀', ylabel: 'energy / (2 E_JT)' });
      LG.subs(svg);
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, svg);
      ui.s1 = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, svg);
      ui.s2 = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2.2 }, svg);
      ui.m1 = el('circle', { r: 4.5, fill: INK }, svg); ui.m2 = el('circle', { r: 4.5, fill: INK }, svg);
      ui.cmp = txt(svg, ax.sx(-1), ax.sy(-0.5) + 16, 11, 'middle', 'compressed', halo({ 'fill-opacity': 0.85 }));
      ui.elo = txt(svg, ax.sx(1), ax.sy(-0.5) + 16, 11, 'middle', 'elongated', halo({ 'fill-opacity': 0.85 }));
      // trough seen from above
      ui.top = el('g', null, svg);
      txt(ui.top, CX, 44, 12, 'middle', 'the trough from above', { 'fill-opacity': 0.8 });
      el('line', { x1: CX - R - 30, x2: CX + R + 30, y1: CY, y2: CY, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, ui.top);
      el('line', { x1: CX, x2: CX, y1: CY - R - 30, y2: CY + R + 30, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, ui.top);
      txt(ui.top, CX + R + 32, CY + 12, 11, 'end', 'Q_θ', { 'fill-opacity': 0.75 }); txt(ui.top, CX + 6, CY - R - 28, 11, 'start', 'Q_ε', { 'fill-opacity': 0.75 });
      // ring coloured by the warping: thick where the energy is low
      for (var i = 0; i < 120; i++) {
        var a0 = 2 * Math.PI * i / 120, a1 = 2 * Math.PI * (i + 1.2) / 120, w = Math.cos(3 * (a0 + a1) / 2);
        el('path', { d: 'M' + (CX + R * Math.cos(a0)).toFixed(1) + ' ' + (CY - R * Math.sin(a0)).toFixed(1) + 'L' + (CX + R * Math.cos(a1)).toFixed(1) + ' ' + (CY - R * Math.sin(a1)).toFixed(1),
          stroke: w > 0 ? ACC : WARM, 'stroke-width': (2 + 5 * Math.abs(w)).toFixed(1), 'stroke-opacity': 0.55, fill: 'none' }, ui.top);
      }
      [['z', 0], ['x', 120], ['y', 240]].forEach(function (m) {
        var a = m[1] * Math.PI / 180;
        el('circle', { cx: CX + R * Math.cos(a), cy: CY - R * Math.sin(a), r: 5, fill: ACC }, ui.top);
        txt(ui.top, CX + (R + 22) * Math.cos(a), CY - (R + 22) * Math.sin(a), 12, 'middle', 'long ' + m[0], halo({ fill: ACC }));
      });
      ui.pt = el('circle', { r: 7, fill: PAPER, stroke: INK, 'stroke-width': 2.2 }, ui.top);
      // bond bars
      ui.bars = ['z', 'x', 'y'].map(function (k, i) {
        var x = 392 + i * 58;
        txt(ui.top, x, 366, 12, 'middle', k);
        el('line', { x1: x - 22, x2: x + 22, y1: 320, y2: 320, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5 }, ui.top);
        return { k: k, x: x, r: el('rect', { x: x - 11, width: 22, fill: ACC }, ui.top) };
      });
      txt(ui.top, 356, 320, 11, 'end', 'bond', { 'fill-opacity': 0.75 }); txt(ui.top, 356, 334, 11, 'end', 'change', { 'fill-opacity': 0.75 });
      ui.read = txt(svg, W / 2, 410, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 436, 13, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var A = smooth(seg(f, T1, T2)), ax = ui.ax, d1 = '';
      for (var i = 0; i <= 104; i++) {
        var q = -2.6 + 5.2 * i / 104, lo = q * q / 2 - A * Math.abs(q);
        if (lo <= 3.2) d1 += (d1 ? 'L' : 'M') + ax.sx(q).toFixed(1) + ' ' + ax.sy(lo).toFixed(1);
      }
      // the upper sheet leaves the frame on both sides: draw it as two pieces
      var up = '';
      [-1, 1].forEach(function (s) {
        var pen = false;
        for (var j = 0; j <= 60; j++) {
          var q = s * 2.6 * j / 60, v = q * q / 2 + A * Math.abs(q);
          if (v > 3.2) break;
          up += (pen ? 'L' : 'M') + ax.sx(q).toFixed(1) + ' ' + ax.sy(v).toFixed(1); pen = true;
        }
      });
      ui.s1.setAttribute('d', d1); ui.s2.setAttribute('d', up);
      show(ui.s2, A > 0.01);
      [ui.m1, ui.m2].forEach(function (m, i) { m.setAttribute('cx', ax.sx((i ? 1 : -1) * A)); m.setAttribute('cy', ax.sy(-A * A / 2)); show(m, A > 0.3); });
      show(ui.cmp, A > 0.98); show(ui.elo, A > 0.98);
      var lap = f >= T3;
      ui.top.style.opacity = smooth(seg(f, T2, T3)).toFixed(2);
      var phi = lap ? 2 * Math.PI * Math.min(f - T3, LAP) / LAP : 0, b = bondChange(phi);
      ui.pt.setAttribute('cx', CX + R * Math.cos(phi)); ui.pt.setAttribute('cy', CY - R * Math.sin(phi));
      ui.bars.forEach(function (o) {
        var h = 26 * b[o.k];
        o.r.setAttribute('y', h >= 0 ? 320 - h : 320); o.r.setAttribute('height', Math.abs(h).toFixed(1));
        o.r.style.setProperty('fill', h >= 0 ? ACC : WARM);
      });
      var deg = (phi * 180 / Math.PI) % 360;
      st(ui.read, f < T1 ? 'no coupling: one parabola for both electronic states'
        : f < T2 ? 'coupling A: two sheets, the lower with its minimum at ρ₀ = A/K'
        : !lap ? 'turned about the energy axis: a circular trough of depth E_JT'
        : 'φ = ' + num(deg, 0) + '°  ·  E = −E_JT − β cos 3φ = −E_JT ' + sgn(-Math.cos(3 * phi), 2) + ' β');
      st(ui.read2, !lap ? '' : 'three minima (long z, long x, long y) with three saddle points between them');
    }
    return { frames: END, poster: T3 + Math.round(LAP / 12), height: 456, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-03 Fig. 4: computed energy of [Cu(H2O)6]2+ along the tetragonal mode
     ===================================================================== */

  scenes['jt-scan'] = function (node, data) {
    var P = { x: 92, y: 50, w: 440, h: 270 }, RUN = 10 * FPS, END = RUN + 3 * FPS, ui = {};
    var R0 = data.breathing.R0, br = data.tetragonal;
    var A = br.from_elongated, B = br.from_compressed;
    // zero: mean of the two runs at d = 0 (they differ by about 100 cm^-1, see the note)
    var e0 = (A.filter(function (r) { return Math.abs(r.d) < 1e-6; })[0].E + B.filter(function (r) { return Math.abs(r.d) < 1e-6; })[0].E) / 2;
    function rows(b) { return b.map(function (r) { return { d: r.d, e: (r.E - e0) * HCM, hole: r.spin_dx2y2 > r.spin_dz2 ? 'x²−y²' : 'z²' }; }); }
    var a = rows(A), b = rows(B), mA = minimum(a), mB = minimum(b);
    function lower(d) {                                  // linear interpolation on the lower of the two runs
      function at(rs) {
        for (var i = 0; i < rs.length - 1; i++) if (d >= rs[i].d - 1e-9 && d <= rs[i + 1].d + 1e-9) {
          var t = (d - rs[i].d) / (rs[i + 1].d - rs[i].d); return { e: lerp(rs[i].e, rs[i + 1].e, t), hole: rs[t < 0.5 ? i : i + 1].hole };
        }
        return { e: Infinity, hole: '' };
      }
      var p = at(a), q = at(b); return p.e <= q.e ? p : q;
    }
    function build(svg) {
      var ax = axes(svg, P, { x0: -0.15, x1: 0.21, y0: -1500, y1: 3500, xticks: [{ v: -0.1, l: '−0.10' }, 0, { v: 0.1, l: '0.10' }, { v: 0.2, l: '0.20' }],
        yticks: [{ v: -1000, l: '−1000' }, 0, 1000, 2000, 3000], xlabel: 'd (Å):  axial = R₀ + 2d,  equatorial = R₀ − d', ylabel: 'energy (cm⁻¹)' });
      ui.ax = ax;
      var clip = U.clipFor(svg, P);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, svg);
      el('line', { x1: ax.sx(0), x2: ax.sx(0), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, svg);
      [[a, ACC], [b, WARM]].forEach(function (s) {
        var d = '';
        s[0].forEach(function (r, i) { d += (i ? 'L' : 'M') + ax.sx(r.d).toFixed(1) + ' ' + ax.sy(r.e).toFixed(1); });
        el('path', { d: d, fill: 'none', stroke: s[1], 'stroke-width': 1.8, 'clip-path': clip }, svg);
        s[0].forEach(function (r) { if (r.e < 3500) el('circle', { cx: ax.sx(r.d), cy: ax.sy(r.e), r: 3.2, fill: s[1] }, svg); });
      });
      txt(svg, ax.sx(0.2) - 4, ax.sy(2400), 12, 'end', 'single electron in x²−y²', halo({ fill: ACC }));
      txt(svg, ax.sx(-0.14) + 4, ax.sy(-1250), 12, 'start', 'single electron in z²', halo({ fill: WARM }));
      txt(svg, ax.sx(mA.x), ax.sy(mA.y) + 18, 12, 'middle', num(mA.y, 0) + ' at d = ' + num(mA.x, 3), halo({ fill: ACC }));
      txt(svg, ax.sx(mB.x), ax.sy(mB.y) - 16, 12, 'middle', num(mB.y, 0) + ' at d = ' + num(mB.x, 3), halo({ fill: WARM }));
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5 }, svg);
      ui.dot = el('circle', { r: 6, fill: PAPER, stroke: INK, 'stroke-width': 2.2 }, svg);
      ui.read = txt(svg, W / 2, 392, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 418, 13, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var u = clamp(f / RUN, 0, 1), d = -0.14 + 0.34 * (0.5 - 0.5 * Math.cos(Math.PI * u)), p = lower(d), ax = ui.ax;
      ui.cur.setAttribute('x1', ax.sx(d)); ui.cur.setAttribute('x2', ax.sx(d));
      ui.dot.setAttribute('cx', ax.sx(d)); ui.dot.setAttribute('cy', ax.sy(clamp(p.e, -1500, 3500)));
      st(ui.read, 'd = ' + sgn(d, 3) + ' Å  ·  axial ' + num(R0 + 2 * d, 3) + ' Å, equatorial ' + num(R0 - d, 3) + ' Å');
      st(ui.read2, 'lower state: single electron in ' + p.hole + '  ·  ' + sgn(p.e, 0) + ' cm⁻¹ from the regular octahedron');
    }
    return { frames: END, poster: END - 1, height: 440, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
