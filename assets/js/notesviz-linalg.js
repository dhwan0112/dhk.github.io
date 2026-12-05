/*
 * NotesViz linear algebra scenes (NOTE 13-10-01 .. 13-10-04 matrices, NOTE 13-20-01 eigenvalues).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util) and mounts the
 * players again once registered. Every number on screen is computed here from the matrices
 * named in the notes: products, determinants, row operations and eigenvalues are evaluated,
 * not typed in.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var clipFor = U.clipFor, arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, fnD = U.fnD;
  var FPS = U.FPS, W = U.W, DEG = U.DEG;
  var PI = Math.PI, TAU = 2 * Math.PI;
  var WARM = 'var(--nv-warm)', ACC = 'var(--nv-accent)', INK = 'var(--nv-ink)', PAPER = 'var(--nv-paper)';
  var SUB = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];

  /* ---------- helpers ---------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function setLine(n, a, b) { n.setAttribute('x1', a[0].toFixed(1)); n.setAttribute('y1', a[1].toFixed(1)); n.setAttribute('x2', b[0].toFixed(1)); n.setAttribute('y2', b[1].toFixed(1)); }
  function setPos(n, p) { n.setAttribute('cx', p[0].toFixed(1)); n.setAttribute('cy', p[1].toFixed(1)); }
  function setXY(n, x, y) { n.setAttribute('x', x.toFixed(1)); n.setAttribute('y', y.toFixed(1)); }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function sci(v, d) { if (v === 0) return '0'; var e = Math.floor(Math.log10(v)), mnt = v / Math.pow(10, e); if (+mnt.toFixed(d) >= 10) { mnt /= 10; e += 1; } return mnt.toFixed(d) + ' × 10' + String(e).replace('-', '⁻').replace(/\d/g, function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }); }
  function line(parent, attrs) { return el('line', Object.assign({ stroke: INK, 'stroke-width': 1.1 }, attrs || {}), parent); }
  function dot(parent, r, fill) { return el('circle', { r: r || 4.5, fill: fill || INK }, parent); }
  function path(parent, attrs) { return el('path', Object.assign({ fill: 'none', stroke: INK, 'stroke-width': 1.1 }, attrs || {}), parent); }
  function keys(K, s) {
    if (s <= K[0][0]) return K[0][1];
    for (var i = 1; i < K.length; i++) if (s <= K[i][0]) return lerp(K[i - 1][1], K[i][1], smooth((s - K[i - 1][0]) / (K[i][0] - K[i - 1][0])));
    return K[K.length - 1][1];
  }

  /* 2×2 matrices are [a, b, c, d] for rows (a b), (c d) */
  var I2 = [1, 0, 0, 1];
  function mul(A, B) { return [A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3]]; }
  function app(A, v) { return [A[0] * v[0] + A[1] * v[1], A[2] * v[0] + A[3] * v[1]]; }
  function det(A) { return A[0] * A[3] - A[1] * A[2]; }
  function inv(A) { var D = det(A); return [A[3] / D, -A[1] / D, -A[2] / D, A[0] / D]; }
  function tr(A) { return A[0] + A[3]; }
  function mix(A, B, t) { return A.map(function (a, i) { return lerp(a, B[i], t); }); }
  function rot(th) { var c = Math.cos(th), s = Math.sin(th); return [c, -s, s, c]; }
  function len(v) { return Math.sqrt(v[0] * v[0] + v[1] * v[1]); }
  function mtxt(A, d) { return '[ ' + num(A[0], d) + '  ' + num(A[1], d) + ' ;  ' + num(A[2], d) + '  ' + num(A[3], d) + ' ]'; }

  // Equal-scale map: origin at (cx, cy) in screen px, s px per unit
  function Map(cx, cy, s) { this.cx = cx; this.cy = cy; this.s = s; }
  Map.prototype.x = function (x) { return this.cx + this.s * x; };
  Map.prototype.y = function (y) { return this.cy - this.s * y; };
  Map.prototype.p = function (v) { return [this.x(v[0]), this.y(v[1])]; };

  // Framed, clipped drawing area with a fixed faint grid and axes; returns the clipped group
  function plane(svg, r, m, N) {
    U.frameRect(svg, r, 1.1);
    var g = el('g', { 'clip-path': clipFor(svg, r) }, svg);
    path(g, { d: gridD(m, I2, N), 'stroke-opacity': 0.13, 'stroke-width': 1 });
    line(g, { x1: r.x, x2: r.x + r.w, y1: m.cy, y2: m.cy, 'stroke-opacity': 0.55 });
    line(g, { x1: m.cx, x2: m.cx, y1: r.y, y2: r.y + r.h, 'stroke-opacity': 0.55 });
    return g;
  }
  // Integer grid lines carried by M; b1, b2 (optional) are the directions of the two line families
  function gridD(m, M, N, b1, b2) {
    b1 = b1 || [1, 0]; b2 = b2 || [0, 1];
    var d = '';
    function ln(p, q) { var a = m.p(app(M, p)), b = m.p(app(M, q)); d += 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); }
    for (var k = -N; k <= N; k++) {
      ln([k * b1[0] - N * b2[0], k * b1[1] - N * b2[1]], [k * b1[0] + N * b2[0], k * b1[1] + N * b2[1]]);
      ln([k * b2[0] - N * b1[0], k * b2[1] - N * b1[1]], [k * b2[0] + N * b1[0], k * b2[1] + N * b1[1]]);
    }
    return d;
  }
  function arrow(svg, parent, colour, w) {
    return line(parent, { stroke: colour, 'stroke-width': w || 2.6, 'marker-end': arrowMarker(svg, colour) });
  }
  function setArrow(n, m, a, b) { setLine(n, m.p(a), m.p(b)); }
  var FSHAPE = [[0, 0], [0.4, 0], [0.4, 0.8], [1, 0.8], [1, 1.2], [0.4, 1.2], [0.4, 1.6], [1.2, 1.6], [1.2, 2], [0, 2]];
  function shapeD(m, M, pts) { return polyD(pts.map(function (p) { return m.p(app(M, p)); })) + 'Z'; }

  // A matrix drawn as text cells between square brackets
  function matrix(svg, x, y, rows, cols, cw, ch, size) {
    var g = el('g', null, svg), w = cols * cw, h = rows * ch, cell = [];
    path(g, { d: 'M' + (x + 7) + ' ' + y + 'H' + x + 'V' + (y + h) + 'H' + (x + 7), 'stroke-width': 1.6 });
    path(g, { d: 'M' + (x + w - 7) + ' ' + y + 'H' + (x + w) + 'V' + (y + h) + 'H' + (x + w - 7), 'stroke-width': 1.6 });
    for (var i = 0; i < rows; i++) {
      cell.push([]);
      for (var j = 0; j < cols; j++) cell[i].push(txt(g, x + (j + 0.5) * cw, y + (i + 0.5) * ch, size || 15, 'middle', ''));
    }
    return { g: g, cell: cell, x: x, y: y, w: w, h: h, cw: cw, ch: ch,
      set: function (vals, f) { for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) cell[i][j].textContent = f ? f(vals[i][j], i, j) : String(vals[i][j]).replace('-', '−'); } };
  }
  function band(svg, colour) { return el('rect', { rx: 5, fill: colour, 'fill-opacity': 0.18, stroke: 'none' }, svg); }
  function setRect(n, x, y, w, h) { n.setAttribute('x', x); n.setAttribute('y', y); n.setAttribute('width', w); n.setAttribute('height', h); }
  function rowBand(n, M, i) { setRect(n, M.x + 4, M.y + i * M.ch + 3, M.w - 8, M.ch - 6); }
  function colBand(n, M, j) { setRect(n, M.x + j * M.cw + 3, M.y + 3, M.cw - 6, M.h - 6); }

  // Exact fractions for the row reduction
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function Fr(n, d) { d = d || 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g, d: d / g }; }
  function fsub(a, b) { return Fr(a.n * b.d - b.n * a.d, a.d * b.d); }
  function fmul(a, b) { return Fr(a.n * b.n, a.d * b.d); }
  function fdiv(a, b) { return Fr(a.n * b.d, a.d * b.n); }
  function fstr(a) { return (a.n < 0 ? '−' : '') + Math.abs(a.n) + (a.d === 1 ? '' : '/' + a.d); }
  function fabs(a) { return Fr(Math.abs(a.n), a.d); }

  // Gauss-Jordan elimination without row exchanges; returns every intermediate matrix
  function reduce(aug) {
    var M = aug.map(function (r) { return r.map(function (v) { return Fr(v); }); }), n = M.length, steps = [];
    function snap(op, phase, piv, tgt) { steps.push({ op: op, phase: phase, piv: piv, tgt: tgt, M: M.map(function (r) { return r.slice(); }) }); }
    function coef(f) { var a = fabs(f); return (a.n === 1 && a.d === 1) ? '' : (a.d === 1 ? fstr(a) + ' ' : '(' + fstr(a) + ') '); }
    snap('', 'start', -1, -1);
    var k, i, f, pivots = [];
    for (k = 0; k < n; k++) {
      pivots.push(M[k][k]);
      for (i = k + 1; i < n; i++) {
        f = fdiv(M[i][k], M[k][k]); if (f.n === 0) continue;
        M[i] = M[i].map(function (v, j) { return fsub(v, fmul(f, M[k][j])); });
        snap('R' + SUB[i + 1] + ' ← R' + SUB[i + 1] + (f.n < 0 ? ' + ' : ' − ') + coef(f) + 'R' + SUB[k + 1], 'forward', k, i);
      }
    }
    for (k = n - 1; k >= 0; k--) {
      f = M[k][k];
      if (!(f.n === 1 && f.d === 1)) {
        M[k] = M[k].map(function (v) { return fdiv(v, f); });
        snap('R' + SUB[k + 1] + ' ← ' + (f.n < 0 ? '−' : '') + coef(Fr(f.d, Math.abs(f.n))) + 'R' + SUB[k + 1], 'back', k, k);
      }
      for (i = k - 1; i >= 0; i--) {
        f = M[i][k]; if (f.n === 0) continue;
        M[i] = M[i].map(function (v, j) { return fsub(v, fmul(f, M[k][j])); });
        snap('R' + SUB[i + 1] + ' ← R' + SUB[i + 1] + (f.n < 0 ? ' + ' : ' − ') + coef(f) + 'R' + SUB[k + 1], 'back', k, i);
      }
    }
    return { steps: steps, pivots: pivots };
  }

  /* =====================================================================
     NOTE 13-10-01  entries, rows and columns of a matrix
     ===================================================================== */

  scenes['matrix-entries'] = function () {
    var HEIGHT = 400, A = [[3, -1, 0, 2], [5, 4, -2, 7], [1, 0, 6, -3]];
    var STEP = 1.1 * FPS, T1 = 12 * STEP, T2 = T1 + 4.5 * FPS, END = T2 + 6 * FPS;
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      ui.rb = band(svg, ACC); ui.cb = band(svg, WARM);
      ui.M = matrix(svg, 160, 92, 3, 4, 74, 58, 19); ui.M.set(A);
      ui.ring = el('circle', { r: 21, fill: 'none', stroke: INK, 'stroke-width': 1.6 }, svg);
      ui.rl = [0, 1, 2].map(function (i) { return txt(svg, 142, 92 + (i + 0.5) * 58, 12, 'end', 'row ' + (i + 1)); });
      ui.cl = [0, 1, 2, 3].map(function (j) { return txt(svg, 160 + (j + 0.5) * 74, 76, 12, 'middle', 'column ' + (j + 1)); });
      txt(svg, 72, 34, 14, 'start', 'A is a 3 × 4 matrix: 3 rows, 4 columns, 12 entries');
      ui.readout = txt(svg, W / 2, 308, 15, 'middle', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 28, 13, 'middle', '');
    }
    function draw(f) {
      var i, j, k;
      ui.rl.forEach(function (n) { n.style.opacity = 0.45; }); ui.cl.forEach(function (n) { n.style.opacity = 0.45; });
      if (f < T1) {
        k = Math.min(11, Math.floor(f / STEP)); i = Math.floor(k / 4); j = k % 4;
        show(ui.rb, true); show(ui.cb, true); show(ui.ring, true);
        rowBand(ui.rb, ui.M, i); colBand(ui.cb, ui.M, j);
        setPos(ui.ring, [ui.M.x + (j + 0.5) * ui.M.cw, ui.M.y + (i + 0.5) * ui.M.ch]);
        ui.rl[i].style.opacity = 1; ui.cl[j].style.opacity = 1;
        ui.readout.textContent = 'a' + SUB[i + 1] + SUB[j + 1] + ' = ' + String(A[i][j]).replace('-', '−') + '      row i = ' + (i + 1) + ',  column j = ' + (j + 1);
        ui.caption.textContent = 'The entry aᵢⱼ sits where row i meets column j: the row index always comes first';
      } else if (f < T2) {
        i = Math.min(2, Math.floor((f - T1) / (1.5 * FPS)));
        show(ui.rb, true); show(ui.cb, false); show(ui.ring, false); rowBand(ui.rb, ui.M, i); ui.rl[i].style.opacity = 1;
        ui.readout.textContent = 'row ' + (i + 1) + ' = ( ' + A[i].join('   ').replace(/-/g, '−') + ' )';
        ui.caption.textContent = 'Read across: 3 row vectors, each with 4 entries';
      } else {
        j = Math.min(3, Math.floor((f - T2) / (1.5 * FPS)));
        show(ui.rb, false); show(ui.cb, true); show(ui.ring, false); colBand(ui.cb, ui.M, j); ui.cl[j].style.opacity = 1;
        ui.readout.textContent = 'column ' + (j + 1) + ' = ( ' + A.map(function (r) { return r[j]; }).join('   ').replace(/-/g, '−') + ' )ᵀ';
        ui.caption.textContent = 'Read down: 4 column vectors, each with 3 entries';
      }
    }
    return { frames: END, poster: Math.round(6.5 * STEP), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 13-10-01  the columns of A are the images of the basis vectors
     ===================================================================== */

  scenes['matrix-columns'] = function () {
    var HEIGHT = 650, END = 13 * FPS, A = [1.5, -0.5, 0.5, 1], X = [2, 1];
    var R = { x: 72, y: 50, w: 456, h: 456 }, m = new Map(260, 330, 57);
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = plane(svg, R, m, 9);
      ui.grid = path(g, { stroke: ACC, 'stroke-opacity': 0.45, 'stroke-width': 1 });
      ui.l1 = line(g, { stroke: ACC, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' });
      ui.l2 = line(g, { stroke: WARM, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' });
      ui.x = arrow(svg, g, INK, 2.4); ui.e1 = arrow(svg, g, ACC, 3); ui.e2 = arrow(svg, g, WARM, 3);
      ui.t1 = txt(g, 0, 0, 13, 'middle', '', halo()); ui.t2 = txt(g, 0, 0, 13, 'middle', '', halo()); ui.tx = txt(g, 0, 0, 13, 'middle', '', halo());
      ui.title = txt(svg, 72, 30, 14, 'start', '');
      ui.r1 = txt(svg, 72, 548, 13, 'start', ''); ui.r2 = txt(svg, 72, 574, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 26, 13, 'middle', '');
    }
    function draw(f) {
      var t = smooth(seg(f, 1.5 * FPS, 7.5 * FPS)), M = mix(I2, A, t);
      var c1 = app(M, [1, 0]), c2 = app(M, [0, 1]), y = app(M, X), leg = [X[0] * c1[0], X[0] * c1[1]];
      ui.grid.setAttribute('d', gridD(m, M, 9));
      setArrow(ui.e1, m, [0, 0], c1); setArrow(ui.e2, m, [0, 0], c2); setArrow(ui.x, m, [0, 0], y);
      setLine(ui.l1, m.p([0, 0]), m.p(leg)); setLine(ui.l2, m.p(leg), m.p(y));
      setXY(ui.t1, m.x(c1[0]) + 4, m.y(c1[1]) + 18); ui.t1.textContent = t < 0.02 ? 'e₁' : 'Ae₁';
      setXY(ui.t2, m.x(c2[0]) - 20, m.y(c2[1]) - 6); ui.t2.textContent = t < 0.02 ? 'e₂' : 'Ae₂';
      setXY(ui.tx, m.x(y[0]) + 16, m.y(y[1]) - 12); ui.tx.textContent = t < 0.02 ? 'x' : 'Ax';
      ui.title.textContent = 'A = ' + mtxt(A, 1) + '      shown now: ' + mtxt(M, 2);
      ui.r1.textContent = 'image of e₁ = (' + num(c1[0], 2) + ', ' + num(c1[1], 2) + ')      image of e₂ = (' + num(c2[0], 2) + ', ' + num(c2[1], 2) + ')';
      ui.r2.textContent = 'x = 2e₁ + 1e₂      image of x = 2·(' + num(c1[0], 2) + ', ' + num(c1[1], 2) + ') + 1·(' + num(c2[0], 2) + ', ' + num(c2[1], 2) + ') = (' + num(y[0], 2) + ', ' + num(y[1], 2) + ')';
      ui.caption.textContent = t < 0.02 ? 'Before: the square grid, the basis vectors e₁, e₂ and the vector x = (2, 1)'
        : t < 0.98 ? 'Grid lines stay straight, parallel and evenly spaced: that is what linear means'
          : 'Column 1 of A is where e₁ lands, column 2 where e₂ lands; Ax mixes the columns';
    }
    return { frames: END, poster: Math.round(9 * FPS), height: HEIGHT, build: build, draw: draw,
      check: { Ax: app(A, X) } };
  };

  /* =====================================================================
     NOTE 13-10-02  matrix product: row i of A times column j of B
     ===================================================================== */

  scenes['matmul-rowcol'] = function () {
    var HEIGHT = 420, A = [[1, 2, 3], [4, 5, 6]], B = [[7, 8], [9, 10], [11, 12]];
    var C = A.map(function (r) { return B[0].map(function (_, j) { return r.reduce(function (s, a, k) { return s + a * B[k][j]; }, 0); }); });
    var STEP = 4 * FPS, T1 = 4 * STEP, END = T1 + 4 * FPS;
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      ui.rb = band(svg, ACC); ui.cb = band(svg, WARM); ui.cc = band(svg, INK);
      ui.A = matrix(svg, 62, 131, 2, 3, 46, 52, 17); ui.A.set(A);
      ui.B = matrix(svg, 226, 105, 3, 2, 52, 52, 17); ui.B.set(B);
      txt(svg, 356, 183, 20, 'middle', '=');
      ui.C = matrix(svg, 384, 131, 2, 2, 76, 52, 17);
      txt(svg, 62 + 69, 86, 13, 'middle', 'A  (2 × 3)'); txt(svg, 226 + 52, 86, 13, 'middle', 'B  (3 × 2)'); txt(svg, 384 + 76, 86, 13, 'middle', 'AB  (2 × 2)');
      txt(svg, 72, 34, 14, 'start', 'Entry (i, j) of AB = row i of A times column j of B');
      ui.readout = txt(svg, W / 2, 310, 16, 'middle', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 28, 13, 'middle', '');
    }
    function draw(f) {
      var k = Math.min(3, Math.floor(f / STEP)), i = Math.floor(k / 2), j = k % 2, u = (f - k * STEP) / STEP, done = f >= T1;
      ui.C.set(C, function (v, a, b) { var q = a * 2 + b; return (done || q < k || (q === k && u > 0.72)) ? String(v) : '·'; });
      show(ui.rb, !done); show(ui.cb, !done); show(ui.cc, !done);
      if (done) {
        ui.readout.textContent = 'AB is 2 × 2.      BA would be 3 × 3: a different size altogether';
        ui.caption.textContent = 'AB exists only when A has as many columns as B has rows';
        return;
      }
      rowBand(ui.rb, ui.A, i); colBand(ui.cb, ui.B, j);
      setRect(ui.cc, ui.C.x + j * ui.C.cw + 4, ui.C.y + i * ui.C.ch + 4, ui.C.cw - 8, ui.C.ch - 8);
      var terms = Math.min(3, 1 + Math.floor(u / 0.2)), s = 'c' + SUB[i + 1] + SUB[j + 1] + ' = ';
      for (var q = 0; q < terms; q++) s += (q ? ' + ' : '') + A[i][q] + '·' + B[q][j];
      if (u > 0.72) s += ' = ' + C[i][j];
      ui.readout.textContent = s;
      ui.caption.textContent = 'Multiply matching positions of the row and the column, then add the three products';
    }
    return { frames: END, poster: Math.round(1.85 * STEP), height: HEIGHT, build: build, draw: draw, check: { C: C } };
  };

  /* =====================================================================
     NOTE 13-10-02  the order of the factors matters
     ===================================================================== */

  scenes['matmul-order'] = function () {
    var HEIGHT = 560, T1 = 1 * FPS, T2 = 5 * FPS, T3 = 9 * FPS, END = 12 * FPS;
    var RL = { x: 40, y: 64, w: 250, h: 330 }, RR = { x: 310, y: 64, w: 250, h: 330 };
    var mL = new Map(138, 336, 37), mR = new Map(408, 336, 37);
    var A = rot(PI / 2), B = [1, 1, 0, 1], AB = mul(A, B), BA = mul(B, A);
    var ui = {};
    function panel(svg, r, m, label) {
      var g = plane(svg, r, m, 9), o = {};
      path(g, { d: shapeD(m, I2, FSHAPE), 'stroke-opacity': 0.5, 'stroke-dasharray': '4 3' });
      o.grid = path(g, { stroke: ACC, 'stroke-opacity': 0.35, 'stroke-width': 1 });
      o.shape = path(g, { fill: ACC, 'fill-opacity': 0.3, stroke: ACC, 'stroke-width': 2 });
      txt(svg, r.x + r.w / 2, r.y - 16, 13, 'middle', label);
      o.step = txt(svg, r.x + r.w / 2, r.y + r.h + 24, 13, 'middle', '');
      o.res = txt(svg, r.x + r.w / 2, r.y + r.h + 52, 13, 'middle', '');
      return o;
    }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, 40, 26, 14, 'start', 'A = quarter turn ' + mtxt(A, 0) + '      B = shear ' + mtxt(B, 0));
      ui.L = panel(svg, RL, mL, 'AB:  B first, then A'); ui.R = panel(svg, RR, mR, 'BA:  A first, then B');
      ui.caption = txt(svg, W / 2, HEIGHT - 26, 13, 'middle', '');
    }
    function draw(f) {
      var s1 = smooth(seg(f, T1, T2)), s2 = smooth(seg(f, T2 + 0.5 * FPS, T3));
      var ML = mul(rot(s2 * PI / 2), [1, s1, 0, 1]), MR = mul([1, s2, 0, 1], rot(s1 * PI / 2));
      [[ui.L, mL, ML], [ui.R, mR, MR]].forEach(function (q) {
        q[0].grid.setAttribute('d', gridD(q[1], q[2], 9)); q[0].shape.setAttribute('d', shapeD(q[1], q[2], FSHAPE));
      });
      var st = s1 < 0.01 ? 0 : s2 < 0.01 ? 1 : 2;
      ui.L.step.textContent = ['start', 'step 1: shear B', 'step 2: turn A'][st]; ui.R.step.textContent = ['start', 'step 1: turn A', 'step 2: shear B'][st];
      ui.L.res.textContent = s2 > 0.99 ? 'AB = ' + mtxt(AB, 0) : 'now ' + mtxt(ML, 2);
      ui.R.res.textContent = s2 > 0.99 ? 'BA = ' + mtxt(BA, 0) : 'now ' + mtxt(MR, 2);
      ui.caption.textContent = s2 > 0.99 ? 'Same two matrices, opposite order, different result: AB ≠ BA'
        : 'In the product AB the right-hand factor B acts on the vector first';
    }
    return { frames: END, poster: Math.round(10.5 * FPS), height: HEIGHT, build: build, draw: draw, check: { AB: AB, BA: BA } };
  };

  /* =====================================================================
     NOTE 13-10-03  determinant as signed area
     ===================================================================== */

  scenes['det-area'] = function () {
    var HEIGHT = 780, END = 14 * FPS, Uv = [2, 0.5], RV = 1.6;
    var R = { x: 72, y: 50, w: 456, h: 400 }, m = new Map(232, 262, 74);
    var PLOT = { x: 84, y: 508, w: 432, h: 130 };
    var ui = {};
    function phi(f) { return lerp(110, -70, smooth(seg(f, 1 * FPS, 13 * FPS))); }
    function vv(p) { return [RV * Math.cos(p * DEG), RV * Math.sin(p * DEG)]; }
    function dd(p) { var v = vv(p); return Uv[0] * v[1] - v[0] * Uv[1]; }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = plane(svg, R, m, 7);
      path(g, { d: polyD([[0, 0], [1, 0], [1, 1], [0, 1]].map(function (p) { return m.p(p); })) + 'Z', 'stroke-dasharray': '4 3', 'stroke-opacity': 0.6 });
      ui.par = path(g, { 'stroke-width': 1.4, 'fill-opacity': 0.25 });
      ui.u = arrow(svg, g, INK, 2.8); ui.vA = arrow(svg, g, ACC, 2.8); ui.vW = arrow(svg, g, WARM, 2.8);
      setArrow(ui.u, m, [0, 0], Uv);
      txt(g, m.x(Uv[0]) + 6, m.y(Uv[1]) + 16, 13, 'start', 'column 1', halo());
      ui.vl = txt(g, 0, 0, 13, 'middle', 'column 2', halo());
      ui.title = txt(svg, 72, 30, 14, 'start', '');
      var a = axes(svg, PLOT, { x0: 110, x1: -70, y0: -3.6, y1: 3.6, xticks: [90, 45, 0, -45].map(function (v) { return { v: v, l: String(v).replace('-', '−') + '°' }; }),
        yticks: [-3, 0, 3].map(function (v) { return { v: v, l: String(v).replace('-', '−') }; }), xlabel: 'direction of column 2', ylabel: 'det A' });
      ui.a = a;
      line(svg, { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: a.sy(0), y2: a.sy(0), 'stroke-opacity': 0.5, 'stroke-dasharray': '4 3' });
      path(svg, { d: fnD(dd, 110, -70, 120, a.sx, a.sy), 'stroke-width': 2 });
      ui.pd = dot(svg, 5);
      ui.readout = txt(svg, 72, HEIGHT - 84, 13, 'start', ''); ui.r2 = txt(svg, 72, HEIGHT - 60, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 26, 13, 'middle', '');
    }
    function draw(f) {
      var p = phi(f), v = vv(p), D = dd(p), pos = D >= 0, col = pos ? ACC : WARM;
      ui.par.setAttribute('d', polyD([[0, 0], Uv, [Uv[0] + v[0], Uv[1] + v[1]], v].map(function (q) { return m.p(q); })) + 'Z');
      ui.par.style.fill = col; ui.par.style.stroke = col;
      show(ui.vA, pos); show(ui.vW, !pos); setArrow(pos ? ui.vA : ui.vW, m, [0, 0], v);
      setXY(ui.vl, m.x(v[0] * 1.22), m.y(v[1] * 1.22));
      setPos(ui.pd, [ui.a.sx(p), ui.a.sy(D)]); ui.pd.style.fill = col;
      ui.title.textContent = 'A = ' + mtxt([Uv[0], v[0], Uv[1], v[1]], 2) + '      unit square → parallelogram';
      ui.readout.textContent = 'det A = ad − bc = (' + num(Uv[0], 2) + ')(' + num(v[1], 2) + ') − (' + num(v[0], 2) + ')(' + num(Uv[1], 2) + ') = ' + num(D, 3);
      ui.r2.textContent = 'area of the parallelogram = |det A| = ' + num(Math.abs(D), 3) + '      (the unit square has area 1)';
      ui.caption.textContent = Math.abs(D) < 0.12 ? 'Columns parallel: the square is flattened onto a line, det A = 0'
        : pos ? 'Column 2 lies counterclockwise from column 1: det A > 0'
          : 'Column 2 has crossed to the other side: the orientation is reversed and det A < 0';
    }
    return { frames: END, poster: Math.round(3.6 * FPS), height: HEIGHT, build: build, draw: draw,
      check: { zeroAt: Math.atan2(Uv[1], Uv[0]) / DEG } };
  };

  /* =====================================================================
     NOTE 13-10-03  Gauss-Jordan elimination on an augmented matrix
     ===================================================================== */

  var GAUSS = [[2, 1, -1, 8], [-3, -1, 2, -11], [-2, 1, 2, -3]];
  scenes['gauss-elimination'] = function () {
    var HEIGHT = 470, red = reduce(GAUSS), S = red.steps, N = S.length - 1;
    var T0 = 2 * FPS, STEP = 2.8 * FPS, END = T0 + N * STEP + 3.5 * FPS;
    var nF = S.filter(function (s) { return s.phase === 'forward'; }).length;
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, 72, 30, 14, 'start', '2x + y − z = 8      −3x − y + 2z = −11      −2x + y + 2z = −3');
      ui.pb = band(svg, ACC); ui.tb = band(svg, WARM);
      ui.M = matrix(svg, 150, 96, 3, 4, 76, 58, 18);
      line(svg, { x1: 150 + 3 * 76, x2: 150 + 3 * 76, y1: 102, y2: 96 + 3 * 58 - 6, 'stroke-opacity': 0.6 });
      ['x', 'y', 'z', '='].forEach(function (s, j) { txt(svg, 150 + (j + 0.5) * 76, 78, 12, 'middle', s); });
      [0, 1, 2].forEach(function (i) { txt(svg, 134, 96 + (i + 0.5) * 58, 12, 'end', 'R' + SUB[i + 1]); });
      ui.op = txt(svg, W / 2, 312, 17, 'middle', '');
      ui.info = txt(svg, W / 2, 348, 13, 'middle', '');
      ui.count = txt(svg, 472, 183, 12, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 28, 13, 'middle', '');
    }
    function draw(f) {
      var k = f < T0 ? 0 : Math.min(N, 1 + Math.floor((f - T0) / STEP)), u = f < T0 ? 1 : (f - T0 - (k - 1) * STEP) / STEP;
      var after = k === 0 || u > 0.45 || f >= T0 + N * STEP, st = S[k], shown = after ? st : S[k - 1];
      ui.M.set(shown.M, function (v) { return fstr(v); });
      var fin = f >= T0 + N * STEP;
      show(ui.pb, k > 0 && !fin); show(ui.tb, k > 0 && !fin && st.piv !== st.tgt);
      if (k > 0) { rowBand(ui.pb, ui.M, st.piv); rowBand(ui.tb, ui.M, st.tgt); }
      ui.op.textContent = fin ? 'x = ' + fstr(st.M[0][3]) + '      y = ' + fstr(st.M[1][3]) + '      z = ' + fstr(st.M[2][3]) : k === 0 ? 'augmented matrix [ A | b ]' : st.op;
      ui.count.textContent = k === 0 ? '' : 'step ' + k + ' of ' + N;
      ui.info.textContent = k >= nF ? 'pivots ' + red.pivots.map(fstr).join(', ') + '      no row exchange, so det A = their product = ' + fstr(red.pivots.reduce(fmul)) : '';
      ui.caption.textContent = fin ? 'Left block is the identity: the last column is the solution'
        : k === 0 ? 'Each row is one equation; row operations change the rows but not the solution'
          : st.phase === 'forward' ? 'Forward elimination: use the pivot row to clear the entries below the pivot'
            : 'Backward pass: scale each pivot to 1 and clear the entries above it';
    }
    return { frames: Math.round(END), poster: Math.round(T0 + 2.8 * STEP), height: HEIGHT, build: build, draw: draw,
      check: { ops: S.map(function (s) { return s.op; }), last: S[N].M.map(function (r) { return r.map(fstr); }), pivots: red.pivots.map(fstr) } };
  };

  /* =====================================================================
     NOTE 13-10-03  an inverse undoes the map; a singular matrix cannot be undone
     ===================================================================== */

  scenes['inverse-undo'] = function () {
    var HEIGHT = 640, A = [1.5, 0.5, 0.5, 1], Ai = inv(A), S = [1, 2, 0.5, 1];
    var T1 = 5 * FPS, T2 = 10.5 * FPS, END = 16.5 * FPS;
    var R = { x: 72, y: 50, w: 456, h: 456 }, m = new Map(270, 320, 62);
    var PTS = [[2, 0], [0, 1], [-2, 2]];
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = plane(svg, R, m, 9);
      path(g, { d: shapeD(m, I2, FSHAPE), 'stroke-opacity': 0.5, 'stroke-dasharray': '4 3' });
      ui.grid = path(g, { stroke: ACC, 'stroke-opacity': 0.4, 'stroke-width': 1 });
      ui.shape = path(g, { fill: ACC, 'fill-opacity': 0.3, stroke: ACC, 'stroke-width': 2 });
      ui.pts = PTS.map(function () { return dot(g, 5, WARM); });
      ui.title = txt(svg, 72, 30, 14, 'start', '');
      ui.readout = txt(svg, 72, 548, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 28, 13, 'middle', '');
    }
    function draw(f) {
      var M, ph = f < T1 ? 0 : f < T2 ? 1 : 2;
      if (ph === 0) M = mix(I2, A, smooth(seg(f, 1 * FPS, 4 * FPS)));
      else if (ph === 1) M = mul(mix(I2, Ai, smooth(seg(f, T1 + 1 * FPS, T1 + 4 * FPS))), A);
      else M = mix(I2, S, smooth(seg(f, T2 + 1 * FPS, T2 + 4.5 * FPS)));
      ui.grid.setAttribute('d', gridD(m, M, 9)); ui.shape.setAttribute('d', shapeD(m, M, FSHAPE));
      ui.pts.forEach(function (n, i) { show(n, ph === 2); setPos(n, m.p(app(M, PTS[i]))); });
      ui.title.textContent = ph === 0 ? 'A = ' + mtxt(A, 1) + '      det A = ' + num(det(A), 2)
        : ph === 1 ? 'A⁻¹ = ' + mtxt(Ai, 1) + '      applied after A'
          : 'S = ' + mtxt(S, 1) + '      det S = ' + num(det(S), 2);
      ui.readout.textContent = 'shown now: ' + mtxt(M, 2) + '      det = ' + num(det(M), 3);
      ui.caption.textContent = ph === 0 ? 'A moves every point; the area of each grid cell is multiplied by det A'
        : ph === 1 ? 'A⁻¹ sends every point back where it started: A⁻¹A = I'
          : 'det S = 0: the plane collapses onto a line and the three marked points coincide. No undo';
    }
    return { frames: END, poster: Math.round(4.5 * FPS), height: HEIGHT, build: build, draw: draw,
      check: { Ai: Ai, AiA: mul(Ai, A), Spts: PTS.map(function (p) { return app(S, p); }) } };
  };

  /* =====================================================================
     NOTE 13-10-04  orthogonal matrices keep lengths and angles
     ===================================================================== */

  scenes['orthogonal-circle'] = function () {
    var HEIGHT = 650, T1 = 7 * FPS, END = 14 * FPS, G = [1.4, 0.6, 0.2, 0.8];
    var R = { x: 72, y: 50, w: 456, h: 456 }, m = new Map(300, 278, 108);
    var a0 = [Math.cos(20 * DEG), Math.sin(20 * DEG)], b0 = [Math.cos(80 * DEG), Math.sin(80 * DEG)];
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = plane(svg, R, m, 4);
      el('circle', { cx: m.cx, cy: m.cy, r: m.s, fill: 'none', stroke: INK, 'stroke-opacity': 0.5, 'stroke-dasharray': '4 3' }, g);
      ui.img = path(g, { stroke: ACC, 'stroke-width': 2, fill: ACC, 'fill-opacity': 0.08 });
      ui.a = arrow(svg, g, ACC, 2.8); ui.b = arrow(svg, g, WARM, 2.8);
      ui.la = txt(g, 0, 0, 13, 'middle', '', halo()); ui.lb = txt(g, 0, 0, 13, 'middle', '', halo());
      ui.title = txt(svg, 72, 30, 14, 'start', '');
      ui.r1 = txt(svg, 72, 548, 13, 'start', ''); ui.r2 = txt(svg, 72, 574, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 26, 13, 'middle', '');
    }
    function draw(f) {
      var first = f < T1, th = 130 * DEG * smooth(seg(f, 1 * FPS, 6 * FPS));
      var M = first ? rot(th) : mix(I2, G, smooth(seg(f, T1 + 1 * FPS, T1 + 5.5 * FPS)));
      var pts = [], i;
      for (i = 0; i <= 72; i++) pts.push(m.p(app(M, [Math.cos(i * TAU / 72), Math.sin(i * TAU / 72)])));
      ui.img.setAttribute('d', polyD(pts) + 'Z');
      var a = app(M, a0), b = app(M, b0), la = len(a), lb = len(b), ang = Math.acos(clamp((a[0] * b[0] + a[1] * b[1]) / (la * lb), -1, 1)) / DEG;
      setArrow(ui.a, m, [0, 0], a); setArrow(ui.b, m, [0, 0], b);
      setXY(ui.la, m.x(a[0] * (1 + 0.16 / la)), m.y(a[1] * (1 + 0.16 / la))); ui.la.textContent = first ? 'Qa' : 'Ga';
      setXY(ui.lb, m.x(b[0] * (1 + 0.16 / lb)), m.y(b[1] * (1 + 0.16 / lb))); ui.lb.textContent = first ? 'Qb' : 'Gb';
      var MtM = mul([M[0], M[2], M[1], M[3]], M);
      ui.title.textContent = first ? 'Q = rotation by ' + num(th / DEG, 0) + '° = ' + mtxt(M, 2) : 'G = ' + mtxt(G, 1) + '      shown now: ' + mtxt(M, 2);
      ui.r1.textContent = 'lengths ' + num(la, 3) + ' and ' + num(lb, 3) + '      angle between them ' + num(ang, 1) + '°';
      ui.r2.textContent = (first ? 'QᵀQ = ' : 'MᵀM = ') + mtxt(MtM, 3);
      ui.caption.textContent = first ? 'Orthogonal matrix: the circle maps onto itself; lengths and angles are kept, QᵀQ = I'
        : 'General matrix: the circle becomes an ellipse; lengths and angles change, MᵀM ≠ I';
    }
    return { frames: END, poster: Math.round(5 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 13-10-04  one linear map, two coordinate grids: B = P⁻¹AP
     ===================================================================== */

  scenes['similarity-basis'] = function () {
    var HEIGHT = 680, HALF = 8 * FPS, END = 2 * HALF;
    var A = [2, 1, 1, 2], P = [1, 1, 0, 1], B = mul(inv(P), mul(A, P)), X = [1.5, 0.5], AX = app(A, X);
    var xP = app(inv(P), X), yP = app(inv(P), AX);
    var R = { x: 72, y: 50, w: 456, h: 456 }, m = new Map(190, 386, 62);
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      U.frameRect(svg, R, 1.1);
      var g = el('g', { 'clip-path': clipFor(svg, R) }, svg);
      ui.gE = path(g, { d: gridD(m, I2, 9), 'stroke-opacity': 0.3, 'stroke-width': 1 });
      ui.gP = path(g, { d: gridD(m, I2, 9, [1, 0], [1, 1]), stroke: ACC, 'stroke-opacity': 0.5, 'stroke-width': 1 });
      ui.b1 = arrow(svg, g, INK, 2); ui.b2 = arrow(svg, g, INK, 2);
      ui.lx = [line(g, { 'stroke-width': 2, 'stroke-dasharray': '5 4' }), line(g, { 'stroke-width': 2, 'stroke-dasharray': '5 4' })];
      ui.ly = [line(g, { stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '5 4' }), line(g, { stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '5 4' })];
      ui.x = arrow(svg, g, INK, 2.8); ui.y = arrow(svg, g, WARM, 2.8);
      setArrow(ui.x, m, [0, 0], X); setArrow(ui.y, m, [0, 0], AX);
      txt(g, m.x(X[0]) + 14, m.y(X[1]) + 8, 13, 'start', 'x', halo()); txt(g, m.x(AX[0]) + 6, m.y(AX[1]) - 14, 13, 'start', 'Ax', halo());
      ui.t1 = txt(g, 0, 0, 12, 'middle', '', halo()); ui.t2 = txt(g, 0, 0, 12, 'middle', '', halo());
      ui.title = txt(svg, 72, 30, 14, 'start', '');
      ui.r1 = txt(svg, 72, 548, 13, 'start', ''); ui.r2 = txt(svg, 72, 574, 13, 'start', ''); ui.r3 = txt(svg, 72, 600, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 26, 13, 'middle', '');
    }
    function legs(L, c, d1, d2, u) {
      var p = [c[0] * d1[0], c[0] * d1[1]], q = [p[0] + c[1] * d2[0], p[1] + c[1] * d2[1]], u1 = clamp(2 * u, 0, 1), u2 = clamp(2 * u - 1, 0, 1);
      setLine(L[0], m.p([0, 0]), m.p([p[0] * u1, p[1] * u1]));
      setLine(L[1], m.p(p), m.p([lerp(p[0], q[0], u2), lerp(p[1], q[1], u2)])); show(L[1], u2 > 0);
    }
    function draw(f) {
      var std = f < HALF, s = (std ? f : f - HALF) / FPS, d1 = [1, 0], d2 = std ? [0, 1] : [1, 1];
      ui.gE.style.opacity = std ? 1 : 0.35; show(ui.gP, !std);
      setArrow(ui.b1, m, [0, 0], d1); setArrow(ui.b2, m, [0, 0], d2);
      setXY(ui.t1, m.x(0.55), m.y(-0.2)); ui.t1.textContent = std ? 'e₁' : 'p₁';
      setXY(ui.t2, m.x(d2[0] * 0.5 - 0.22), m.y(d2[1] * 0.62)); ui.t2.textContent = std ? 'e₂' : 'p₂';
      legs(ui.lx, std ? X : xP, d1, d2, smooth(seg(s, 0.8, 3))); legs(ui.ly, std ? AX : yP, d1, d2, smooth(seg(s, 3.5, 6)));
      ui.title.textContent = std ? 'Standard basis e₁, e₂:  the map is A = ' + mtxt(A, 0) : 'Basis p₁ = (1, 0), p₂ = (1, 1):  the same map is B = P⁻¹AP = ' + mtxt(B, 0);
      ui.r1.textContent = std ? 'x = 1.5 e₁ + 0.5 e₂      coordinates (1.5, 0.5)' : 'x = ' + num(xP[0], 1) + ' p₁ + ' + num(xP[1], 1) + ' p₂      coordinates (' + num(xP[0], 1) + ', ' + num(xP[1], 1) + ')';
      ui.r2.textContent = std ? 'Ax = ' + num(AX[0], 1) + ' e₁ + ' + num(AX[1], 1) + ' e₂      A·(1.5, 0.5) = (' + num(AX[0], 1) + ', ' + num(AX[1], 1) + ')'
        : 'Ax = ' + num(yP[0], 1) + ' p₁ + ' + num(yP[1], 1) + ' p₂      B·(' + num(xP[0], 1) + ', ' + num(xP[1], 1) + ') = (' + num(app(B, xP)[0], 1) + ', ' + num(app(B, xP)[1], 1) + ')';
      ui.r3.textContent = 'tr A = ' + num(tr(A), 0) + ',  det A = ' + num(det(A), 0) + '      tr B = ' + num(tr(B), 0) + ',  det B = ' + num(det(B), 0);
      ui.caption.textContent = std ? 'The arrows x and Ax are read off on the square grid'
        : 'Same two arrows on the slanted grid: other coordinates and matrix, same trace and determinant';
    }
    return { frames: END, poster: Math.round(HALF + 6.5 * FPS), height: HEIGHT, build: build, draw: draw, check: { B: B, xP: xP, yP: yP } };
  };

  /* =====================================================================
     NOTE 13-10-04  matrix exponential: partial sums of the series for exp(θJ)
     ===================================================================== */

  function expSeries(th, N) { // partial sum of sum_k (θJ)^k / k!, J = [0 −1; 1 0]
    var S = [1, 0, 0, 1], T = [1, 0, 0, 1], X = [0, -th, th, 0];
    for (var k = 1; k <= N; k++) { T = mul(T, X).map(function (v) { return v / k; }); S = S.map(function (v, i) { return v + T[i]; }); }
    return S;
  }
  scenes['matrix-exp'] = function () {
    var HEIGHT = 680, TH = 2, NMAX = 10, STEP = 0.9 * FPS, T1 = (NMAX + 1) * STEP + 1 * FPS, END = T1 + 8 * FPS;
    var R = { x: 72, y: 50, w: 456, h: 456 }, m = new Map(300, 352, 118);
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = plane(svg, R, m, 4);
      el('circle', { cx: m.cx, cy: m.cy, r: m.s, fill: 'none', stroke: INK, 'stroke-opacity': 0.5, 'stroke-dasharray': '4 3' }, g);
      ui.trail = path(g, { stroke: ACC, 'stroke-width': 1.6 });
      ui.arc = path(g, { stroke: WARM, 'stroke-width': 3 });
      ui.dots = []; for (var i = 0; i <= NMAX; i++) ui.dots.push(dot(g, 3.5, ACC));
      ui.v = arrow(svg, g, INK, 2.6);
      ui.target = el('circle', { r: 8, fill: 'none', stroke: WARM, 'stroke-width': 2 }, g);
      ui.title = txt(svg, 72, 30, 14, 'start', '');
      ui.r1 = txt(svg, 72, 548, 13, 'start', ''); ui.r2 = txt(svg, 72, 574, 13, 'start', ''); ui.r3 = txt(svg, 72, 600, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 26, 13, 'middle', '');
    }
    function draw(f) {
      var first = f < T1, S, p, i;
      if (first) {
        var N = Math.min(NMAX, Math.floor(f / STEP)), pts = [];
        for (i = 0; i <= NMAX; i++) { p = app(expSeries(TH, i), [1, 0]); show(ui.dots[i], i <= N); setPos(ui.dots[i], m.p(p)); if (i <= N) pts.push(m.p(p)); }
        ui.trail.setAttribute('d', polyD(pts)); show(ui.trail, true); show(ui.arc, false);
        S = expSeries(TH, N); p = app(S, [1, 0]);
        setPos(ui.target, m.p([Math.cos(TH), Math.sin(TH)])); show(ui.target, true);
        ui.title.textContent = 'exp(θJ) = I + θJ + (θJ)²/2! + …      J = [ 0  −1 ;  1  0 ],  θ = 2';
        ui.r1.textContent = 'terms up to k = ' + N + ':   partial sum = ' + mtxt(S, 4);
        ui.r2.textContent = 'rotation by 2 rad:   ' + mtxt(rot(TH), 4);
        ui.r3.textContent = 'distance from the partial sum applied to e₁ to (cos 2, sin 2):  ' + sci(len([p[0] - Math.cos(TH), p[1] - Math.sin(TH)]), 1);
        ui.caption.textContent = 'Each added term moves the point; the partial sums spiral in to the unit circle';
      } else {
        var th = TAU * smooth(seg(f, T1 + 0.5 * FPS, END - 1 * FPS)), a = [];
        S = expSeries(th, 30); p = app(S, [1, 0]);
        ui.dots.forEach(function (n) { show(n, false); }); show(ui.trail, false); show(ui.target, false); show(ui.arc, true);
        for (i = 0; i <= 90; i++) a.push(m.p(app(expSeries(th * i / 90, 30), [1, 0])));
        ui.arc.setAttribute('d', polyD(a));
        ui.title.textContent = 'exp(θJ) summed to 30 terms, θ from 0 to 2π';
        ui.r1.textContent = 'θ = ' + num(th, 2) + ' rad      series: ' + mtxt(S, 4);
        ui.r2.textContent = 'cos θ = ' + num(Math.cos(th), 4) + '      sin θ = ' + num(Math.sin(th), 4);
        ui.r3.textContent = '';
        ui.caption.textContent = 'The series gives the rotation matrix for every angle: exp(θJ) turns e₁ round the circle';
      }
      setArrow(ui.v, m, [0, 0], p);
    }
    return { frames: Math.round(END), poster: Math.round(5.5 * STEP), height: HEIGHT, build: build, draw: draw,
      check: { S10: expSeries(TH, 10), exact: rot(TH) } };
  };

  /* =====================================================================
     NOTE 13-20-01  directions that a matrix does not turn
     ===================================================================== */

  var AE = [2, 1, 1, 2];
  scenes['eigen-directions'] = function () {
    var HEIGHT = 810, END = 15 * FPS;
    var R = { x: 72, y: 50, w: 456, h: 430 }, m = new Map(300, 265, 62);
    var PLOT = { x: 84, y: 532, w: 432, h: 120 };
    var K = [[0.5, 0], [4, 45], [5.8, 45], [10, 135], [11.8, 135], [14.5, 180]];
    var ui = {};
    function turn(p) { var x = [Math.cos(p * DEG), Math.sin(p * DEG)], y = app(AE, x); return Math.atan2(x[0] * y[1] - x[1] * y[0], x[0] * y[0] + x[1] * y[1]) / DEG; }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = plane(svg, R, m, 5), pts = [], i;
      el('circle', { cx: m.cx, cy: m.cy, r: m.s, fill: 'none', stroke: INK, 'stroke-opacity': 0.6 }, g);
      for (i = 0; i <= 90; i++) pts.push(m.p(app(AE, [Math.cos(i * TAU / 90), Math.sin(i * TAU / 90)])));
      path(g, { d: polyD(pts) + 'Z', stroke: ACC, 'stroke-opacity': 0.6 });
      ui.e1 = line(g, { stroke: WARM, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); setLine(ui.e1, m.p([-4, -4]), m.p([4, 4]));
      ui.e2 = line(g, { stroke: WARM, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); setLine(ui.e2, m.p([4, -4]), m.p([-4, 4]));
      ui.y = arrow(svg, g, ACC, 3); ui.x = arrow(svg, g, INK, 2.6);
      ui.lx = txt(g, 0, 0, 13, 'middle', 'x', halo()); ui.ly = txt(g, 0, 0, 13, 'middle', 'Ax', halo());
      txt(svg, 72, 30, 14, 'start', 'A = ' + mtxt(AE, 0) + '      x runs round the unit circle, Ax round the ellipse');
      var a = axes(svg, PLOT, { x0: 0, x1: 180, y0: -32, y1: 32, xticks: [0, 45, 90, 135, 180].map(function (v) { return { v: v, l: v + '°' }; }),
        yticks: [-30, 0, 30].map(function (v) { return { v: v, l: String(v).replace('-', '−') + '°' }; }), xlabel: 'direction of x', ylabel: 'turn' });
      ui.a = a;
      line(svg, { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: a.sy(0), y2: a.sy(0), 'stroke-opacity': 0.5, 'stroke-dasharray': '4 3' });
      path(svg, { d: fnD(turn, 0, 180, 120, a.sx, a.sy), 'stroke-width': 2 });
      ui.pd = dot(svg, 5, ACC);
      ui.readout = txt(svg, 72, HEIGHT - 84, 13, 'start', ''); ui.r2 = txt(svg, 72, HEIGHT - 60, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 26, 13, 'middle', '');
    }
    function draw(f) {
      var p = keys(K, f / FPS), x = [Math.cos(p * DEG), Math.sin(p * DEG)], y = app(AE, x), t = turn(p), on = Math.abs(t) < 0.4;
      setArrow(ui.x, m, [0, 0], x); setArrow(ui.y, m, [0, 0], y);
      setXY(ui.lx, m.x(x[0] * 0.6) + 12 * x[1], m.y(x[1] * 0.6) + 12 * x[0]);
      setXY(ui.ly, m.x(y[0] * (1 + 0.3 / len(y))), m.y(y[1] * (1 + 0.3 / len(y))));
      ui.e1.style.opacity = on && Math.abs(p - 45) < 5 ? 1 : 0.25; ui.e2.style.opacity = on && Math.abs(p - 135) < 5 ? 1 : 0.25;
      setPos(ui.pd, [ui.a.sx(p), ui.a.sy(t)]);
      ui.readout.textContent = 'x = (' + num(x[0], 3) + ', ' + num(x[1], 3) + ')      Ax = (' + num(y[0], 3) + ', ' + num(y[1], 3) + ')';
      ui.r2.textContent = 'Ax is turned by ' + num(t, 1) + '° from x      |Ax| = ' + num(len(y), 3);
      ui.caption.textContent = on ? 'Ax is parallel to x: an eigenvector. Ax = ' + num(len(y), 0) + 'x, eigenvalue λ = ' + num(len(y), 0)
        : 'For most directions A both stretches x and turns it';
    }
    return { frames: END, poster: Math.round(5 * FPS), height: HEIGHT, build: build, draw: draw,
      check: { turn0: turn(0), turn45: turn(45), turn135: turn(135) } };
  };

  /* =====================================================================
     NOTE 13-20-01  in the eigenvector grid the map is a pure stretch
     ===================================================================== */

  scenes['eigen-grid'] = function () {
    var HEIGHT = 650, HALF = 7 * FPS, END = 2 * HALF;
    var R = { x: 72, y: 50, w: 456, h: 456 }, m = new Map(300, 278, 50);
    var V1 = [1, 1], V2 = [1, -1], GEN = [1, 0];
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = plane(svg, R, m, 9);
      line(g, { x1: m.x(-5), y1: m.y(-5), x2: m.x(5), y2: m.y(5), stroke: WARM, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.7 });
      line(g, { x1: m.x(-5), y1: m.y(5), x2: m.x(5), y2: m.y(-5), stroke: WARM, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.7 });
      ui.grid = path(g, { stroke: ACC, 'stroke-opacity': 0.45, 'stroke-width': 1 });
      ui.cell = path(g, { fill: ACC, 'fill-opacity': 0.25, stroke: ACC, 'stroke-width': 1.6 });
      ui.g = arrow(svg, g, INK, 2.4); ui.v1 = arrow(svg, g, WARM, 3); ui.v2 = arrow(svg, g, WARM, 3);
      ui.t1 = txt(g, 0, 0, 13, 'middle', '', halo()); ui.t2 = txt(g, 0, 0, 13, 'middle', '', halo());
      ui.title = txt(svg, 72, 30, 14, 'start', '');
      ui.r1 = txt(svg, 72, 548, 13, 'start', ''); ui.r2 = txt(svg, 72, 574, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 26, 13, 'middle', '');
    }
    function draw(f) {
      var std = f < HALF, t = smooth(seg(std ? f : f - HALF, 1 * FPS, 5.5 * FPS)), M = mix(I2, AE, t);
      var b1 = std ? [1, 0] : V1, b2 = std ? [0, 1] : V2;
      ui.grid.setAttribute('d', gridD(m, M, 9, b1, b2));
      ui.cell.setAttribute('d', shapeD(m, M, [[0, 0], b1, [b1[0] + b2[0], b1[1] + b2[1]], b2]));
      var w1 = app(M, V1), w2 = app(M, V2), wg = app(M, GEN);
      setArrow(ui.v1, m, [0, 0], w1); setArrow(ui.v2, m, [0, 0], w2); setArrow(ui.g, m, [0, 0], wg);
      setXY(ui.t1, m.x(w1[0]) + 20, m.y(w1[1]) + 4); ui.t1.textContent = t < 0.02 ? 'v₁' : 'Av₁';
      setXY(ui.t2, m.x(w2[0]) + 20, m.y(w2[1]) + 6); ui.t2.textContent = t < 0.02 ? 'v₂' : 'Av₂';
      ui.title.textContent = 'A = ' + mtxt(AE, 0) + '      ' + (std ? 'grid along e₁, e₂' : 'grid along the eigenvectors v₁ = (1, 1), v₂ = (1, −1)');
      ui.r1.textContent = 'v₁ → (' + num(w1[0], 2) + ', ' + num(w1[1], 2) + ') = ' + num(w1[0], 2) + ' v₁      v₂ → (' + num(w2[0], 2) + ', ' + num(w2[1], 2) + ') = ' + num(w2[0], 2) + ' v₂';
      ui.r2.textContent = 'e₁ → (' + num(wg[0], 2) + ', ' + num(wg[1], 2) + '), turned by ' + num(Math.atan2(wg[1], wg[0]) / DEG, 1) + '°';
      ui.caption.textContent = std ? 'Square grid: cells are sheared, yet v₁ and v₂ never leave their dashed lines'
        : 'Eigenvector grid: no shear, one axis stretched by 3, the other by 1. This is D = P⁻¹AP';
    }
    return { frames: END, poster: Math.round(HALF + 6 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 13-20-01  characteristic polynomial: two real roots, a double root, no real root
     ===================================================================== */

  scenes['char-poly'] = function () {
    var HEIGHT = 760, END = 14 * FPS;
    var R = { x: 72, y: 50, w: 456, h: 280 }, m = new Map(300, 190, 62);
    var PLOT = { x: 84, y: 390, w: 432, h: 220 };
    var K = [[0.5, 1], [5, 0], [7, 0], [12, -0.8]];
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = plane(svg, R, m, 5);
      el('circle', { cx: m.cx, cy: m.cy, r: m.s, fill: 'none', stroke: INK, 'stroke-opacity': 0.5 }, g);
      ui.ell = path(g, { stroke: ACC, 'stroke-opacity': 0.7 });
      ui.l1 = line(g, { stroke: WARM, 'stroke-width': 2.4 }); ui.l2 = line(g, { stroke: WARM, 'stroke-width': 2.4 });
      ui.title = txt(svg, 72, 30, 14, 'start', '');
      var a = axes(svg, PLOT, { x0: 0, x1: 4, y0: -1.5, y1: 3, xticks: [0, 1, 2, 3, 4], yticks: [-1, 0, 1, 2, 3].map(function (v) { return { v: v, l: String(v).replace('-', '−') }; }),
        xlabel: 'λ', ylabel: 'p(λ) = det(A − λI)' });
      ui.a = a;
      line(svg, { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: a.sy(0), y2: a.sy(0), 'stroke-opacity': 0.6 });
      ui.curve = path(svg, { 'stroke-width': 2.2, 'clip-path': clipFor(svg, PLOT) });
      ui.d1 = dot(svg, 5.5, WARM); ui.d2 = dot(svg, 5.5, WARM);
      ui.readout = txt(svg, 72, HEIGHT - 60, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 26, 13, 'middle', '');
    }
    function draw(f) {
      var c = keys(K, f / FPS), A = [2, 1, c, 2], T = tr(A), D = det(A), disc = T * T - 4 * D, pts = [], i;
      for (i = 0; i <= 90; i++) pts.push(m.p(app(A, [Math.cos(i * TAU / 90), Math.sin(i * TAU / 90)])));
      ui.ell.setAttribute('d', polyD(pts) + 'Z');
      ui.curve.setAttribute('d', fnD(function (l) { return l * l - T * l + D; }, 0, 4, 100, ui.a.sx, ui.a.sy));
      var real = disc > -1e-9, r = Math.sqrt(Math.max(disc, 0)) / 2, l1 = T / 2 + r, l2 = T / 2 - r, s = Math.sqrt(Math.max(c, 0));
      show(ui.l1, real); show(ui.l2, real); show(ui.d1, real); show(ui.d2, real);
      setLine(ui.l1, m.p([-5, -5 * s]), m.p([5, 5 * s])); setLine(ui.l2, m.p([-5, 5 * s]), m.p([5, -5 * s]));
      setPos(ui.d1, [ui.a.sx(l1), ui.a.sy(0)]); setPos(ui.d2, [ui.a.sx(l2), ui.a.sy(0)]);
      ui.title.textContent = 'A = [ 2  1 ;  c  2 ],  c = ' + num(c, 2) + '      tr A = ' + num(T, 0) + ',  det A = ' + num(D, 2);
      ui.readout.textContent = 'p(λ) = λ² − ' + num(T, 0) + 'λ + ' + num(D, 2) + '      ' + (real ? (r < 0.02 ? 'λ = 2 (double root)' : 'λ = ' + num(l1, 3) + ',  ' + num(l2, 3))
        : 'λ = 2 ± ' + num(Math.sqrt(-disc) / 2, 3) + ' i');
      ui.caption.textContent = !real ? 'No real root: no real direction is kept, every real vector is turned'
        : r < 0.02 ? 'Double root: the two eigenvector lines have merged, A cannot be diagonalized'
          : 'Two real roots, two eigenvector lines (thick): directions (1, √c) and (1, −√c)';
    }
    return { frames: END, poster: Math.round(2.8 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 13-20-01  power iteration converges to the dominant eigenvector
     ===================================================================== */

  function powerIter(A, x0, n) {
    var out = [], x = x0.slice(), k, y, L;
    for (k = 0; k <= n; k++) {
      y = app(A, x);
      out.push({ x: x, rq: x[0] * y[0] + x[1] * y[1], err: Math.abs(Math.tan(PI / 4 - Math.atan2(x[1], x[0]))) });
      L = len(y); x = [y[0] / L, y[1] / L];
    }
    return out;
  }
  scenes['power-iteration'] = function () {
    var HEIGHT = 760, NIT = 10, STEP = 1.3 * FPS, END = Math.round((NIT + 1) * STEP + 2 * FPS);
    var R = { x: 72, y: 50, w: 456, h: 250 }, m = new Map(190, 270, 200);
    var PLOT = { x: 84, y: 356, w: 432, h: 230 };
    var it = powerIter(AE, [1, 0], NIT);
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      U.frameRect(svg, R, 1.1);
      var g = el('g', { 'clip-path': clipFor(svg, R) }, svg);
      line(g, { x1: R.x, x2: R.x + R.w, y1: m.cy, y2: m.cy, 'stroke-opacity': 0.55 }); line(g, { x1: m.cx, x2: m.cx, y1: R.y, y2: R.y + R.h, 'stroke-opacity': 0.55 });
      el('circle', { cx: m.cx, cy: m.cy, r: m.s, fill: 'none', stroke: INK, 'stroke-opacity': 0.5 }, g);
      line(g, { x1: m.x(-1), y1: m.y(-1), x2: m.x(2), y2: m.y(2), stroke: WARM, 'stroke-dasharray': '6 4', 'stroke-width': 1.6 });
      txt(g, m.x(1) - 14, m.y(1), 12, 'end', 'eigenvector (1, 1)', halo());
      ui.old = it.map(function (o) { var n = line(g, { stroke: ACC, 'stroke-width': 1.4, 'stroke-opacity': 0.45 }); setLine(n, m.p([0, 0]), m.p(o.x)); return n; });
      ui.v = arrow(svg, g, ACC, 3);
      ui.lab = txt(g, 0, 0, 13, 'start', '', halo());
      txt(svg, 72, 30, 14, 'start', 'A = ' + mtxt(AE, 0) + '      xₖ₊₁ = Axₖ / |Axₖ|,  x₀ = (1, 0)');
      var a = axes(svg, PLOT, { x0: 0, x1: NIT, y0: 1e-5, y1: 2, ylog: true, xticks: [0, 2, 4, 6, 8, 10],
        yticks: [{ v: 1, l: '1' }, { v: 1e-1, l: '10⁻¹' }, { v: 1e-2, l: '10⁻²' }, { v: 1e-3, l: '10⁻³' }, { v: 1e-4, l: '10⁻⁴' }, { v: 1e-5, l: '10⁻⁵' }],
        xlabel: 'iteration k', ylabel: 'error' });
      ui.a = a;
      path(svg, { d: polyD(it.map(function (o, k) { return [a.sx(k), a.sy(Math.pow(1 / 3, k))]; })), 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 });
      txt(svg, a.sx(6.3), a.sy(Math.pow(1 / 3, 6)) - 16, 12, 'start', '(λ₂/λ₁)ᵏ = (1/3)ᵏ');
      ui.pts = it.map(function (o, k) { var n = dot(svg, 4.5, ACC); setPos(n, [a.sx(k), a.sy(o.err)]); return n; });
      ui.r1 = txt(svg, 72, HEIGHT - 86, 13, 'start', ''); ui.r2 = txt(svg, 72, HEIGHT - 60, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 26, 13, 'middle', '');
    }
    function draw(f) {
      var k = Math.min(NIT, Math.floor(f / STEP)), o = it[k];
      ui.old.forEach(function (n, i) { show(n, i < k); }); ui.pts.forEach(function (n, i) { show(n, i <= k); });
      setArrow(ui.v, m, [0, 0], o.x); setXY(ui.lab, m.x(o.x[0]) + 10, m.y(o.x[1]) + (k < 2 ? 14 : -4)); ui.lab.textContent = 'x' + String(k).split('').map(function (c) { return SUB[+c]; }).join('');
      ui.r1.textContent = 'k = ' + k + '      xₖ = (' + num(o.x[0], 5) + ', ' + num(o.x[1], 5) + ')      xₖᵀAxₖ = ' + num(o.rq, 6);
      ui.r2.textContent = 'error = tan(angle between xₖ and (1, 1)) = ' + sci(o.err, 2) + '      limit: xₖᵀAxₖ → λ₁ = 3';
      ui.caption.textContent = 'Each multiplication by A triples the (1, 1) part and leaves the (1, −1) part as it is';
    }
    return { frames: END, poster: Math.round(3.5 * STEP), height: HEIGHT, build: build, draw: draw,
      check: { it: it.map(function (o) { return [o.x[0], o.x[1], o.rq, o.err]; }) } };
  };

  NV.linalg = { mul: mul, app: app, det: det, inv: inv, reduce: reduce, expSeries: expSeries, powerIter: powerIter, fstr: fstr, GAUSS: GAUSS };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
