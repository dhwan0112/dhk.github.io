/*
 * NotesViz crystal-field scenes (Chemistry 36-10: electronic structure of transition-metal complexes).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 * notesviz-lft.js and notesviz-jt.js load after this file and use NotesViz.ligand.
 *
 * Point-charge model. A ligand of charge -Z e at distance a acts on a d electron as
 *   sum_k  Z e^2/(4 pi eps0) <r^k>/a^(k+1) <d_i|P_k(cos gamma)|d_i>,   k = 2, 4
 * In the frame of one ligand the angular factors are (sigma, pi, delta)
 *   k = 2:  2/7, 1/7, -2/7        k = 4:  2/7, -4/21, 1/21
 * G2 = Z<r^2>/a^3, G4 = Z<r^4>/a^5, Dq = G4/6, octahedral splitting 10 Dq = (5/3) G4.
 * Free-ion <r^2>, <r^4> are UHF values (files/blog/crystal-field-theory/point_charge.py).
 *
 * Splittings in cm^-1: table in LibreTexts "Introduction to Crystal Field Theory",
 * which cites Shriver, Atkins & Langford, Inorganic Chemistry, 2nd ed. (1994).
 * Ionic radii: Shannon (1976), effective radii, coordination number 6.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, halo = U.halo, clamp = U.clamp, seg = U.seg, smooth = U.smooth;
  var axes = U.axes, FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', AMB = 'var(--nv-warm2)', PAPER = 'var(--nv-paper)';
  var PALE = '#8a8a96';

  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }
  // set text with subscripts: "e_g", "e_σ", "Q_θ", "E_JT" are drawn with the part after "_" lowered
  var SUBS = /_(JT|g|u|σ|π|θ|ε)/;
  function st(node, s) {
    s = String(s);
    if (!SUBS.test(s)) { node.textContent = s; return node; }
    while (node.firstChild) node.removeChild(node.firstChild);
    var fs = parseFloat(node.getAttribute('font-size')) || 14, parts = s.split(SUBS), drop = 0.28 * fs;
    parts.forEach(function (part, i) {
      if (!part) return;
      var t = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      if (i % 2) { t.setAttribute('dy', drop.toFixed(1)); t.setAttribute('font-size', (0.74 * fs).toFixed(1)); }
      else if (i) t.setAttribute('dy', (-drop).toFixed(1));
      t.textContent = part; node.appendChild(t);
    });
    return node;
  }
  function subs(svg) {
    Array.prototype.forEach.call(svg.querySelectorAll('text'), function (t) {
      if (t.childNodes.length === 1 && t.firstChild.nodeType === 3 && SUBS.test(t.textContent)) st(t, t.textContent);
    });
  }
  function txt(parent, x, y, size, anchor, content, extra) {
    var n = U.txt(parent, x, y, size, anchor, undefined, extra);
    if (content !== undefined) st(n, content);
    return n;
  }
  function sgn(v, d) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
  function show(node, on) { node.style.visibility = on ? 'visible' : 'hidden'; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function sup(n) { return String(n).replace(/\d/g, function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }); }

  /* ---------- point-charge model ---------- */

  var CK = { 2: { s: 2 / 7, p: 1 / 7, d: -2 / 7 }, 4: { s: 2 / 7, p: -4 / 21, d: 1 / 21 } };
  // free-ion radial averages in bohr^2, bohr^4 (UHF, uncontracted ANO-RCC)
  var RAD = { Ti3: { r2: 1.8947, r4: 7.2488 }, Cu2: { r2: 2.2799, r4: 17.3189 } };
  var BOHR = 0.529177210544, HARTREE_CM = 219474.6313632;

  // Six ligands on the axes: four at distance ae (x, y), two at az (z). g2(a), g4(a) give G_k at distance a.
  function tetragonal(g2e, g4e, g2z, g4z) {
    var c2 = CK[2], c4 = CK[4];
    function mix(c, ws, wd) { return ws * c.s + wd * c.d; }
    return {
      z2: 2 * (g2z * c2.s + g4z * c4.s) + 4 * (g2e * mix(c2, 0.25, 0.75) + g4e * mix(c4, 0.25, 0.75)),
      x2y2: 2 * (g2z * c2.d + g4z * c4.d) + 4 * (g2e * mix(c2, 0.75, 0.25) + g4e * mix(c4, 0.75, 0.25)),
      xy: 2 * (g2z * c2.d + g4z * c4.d) + 4 * (g2e * c2.p + g4e * c4.p),
      xz: 2 * (g2z * c2.p + g4z * c4.p) + 4 * (g2e * (c2.p + c2.d) / 2 + g4e * (c4.p + c4.d) / 2)
    };
  }
  // energies in Dq of the regular octahedron while the two z ligands move out: u = a/az, ratio = G2/G4 at a
  function openOctahedron(u, ratio) {
    var e = tetragonal(ratio, 1, ratio * u * u * u, Math.pow(u, 5)), o = {};
    for (var k in e) o[k] = 6 * e[k];
    return o;
  }
  // cm^-1 for six unit charges around an ion with radial averages rad; distances in angstrom
  function tetragonalCm(rad, ae, az) {
    var a = ae / BOHR, b = az / BOHR;
    var e = tetragonal(rad.r2 / Math.pow(a, 3), rad.r4 / Math.pow(a, 5), rad.r2 / Math.pow(b, 3), rad.r4 / Math.pow(b, 5)), o = {};
    for (var k in e) o[k] = e[k] * HARTREE_CM;
    return o;
  }

  /* ---------- electron filling ---------- */

  // occupation of a lower set of nLow orbitals and an upper set of nHigh orbitals by n electrons
  function fill(n, lowSpin, nLow, nHigh) {
    nLow = nLow || 3; nHigh = nHigh || 2;
    var lo = [], hi = [], i, left = n;
    for (i = 0; i < nLow; i++) lo.push(0);
    for (i = 0; i < nHigh; i++) hi.push(0);
    function pass(arr, cap) { for (var j = 0; j < arr.length && left > 0; j++) if (arr[j] < cap) { arr[j]++; left--; } }
    if (lowSpin) { pass(lo, 1); pass(lo, 2); pass(hi, 1); pass(hi, 2); }
    else { pass(lo, 1); pass(hi, 1); pass(lo, 2); pass(hi, 2); }
    var sum = function (a) { return a.reduce(function (s, v) { return s + v; }, 0); };
    var all = lo.concat(hi);
    return { lo: lo, hi: hi, nLo: sum(lo), nHi: sum(hi),
      unpaired: all.filter(function (v) { return v === 1; }).length,
      pairs: all.filter(function (v) { return v === 2; }).length };
  }

  /* ---------- drawing helpers shared with the LFT and Jahn-Teller scenes ---------- */

  // oblique projection: x toward the viewer (down-left), y to the right, z up
  function proj(cx, cy, s) {
    return function (x, y, z) { return [cx + s * (y - 0.45 * x), cy - s * (z - 0.32 * x)]; };
  }
  function spin(parent, x, y, up, colour) {
    var d = up ? 'M' + x + ' ' + (y + 9) + 'L' + x + ' ' + (y - 9) + 'L' + (x - 4) + ' ' + (y - 3)
               : 'M' + x + ' ' + (y - 9) + 'L' + x + ' ' + (y + 9) + 'L' + (x + 4) + ' ' + (y + 3);
    return el('path', { d: d, fill: 'none', stroke: colour || INK, 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
  }
  // a row of n orbitals (short lines) centred at cx; returns { g, moveTo(y), occ([0|1|2,...]), colour(c) }
  function orbRow(parent, cx, y, n, o) {
    o = o || {};
    var w = o.w || 26, gap = o.gap || 8, col = o.colour || INK, sp = o.sp || 5;
    var g = el('g', null, parent), x0 = cx - (n * w + (n - 1) * gap) / 2, lines = [], ups = [], downs = [];
    for (var i = 0; i < n; i++) {
      var x = x0 + i * (w + gap);
      lines.push(el('line', { x1: x, x2: x + w, y1: 0, y2: 0, stroke: col, 'stroke-width': 2.2 }, g));
      ups.push(spin(g, x + w / 2 - sp, 0, true, o.electron || INK));
      downs.push(spin(g, x + w / 2 + sp, 0, false, o.electron || INK));
      show(ups[i], false); show(downs[i], false);
    }
    var row = { g: g, x0: x0, x1: x0 + n * w + (n - 1) * gap, cx: cx, y: y,
      moveTo: function (yy) { row.y = yy; g.setAttribute('transform', 'translate(0 ' + yy.toFixed(1) + ')'); },
      occ: function (a) { for (var j = 0; j < n; j++) { show(ups[j], a[j] >= 1); show(downs[j], a[j] >= 2); } },
      colour: function (c) { lines.forEach(function (l) { l.style.setProperty('stroke', c); }); } };
    row.moveTo(y);
    return row;
  }
  // polar plot r = L |f(phi)| around (cx, cy); positive lobes filled, negative lobes outlined
  function lobes(parent, cx, cy, L, f, colour, rot) {
    var g = el('g', null, parent), N = 240, pos = '', neg = '', pen = 0;
    for (var i = 0; i <= N; i++) {
      var a = 2 * Math.PI * i / N, v = f(a), r = L * Math.abs(v), s = v >= 0 ? 1 : -1;
      var p = (cx + r * Math.cos(a + (rot || 0))).toFixed(1) + ' ' + (cy - r * Math.sin(a + (rot || 0))).toFixed(1);
      if (s !== pen) { if (s > 0) pos += 'M' + cx + ' ' + cy; else neg += 'M' + cx + ' ' + cy; pen = s; }
      if (s > 0) pos += 'L' + p; else neg += 'L' + p;
    }
    el('path', { d: pos, fill: colour, 'fill-opacity': 0.45, stroke: colour, 'stroke-width': 1.4 }, g);
    el('path', { d: neg, fill: colour, 'fill-opacity': 0.08, stroke: colour, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, g);
    return g;
  }
  // approximate colour of a wavelength in nm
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
  function ligandDot(parent, r) {
    var g = el('g', null, parent);
    el('circle', { r: r || 9, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, g);
    el('line', { x1: -4, x2: 4, y1: 0, y2: 0, stroke: PAPER, 'stroke-width': 1.8 }, g);
    return g;
  }
  function place(g, p) { g.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')'); }

  /* ---------- data ---------- */

  // octahedral unless marked; cm^-1 (LibreTexts table citing Shriver, Atkins & Langford 1994)
  var SERIES = [
    { f: '[CrCl₆]³⁻', v: 13000, grp: 'ligand' }, { f: '[Cr(H₂O)₆]³⁺', v: 17400, grp: 'ligand' },
    { f: '[Cr(NH₃)₆]³⁺', v: 21500, grp: 'ligand' }, { f: '[Cr(CN)₆]³⁻', v: 26600, grp: 'ligand' },
    { f: '[Fe(H₂O)₆]²⁺', v: 10400, grp: 'charge' }, { f: '[Fe(H₂O)₆]³⁺', v: 14300, grp: 'charge' },
    { f: '[Co(NH₃)₆]³⁺', v: 22900, grp: 'row' }, { f: '[Rh(NH₃)₆]³⁺', v: 34000, grp: 'row' }, { f: '[Ir(NH₃)₆]³⁺', v: 41000, grp: 'row' },
    { f: '[CoCl₄]²⁻ (tetrahedral)', v: 3300, grp: 'shape' }, { f: '[Co(H₂O)₆]²⁺', v: 9300, grp: 'shape' }
  ];
  var GROUPS = { ligand: 'same metal, different ligand', charge: 'same ligand, charge 2+ and 3+',
    row: 'same ligand, 3d, 4d, 5d metal', shape: 'four ligands and six ligands' };
  // Shannon (1976) effective radii in pm, six-coordinate M2+; hs = high spin, ls = low spin
  var RADII = [
    { s: 'Ca', n: 0, hs: 100 }, { s: 'Sc', n: 1 }, { s: 'Ti', n: 2, hs: 86 }, { s: 'V', n: 3, hs: 79 },
    { s: 'Cr', n: 4, hs: 80, ls: 73 }, { s: 'Mn', n: 5, hs: 83, ls: 67 }, { s: 'Fe', n: 6, hs: 78, ls: 61 },
    { s: 'Co', n: 7, hs: 74.5, ls: 65 }, { s: 'Ni', n: 8, hs: 69 }, { s: 'Cu', n: 9, hs: 73 }, { s: 'Zn', n: 10, hs: 74 }
  ];

  NV.ligand = { CK: CK, RAD: RAD, tetragonal: tetragonal, openOctahedron: openOctahedron, tetragonalCm: tetragonalCm,
    fill: fill, proj: proj, spin: spin, orbRow: orbRow, lobes: lobes, wlColor: wlColor, ligandDot: ligandDot, place: place,
    num: num, sgn: sgn, st: st, subs: subs, txt: txt, show: show, lerp: lerp, sup: sup, SERIES: SERIES, RADII: RADII, BOHR: BOHR, HARTREE_CM: HARTREE_CM };

  /* =====================================================================
     36-10-01 Fig. 1: charges on the axes split the d level
     ===================================================================== */

  scenes['cf-approach'] = function () {
    var CX = 158, CY = 205, FAR = 150, NEAR = 104, L = 78;
    var T1 = 3 * FPS, T2 = T1 + 3 * FPS, T3 = T2 + 4 * FPS, T4 = T3 + 4 * FPS, END = T4 + FPS;
    var Y0 = 330, YS = 210, DQ = 9.5;                    // free-ion level, shell level, px per Dq
    var ui = {};
    function build(svg) {
      txt(svg, CX, 34, 13, 'middle', 'xy plane', { 'fill-opacity': 0.8 });
      el('line', { x1: CX - 150, x2: CX + 150, y1: CY, y2: CY, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, svg);
      el('line', { x1: CX, x2: CX, y1: CY - 150, y2: CY + 150, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, svg);
      txt(svg, CX + 152, CY + 12, 12, 'end', 'x', { 'fill-opacity': 0.7 }); txt(svg, CX + 10, CY - 148, 12, 'start', 'y', { 'fill-opacity': 0.7 });
      ui.ring = el('circle', { cx: CX, cy: CY, fill: 'none', stroke: WARM, 'stroke-width': 7, 'stroke-opacity': 0.35 }, svg);
      ui.oA = lobes(svg, CX, CY, L, function (a) { return Math.cos(2 * a); }, ACC);
      ui.oB = lobes(svg, CX, CY, L, function (a) { return Math.sin(2 * a); }, AMB);
      el('circle', { cx: CX, cy: CY, r: 4.5, fill: INK }, svg);
      ui.lig = [0, 1, 2, 3].map(function () { return ligandDot(svg); });
      ui.oTag = txt(svg, CX, CY + 172, 14, 'middle', '', halo());
      // level diagram
      var X1 = 372, X2 = 452, X3 = 536;
      txt(svg, X1, 40, 12, 'middle', 'free ion', { 'fill-opacity': 0.8 });
      txt(svg, X2, 40, 12, 'middle', 'shell', { 'fill-opacity': 0.8 });
      txt(svg, X3, 40, 12, 'middle', 'six points', { 'fill-opacity': 0.8 });
      el('line', { x1: 322, x2: 322, y1: 60, y2: 380, stroke: INK, 'stroke-width': 1.1 }, svg);
      txt(svg, 308, 220, 13, 'middle', 'energy', { transform: 'rotate(-90 308 220)' });
      ui.free = orbRow(svg, X1, Y0, 5, { w: 9, gap: 3 });
      ui.shell = orbRow(svg, X2, Y0, 5, { w: 9, gap: 3 });
      ui.eg = orbRow(svg, X3, YS, 2, { w: 15, gap: 5, colour: ACC });
      ui.t2g = orbRow(svg, X3, YS, 3, { w: 15, gap: 5, colour: AMB });
      ui.c1 = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.6 }, svg);
      ui.c2 = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.6 }, svg);
      ui.c3 = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.6 }, svg);
      ui.egTag = txt(svg, X3, 0, 13, 'middle', 'e_g  +6 Dq', halo({ fill: ACC }));
      ui.t2Tag = txt(svg, X3, 0, 13, 'middle', 't₂g  −4 Dq', halo({ fill: AMB }));
      ui.bary = el('line', { x1: X3 - 34, x2: X3 + 34, y1: YS, y2: YS, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 3', 'stroke-opacity': 0.6 }, svg);
      ui.read = txt(svg, W / 2, 424, 15, 'middle', '');
      ui.X = [X1, X2, X3];
    }
    function draw(f) {
      var a = smooth(seg(f, 0, T1)), s = smooth(seg(f, T1, T2));
      var R = lerp(FAR, NEAR, a), ys = lerp(Y0, YS, a);
      ui.ring.setAttribute('r', R.toFixed(1));
      ui.ring.style.setProperty('stroke-opacity', (0.35 * (1 - s)).toFixed(2));
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d, i) {
        place(ui.lig[i], [CX + d[0] * R, CY - d[1] * R]);
        ui.lig[i].style.opacity = (0.25 + 0.75 * s).toFixed(2);
      });
      var second = f >= T3;
      ui.oA.style.opacity = second ? 0.12 : 1; ui.oB.style.opacity = second ? 1 : (f >= T2 ? 0.12 : 0.5);
      st(ui.oTag, f < T2 ? '' : second ? 'd(xy): the lobes point between the charges' : 'd(x²−y²): the lobes point at the charges');
      ui.oTag.style.setProperty('fill', second ? AMB : ACC);
      ui.shell.moveTo(ys);
      show(ui.shell.g, a > 0.02);
      var ye = ys - 6 * DQ * s, yt = ys + 4 * DQ * s, on = s > 0.02;
      ui.eg.moveTo(ye); ui.t2g.moveTo(yt);
      [ui.eg.g, ui.t2g.g, ui.egTag, ui.t2Tag, ui.bary, ui.c2, ui.c3].forEach(function (n) { show(n, on); });
      ui.egTag.setAttribute('y', ye - 16); ui.t2Tag.setAttribute('y', yt + 17);
      function link(l, x1, y1, x2, y2) { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); }
      link(ui.c1, ui.free.x1 + 4, Y0, ui.shell.x0 - 4, ys); show(ui.c1, a > 0.02);
      link(ui.c2, ui.shell.x1 + 4, ys, ui.eg.x0 - 4, ye); link(ui.c3, ui.shell.x1 + 4, ys, ui.t2g.x0 - 4, yt);
      ui.eg.g.style.opacity = second ? 0.35 : 1; ui.t2g.g.style.opacity = (f >= T2 && !second) ? 0.35 : 1;
      st(ui.read, f < T1 ? 'negative charge closes in: all five d levels rise together'
        : f < T2 ? 'the same charge gathered into six points: two levels rise, three fall'
        : 'Δo = 10 Dq  ·  2 × (+6 Dq) + 3 × (−4 Dq) = 0');
    }
    return { frames: END, poster: T3 - 10, height: 450, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-01 Fig. 3: from the octahedron to the square as the z ligands leave
     ===================================================================== */

  scenes['cf-tetragonal'] = function () {
    var P = { x: 330, y: 56, w: 196, h: 318 }, RUN = 6 * FPS, HOLD = 2 * FPS, END = 2 * (RUN + HOLD);
    var RATIOS = [2, RAD.Ti3.r2 / RAD.Ti3.r4 * Math.pow(2.03 / BOHR, 2)];
    var KEYS = ['x2y2', 'xy', 'z2', 'xz'], NAME = { x2y2: 'x²−y²', xy: 'xy', z2: 'z²', xz: 'xz, yz' };
    var COL = { x2y2: ACC, z2: ACC, xy: AMB, xz: AMB };
    var pr = proj(150, 215, 78), ui = {};
    function curve(ax, key, ratio, uEnd) {
      var d = '', n = 80;
      for (var i = 0; i <= n; i++) {
        var u = 1 - (1 - uEnd) * i / n;
        d += (i ? 'L' : 'M') + ax.sx(1 - u).toFixed(1) + ' ' + ax.sy(openOctahedron(u, ratio)[key]).toFixed(1);
      }
      return d;
    }
    function build(svg) {
      var o = pr(0, 0, 0);
      ui.bz = [1, -1].map(function () { return el('line', { stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '4 3', 'stroke-opacity': 0.6 }, svg); });
      [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]].forEach(function (v) {
        var p = pr(v[0], v[1], v[2]);
        el('line', { x1: o[0], y1: o[1], x2: p[0], y2: p[1], stroke: INK, 'stroke-width': 1.4 }, svg);
      });
      el('path', { d: 'M' + [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]].map(function (v) { return pr(v[0], v[1], v[2]).map(function (c) { return c.toFixed(1); }).join(' '); }).join('L') + 'Z',
        fill: ACC, 'fill-opacity': 0.08, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.5 }, svg);
      ui.back = ligandDot(svg); place(ui.back, pr(-1, 0, 0));
      [[0, 1, 0], [0, -1, 0]].forEach(function (v) { place(ligandDot(svg), pr(v[0], v[1], v[2])); });
      ui.z = [ligandDot(svg), ligandDot(svg)];
      el('circle', { cx: o[0], cy: o[1], r: 6, fill: INK }, svg);
      place(ligandDot(svg), pr(1, 0, 0));
      txt(svg, o[0] + 8, pr(0, 0, 1.9)[1] + 6, 12, 'start', 'z', { 'fill-opacity': 0.7 });
      el('line', { x1: o[0], x2: o[0], y1: pr(0, 0, -1.95)[1], y2: pr(0, 0, 1.95)[1], stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.25 }, svg);
      var ax = axes(svg, P, { x0: 0, x1: 1, y0: -13, y1: 21, xticks: [{ v: 0, l: '1' }, { v: 0.5, l: '0.5' }, { v: 1, l: '0' }],
        yticks: [-10, -5, 0, 5, 10, 15, 20], xlabel: 'a / a(z)', ylabel: 'energy (Dq)' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, svg);
      txt(svg, P.x, P.y - 14, 12, 'start', 'octahedron', { 'fill-opacity': 0.8 });
      txt(svg, P.x + P.w, P.y - 14, 12, 'end', 'square', { 'fill-opacity': 0.8 });
      ui.ghost = KEYS.map(function (k) { return el('path', { d: curve(ax, k, RATIOS[0], 0), fill: 'none', stroke: COL[k], 'stroke-width': 1.2, 'stroke-opacity': 0.3 }, svg); });
      ui.line = KEYS.map(function (k) { return el('path', { fill: 'none', stroke: COL[k], 'stroke-width': 2.2 }, svg); });
      ui.tag = KEYS.map(function (k) { return txt(svg, P.x + P.w + 6, 0, 12, 'start', '', { fill: COL[k] }); });
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5 }, svg);
      ui.read = txt(svg, W / 2, 432, 15, 'middle', '');
      ui.read3 = txt(svg, W / 2, 458, 14, 'middle', '', { 'fill-opacity': 0.9 });
      ui.read2 = txt(svg, 150, 396, 13, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var pass = f < RUN + HOLD ? 0 : 1, g = f - pass * (RUN + HOLD), t = smooth(seg(g, 0, RUN));
      var u = 1 - t, ratio = RATIOS[pass], ax = ui.ax, e = openOctahedron(u, ratio);
      var zr = u > 0.02 ? 1 / u : 50, zs = Math.min(zr, 1.95);
      ui.z.forEach(function (d, i) { var s = i ? -1 : 1; place(d, pr(0, 0, s * zs)); d.style.opacity = clamp(2.2 - zr, 0, 1).toFixed(2); });
      var o = pr(0, 0, 0);
      ui.bz.forEach(function (l, i) { var p = pr(0, 0, (i ? -1 : 1) * zs); l.setAttribute('x1', o[0]); l.setAttribute('y1', o[1]); l.setAttribute('x2', p[0]); l.setAttribute('y2', p[1]); l.style.opacity = clamp(2.2 - zr, 0, 1).toFixed(2); });
      ui.ghost.forEach(function (p) { show(p, pass === 1); });
      var ys = KEYS.map(function (k) { return ax.sy(e[k]); }), order = [0, 1, 2, 3].sort(function (a, b) { return ys[a] - ys[b]; }), last = -99;
      order.forEach(function (i) { ys[i] = Math.max(ys[i], last + 14); last = ys[i]; });
      KEYS.forEach(function (k, i) {
        ui.line[i].setAttribute('d', curve(ax, k, ratio, u));
        ui.tag[i].setAttribute('y', ys[i].toFixed(1));
        st(ui.tag[i], NAME[k]);
      });
      ui.cur.setAttribute('x1', ax.sx(t)); ui.cur.setAttribute('x2', ax.sx(t));
      st(ui.read2, 'a(z) = ' + (zr > 20 ? '∞' : num(zr, 2) + ' a'));
      st(ui.read, '⟨r²⟩a²/⟨r⁴⟩ = ' + num(ratio, 2) + (pass ? ' (computed for Ti³⁺ at a = 2.03 Å)' : ' (the ratio behind the textbook table)'));
      st(ui.read3, 'x²−y² ' + sgn(e.x2y2, 2) + '   ·   xy ' + sgn(e.xy, 2) + '   ·   z² ' + sgn(e.z2, 2) + '   ·   xz, yz ' + sgn(e.xz, 2) + '   Dq');
    }
    return { frames: END, poster: RUN + HOLD - 5, height: 482, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-01 Fig. 2: octahedron, cube and tetrahedron on the same cube
     ===================================================================== */

  scenes['cf-tetra'] = function () {
    var HOLD = 3 * FPS, MOVE = 2 * FPS, END = 3 * HOLD + 2 * MOVE + FPS;
    var pr = proj(160, 215, 82), ui = {};
    var FACE = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    var CORN = [];
    [1, -1].forEach(function (i) { [1, -1].forEach(function (j) { [1, -1].forEach(function (k) { CORN.push([i, j, k]); }); }); });
    var STAGE = [{ name: 'octahedron, six ligands', hi: 'e_g', lo: 't₂g', d: 10 },
      { name: 'cube, eight ligands', hi: 't₂g', lo: 'e_g', d: 80 / 9 },
      { name: 'tetrahedron, four ligands', hi: 't₂', lo: 'e', d: 40 / 9 }];
    var X = 470, Y0 = 215, DQ = 12;
    function build(svg) {
      var edges = [];
      CORN.forEach(function (a, i) { CORN.forEach(function (b, j) {
        if (j > i && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) === 2) edges.push([a, b]);
      }); });
      edges.forEach(function (e) {
        var p = pr(e[0][0], e[0][1], e[0][2]), q = pr(e[1][0], e[1][1], e[1][2]);
        el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.35 }, svg);
      });
      var o = pr(0, 0, 0);
      ui.fb = FACE.map(function (v) { var p = pr(v[0], v[1], v[2]); return el('line', { x1: o[0], y1: o[1], x2: p[0], y2: p[1], stroke: INK, 'stroke-width': 1.3 }, svg); });
      ui.cb = CORN.map(function (v) { var p = pr(v[0], v[1], v[2]); return el('line', { x1: o[0], y1: o[1], x2: p[0], y2: p[1], stroke: INK, 'stroke-width': 1.3 }, svg); });
      var order = function (a, b) { return a.v[0] - b.v[0]; };          // far (x negative) first
      var all = FACE.map(function (v, i) { return { v: v, face: true, i: i }; }).concat(CORN.map(function (v, i) { return { v: v, face: false, i: i }; })).sort(order);
      ui.fd = []; ui.cd = []; var centre = false;
      all.forEach(function (it) {
        if (!centre && it.v[0] >= 0) { el('circle', { cx: o[0], cy: o[1], r: 6, fill: INK }, svg); centre = true; }
        var d = ligandDot(svg, 8); place(d, pr(it.v[0], it.v[1], it.v[2]));
        (it.face ? ui.fd : ui.cd)[it.i] = d;
      });
      ui.name = txt(svg, 160, 40, 14, 'middle', '');
      el('line', { x1: 380, x2: 380, y1: 70, y2: 360, stroke: INK, 'stroke-width': 1.1 }, svg);
      txt(svg, 366, 215, 13, 'middle', 'energy (Dq)', { transform: 'rotate(-90 366 215)' });
      el('line', { x1: 380, x2: 560, y1: Y0, y2: Y0, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 3', 'stroke-opacity': 0.6 }, svg);
      ui.e = orbRow(svg, X, Y0, 2, { colour: ACC }); ui.t = orbRow(svg, X, Y0, 3, { colour: AMB });
      ui.eTag = txt(svg, X, 0, 13, 'middle', '', halo({ fill: ACC })); ui.tTag = txt(svg, X, 0, 13, 'middle', '', halo({ fill: AMB }));
      ui.read = txt(svg, W / 2, 398, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 424, 13, 'middle', '', { 'fill-opacity': 0.85 });
    }
    // signed splitting e(z2) - e(xy) in Dq: +10, -80/9, -40/9
    var SPL = [10, -80 / 9, -40 / 9];
    function draw(f) {
      var k, m;
      if (f < HOLD) { k = 0; m = 0; } else if (f < HOLD + MOVE) { k = 0; m = smooth(seg(f, HOLD, HOLD + MOVE)); }
      else if (f < 2 * HOLD + MOVE) { k = 1; m = 0; } else if (f < 2 * HOLD + 2 * MOVE) { k = 1; m = smooth(seg(f, 2 * HOLD + MOVE, 2 * HOLD + 2 * MOVE)); }
      else { k = 2; m = 0; }
      var faceOp = k === 0 ? 1 - m : 0, cornOp = k === 0 ? m : 1, halfOp = k === 1 ? 1 - m : k === 2 ? 0 : cornOp;
      ui.fd.forEach(function (d, i) { d.style.opacity = faceOp; ui.fb[i].style.opacity = faceOp; });
      ui.cd.forEach(function (d, i) {
        var v = CORN[i], keep = v[0] * v[1] * v[2] > 0, op = keep ? cornOp : halfOp;
        d.style.opacity = op; ui.cb[i].style.opacity = op;
      });
      var s = lerp(SPL[k], SPL[Math.min(k + 1, 2)], m);
      var ye = Y0 - 0.6 * s * DQ, yt = Y0 + 0.4 * s * DQ;
      ui.e.moveTo(ye); ui.t.moveTo(yt);
      var sg = STAGE[m > 0.5 ? Math.min(k + 1, 2) : k], up = s > 0;
      ui.eTag.setAttribute('y', ye + (up ? -16 : 17)); ui.tTag.setAttribute('y', yt + (up ? 17 : -16));
      st(ui.eTag, (up ? sg.hi : sg.lo) + '  ' + sgn(0.6 * s, 2));
      st(ui.tTag, (up ? sg.lo : sg.hi) + '  ' + sgn(-0.4 * s, 2));
      st(ui.name, sg.name);
      st(ui.read, 'splitting = ' + num(Math.abs(s), 2) + ' Dq = ' + (Math.abs(s) > 9.9 ? 'Δo' : Math.abs(Math.abs(s) - 80 / 9) < 0.01 ? '(8/9) Δo, order reversed' : Math.abs(Math.abs(s) - 40 / 9) < 0.01 ? '(4/9) Δo, order reversed' : '…'));
      st(ui.read2, k === 0 && m < 0.5 ? 'x²−y² and z² point straight at the ligands'
        : 'a corner ligand is 54.7° from the lobes of x²−y², z² and 35.3° from those of xy, xz, yz');
    }
    return { frames: END, poster: END - 5, height: 446, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-01 Fig. 4: filling d1 to d10 in a weak and a strong field
     ===================================================================== */

  scenes['cf-filling'] = function () {
    var STEP = Math.round(1.6 * FPS), END = 10 * STEP + FPS;
    var COLS = [{ x: 160, gap: 70, low: false, title: 'weak field, Δo < P', sub: 'high spin' },
      { x: 440, gap: 150, low: true, title: 'strong field, Δo > P', sub: 'low spin' }];
    var YM = 190, ui = { cols: [] };
    function build(svg) {
      ui.n = txt(svg, W / 2, 34, 18, 'middle', '');
      COLS.forEach(function (c) {
        var o = { c: c };
        txt(svg, c.x, 66, 14, 'middle', c.title);
        txt(svg, c.x, 86, 12, 'middle', c.sub, { 'fill-opacity': 0.75 });
        o.e = orbRow(svg, c.x, YM - c.gap / 2, 2, { colour: ACC, w: 30 });
        o.t = orbRow(svg, c.x, YM + c.gap / 2, 3, { colour: AMB, w: 30 });
        txt(svg, c.x - 88, YM - c.gap / 2, 13, 'end', 'e_g', { fill: ACC });
        txt(svg, c.x - 88, YM + c.gap / 2, 13, 'end', 't₂g', { fill: AMB });
        var xb = c.x + 92;
        el('line', { x1: xb, x2: xb, y1: YM - c.gap / 2, y2: YM + c.gap / 2, stroke: INK, 'stroke-width': 1 }, svg);
        txt(svg, xb + 6, YM, 12, 'start', 'Δo', { 'fill-opacity': 0.8 });
        o.conf = txt(svg, c.x, 300, 15, 'middle', '');
        o.cfse = txt(svg, c.x, 326, 14, 'middle', '');
        o.unp = txt(svg, c.x, 352, 14, 'middle', '');
        ui.cols.push(o);
      });
      el('line', { x1: W / 2, x2: W / 2, y1: 56, y2: 364, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.25 }, svg);
      ui.read = txt(svg, W / 2, 398, 15, 'middle', '');
    }
    function draw(f) {
      var n = clamp(Math.floor(f / STEP) + 1, 1, 10), base = fill(n, false);
      st(ui.n, 'd' + sup(n));
      ui.cols.forEach(function (o) {
        var s = fill(n, o.c.low);
        o.e.occ(s.hi); o.t.occ(s.lo);
        var extra = s.pairs - base.pairs, cf = -0.4 * s.nLo + 0.6 * s.nHi;
        st(o.conf, 't₂g' + sup(s.nLo) + ' e_g' + sup(s.nHi));
        st(o.cfse, 'CFSE = ' + (Math.abs(cf) < 1e-9 ? '0' : num(cf, 1) + ' Δo') + (extra ? ' + ' + (extra > 1 ? extra : '') + 'P' : ''));
        st(o.unp, s.unpaired + ' unpaired  ·  μ = ' + num(Math.sqrt(s.unpaired * (s.unpaired + 2)), 2) + ' μB');
      });
      st(ui.read, n >= 4 && n <= 7 ? 'd' + sup(n) + ': the two fillings differ' : 'd' + sup(n) + ': one filling only');
    }
    return { frames: END, poster: 5 * STEP + 5, height: 424, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-01 Fig. 5: measured splittings
     ===================================================================== */

  scenes['cf-series'] = function () {
    var X0 = 196, X1 = 560, VMAX = 45000, Y0 = 92, ROW = 27, STEP = 16, END = SERIES.length * STEP + 3 * FPS;
    var ui = { rows: [] };
    function sx(v) { return X0 + (X1 - X0) * v / VMAX; }
    function build(svg) {
      // visible band, 700 nm to 400 nm
      for (var w = 400; w < 700; w += 4) {
        var a = sx(1e7 / (w + 4)), b = sx(1e7 / w);
        el('rect', { x: a.toFixed(1), y: 44, width: (b - a + 0.6).toFixed(1), height: 14, fill: wlColor(w + 2) }, svg);
      }
      txt(svg, sx(1e7 / 700) - 4, 51, 11, 'end', '700 nm', { 'fill-opacity': 0.8 });
      txt(svg, sx(25000) + 4, 51, 11, 'start', '400 nm', { 'fill-opacity': 0.8 });
      [0, 10000, 20000, 30000, 40000].forEach(function (t) {
        el('line', { x1: sx(t), x2: sx(t), y1: 66, y2: Y0 + SERIES.length * ROW - 6, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.18 }, svg);
        txt(svg, sx(t), Y0 + SERIES.length * ROW + 8, 12, 'middle', t ? (t / 1000) + ' 000' : '0');
      });
      txt(svg, (X0 + X1) / 2, Y0 + SERIES.length * ROW + 30, 13, 'middle', 'splitting (cm⁻¹)');
      SERIES.forEach(function (r, i) {
        var g = el('g', null, svg), y = Y0 + i * ROW, wl = 1e7 / r.v;
        if (i && SERIES[i - 1].grp !== r.grp) el('line', { x1: 20, x2: X1, y1: y - ROW / 2, y2: y - ROW / 2, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.25 }, svg);
        txt(g, X0 - 8, y, 13, 'end', r.f);
        el('rect', { x: X0, y: y - 8, width: (sx(r.v) - X0).toFixed(1), height: 16, fill: wlColor(wl), stroke: INK, 'stroke-width': 0.8 }, g);
        txt(g, sx(r.v) + 6, y, 12, 'start', String(r.v).replace(/(\d)(\d{3})$/, '$1 $2'), halo());
        ui.rows.push(g);
      });
      ui.read = txt(svg, W / 2, 440, 15, 'middle', '');
    }
    function draw(f) {
      var n = clamp(Math.floor(f / STEP) + 1, 1, SERIES.length);
      ui.rows.forEach(function (g, i) { show(g, i < n); });
      var r = SERIES[n - 1], wl = 1e7 / r.v;
      st(ui.read, GROUPS[r.grp] + '  ·  ' + num(r.v / 8065.544, 2) + ' eV, light of ' + num(wl, 0) + ' nm');
    }
    return { frames: END, poster: END - 1, height: 466, build: build, draw: draw };
  };

  /* =====================================================================
     36-10-01 Fig. 6: radii of the M2+ ions across the 3d row
     ===================================================================== */

  scenes['cf-radii'] = function () {
    var P = { x: 84, y: 50, w: 470, h: 250 }, STEP = 22, END = RADII.length * STEP + 3 * FPS;
    var ui = { hs: [], ls: [] };
    function build(svg) {
      var ax = axes(svg, P, { x0: -0.5, x1: 10.5, y0: 55, y1: 105, yticks: [60, 70, 80, 90, 100],
        xticks: RADII.map(function (r) { return { v: r.n, l: r.s }; }), ylabel: 'radius of M²⁺ (pm)' });
      ui.ax = ax;
      RADII.forEach(function (r) { txt(svg, ax.sx(r.n), P.y + P.h + 30, 11, 'middle', 'd' + sup(r.n), { 'fill-opacity': 0.75 }); });
      ui.base = el('path', { d: 'M' + ax.sx(0) + ' ' + ax.sy(100) + 'L' + ax.sx(5) + ' ' + ax.sy(83) + 'L' + ax.sx(10) + ' ' + ax.sy(74),
        fill: 'none', stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.6 }, svg);
      ui.hsLine = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.6 }, svg);
      ui.lsLine = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 1.6 }, svg);
      RADII.forEach(function (r) {
        ui.hs.push(r.hs ? el('circle', { cx: ax.sx(r.n), cy: ax.sy(r.hs), r: 5, fill: ACC }, svg) : null);
        ui.ls.push(r.ls ? el('circle', { cx: ax.sx(r.n), cy: ax.sy(r.ls), r: 5, fill: PAPER, stroke: WARM, 'stroke-width': 2 }, svg) : null);
      });
      el('circle', { cx: 380, cy: 72, r: 5, fill: ACC }, svg); txt(svg, 392, 72, 12, 'start', 'high spin');
      el('circle', { cx: 380, cy: 92, r: 5, fill: PAPER, stroke: WARM, 'stroke-width': 2 }, svg); txt(svg, 392, 92, 12, 'start', 'low spin');
      el('line', { x1: 372, x2: 388, y1: 112, y2: 112, stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, svg); txt(svg, 392, 112, 12, 'start', 'through d⁰, d⁵, d¹⁰');
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.4 }, svg);
      ui.read = txt(svg, W / 2, 372, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 398, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var n = clamp(Math.floor(f / STEP), 0, RADII.length - 1), ax = ui.ax, dh = '', dl = '';
      RADII.forEach(function (r, i) {
        var on = i <= n;
        if (ui.hs[i]) show(ui.hs[i], on);
        if (ui.ls[i]) show(ui.ls[i], on);
        if (on && r.hs) dh += (dh ? 'L' : 'M') + ax.sx(r.n).toFixed(1) + ' ' + ax.sy(r.hs).toFixed(1);
        if (on && r.ls) dl += (dl ? 'L' : 'M') + ax.sx(r.n).toFixed(1) + ' ' + ax.sy(r.ls).toFixed(1);
      });
      ui.hsLine.setAttribute('d', dh); ui.lsLine.setAttribute('d', dl);
      var r = RADII[n], h = fill(r.n, false), l = fill(r.n, true);
      ui.cur.setAttribute('x1', ax.sx(r.n)); ui.cur.setAttribute('x2', ax.sx(r.n));
      st(ui.read, r.s + '²⁺, d' + sup(r.n) + (r.hs ? '  ·  high spin t₂g' + sup(h.nLo) + ' e_g' + sup(h.nHi) + ', ' + r.hs + ' pm' : '  ·  no value in the table')
        + (r.ls ? '  ·  low spin t₂g' + sup(l.nLo) + ' e_g' + sup(l.nHi) + ', ' + r.ls + ' pm' : ''));
      st(ui.read2, !r.hs ? '' : h.nHi === 0 ? 'no electron in e_g, the orbitals that point at the ligands'
        : h.nHi + ' electron' + (h.nHi > 1 ? 's' : '') + ' in e_g' + (r.ls ? ' in the high-spin ion, ' + l.nHi + ' in the low-spin ion' : ''));
    }
    return { frames: END, poster: END - 1, height: 424, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
