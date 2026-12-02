/*
 * NotesViz scenes for the exponential and logarithmic function notes (NOTE 12-30-01, 12-30-02).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util) and mounts the
 * players on this page again once registered.
 * Every number on screen is computed here from the formula in the note.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var clipFor = U.clipFor, frameRect = U.frameRect, axes = U.axes, polyD = U.polyD, fnD = U.fnD;
  var FPS = U.FPS, W = U.W, H = U.H, BOX = U.BOX, PLOT = U.PLOT;
  var WARM = 'var(--nv-warm)', ACC = 'var(--nv-accent)', INK = 'var(--nv-ink)';

  /* ---------- helpers ---------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function logLerp(a, b, t) { return Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * t); }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function setLine(n, x1, y1, x2, y2) { n.setAttribute('x1', x1); n.setAttribute('y1', y1); n.setAttribute('x2', x2); n.setAttribute('y2', y2); }
  function setPos(n, x, y) { n.setAttribute('cx', x); n.setAttribute('cy', y); }
  function setXY(n, x, y) { n.setAttribute('x', x); n.setAttribute('y', y); }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function val(v) { return num(v, v >= 100 ? 1 : v >= 10 ? 2 : 3); }

  // value of a keyframed quantity; keys = [[seconds, value], ...], eased between keys
  function keyed(keys, f, logScale) {
    var t = f / FPS;
    if (t <= keys[0][0]) return keys[0][1];
    for (var i = 0; i < keys.length - 1; i++) {
      if (t <= keys[i + 1][0]) {
        var s = smooth((t - keys[i][0]) / (keys[i + 1][0] - keys[i][0]));
        return logScale ? logLerp(keys[i][1], keys[i + 1][1], s) : lerp(keys[i][1], keys[i + 1][1], s);
      }
    }
    return keys[keys.length - 1][1];
  }

  // Cartesian plane with grid, axes through the origin and tick labels. view = {x0,x1,y0,y1}
  function Plane(svg, r, view, o) {
    o = o || {};
    this.r = r; this.view = view;
    this.g = el('g', { 'clip-path': clipFor(svg, r) }, svg);
    var v = view, dx = o.dx || 1, dy = o.dy || 1, x, y, d = '';
    for (x = Math.ceil(v.x0 / dx) * dx; x <= v.x1 + 1e-9; x += dx) d += 'M' + this.sx(x).toFixed(1) + ' ' + r.y + 'V' + (r.y + r.h);
    for (y = Math.ceil(v.y0 / dy) * dy; y <= v.y1 + 1e-9; y += dy) d += 'M' + r.x + ' ' + this.sy(y).toFixed(1) + 'H' + (r.x + r.w);
    el('path', { d: d, fill: 'none', stroke: INK, 'stroke-width': 0.5, 'stroke-opacity': 0.14 }, this.g);
    var ox = clamp(this.sx(0), r.x, r.x + r.w), oy = clamp(this.sy(0), r.y, r.y + r.h);
    el('path', { d: 'M' + r.x + ' ' + oy.toFixed(1) + 'H' + (r.x + r.w) + 'M' + ox.toFixed(1) + ' ' + r.y + 'V' + (r.y + r.h),
      fill: 'none', stroke: INK, 'stroke-width': 1.1, 'stroke-opacity': 0.75 }, this.g);
    var labels = el('g', null, this.g);
    var dig = function (s) { return Math.max(0, -Math.floor(Math.log10(s) + 1e-9)); };
    var lx = clamp(oy + 13, r.y + 10, r.y + r.h - 8), ly = clamp(ox - 6, r.x + 26, r.x + r.w);
    for (x = Math.ceil(v.x0 / dx) * dx; x <= v.x1 + 1e-9; x += dx) {
      if (Math.abs(x) < dx / 2) continue;
      if (this.sx(x) < r.x + 8 || this.sx(x) > r.x + r.w - 8) continue;
      txt(labels, this.sx(x), lx, 11, 'middle', num(x, dig(dx)), halo({ 'fill-opacity': 0.75 }));
    }
    for (y = Math.ceil(v.y0 / dy) * dy; y <= v.y1 + 1e-9; y += dy) {
      if (Math.abs(y) < dy / 2) continue;
      if (this.sy(y) < r.y + (o.topGap || 8) || this.sy(y) > r.y + r.h - 8) continue;
      txt(labels, ly, this.sy(y), 11, 'end', num(y, dig(dy)), halo({ 'fill-opacity': 0.75 }));
    }
    this.layer = el('g', null, this.g);
    frameRect(svg, r, 1.1);
  }
  Plane.prototype.sx = function (x) { var v = this.view; return this.r.x + this.r.w * (x - v.x0) / (v.x1 - v.x0); };
  Plane.prototype.sy = function (y) { var v = this.view; return this.r.y + this.r.h - this.r.h * (y - v.y0) / (v.y1 - v.y0); };
  Plane.prototype.fn = function (f, a, b, n) {
    var v = this.view, pad = (v.y1 - v.y0) * 3;
    return fnD(f, a === undefined ? v.x0 : a, b === undefined ? v.x1 : b, n || 300, this.sx.bind(this), this.sy.bind(this), v.y0 - pad, v.y1 + pad);
  };
  Plane.prototype.path = function (attrs) { return el('path', Object.assign({ fill: 'none' }, attrs), this.layer); };
  Plane.prototype.dot = function (r, fill) { return el('circle', { r: r || 4.5, fill: fill || INK }, this.layer); };
  Plane.prototype.line = function (attrs) { return el('line', Object.assign({ stroke: INK, 'stroke-width': 1.1 }, attrs || {}), this.layer); };

  // a small table of text cells inside rectangle r: rows of labels, one column per entry
  function Table(svg, r, rowLabels, cols) {
    this.cells = [];
    frameRect(svg, r, 1.1);
    for (var j = 0; j < rowLabels.length; j++) {
      var y = r.y + r.h * (j + 0.5) / rowLabels.length, row = [];
      txt(svg, r.x + 14, y, 13, 'start', rowLabels[j].text, { fill: rowLabels[j].fill || INK });
      for (var i = 0; i < cols; i++) row.push(txt(svg, r.x + 90 + (r.w - 100) * (i + 0.5) / cols, y, 13, 'middle', '', { fill: rowLabels[j].fill || INK }));
      this.cells.push(row);
      if (j) el('line', { x1: r.x, x2: r.x + r.w, y1: r.y + r.h * j / rowLabels.length, y2: r.y + r.h * j / rowLabels.length, stroke: INK, 'stroke-width': 0.5, 'stroke-opacity': 0.4 }, svg);
    }
  }
  Table.prototype.set = function (j, values) { for (var i = 0; i < values.length; i++) this.cells[j][i].textContent = values[i]; };

  /* =====================================================================
     NOTE 12-30-01  exponential function
     ===================================================================== */

  // y = a^x as the base runs 2 -> 4 -> 1 -> 1/4 -> 1/2
  scenes['exp-base-sweep'] = function () {
    var ui = {};
    var KEYS = [[0, 2], [1.5, 2], [3.5, 4], [6.5, 1], [7.7, 1], [10.5, 0.25], [12, 0.5], [14.5, 0.5]];
    var END = Math.round(14.5 * FPS), MIRROR = 12 * FPS;
    var XS = [-2, -1, 0, 1, 2];
    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, { x0: -3, x1: 3, y0: -0.5, y1: 5.5 }, { topGap: 30 });
      ui.ghost = p.path({ d: p.fn(function (x) { return Math.pow(2, x); }), stroke: INK, 'stroke-width': 1.3, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.6 });
      ui.ghostLab = txt(p.layer, p.sx(2.1), p.sy(4.9), 12, 'end', 'y = 2ˣ', halo());
      ui.curve = p.path({ stroke: INK, 'stroke-width': 2.4 });
      ui.dl = p.dot(4.5, ACC); ui.dr = p.dot(4.5, WARM); ui.d0 = p.dot(4.5, INK);
      ui.ll = txt(p.layer, 0, 0, 12, 'end', '', halo({ fill: ACC }));
      ui.lr = txt(p.layer, 0, 0, 12, 'start', '', halo({ fill: WARM }));
      ui.l0 = txt(p.layer, 0, p.sy(1) + 14, 12, 'start', '(0, 1)', halo());
      ui.asy = txt(p.layer, 0, p.sy(0) - 11, 11, 'end', 'asymptote y = 0', halo({ 'fill-opacity': 0.75 }));
      ui.title = txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', '', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      ui.table = new Table(svg, { x: PLOT.x - 40, y: PLOT.y - 6, w: PLOT.w + 80, h: 132 },
        [{ text: 'x' }, { text: 'aˣ' }, { text: 'ratio', fill: WARM }], 5);
      ui.table.set(0, XS.map(function (x) { return num(x, 0); }));
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var p = ui.p, a = keyed(KEYS, f, true);
      if (Math.abs(a - 1) < 1e-9) a = 1;
      var fa = function (x) { return Math.pow(a, x); };
      ui.curve.setAttribute('d', p.fn(fa));
      setPos(ui.d0, p.sx(0), p.sy(1)); setPos(ui.dr, p.sx(1), p.sy(a)); setPos(ui.dl, p.sx(-1), p.sy(1 / a));
      setXY(ui.lr, p.sx(1) + 9, p.sy(a) + (a > 1 ? 12 : -12)); ui.lr.textContent = '(1, a) = (1, ' + num(a, 2) + ')';
      setXY(ui.ll, p.sx(-1) - 9, p.sy(1 / a) + (a < 1 ? 12 : -12)); ui.ll.textContent = '(−1, 1/a) = (−1, ' + num(1 / a, 2) + ')';
      ui.l0.setAttribute('x', p.sx(0) + (a < 1 ? -9 : 9)); ui.l0.setAttribute('text-anchor', a < 1 ? 'end' : 'start');
      ui.asy.setAttribute('x', a < 1 ? p.sx(-2.9) : p.sx(2.9)); ui.asy.setAttribute('text-anchor', a < 1 ? 'start' : 'end');
      var mirror = f >= MIRROR;
      show(ui.ghost, mirror); show(ui.ghostLab, mirror);
      ui.title.textContent = 'y = aˣ,   a = ' + num(a, 2);
      ui.table.set(1, XS.map(function (x) { return val(fa(x)); }));
      ui.table.set(2, ['', '× ' + num(a, 2), '× ' + num(a, 2), '× ' + num(a, 2), '× ' + num(a, 2)]);
      ui.readout.textContent = a === 1 ? 'a = 1:  y = 1 for every x, a constant function'
        : a > 1 ? 'a > 1:  increasing,  aˣ → 0 as x → −∞' : '0 < a < 1:  decreasing,  aˣ → 0 as x → +∞';
      ui.caption.textContent = mirror ? '(1/2)ˣ = 2⁻ˣ is the mirror image of 2ˣ in the y-axis'
        : 'Each step of 1 in x multiplies y by the base a';
    }
    return { frames: END, poster: Math.round(2.5 * FPS), build: build, draw: draw };
  };

  // (1 + 1/n)^n: n compounding periods on [0, 1], against e^x
  scenes['exp-compound-e'] = function () {
    var ui = {}, STEPS = [1, 2, 3, 4, 6, 12, 52, 365], HOLD = Math.round(0.8 * FPS);
    var RUN0 = STEPS.length * HOLD, RUN1 = RUN0 + 5 * FPS, END = RUN1 + 2 * FPS;
    function nAt(f) {
      if (f < RUN0) return STEPS[Math.floor(f / HOLD)];
      return Math.round(logLerp(365, 1e6, seg(f, RUN0, RUN1)));
    }
    function total(n) { return Math.pow(1 + 1 / n, n); }
    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, { x0: -0.08, x1: 1.12, y0: 0.9, y1: 3.15 }, { dx: 0.2, dy: 0.5, topGap: 30 });
      p.line({ x1: BOX.x, x2: BOX.x + BOX.w, y1: p.sy(Math.E), y2: p.sy(Math.E), stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' });
      txt(p.layer, p.sx(0.02), p.sy(Math.E) - 11, 12, 'start', 'e = 2.718281828…', halo({ fill: ACC }));
      p.path({ d: p.fn(Math.exp, 0, 1, 200), stroke: WARM, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' });
      txt(p.layer, p.sx(0.52), p.sy(Math.exp(0.52)) - 18, 12, 'end', 'y = eˣ', halo({ fill: WARM }));
      ui.poly = p.path({ stroke: INK, 'stroke-width': 2.2, 'stroke-linejoin': 'round' });
      ui.verts = el('g', null, p.layer);
      ui.end = p.dot(5, INK);
      ui.endLab = txt(p.layer, 0, 0, 12, 'start', '', halo());
      txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', 'growth over one year at 100 %, added n times', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = ui.ax = axes(svg, PLOT, { x0: 1, x1: 1e6, y0: 1.95, y1: 2.8, xlog: true,
        xticks: [{ v: 1, l: '1' }, { v: 10, l: '10' }, { v: 100, l: '10²' }, { v: 1e3, l: '10³' }, { v: 1e4, l: '10⁴' }, { v: 1e5, l: '10⁵' }, { v: 1e6, l: '10⁶' }],
        yticks: [2, 2.2, 2.4, 2.6, 2.8], xlabel: 'n', ylabel: '(1 + 1/n)ⁿ' });
      var pts = [];
      for (var k = 0; k <= 240; k++) { var n = Math.pow(10, 6 * k / 240); pts.push([ax.sx(n), ax.sy(total(n))]); }
      el('path', { d: polyD(pts), fill: 'none', stroke: INK, 'stroke-width': 1.8 }, svg);
      el('line', { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: ax.sy(Math.E), y2: ax.sy(Math.E), stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' }, svg);
      txt(svg, PLOT.x + PLOT.w - 8, ax.sy(Math.E) + 13, 11, 'end', 'e', halo({ fill: ACC }));
      ui.dot = el('circle', { r: 4.5, fill: WARM }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var p = ui.p, n = nAt(f), r = 1 + 1 / n, pts = [], k;
      while (ui.verts.firstChild) ui.verts.removeChild(ui.verts.firstChild);
      if (n <= 400) {
        for (k = 0; k <= n; k++) pts.push([p.sx(k / n), p.sy(Math.pow(r, k))]);
        if (n <= 12) pts.forEach(function (q) { el('circle', { cx: q[0], cy: q[1], r: 3.2, fill: INK }, ui.verts); });
      } else {
        for (k = 0; k <= 400; k++) pts.push([p.sx(k / 400), p.sy(Math.pow(r, n * k / 400))]);
      }
      ui.poly.setAttribute('d', polyD(pts));
      var tot = total(n);
      setPos(ui.end, p.sx(1), p.sy(tot));
      setXY(ui.endLab, p.sx(1) + 8, p.sy(tot) + 14); ui.endLab.textContent = num(tot, 4);
      setPos(ui.dot, ui.ax.sx(n), ui.ax.sy(tot));
      ui.readout.textContent = 'n = ' + n + '     (1 + 1/n)ⁿ = ' + num(tot, 6) + '     e − (1 + 1/n)ⁿ = ' + num(Math.E - tot, 6);
      ui.caption.textContent = n <= 12 ? 'Each period multiplies the balance by 1 + 1/n'
        : 'The total rises toward e but never reaches it; the gap is about e/(2n)';
    }
    return { frames: END, poster: 5 * HOLD + 2, build: build, draw: draw };
  };

  // slope of a^x at (0, 1) as a function of the base; it is 1 exactly when a = e
  scenes['exp-slope-at-zero'] = function () {
    var ui = {}, HSTEP = 1e-6;
    var KEYS = [[0, 2], [1.2, 2], [4.2, 4], [7, 1.5], [10, Math.E], [12.5, Math.E]];
    var END = Math.round(12.5 * FPS);
    function slope(a) { return (Math.pow(a, HSTEP) - 1) / HSTEP; }
    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, { x0: -2.2, x1: 2.2, y0: -0.4, y1: 4 }, { topGap: 30 });
      p.line({ x1: p.sx(-1.4), y1: p.sy(-0.4), x2: p.sx(3), y2: p.sy(4), stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' });
      txt(p.layer, p.sx(2.15), p.sy(2.4), 12, 'end', 'y = 1 + x', halo({ fill: ACC }));
      ui.curve = p.path({ stroke: INK, 'stroke-width': 2.4 });
      ui.tan = p.line({ stroke: WARM, 'stroke-width': 1.8 });
      p.dot(4.5, INK).setAttribute('cx', p.sx(0)); p.layer.lastChild.setAttribute('cy', p.sy(1));
      ui.title = txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', '', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = ui.ax = axes(svg, PLOT, { x0: 1, x1: 4.2, y0: 0, y1: 1.5,
        xticks: [1, 2, { v: Math.E, l: 'e' }, 3, 4], yticks: [0, 0.5, 1, 1.5], xlabel: 'base a', ylabel: 'slope at x = 0' });
      el('path', { d: fnD(slope, 1, 4.2, 200, ax.sx, ax.sy), fill: 'none', stroke: INK, 'stroke-width': 1.8 }, svg);
      el('line', { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: ax.sy(1), y2: ax.sy(1), stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' }, svg);
      el('line', { x1: ax.sx(Math.E), x2: ax.sx(Math.E), y1: PLOT.y, y2: PLOT.y + PLOT.h, stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' }, svg);
      ui.dot = el('circle', { r: 4.5, fill: WARM }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var p = ui.p, a = keyed(KEYS, f, false), m = slope(a);
      ui.curve.setAttribute('d', p.fn(function (x) { return Math.pow(a, x); }));
      setLine(ui.tan, p.sx(-2.2), p.sy(1 - 2.2 * m), p.sx(2.2), p.sy(1 + 2.2 * m));
      setPos(ui.dot, ui.ax.sx(a), ui.ax.sy(m));
      ui.title.textContent = 'y = aˣ and its tangent at (0, 1),   a = ' + num(a, 3);
      ui.readout.textContent = 'a = ' + num(a, 4) + '     (aʰ − 1)/h at h = 10⁻⁶:  ' + num(m, 4);
      ui.caption.textContent = Math.abs(a - Math.E) < 0.004 ? 'Slope 1 at (0, 1) singles out the base e = 2.71828…'
        : 'The tangent at (0, 1) steepens as the base grows';
    }
    return { frames: END, poster: END - 1, build: build, draw: draw, check: { slope: slope } };
  };

  /* =====================================================================
     NOTE 12-30-02  logarithmic function
     ===================================================================== */

  // y = a^x and its mirror image y = log_a x as the base runs through a > 1 and 0 < a < 1
  scenes['log-base-sweep'] = function () {
    var ui = {};
    var KEYS = [[0, 2], [1.5, 2], [4, 4], [7, 1.25], [7.8, 0.8], [10.5, 0.25], [12, 0.5], [14.5, 0.5]];
    var END = Math.round(14.5 * FPS);
    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, { x0: -3, x1: 5, y0: -3, y1: 5 }, { topGap: 50 });
      p.line({ x1: p.sx(-3), y1: p.sy(-3), x2: p.sx(5), y2: p.sy(5), 'stroke-dasharray': '6 4', 'stroke-opacity': 0.6 });
      txt(p.layer, p.sx(-2.2), p.sy(-2.2) + 16, 12, 'start', 'y = x', halo());
      ui.exp = p.path({ stroke: INK, 'stroke-width': 2.2 });
      ui.log = p.path({ stroke: WARM, 'stroke-width': 2.4 });
      ui.c1 = p.line({ stroke: ACC, 'stroke-dasharray': '3 3' }); ui.c2 = p.line({ stroke: ACC, 'stroke-dasharray': '3 3' });
      ui.e0 = p.dot(4, INK); ui.e1 = p.dot(4, INK); ui.l0 = p.dot(4.5, WARM); ui.l1 = p.dot(4.5, WARM);
      ui.lab = txt(p.layer, 0, 0, 12, 'start', '', halo({ fill: WARM }));
      txt(p.layer, p.sx(1) + 14, p.sy(0) + 14, 12, 'start', '(1, 0)', halo({ fill: WARM }));
      txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', 'y = aˣ', halo());
      txt(svg, BOX.x + 10, BOX.y + 38, 14, 'start', 'y = logₐ x', halo({ fill: WARM }));
      ui.title = txt(svg, BOX.x + BOX.w - 10, BOX.y + 18, 14, 'end', '', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      ui.table = new Table(svg, { x: PLOT.x - 40, y: PLOT.y - 6, w: PLOT.w + 80, h: 100 },
        [{ text: 'x' }, { text: 'logₐ x', fill: WARM }], 5);
      ui.table.set(1, ['−2', '−1', '0', '1', '2']);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var p = ui.p, a = keyed(KEYS, f, true), near = Math.abs(Math.log(a)) < 0.06, k, pts = [];
      ui.exp.setAttribute('d', p.fn(function (x) { return Math.pow(a, x); }));
      for (k = 0; k <= 240; k++) { var t = -3.5 + 9 * k / 240; pts.push([p.sx(clamp(Math.pow(a, t), 0, 60)), p.sy(t)]); }
      ui.log.setAttribute('d', near ? '' : polyD(pts));
      setPos(ui.e0, p.sx(0), p.sy(1)); setPos(ui.e1, p.sx(1), p.sy(a));
      setPos(ui.l0, p.sx(1), p.sy(0)); setPos(ui.l1, p.sx(a), p.sy(1));
      setLine(ui.c1, p.sx(0), p.sy(1), p.sx(1), p.sy(0)); setLine(ui.c2, p.sx(1), p.sy(a), p.sx(a), p.sy(1));
      [ui.l0, ui.l1, ui.c1, ui.c2, ui.lab].forEach(function (n) { show(n, !near); });
      setXY(ui.lab, p.sx(a) + 8, p.sy(1) - 13); ui.lab.textContent = '(a, 1)';
      ui.title.textContent = 'a = ' + num(a, 2);
      ui.table.set(0, near ? ['', '', '', '', ''] : [-2, -1, 0, 1, 2].map(function (e) { return val(Math.pow(a, e)); }));
      ui.readout.textContent = near ? 'a = 1:  y = 1ˣ is constant, not one-to-one, so it has no inverse'
        : a > 1 ? 'a > 1:  logₐ x increases,  logₐ x → −∞ as x → 0⁺' : '0 < a < 1:  logₐ x decreases,  logₐ x → +∞ as x → 0⁺';
      ui.caption.textContent = 'Swapping the coordinates of (t, aᵗ) gives (aᵗ, t) on y = logₐ x';
    }
    return { frames: END, poster: Math.round(2.5 * FPS), build: build, draw: draw };
  };

  // two logarithmic scales sliding against each other: log u + log v = log(uv)
  scenes['log-product-sum'] = function () {
    var ui = {};
    var UK = [[0, 2], [8.5, 2], [11.5, 4], [13.5, 4]], VK = [[0, 1], [1, 1], [4, 3], [5, 3], [7.5, 5], [13.5, 5]];
    var END = Math.round(13.5 * FPS);
    var X0 = BOX.x + 18, DEC = 210, YC = 250, YD = 290;
    var L10 = function (x) { return Math.log(x) / Math.LN10; };
    function scale(parent, x0, y, up, decades) {
      var g = el('g', null, parent), labs = decades === 2 ? [1, 2, 3, 4, 5, 6, 8, 10, 20, 30, 40, 50, 70, 100] : [1, 2, 3, 4, 5, 6, 8, 10];
      var s = up ? -1 : 1;
      for (var d = 0; d < decades; d++) for (var m = 1; m <= 10; m++) {
        var v = m * Math.pow(10, d), x = x0 + DEC * L10(v), big = labs.indexOf(v) >= 0;
        if (m === 1 && d > 0) continue;
        el('line', { x1: x, x2: x, y1: y, y2: y + s * (big ? 13 : 8), stroke: INK, 'stroke-width': 1.1 }, g);
        if (big) txt(g, x, y + s * 24, 11, 'middle', String(v));
      }
      el('rect', { x: x0 - 12, y: up ? y - 40 : y, width: DEC * decades + 24, height: 40, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, g);
      return g;
    }
    function build(svg) {
      frameRect(svg, BOX, 1.1);
      txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', 'two logarithmic scales, one sliding on the other');
      ui.eq1 = txt(svg, W / 2, BOX.y + 78, 22, 'middle', '');
      ui.eq2 = txt(svg, W / 2, BOX.y + 116, 16, 'middle', '');
      scale(svg, X0, YD, false, 2);
      ui.slide = scale(svg, X0, YC, true, 1);
      ui.hair = el('line', { stroke: WARM, 'stroke-width': 1.6 }, svg);
      ui.b1 = el('line', { stroke: ACC, 'stroke-width': 5 }, svg);
      ui.b2 = el('line', { stroke: WARM, 'stroke-width': 5 }, svg);
      ui.b3 = el('line', { stroke: INK, 'stroke-width': 5 }, svg);
      ui.t1 = txt(svg, 0, 0, 12, 'middle', '', { fill: ACC });
      ui.t2 = txt(svg, 0, 0, 12, 'middle', '', { fill: WARM });
      ui.t3 = txt(svg, 0, 0, 12, 'middle', '');
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = ui.ax = axes(svg, PLOT, { x0: 0, x1: 21, y0: -0.25, y1: 1.45, xticks: [1, 5, 10, 15, 20], yticks: [0, 0.5, 1], xlabel: 'x', ylabel: 'log₁₀ x' });
      el('path', { d: fnD(L10, 0.3, 21, 400, ax.sx, ax.sy, -0.25, 1.45), fill: 'none', stroke: INK, 'stroke-width': 1.8 }, svg);
      ui.m = [ACC, WARM, INK].map(function (c) {
        return { v: el('line', { stroke: c, 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }, svg), d: el('circle', { r: 4.5, fill: c }, svg) };
      });
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function f2(v) { return Math.abs(v - Math.round(v)) < 5e-3 ? num(Math.round(v), 0) : num(v, 2); }
    function draw(f) {
      var u = keyed(UK, f, false), v = keyed(VK, f, false), w = u * v;
      var xu = X0 + DEC * L10(u), xw = X0 + DEC * L10(w);
      ui.slide.setAttribute('transform', 'translate(' + (xu - X0).toFixed(2) + ' 0)');
      setLine(ui.hair, xw, YC - 52, xw, YD + 52);
      setLine(ui.b1, X0, 372, xu, 372); setLine(ui.b2, xu, 372, xw, 372); setLine(ui.b3, X0, 412, xw, 412);
      setXY(ui.t1, (X0 + xu) / 2, 390); ui.t1.textContent = 'log u';
      setXY(ui.t2, Math.max((xu + xw) / 2, xu + 22), 390); ui.t2.textContent = v > 1.02 ? 'log v' : '';
      setXY(ui.t3, (X0 + xw) / 2, 430); ui.t3.textContent = 'log(uv)';
      ui.eq1.textContent = f2(u) + ' × ' + f2(v) + ' = ' + f2(w);
      ui.eq2.textContent = 'u = ' + f2(u) + ' on the lower scale,  v = ' + f2(v) + ' on the slide';
      [u, v, w].forEach(function (x, i) {
        var ax = ui.ax;
        setLine(ui.m[i].v, ax.sx(x), ax.sy(-0.25), ax.sx(x), ax.sy(L10(x))); setPos(ui.m[i].d, ax.sx(x), ax.sy(L10(x)));
      });
      ui.readout.textContent = 'log u + log v = ' + num(L10(u), 4) + ' + ' + num(L10(v), 4) + ' = ' + num(L10(u) + L10(v), 4) + '     log(uv) = ' + num(L10(w), 4);
      ui.caption.textContent = 'Lengths on a log scale add, so the numbers multiply';
    }
    return { frames: END, poster: Math.round(4.5 * FPS), build: build, draw: draw };
  };

  // 2^x and x^3 on a linear and on a logarithmic y-axis
  scenes['log-semilog'] = function () {
    var ui = {}, RUN0 = 1 * FPS, RUN1 = 10 * FPS, END = 12.5 * FPS;
    var L10 = function (x) { return Math.log(x) / Math.LN10; };
    var ex = function (x) { return Math.pow(2, x); }, cube = function (x) { return x * x * x; };
    function build(svg) {
      var p = ui.p = new Plane(svg, BOX, { x0: -1.3, x1: 10.6, y0: -70, y1: 1130 }, { dx: 2, dy: 200, topGap: 30 });
      p.path({ d: p.fn(cube, 0, 10.6), stroke: ACC, 'stroke-width': 1.8 });
      p.path({ d: p.fn(ex, -1.3, 10.6), stroke: INK, 'stroke-width': 2.2 });
      txt(p.layer, p.sx(8.6), p.sy(cube(8.6)) - 16, 12, 'end', 'y = x³', halo({ fill: ACC }));
      txt(p.layer, p.sx(9.2), p.sy(ex(9.2)) + 16, 12, 'start', 'y = 2ˣ', halo());
      ui.d1 = p.dot(4.5, INK); ui.d2 = p.dot(4, ACC);
      txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', 'linear y-axis', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = ui.ax = axes(svg, PLOT, { x0: -0.6, x1: 10.6, y0: 0.6, y1: 2500, ylog: true,
        xticks: [0, 2, 4, 6, 8, 10], yticks: [{ v: 1, l: '1' }, { v: 10, l: '10' }, { v: 100, l: '10²' }, { v: 1000, l: '10³' }], xlabel: 'x', ylabel: 'y (log scale)' });
      el('path', { d: fnD(cube, 0.85, 10.6, 300, ax.sx, ax.sy, 0.6, 2500), fill: 'none', stroke: ACC, 'stroke-width': 1.8 }, svg);
      el('path', { d: fnD(ex, -0.6, 10.6, 50, ax.sx, ax.sy, 0.6, 2500), fill: 'none', stroke: INK, 'stroke-width': 2.2 }, svg);
      ui.stairs = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 1.3 }, svg);
      ui.e1 = el('circle', { r: 4.5, fill: INK }, svg); ui.e2 = el('circle', { r: 4, fill: ACC }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var p = ui.p, ax = ui.ax, x = lerp(0, 10, seg(f, RUN0, RUN1));
      setPos(ui.d1, p.sx(x), p.sy(ex(x))); setPos(ui.d2, p.sx(x), p.sy(cube(x)));
      setPos(ui.e1, ax.sx(x), ax.sy(ex(x)));
      show(ui.e2, cube(x) >= 0.6); if (cube(x) >= 0.6) setPos(ui.e2, ax.sx(x), ax.sy(cube(x)));
      var d = '';
      for (var k = 0; k + 1 <= x + 1e-9; k++) d += 'M' + ax.sx(k).toFixed(1) + ' ' + ax.sy(ex(k)).toFixed(1) + 'H' + ax.sx(k + 1).toFixed(1) + 'V' + ax.sy(ex(k + 1)).toFixed(1);
      ui.stairs.setAttribute('d', d);
      ui.readout.textContent = 'x = ' + num(x, 2) + '     2ˣ = ' + val(ex(x)) + '     log₁₀ 2ˣ = x · log₁₀ 2 = ' + num(L10(ex(x)), 3) + '     x³ = ' + val(cube(x));
      ui.caption.textContent = x < 5 ? 'Log axis: every step of 1 in x lifts 2ˣ by the same height, log₁₀ 2 = 0.3010'
        : 'Log axis: 2ˣ is a straight line; the power x³ still bends';
    }
    return { frames: Math.round(END), poster: Math.round(7 * FPS), build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
