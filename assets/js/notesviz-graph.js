/*
 * NotesViz graph scenes (Math 12-05: coordinates and graphs).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 * Every number on screen is computed here from the formula in the note.
 *
 *   12-05-01  plot-points, domain-range, sketch-procedure, axis-scale
 *   12-05-02  rotate-point, rotate-hyperbola, rotate-parabola, rotate-about-point
 *
 * Rotation by theta about the origin: (x, y) -> (x cos t - y sin t, x sin t + y cos t).
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var clipFor = U.clipFor, arrowMarker = U.arrowMarker, polyD = U.polyD, fnD = U.fnD;
  var FPS = U.FPS, W = U.W, BOX = U.BOX, DEG = U.DEG;

  var WARM = 'var(--nv-warm)', ACC = 'var(--nv-accent)', INK = 'var(--nv-ink)', PAPER = 'var(--nv-paper)';

  /* ---------- helpers ---------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function fade(n, a) { n.style.opacity = a; }
  function setLine(n, x1, y1, x2, y2) {
    n.setAttribute('x1', x1.toFixed(1)); n.setAttribute('y1', y1.toFixed(1));
    n.setAttribute('x2', x2.toFixed(1)); n.setAttribute('y2', y2.toFixed(1));
  }
  function setPos(n, x, y) { n.setAttribute('cx', x.toFixed(1)); n.setAttribute('cy', y.toFixed(1)); }
  function setXY(n, x, y) { n.setAttribute('x', x.toFixed(1)); n.setAttribute('y', y.toFixed(1)); }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function short(v) { return num(v, 2).replace(/\.?0+$/, ''); }   // 1.50 -> 1.5, 2.00 -> 2
  function rot(x, y, t) { var c = Math.cos(t), s = Math.sin(t); return [x * c - y * s, x * s + y * c]; }

  // Cartesian plane with grid, axes through the origin and tick labels. view = {x0,x1,y0,y1}
  function Plane(svg, r, view, o) {
    this.r = r; this.o = o || {};
    this.g = el('g', { 'clip-path': clipFor(svg, r) }, svg);
    this.grid = el('path', { fill: 'none', stroke: INK, 'stroke-width': 0.5, 'stroke-opacity': 0.14 }, this.g);
    this.axes = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1, 'stroke-opacity': 0.75 }, this.g);
    this.labels = el('g', null, this.g);
    this.layer = el('g', null, this.g);
    el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
    this.set(view);
  }
  Plane.prototype.sx = function (x) { var v = this.view; return this.r.x + this.r.w * (x - v.x0) / (v.x1 - v.x0); };
  Plane.prototype.sy = function (y) { var v = this.view; return this.r.y + this.r.h - this.r.h * (y - v.y0) / (v.y1 - v.y0); };
  Plane.prototype.set = function (view) {
    this.view = view;
    var v = view, o = this.o, r = this.r, dx = o.dx || 1, dy = o.dy || 1, d = '', x, y;
    for (x = Math.ceil(v.x0 / dx) * dx; x <= v.x1 + 1e-9; x += dx) d += 'M' + this.sx(x).toFixed(1) + ' ' + r.y + 'V' + (r.y + r.h);
    for (y = Math.ceil(v.y0 / dy) * dy; y <= v.y1 + 1e-9; y += dy) d += 'M' + r.x + ' ' + this.sy(y).toFixed(1) + 'H' + (r.x + r.w);
    this.grid.setAttribute('d', d);
    var ox = this.sx(0), oy = this.sy(0);
    this.axes.setAttribute('d', 'M' + r.x + ' ' + oy.toFixed(1) + 'H' + (r.x + r.w) + 'M' + ox.toFixed(1) + ' ' + r.y + 'V' + (r.y + r.h));
    while (this.labels.firstChild) this.labels.removeChild(this.labels.firstChild);
    var dig = function (s) { return Math.max(0, -Math.floor(Math.log10(s) + 1e-9)); };
    var ex = o.everyX || 1, ey = o.everyY || 1, i;
    for (i = Math.ceil(v.x0 / dx); i * dx <= v.x1 + 1e-9; i++) {
      x = i * dx;
      if (i === 0 || i % ex || this.sx(x) < r.x + 10 || this.sx(x) > r.x + r.w - 10) continue;
      txt(this.labels, this.sx(x), oy + 13, 11, 'middle', num(x, dig(dx)), halo({ 'fill-opacity': 0.75 }));
    }
    for (i = Math.ceil(v.y0 / dy); i * dy <= v.y1 + 1e-9; i++) {
      y = i * dy;
      if (i === 0 || i % ey || this.sy(y) < r.y + 10 || this.sy(y) > r.y + r.h - 10) continue;
      txt(this.labels, ox - 6, this.sy(y), 11, 'end', num(y, dig(dy)), halo({ 'fill-opacity': 0.75 }));
    }
    txt(this.labels, r.x + r.w - 8, oy - 11, 12, 'end', 'x', halo({ 'font-style': 'italic' }));
    txt(this.labels, ox + 9, r.y + 12, 12, 'start', 'y', halo({ 'font-style': 'italic' }));
  };
  Plane.prototype.fn = function (f, a, b, n) {
    var v = this.view, pad = (v.y1 - v.y0) * 3;
    return fnD(f, a, b, n || 300, this.sx.bind(this), this.sy.bind(this), v.y0 - pad, v.y1 + pad);
  };
  Plane.prototype.pts = function (list) {
    var self = this;
    return polyD(list.map(function (q) { return [self.sx(q[0]), self.sy(q[1])]; }));
  };
  Plane.prototype.path = function (attrs) { return el('path', Object.assign({ fill: 'none' }, attrs), this.layer); };
  Plane.prototype.line = function (attrs) { return el('line', Object.assign({ stroke: INK, 'stroke-width': 1.1 }, attrs || {}), this.layer); };
  Plane.prototype.dot = function (r, fill) { return el('circle', { r: r || 4.5, fill: fill || INK }, this.layer); };
  Plane.prototype.hole = function (colour) { return el('circle', { r: 4.5, fill: PAPER, stroke: colour || INK, 'stroke-width': 1.6 }, this.layer); };
  Plane.prototype.at = function (n, x, y) { setPos(n, this.sx(x), this.sy(y)); return n; };
  Plane.prototype.seg = function (n, x1, y1, x2, y2) { setLine(n, this.sx(x1), this.sy(y1), this.sx(x2), this.sy(y2)); return n; };
  Plane.prototype.text = function (x, y, dx, dy, size, anchor, s, extra) {
    return txt(this.layer, this.sx(x) + dx, this.sy(y) + dy, size, anchor, s, halo(extra));
  };

  /* =====================================================================
     NOTE 12-05-01 Fig. 1: a table of values becomes a curve.  y = x^2 - 2x - 3
     ===================================================================== */

  scenes['plot-points'] = function () {
    var HEIGHT = 650;
    var V = { x0: -4.75, x1: 6.75, y0: -5, y1: 6.5 };
    function f(x) { return x * x - 2 * x - 3; }
    var T0 = FPS, STEP = FPS, NI = 7;                 // seven integer inputs, one second each
    var T1 = T0 + NI * STEP, T2 = T1 + 1.6 * FPS, T3 = T2 + 1.6 * FPS, T4 = T3 + 2.4 * FPS, END = Math.round(T4 + 4 * FPS);
    var XL = 1 - Math.sqrt(10.5), XR = 1 + Math.sqrt(10.5);   // where the curve leaves the frame (y = 6.5)
    var pts = [], ui = {};
    (function () {
      var i, x;
      for (i = 0; i < NI; i++) pts.push({ x: -2 + i, t: T0 + i * STEP, lvl: 0 });
      for (i = 0; i < 6; i++) pts.push({ x: -1.5 + i, t: T1 + (i + 0.5) * (T2 - T1) / 7, lvl: 1 });
      for (i = 0; i < 12; i++) { x = -1.75 + 0.5 * i; pts.push({ x: x, t: T2 + (i + 0.5) * (T3 - T2) / 13, lvl: 2 }); }
    })();

    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, V, { everyX: 2, everyY: 2 });
      ui.gv = p.line({ stroke: ACC, 'stroke-dasharray': '4 3' });
      ui.gh = p.line({ stroke: ACC, 'stroke-dasharray': '4 3' });
      ui.curve = p.path({ stroke: INK, 'stroke-width': 2.2 });
      pts.forEach(function (q) { q.dot = p.at(p.dot(q.lvl === 0 ? 4.5 : q.lvl === 1 ? 3.6 : 2.8, q.lvl === 0 ? INK : ACC), q.x, f(q.x)); });
      ui.marks = el('g', null, p.layer);
      [[-1, 0], [3, 0], [0, -3], [1, -4]].forEach(function (m) { setPos(el('circle', { r: 5.5, fill: WARM }, ui.marks), p.sx(m[0]), p.sy(m[1])); });
      txt(ui.marks, p.sx(-1) - 9, p.sy(0) - 14, 12, 'end', '(−1, 0)', halo({ fill: WARM }));
      txt(ui.marks, p.sx(3) + 9, p.sy(0) - 14, 12, 'start', '(3, 0)', halo({ fill: WARM }));
      txt(ui.marks, p.sx(0) - 10, p.sy(-3) + 4, 12, 'end', '(0, −3)', halo({ fill: WARM }));
      txt(ui.marks, p.sx(1), p.sy(-4) + 18, 12, 'middle', '(1, −4)', halo({ fill: WARM }));
      txt(svg, BOX.x + 10, BOX.y + BOX.h - 16, 14, 'start', 'y = x² − 2x − 3', halo());
      // table of values
      var TY = BOX.y + BOX.h + 30, CX = function (i) { return BOX.x + 96 + i * 56; };
      txt(svg, BOX.x + 30, TY, 13, 'middle', 'x', { 'font-style': 'italic' });
      txt(svg, BOX.x + 30, TY + 26, 13, 'middle', 'y', { 'font-style': 'italic' });
      el('line', { x1: BOX.x, x2: BOX.x + BOX.w, y1: TY + 13, y2: TY + 13, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.5 }, svg);
      el('line', { x1: BOX.x + 60, x2: BOX.x + 60, y1: TY - 13, y2: TY + 39, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.5 }, svg);
      ui.cells = [];
      for (var i = 0; i < NI; i++) {
        var g = el('g', null, svg), x = -2 + i;
        txt(g, CX(i), TY, 13, 'middle', num(x, 0));
        txt(g, CX(i), TY + 26, 13, 'middle', num(f(x), 0));
        ui.cells.push(g);
      }
      ui.read = txt(svg, BOX.x, TY + 62, 13, 'start', '');
      ui.cap = txt(svg, W / 2, HEIGHT - 20, 13, 'middle', '');
    }
    function draw(fr) {
      var p = ui.p, i, cur = -1;
      pts.forEach(function (q) { show(q.dot, fr >= q.t); });
      for (i = 0; i < NI; i++) { show(ui.cells[i], fr >= T0 + i * STEP); if (fr >= T0 + i * STEP && fr < T1) cur = i; }
      show(ui.gv, cur >= 0); show(ui.gh, cur >= 0);
      if (cur >= 0) {
        var x = -2 + cur, y = f(x);
        p.seg(ui.gv, x, 0, x, y); p.seg(ui.gh, x, y, 0, y);
        var xs = x < 0 ? '(' + num(x, 0) + ')' : num(x, 0);
        ui.read.textContent = 'x = ' + num(x, 0) + ':   y = ' + xs + '² − 2·' + xs + ' − 3 = ' + num(y, 0);
      } else if (fr < T0) ui.read.textContent = 'Choose inputs x, compute y, mark each point (x, y)';
      else if (fr < T2) ui.read.textContent = 'Halve the spacing: 13 points, Δx = 0.5';
      else if (fr < T3) ui.read.textContent = 'Halve it again: 25 points, Δx = 0.25';
      else ui.read.textContent = 'The graph is the set of all points with y = x² − 2x − 3';
      var s = seg(fr, T3, T4);
      show(ui.curve, s > 0);
      if (s > 0) ui.curve.setAttribute('d', p.fn(f, XL, lerp(XL, XR, s), 200));
      show(ui.marks, fr >= T4 + 0.4 * FPS);
      ui.cap.textContent = fr >= T4 + 0.4 * FPS ? 'x-intercepts (−1, 0), (3, 0);  y-intercept (0, −3);  lowest point (1, −4)' : '';
    }
    return { frames: END, poster: END - 1, height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 12-05-01 Fig. 2: domain and range as shadows on the axes.
     f(x) = (x - 1)^2 - 2 on -1 <= x < 3
     ===================================================================== */

  scenes['domain-range'] = function () {
    var HEIGHT = 610, A = -1, B = 3;
    var V = { x0: -3, x1: 5, y0: -3.5, y1: 4.5 };
    function f(x) { return (x - 1) * (x - 1) - 2; }
    var T0 = FPS, T1 = 10 * FPS, END = 14 * FPS, ui = {};
    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, V);
      p.path({ d: p.fn(f, A, B), stroke: INK, 'stroke-width': 1.2, 'stroke-opacity': 0.3 });
      ui.dom = p.line({ stroke: ACC, 'stroke-width': 6, 'stroke-opacity': 0.8 });
      ui.ran = p.line({ stroke: WARM, 'stroke-width': 6, 'stroke-opacity': 0.8 });
      ui.gv = p.line({ stroke: ACC, 'stroke-dasharray': '4 3' });
      ui.gh = p.line({ stroke: WARM, 'stroke-dasharray': '4 3' });
      ui.trace = p.path({ stroke: INK, 'stroke-width': 2.4 });
      p.at(p.dot(4.5, INK), A, f(A));
      p.at(p.hole(), B, f(B));
      ui.domA = p.at(p.dot(4.5, ACC), A, 0);
      ui.domB = p.at(p.hole(ACC), B, 0);
      ui.ranLo = p.at(p.dot(4.5, WARM), 0, -2);
      ui.ranHi = p.at(p.dot(4.5, WARM), 0, 2);
      ui.pt = p.dot(5.5, INK);
      p.text(A, f(A), -8, -13, 12, 'end', '(−1, 2)');
      p.text(B, f(B), 9, -13, 12, 'start', '(3, 2) excluded');
      txt(svg, BOX.x + BOX.w - 10, BOX.y + BOX.h - 16, 14, 'end', 'y = (x − 1)² − 2,   −1 ≤ x < 3', halo());
      ui.r1 = txt(svg, BOX.x, BOX.y + BOX.h + 26, 13, 'start', '');
      ui.r2 = txt(svg, BOX.x, BOX.y + BOX.h + 50, 13, 'start', '', { fill: ACC });
      ui.r3 = txt(svg, BOX.x + 232, BOX.y + BOX.h + 50, 13, 'start', '', { fill: WARM });
      ui.cap = txt(svg, W / 2, HEIGHT - 20, 13, 'middle', '');
    }
    function draw(fr) {
      var p = ui.p, s = seg(fr, T0, T1), x = lerp(A, B, s), y = f(x), done = s >= 1;
      var lo = x < 1 ? y : -2, hi = 2;
      ui.trace.setAttribute('d', s > 0 ? p.fn(f, A, x, 200) : '');
      p.at(ui.pt, x, y); show(ui.pt, !done);
      p.seg(ui.gv, x, y, x, 0); p.seg(ui.gh, x, y, 0, y);
      show(ui.gv, !done); show(ui.gh, !done);
      p.seg(ui.dom, A, 0, x, 0); p.seg(ui.ran, 0, lo, 0, hi);
      show(ui.ran, s > 0);
      show(ui.domB, done); show(ui.ranLo, x >= 1); show(ui.ranHi, s > 0);
      ui.r1.textContent = done ? 'every point of the graph has been projected onto both axes'
        : 'point on the graph:  x = ' + num(x, 2) + ',  y = ' + num(y, 2);
      ui.r2.textContent = done ? 'domain  [−1, 3)' : 'x-values so far  [−1, ' + num(x, 2) + ']';
      ui.r3.textContent = done ? 'range  [−2, 2]' : 'y-values so far  [' + num(lo, 2) + ', 2]';
      ui.cap.textContent = done ? 'x = 3 is left out, but y = 2 is still reached at x = −1'
        : x >= 1 ? 'Past the lowest point (1, −2) the range stops growing' : '';
    }
    return { frames: END, poster: Math.round(lerp(T0, T1, 0.7)), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 12-05-01 Fig. 3: the sketching procedure applied to y = x / (x^2 + 1)
     ===================================================================== */

  scenes['sketch-procedure'] = function () {
    var R = { x: 72, y: 36, w: 456, h: 330 }, HEIGHT = 560;
    var V = { x0: -5.5, x1: 5.5, y0: -0.75, y1: 0.75 };
    function f(x) { return x / (x * x + 1); }
    var D = 2.4 * FPS, T0 = 0.6 * FPS, NS = 6, END = Math.round(T0 + NS * D + 3.5 * FPS);
    var XS = [0.5, 1, 2, 3, 4];
    var STEPS = [
      '1  Domain: x² + 1 is never 0, so every real x',
      '2  Intercepts: y = 0 only at x = 0',
      '3  Symmetry: f(−x) = −f(x), a half-turn about the origin',
      '4  Far from the origin: y ≈ 1/x, so y → 0',
      '5  Points: f(½) = 0.4,  f(1) = 0.5,  f(2) = 0.4,  f(3) = 0.3,  f(4) ≈ 0.24',
      '6  Join the points with a smooth curve'
    ];
    var ui = {};
    function build(svg) {
      var p = ui.p = new Plane(svg, R, V, { dy: 0.25, everyY: 2 });
      ui.dom = p.seg(p.line({ stroke: ACC, 'stroke-width': 5, 'stroke-opacity': 0.55 }), V.x0, 0, V.x1, 0);
      var inv = function (x) { return 1 / x; };
      ui.far = p.path({ d: p.fn(inv, 1.5, V.x1) + p.fn(inv, V.x0, -1.5), stroke: ACC, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' });
      ui.farLab = p.text(3, 1 / 3, 6, -14, 12, 'start', 'y = 1/x', { fill: ACC });
      ui.curve = p.path({ stroke: INK, 'stroke-width': 2.3 });
      ui.turn = p.path({ stroke: WARM, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' });
      ui.o = p.at(p.dot(5, WARM), 0, 0);
      ui.right = XS.map(function (x) { return p.at(p.dot(4.5, INK), x, f(x)); });
      ui.left = XS.map(function () { return p.dot(4.5, WARM); });
      ui.ext = el('g', null, p.layer);
      txt(ui.ext, p.sx(1) - 8, p.sy(0.5) - 16, 12, 'start', 'highest (1, ½)', halo());
      txt(ui.ext, p.sx(-1) + 8, p.sy(-0.5) + 16, 12, 'end', 'lowest (−1, −½)', halo());
      txt(svg, R.x + 10, R.y + 18, 14, 'start', 'y = x / (x² + 1)', halo());
      ui.steps = STEPS.map(function (s, i) { return txt(svg, R.x, R.y + R.h + 30 + 25 * i, 13, 'start', s); });
    }
    function draw(fr) {
      var p = ui.p, k = Math.floor((fr - T0) / D), u = (fr - T0) / D - k, i;
      if (fr < T0) { k = -1; u = 0; }
      if (k >= NS) { k = NS; u = 1; }
      ui.steps.forEach(function (n, j) {
        n.style.fillOpacity = j === k ? 1 : j < k ? 0.6 : 0.22;
        n.style.fontWeight = j === k ? '600' : '400';
      });
      show(ui.dom, k >= 0); fade(ui.dom, k === 0 ? smooth(u * 2.5) : 0.45);
      show(ui.o, k >= 1);
      // step 3: one sample point turns half-way round the origin to show the symmetry
      var turning = k === 2;
      show(ui.turn, turning);
      if (turning) {
        var a = Math.PI * smooth(seg(u, 0.15, 0.85)), list = [];
        for (i = 0; i <= 40; i++) { var q = rot(2, 0.4 * 6, a * i / 40); list.push([q[0], q[1] / 6]); }   // arc drawn in screen proportions
        ui.turn.setAttribute('d', p.pts(list));
        var e = list[40];
        p.at(ui.left[2], e[0], e[1]);
      }
      show(ui.far, k >= 3); show(ui.farLab, k >= 3);
      fade(ui.far, k === 3 ? smooth(u * 2.5) : 0.55); fade(ui.farLab, k === 3 ? smooth(u * 2.5) : 0.55);
      for (i = 0; i < XS.length; i++) {
        var on = k > 4 || (k === 4 && u >= i * 0.12) || (turning && i === 2);
        show(ui.right[i], on);
        var mir = k > 4 || (k === 4 && u >= 0.62 + i * 0.06);
        show(ui.left[i], mir || (turning && i === 2));
        if (!turning) p.at(ui.left[i], -XS[i], -f(XS[i]));
      }
      var s = k > 5 ? 1 : k === 5 ? smooth(seg(u, 0.05, 0.8)) : 0;
      show(ui.curve, s > 0);
      if (s > 0) ui.curve.setAttribute('d', p.fn(f, V.x0, lerp(V.x0, V.x1, s), 300));
      show(ui.ext, k > 5 || (k === 5 && u > 0.85));
    }
    return { frames: END, poster: END - 1, height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 12-05-01 Fig. 4: the same graph on axes with unequal unit lengths
     ===================================================================== */

  scenes['axis-scale'] = function () {
    var HEIGHT = 610, ui = {};
    var KEYS = [[0, 1], [1.5, 1], [4.5, 0.4], [6.5, 0.4], [9, 1], [10, 1], [12.5, 1.8], [14.5, 1.8], [16.5, 1], [18, 1]];
    var END = 18 * FPS;
    function kAt(fr) {
      var t = fr / FPS;
      for (var i = 1; i < KEYS.length; i++) if (t <= KEYS[i][0]) {
        var a = KEYS[i - 1], b = KEYS[i];
        return Math.exp(lerp(Math.log(a[1]), Math.log(b[1]), smooth((t - a[0]) / (b[0] - a[0]))));
      }
      return 1;
    }
    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, { x0: -4, x1: 4, y0: -4, y1: 4 });
      ui.line = p.path({ stroke: ACC, 'stroke-width': 1.8 });
      ui.circle = p.path({ stroke: INK, 'stroke-width': 2.3 });
      ui.arc = p.path({ stroke: ACC, 'stroke-width': 1.1 });
      ui.ang = txt(p.layer, 0, 0, 12, 'start', '', halo({ fill: ACC }));
      ui.r1 = txt(svg, BOX.x, BOX.y + BOX.h + 26, 13, 'start', '');
      ui.r2 = txt(svg, BOX.x, BOX.y + BOX.h + 50, 13, 'start', '');
      ui.r3 = txt(svg, BOX.x, BOX.y + BOX.h + 74, 13, 'start', '', { fill: ACC });
    }
    function draw(fr) {
      var p = ui.p, k = kAt(fr), i, list = [];
      p.set({ x0: -4, x1: 4, y0: -4 / k, y1: 4 / k });
      for (i = 0; i <= 120; i++) list.push([2 * Math.cos(i * Math.PI / 60), 2 * Math.sin(i * Math.PI / 60)]);
      ui.circle.setAttribute('d', p.pts(list) + 'Z');
      ui.line.setAttribute('d', p.pts([[-4, -4], [4, 4]]));
      var ang = Math.atan(k), ra = 46, ox = p.sx(0), oy = p.sy(0);
      ui.arc.setAttribute('d', 'M' + (ox + ra) + ' ' + oy + 'A' + ra + ' ' + ra + ' 0 0 0 ' + (ox + ra * Math.cos(ang)).toFixed(1) + ' ' + (oy - ra * Math.sin(ang)).toFixed(1));
      setXY(ui.ang, ox + ra + 8, oy - 12);
      ui.ang.textContent = num(ang / DEG, 1) + '°';
      ui.r1.textContent = 'length of 1 on the y-axis = ' + num(k, 2) + ' × length of 1 on the x-axis';
      ui.r2.textContent = 'circle x² + y² = 4 is drawn with width : height = 1 : ' + num(k, 2);
      ui.r3.textContent = 'line y = x (slope 1) is drawn at ' + num(ang / DEG, 1) + '° to the x-axis';
    }
    return { frames: END, poster: Math.round(5.5 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 12-05-02 Fig. 1: rotating the point (3, 1) about the origin
     ===================================================================== */

  var VSQ = { x0: -4, x1: 4, y0: -4, y1: 4 };

  scenes['rotate-point'] = function () {
    var HEIGHT = 640, PX = 3, PY = 1, ui = {};
    var KEYS = [[0, 0], [1, 0], [4.5, 90], [6, 90], [9.5, 180], [11, 180], [16, 360], [17.5, 360]];
    var END = Math.round(17.5 * FPS);
    function thAt(fr) {
      var t = fr / FPS;
      for (var i = 1; i < KEYS.length; i++) if (t <= KEYS[i][0]) {
        var a = KEYS[i - 1], b = KEYS[i];
        return lerp(a[1], b[1], smooth((t - a[0]) / (b[0] - a[0])));
      }
      return 360;
    }
    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, VSQ);
      var rr = Math.sqrt(PX * PX + PY * PY), list = [];
      for (var i = 0; i <= 120; i++) list.push([rr * Math.cos(i * Math.PI / 60), rr * Math.sin(i * Math.PI / 60)]);
      p.path({ d: p.pts(list) + 'Z', stroke: INK, 'stroke-width': 0.9, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.45 });
      p.path({ d: p.pts([[0, 0], [PX, 0], [PX, PY], [0, PY]]) + 'Z', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.4, 'stroke-dasharray': '5 4' });
      ui.rect = p.path({ stroke: INK, 'stroke-width': 0.9, 'stroke-opacity': 0.5, fill: ACC, 'fill-opacity': 0.08 });
      ui.arc = p.path({ stroke: INK, 'stroke-width': 1.1 });
      ui.op = p.line({ stroke: INK, 'stroke-width': 1.3 });
      ui.ex = p.line({ stroke: ACC, 'stroke-width': 2.4, 'marker-end': arrowMarker(svg, ACC) });
      ui.ey = p.line({ stroke: WARM, 'stroke-width': 2.4, 'marker-end': arrowMarker(svg, WARM) });
      p.at(p.dot(4.5, INK), PX, PY);
      p.text(PX, PY, 9, 12, 12, 'start', 'P (3, 1)');
      ui.pt = p.dot(5.5, WARM);
      ui.lab = txt(p.layer, 0, 0, 12, 'middle', '', halo({ fill: WARM }));
      ui.th = txt(p.layer, 0, 0, 12, 'middle', 'θ', halo());
      var y0 = BOX.y + BOX.h + 26;
      ui.r0 = txt(svg, BOX.x, y0, 13, 'start', '');
      ui.r1 = txt(svg, BOX.x, y0 + 24, 13, 'start', '');
      ui.r2 = txt(svg, BOX.x, y0 + 48, 13, 'start', '');
      ui.r3 = txt(svg, BOX.x, y0 + 72, 13, 'start', '', { 'fill-opacity': 0.75 });
      txt(svg, BOX.x + 232, y0, 12, 'start', '3 (cos θ, sin θ)', { fill: ACC });
      txt(svg, BOX.x + 350, y0, 12, 'start', '1 (−sin θ, cos θ)', { fill: WARM });
    }
    function draw(fr) {
      var p = ui.p, deg = thAt(fr), t = deg * DEG, c = Math.cos(t), s = Math.sin(t);
      var a = rot(PX, 0, t), q = rot(PX, PY, t), b = rot(0, PY, t);
      ui.rect.setAttribute('d', p.pts([[0, 0], a, q, b]) + 'Z');
      p.seg(ui.op, 0, 0, q[0], q[1]);
      p.seg(ui.ex, 0, 0, a[0], a[1]);
      p.seg(ui.ey, a[0], a[1], q[0], q[1]);
      p.at(ui.pt, q[0], q[1]);
      var out = Math.atan2(q[1], q[0]);
      setXY(ui.lab, clamp(p.sx(q[0]) + 34 * Math.cos(out), BOX.x + 62, BOX.x + BOX.w - 62), p.sy(q[1]) - 20 * Math.sin(out) - (Math.sin(out) >= 0 ? 6 : -6));
      show(ui.lab, deg > 12 && deg < 348);
      ui.lab.textContent = "P′ (" + num(q[0], 2) + ', ' + num(q[1], 2) + ')';
      var list = [], n = Math.max(2, Math.round(deg / 4));
      for (var i = 0; i <= n; i++) list.push([0.7 * Math.cos(t * i / n), 0.7 * Math.sin(t * i / n)]);
      ui.arc.setAttribute('d', deg > 0.5 ? p.pts(list) : '');
      show(ui.th, deg > 8);
      setXY(ui.th, p.sx(1.05 * Math.cos(t / 2)) + 12, p.sy(1.05 * Math.sin(t / 2)) - 4);
      ui.r0.textContent = 'θ = ' + num(deg, 0) + '°';
      ui.r1.textContent = 'x′ = 3 cos θ − 1 sin θ = ' + num(3 * c, 2) + ' − ' + (s < 0 ? '(' + num(s, 2) + ')' : num(s, 2)) + ' = ' + num(q[0], 2);
      ui.r2.textContent = 'y′ = 3 sin θ + 1 cos θ = ' + num(3 * s, 2) + ' + ' + (c < 0 ? '(' + num(c, 2) + ')' : num(c, 2)) + ' = ' + num(q[1], 2);
      ui.r3.textContent = "distance from the origin:  √(x′² + y′²) = " + num(Math.sqrt(q[0] * q[0] + q[1] * q[1]), 3) + ' = √10';
    }
    return { frames: END, poster: Math.round(2.6 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 12-05-02 Fig. 2: x^2 - y^2 = 2 turned by 45 degrees is xy = 1
     ===================================================================== */

  scenes['rotate-hyperbola'] = function () {
    var HEIGHT = 612, T0 = 1.5 * FPS, T1 = 8.5 * FPS, END = 12 * FPS, ui = {};
    var R2 = Math.SQRT2;
    function branch(sign, t) {
      var list = [];
      for (var i = -60; i <= 60; i++) { var u = 2.4 * i / 60; list.push(rot(sign * R2 * Math.cosh(u), R2 * Math.sinh(u), t)); }
      return list;
    }
    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, VSQ);
      p.path({ d: p.pts(branch(1, 0)) + p.pts(branch(-1, 0)), stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.4 });
      ui.as1 = p.line({ stroke: ACC, 'stroke-width': 1.1, 'stroke-dasharray': '6 4' });
      ui.as2 = p.line({ stroke: ACC, 'stroke-width': 1.1, 'stroke-dasharray': '6 4' });
      ui.axis = p.line({ stroke: WARM, 'stroke-width': 1.1 });
      ui.curve = p.path({ stroke: INK, 'stroke-width': 2.3 });
      ui.v1 = p.dot(5, WARM); ui.v2 = p.dot(5, WARM);
      ui.arc = p.path({ stroke: INK, 'stroke-width': 1.1 });
      ui.r1 = txt(svg, BOX.x, BOX.y + BOX.h + 26, 13, 'start', '');
      ui.r2 = txt(svg, BOX.x, BOX.y + BOX.h + 50, 14, 'start', '');
      ui.r3 = txt(svg, BOX.x, BOX.y + BOX.h + 76, 13, 'start', '', { fill: WARM });
      txt(svg, BOX.x, BOX.y + BOX.h + 100, 12, 'start', 'grey dashed: x² − y² = 2 before turning      blue dashed: asymptotes', { 'fill-opacity': 0.7 });
    }
    function draw(fr) {
      var p = ui.p, deg = 45 * smooth(seg(fr, T0, T1)), t = deg * DEG;
      ui.curve.setAttribute('d', p.pts(branch(1, t)) + p.pts(branch(-1, t)));
      var a = rot(6, 6, t), b = rot(6, -6, t), v = rot(R2, 0, t);
      p.seg(ui.as1, -a[0], -a[1], a[0], a[1]); p.seg(ui.as2, -b[0], -b[1], b[0], b[1]);
      p.seg(ui.axis, -v[0], -v[1], v[0], v[1]);
      p.at(ui.v1, v[0], v[1]); p.at(ui.v2, -v[0], -v[1]);
      var list = [], n = Math.max(2, Math.round(deg / 3));
      for (var i = 0; i <= n; i++) list.push([0.8 * Math.cos(t * i / n), 0.8 * Math.sin(t * i / n)]);
      ui.arc.setAttribute('d', deg > 0.5 ? p.pts(list) : '');
      var c2 = Math.cos(2 * t), s2 = Math.sin(2 * t), done = deg > 44.999;
      ui.r1.textContent = 'turned by θ = ' + num(deg, 1) + '°:   cos 2θ (x² − y²) + 2 sin 2θ · xy = 2';
      ui.r2.textContent = num(c2, 3) + ' (x² − y²) + ' + num(2 * s2, 3) + ' xy = 2' + (done ? '      →      xy = 1' : '');
      ui.r3.textContent = 'vertex (√2, 0) is now at (' + num(v[0], 3) + ', ' + num(v[1], 3) + ')' + (done ? ' = (1, 1)' : '');
    }
    return { frames: END, poster: END - 1, height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 12-05-02 Fig. 3: y = x^2 turned by theta fails the vertical line test
     ===================================================================== */

  scenes['rotate-parabola'] = function () {
    var HEIGHT = 590, C = -1, T0 = 1.5 * FPS, T1 = 10.5 * FPS, END = 13.5 * FPS, ui = {};
    var V = { x0: -5, x1: 3, y0: -2, y1: 6 };
    function curve(t) {
      var list = [];
      for (var i = -150; i <= 150; i++) { var u = 4.5 * i / 150; list.push(rot(u, u * u, t)); }
      return list;
    }
    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, V);
      p.path({ d: p.pts(curve(0)), stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.4 });
      ui.axis = p.line({ stroke: INK, 'stroke-width': 0.9, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.6 });
      p.seg(p.line({ stroke: ACC, 'stroke-width': 1.8 }), C, V.y0, C, V.y1);
      p.text(C, V.y0, -8, -14, 12, 'end', 'x = −1', { fill: ACC });
      ui.curve = p.path({ stroke: INK, 'stroke-width': 2.3 });
      ui.d1 = p.dot(5.5, WARM); ui.d2 = p.dot(5.5, WARM);
      ui.r1 = txt(svg, BOX.x, BOX.y + BOX.h + 26, 13, 'start', '');
      ui.r2 = txt(svg, BOX.x, BOX.y + BOX.h + 50, 13, 'start', '');
      ui.r3 = txt(svg, BOX.x, BOX.y + BOX.h + 76, 14, 'start', '', { fill: WARM });
    }
    function draw(fr) {
      var p = ui.p, deg = 90 * smooth(seg(fr, T0, T1)), t = deg * DEG, c = Math.cos(t), s = Math.sin(t);
      ui.curve.setAttribute('d', p.pts(curve(t)));
      var a = rot(0, 9, t); p.seg(ui.axis, 0, 0, a[0], a[1]);
      // points (u, u^2) that land on x = C:  s u^2 - c u + C = 0
      var us = [];
      if (s < 1e-9) us = [C / c];
      else { var disc = Math.sqrt(c * c - 4 * s * C); us = [(c - disc) / (2 * s), (c + disc) / (2 * s)]; }
      var ys = us.map(function (u) { return u * s + u * u * c; });
      [ui.d1, ui.d2].forEach(function (d, i) {
        var on = i < ys.length && ys[i] <= V.y1 && ys[i] >= V.y0;
        show(d, on); if (on) p.at(d, C, ys[i]);
      });
      ui.r1.textContent = 'y = x² turned by θ = ' + num(deg, 1) + '° about the origin';
      if (ys.length === 1) {
        ui.r2.textContent = 'line x = −1 meets the curve at y = ' + num(ys[0], 2);
        ui.r3.textContent = '1 point: the graph of a function';
      } else {
        var far = ys[1] > V.y1;
        ui.r2.textContent = 'line x = −1 meets the curve at y = ' + num(ys[0], 2) + ' and y = ' + num(ys[1], ys[1] > 100 ? 0 : 2) + (far ? ' (above the frame)' : '');
        ui.r3.textContent = '2 points: not the graph of a function';
      }
    }
    return { frames: END, poster: Math.round(lerp(T0, T1, 0.62)), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 12-05-02 Fig. 4: a quarter turn about C = (2, 1) in three steps
     ===================================================================== */

  scenes['rotate-about-point'] = function () {
    var R = { x: 72, y: 36, w: 456, h: 355 }, HEIGHT = 520;
    var V = { x0: -3, x1: 6, y0: -2, y1: 5 };
    var CX = 2, CY = 1, TRI = [[3, 1], [5, 1], [3, 2]], Q = Math.PI / 2;
    var T0 = FPS, D = 2.6 * FPS, G = 0.8 * FPS, END = Math.round(T0 + 3 * D + 2 * G + 3.5 * FPS), ui = {};
    function state(fr) {      // s1: shift to the origin, s2: turn, s3: shift back
      var a = T0, b = a + D + G, c = b + D + G;
      return { s1: smooth(seg(fr, a, a + D)), s2: smooth(seg(fr, b, b + D)), s3: smooth(seg(fr, c, c + D)) };
    }
    function map(q, st) {
      var x = q[0] - CX * st.s1, y = q[1] - CY * st.s1, r = rot(x, y, Q * st.s2);
      return [r[0] + CX * st.s3, r[1] + CY * st.s3];
    }
    function build(svg) {
      var p = ui.p = new Plane(svg, R, V);
      var end = { s1: 1, s2: 1, s3: 1 };
      p.path({ d: p.pts(TRI) + 'Z', stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.5 });
      p.path({ d: p.pts(TRI.map(function (q) { return map(q, end); })) + 'Z', stroke: WARM, 'stroke-width': 1.1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 });
      var list = [];   // direct path of the marked corner: a quarter circle about C
      for (var i = 0; i <= 30; i++) { var r = rot(TRI[1][0] - CX, TRI[1][1] - CY, Q * i / 30); list.push([r[0] + CX, r[1] + CY]); }
      p.path({ d: p.pts(list), stroke: WARM, 'stroke-width': 0.9, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.7 });
      ui.tri = p.path({ stroke: INK, 'stroke-width': 2, fill: ACC, 'fill-opacity': 0.18 });
      ui.c = p.dot(5, WARM);
      ui.clab = txt(p.layer, 0, 0, 12, 'start', 'C', halo({ fill: WARM }));
      ui.a = p.dot(4.5, INK);
      ui.alab = txt(p.layer, 0, 0, 12, 'start', '', halo());
      p.text(4, 1, 0, 16, 12, 'middle', 'start', { 'fill-opacity': 0.6 });
      ui.steps = ['1  Shift by (−2, −1): C goes to the origin', '2  Turn 90° about the origin', '3  Shift back by (2, 1)'].map(function (s, i) {
        return txt(svg, R.x, R.y + R.h + 28 + 24 * i, 13, 'start', s);
      });
      ui.r = txt(svg, R.x, R.y + R.h + 28 + 24 * 3 + 6, 13, 'start', '', { fill: ACC });
    }
    function draw(fr) {
      var p = ui.p, st = state(fr);
      var k = st.s3 > 0 ? 2 : st.s2 > 0 ? 1 : st.s1 > 0 ? 0 : -1, done = st.s3 >= 1;
      ui.tri.setAttribute('d', p.pts(TRI.map(function (q) { return map(q, st); })) + 'Z');
      var c = map([CX, CY], st), a = map(TRI[1], st);
      p.at(ui.c, c[0], c[1]); setXY(ui.clab, p.sx(c[0]) - 16, p.sy(c[1]) + 14);
      p.at(ui.a, a[0], a[1]); setXY(ui.alab, p.sx(a[0]) + 9, p.sy(a[1]) - 12);
      ui.alab.textContent = '(' + short(a[0]) + ', ' + short(a[1]) + ')';
      ui.steps.forEach(function (n, j) {
        n.style.fillOpacity = (j === k && !done) ? 1 : j <= k ? 0.6 : 0.25;
        n.style.fontWeight = (j === k && !done) ? '600' : '400';
      });
      ui.r.textContent = 'marked corner:  (5, 1)' + (st.s1 >= 1 ? '  →  (3, 0)' : '') + (st.s2 >= 1 ? '  →  (0, 3)' : '') + (done ? '  →  (2, 4)' : '');
    }
    return { frames: END, poster: END - 1, height: HEIGHT, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
