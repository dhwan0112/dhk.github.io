/*
 * NotesViz math scenes. Load after notesviz.js; uses its player shell and helpers
 * (NotesViz.util) and mounts the players on this page again once registered.
 * Every number on screen is computed here from the formula in the note.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, fmt = U.fmt, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var clipFor = U.clipFor, arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, fnD = U.fnD, findRoot = U.findRoot;
  var FPS = U.FPS, W = U.W, H = U.H, BOX = U.BOX, PLOT = U.PLOT;

  /* ---------- helpers ---------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function logLerp(a, b, t) { return Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * t); }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function setLine(n, x1, y1, x2, y2) { n.setAttribute('x1', x1); n.setAttribute('y1', y1); n.setAttribute('x2', x2); n.setAttribute('y2', y2); }
  function setPos(n, x, y) { n.setAttribute('cx', x); n.setAttribute('cy', y); }
  function setXY(n, x, y) { n.setAttribute('x', x); n.setAttribute('y', y); }
  function setRect(n, x, y, w, h) { n.setAttribute('x', Math.min(x, x + w)); n.setAttribute('y', Math.min(y, y + h)); n.setAttribute('width', Math.abs(w)); n.setAttribute('height', Math.abs(h)); }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }

  // Cartesian plane with grid, axes through the origin and tick labels. view = {x0,x1,y0,y1}
  function Plane(parent, svg, r, view, o) {
    o = o || {};
    this.r = r; this.view = view;
    this.g = el('g', { 'clip-path': clipFor(svg, r) }, parent);
    this.grid = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 0.5, 'stroke-opacity': 0.14 }, this.g);
    this.axes = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.1, 'stroke-opacity': 0.75 }, this.g);
    this.labels = el('g', null, this.g);
    this.layer = el('g', null, this.g);
    this.frame = el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.1 }, parent);
    this.o = o;
    this.set(view);
  }
  Plane.prototype.sx = function (x) { var v = this.view; return this.r.x + this.r.w * (x - v.x0) / (v.x1 - v.x0); };
  Plane.prototype.sy = function (y) { var v = this.view; return this.r.y + this.r.h - this.r.h * (y - v.y0) / (v.y1 - v.y0); };
  Plane.prototype.set = function (view) {
    this.view = view;
    var self = this, v = view, o = this.o;
    function step(span) { var raw = span / 7, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    var dx = o.dx || step(v.x1 - v.x0), dy = o.dy || step(v.y1 - v.y0);
    var d = '';
    for (var x = Math.ceil(v.x0 / dx) * dx; x <= v.x1 + 1e-9; x += dx) d += 'M' + this.sx(x).toFixed(1) + ' ' + this.r.y + 'V' + (this.r.y + this.r.h);
    for (var y = Math.ceil(v.y0 / dy) * dy; y <= v.y1 + 1e-9; y += dy) d += 'M' + this.r.x + ' ' + this.sy(y).toFixed(1) + 'H' + (this.r.x + this.r.w);
    this.grid.setAttribute('d', d);
    var ox = clamp(this.sx(0), this.r.x, this.r.x + this.r.w), oy = clamp(this.sy(0), this.r.y, this.r.y + this.r.h);
    this.axes.setAttribute('d', 'M' + this.r.x + ' ' + oy.toFixed(1) + 'H' + (this.r.x + this.r.w) + 'M' + ox.toFixed(1) + ' ' + this.r.y + 'V' + (this.r.y + this.r.h));
    while (this.labels.firstChild) this.labels.removeChild(this.labels.firstChild);
    var dig = function (s) { return Math.max(0, -Math.floor(Math.log10(s) + 1e-9)); };
    var lx = clamp(oy + 13, this.r.y + 10, this.r.y + this.r.h - 8), ly = clamp(ox - 6, this.r.x + 26, this.r.x + this.r.w);
    for (x = Math.ceil(v.x0 / dx) * dx; x <= v.x1 + 1e-9; x += dx) {
      if (Math.abs(x) < dx / 2 && !o.zeroX) continue;
      if (this.sx(x) < this.r.x + 8 || this.sx(x) > this.r.x + this.r.w - 8) continue;
      txt(this.labels, this.sx(x), lx, 11, 'middle', num(x, dig(dx)), halo({ 'fill-opacity': 0.75 }));
    }
    for (y = Math.ceil(v.y0 / dy) * dy; y <= v.y1 + 1e-9; y += dy) {
      if (Math.abs(y) < dy / 2) continue;
      if (this.sy(y) < this.r.y + 8 || this.sy(y) > this.r.y + this.r.h - 8) continue;
      txt(this.labels, ly, this.sy(y), 11, 'end', num(y, dig(dy)), halo({ 'fill-opacity': 0.75 }));
    }
  };
  Plane.prototype.fn = function (f, a, b, n) {
    var v = this.view, pad = (v.y1 - v.y0) * 3;
    return fnD(f, a === undefined ? v.x0 : a, b === undefined ? v.x1 : b, n || 400, this.sx.bind(this), this.sy.bind(this), v.y0 - pad, v.y1 + pad);
  };
  Plane.prototype.path = function (attrs) { return el('path', Object.assign({ fill: 'none' }, attrs), this.layer); };
  Plane.prototype.dot = function (r, fill, extra) { return el('circle', Object.assign({ r: r || 4.5, fill: fill || 'var(--nv-ink)' }, extra || {}), this.layer); };
  Plane.prototype.hole = function () { return el('circle', { r: 4.5, fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 1.6 }, this.layer); };
  Plane.prototype.vline = function (x, attrs) { var n = el('line', Object.assign({ stroke: 'var(--nv-ink)', 'stroke-width': 1.1, 'stroke-dasharray': '5 4' }, attrs || {}), this.layer); if (x !== undefined) setLine(n, this.sx(x), this.r.y, this.sx(x), this.r.y + this.r.h); return n; };
  Plane.prototype.hline = function (y, attrs) { var n = el('line', Object.assign({ stroke: 'var(--nv-ink)', 'stroke-width': 1.1, 'stroke-dasharray': '5 4' }, attrs || {}), this.layer); if (y !== undefined) setLine(n, this.r.x, this.sy(y), this.r.x + this.r.w, this.sy(y)); return n; };

  function simpsonC(f, a, b, n) { // complex Simpson rule; f returns [re, im]
    if (n % 2) n += 1;
    var h = (b - a) / n, sr = 0, si = 0;
    for (var i = 0; i <= n; i++) {
      var w = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2), v = f(a + i * h);
      sr += w * v[0]; si += w * v[1];
    }
    return [sr * h / 3, si * h / 3];
  }
  function simpson(f, a, b, n) { return simpsonC(function (x) { return [f(x), 0]; }, a, b, n)[0]; }

  var WARM = 'var(--nv-warm)', ACC = 'var(--nv-accent)', INK = 'var(--nv-ink)';

  /* =====================================================================
     NOTE 11-10-01  epsilon-delta: lim_{x->3} x^2 = 9 with delta = min(1, eps/7)
     ===================================================================== */

  scenes['eps-delta-game'] = function () {
    var A = 3, Lm = 9, E0 = 6, E1 = 0.05;
    var RUN0 = 1.5 * FPS, RUN1 = 15 * FPS, END = 17.5 * FPS;
    var ui = {};
    function epsAt(f) { return logLerp(E0, E1, smooth(seg(f, RUN0, RUN1))); }
    function delta(e) { return Math.min(1, e / 7); }
    function worst(d) { return 6 * d + d * d; } // sup |x^2 - 9| on |x - 3| < delta (attained at x = 3 + delta)
    function view(e) { var hy = 2.3 * e; return { x0: A - hy / 6, x1: A + hy / 6, y0: Lm - hy, y1: Lm + hy }; }

    function build(svg) {
      ui.p = new Plane(svg, svg, BOX, view(E0), {});
      var p = ui.p;
      ui.band = el('rect', { fill: ACC, 'fill-opacity': 0.13 }, p.layer);
      ui.bandT = el('line', { stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' }, p.layer);
      ui.bandB = el('line', { stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' }, p.layer);
      ui.strip = el('rect', { fill: WARM, 'fill-opacity': 0.13 }, p.layer);
      ui.stripL = el('line', { stroke: WARM, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' }, p.layer);
      ui.stripR = el('line', { stroke: WARM, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' }, p.layer);
      ui.curve = p.path({ stroke: INK, 'stroke-width': 2 });
      ui.piece = p.path({ stroke: WARM, 'stroke-width': 4 });
      ui.worst = p.dot(4.5, WARM);
      ui.limit = p.hole();
      ui.lab = txt(p.layer, 0, 0, 12, 'end', '', halo({ fill: ACC }));
      ui.labd = txt(p.layer, 0, 0, 12, 'middle', '', halo({ fill: WARM }));
      txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', 'lim x² = 9 as x → 3,   δ = min(1, ε/7)', halo());
      ui.zoom = txt(svg, BOX.x + 10, BOX.y + 38, 11, 'start', '', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: 0.03, x1: 20, y0: 0.01, y1: 30, xlog: true, ylog: true,
        xticks: [{ v: 0.1, l: '0.1' }, { v: 1, l: '1' }, { v: 7, l: '7' }, { v: 10, l: '10' }],
        yticks: [{ v: 0.1, l: '0.1' }, { v: 1, l: '1' }, { v: 10, l: '10' }],
        xlabel: 'ε', ylabel: 'max |x² − 9|' });
      ui.ax = ax;
      var g = function (f) { return function (e) { return f(e); }; };
      el('path', { d: fnD(function (e) { return e; }, 0.03, 20, 200, ax.sx, ax.sy), fill: 'none', stroke: ACC, 'stroke-width': 1.3, 'stroke-dasharray': '6 4' }, svg);
      el('path', { d: fnD(function (e) { return worst(e / 7); }, 0.03, 20, 200, ax.sx, ax.sy), fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5, 'stroke-dasharray': '2 3' }, svg);
      el('path', { d: fnD(g(function (e) { return worst(delta(e)); }), 0.03, 20, 300, ax.sx, ax.sy), fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg);
      txt(svg, ax.sx(0.045), ax.sy(0.07), 11, 'start', 'ε (allowed)', halo({ fill: ACC }));
      txt(svg, ax.sx(9), ax.sy(22), 11, 'end', 'δ = ε/7 only', halo({ 'fill-opacity': 0.7 }));
      txt(svg, ax.sx(19), ax.sy(3.2), 11, 'end', 'δ = min(1, ε/7)', halo({ fill: WARM }));
      ui.edot = el('circle', { r: 4.5, fill: WARM }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function draw(f) {
      var e = epsAt(f), d = delta(e), v = view(Math.max(e, 0.05));
      var p = ui.p;
      p.set(v);
      setRect(ui.band, p.r.x, p.sy(Lm + e), p.r.w, p.sy(Lm - e) - p.sy(Lm + e));
      setLine(ui.bandT, p.r.x, p.sy(Lm + e), p.r.x + p.r.w, p.sy(Lm + e));
      setLine(ui.bandB, p.r.x, p.sy(Lm - e), p.r.x + p.r.w, p.sy(Lm - e));
      setRect(ui.strip, p.sx(A - d), p.r.y, p.sx(A + d) - p.sx(A - d), p.r.h);
      setLine(ui.stripL, p.sx(A - d), p.r.y, p.sx(A - d), p.r.y + p.r.h);
      setLine(ui.stripR, p.sx(A + d), p.r.y, p.sx(A + d), p.r.y + p.r.h);
      var sq = function (x) { return x * x; };
      ui.curve.setAttribute('d', p.fn(sq));
      ui.piece.setAttribute('d', p.fn(sq, A - d, A + d, 120));
      setPos(ui.worst, p.sx(A + d), p.sy(sq(A + d)));
      setPos(ui.limit, p.sx(A), p.sy(Lm));
      setXY(ui.lab, p.r.x + p.r.w - 8, p.sy(Lm + e) - 10); ui.lab.textContent = '9 + ε';
      setXY(ui.labd, p.sx(A + d), p.r.y + p.r.h - 14); ui.labd.textContent = '3 + δ';
      ui.zoom.textContent = 'view height ' + num(v.y1 - v.y0, e < 1 ? 2 : 1) + '  (zooms with ε)';
      var w = worst(d);
      ui.readout.textContent = 'ε = ' + num(e, 3) + '   δ = ' + num(d, 4) + '   max |x² − 9| = 6δ + δ² = ' + num(w, 4) + ' < ε';
      setPos(ui.edot, ui.ax.sx(e), ui.ax.sy(w));
      ui.caption.textContent = f < RUN0 ? 'The challenger picks ε; we answer with δ'
        : e > 1 ? 'Every ε gets a δ: the graph over the δ-strip stays inside the ε-band'
        : 'Zooming in: worst case 6δ + δ² stays below ε (ratio → 6/7)';
    }
    return { frames: END, poster: Math.round(RUN0 + 0.25 * (RUN1 - RUN0)), build: build, draw: draw,
      check: { r: worst(delta(6)) / 6, small: worst(delta(0.05)) / 0.05 } };
  };

  scenes['eps-delta-min'] = function () {
    var e = 10, A = 3, Lm = 9;
    var P1a = 1 * FPS, P1b = 6 * FPS, P2a = 7.5 * FPS, P2b = 12.5 * FPS, END = 15.5 * FPS;
    var dBad = e / 7, dGood = Math.min(1, e / 7), xCross = Math.sqrt(Lm + e);
    var ui = {};
    function dmax(eps) { return Math.sqrt(9 + eps) - 3; } // largest delta that works for x^2 at 3

    function build(svg) {
      ui.p = new Plane(svg, svg, BOX, { x0: 0.8, x1: 5.2, y0: -2, y1: 25 }, { dx: 1, dy: 5 });
      var p = ui.p;
      el('rect', { x: p.r.x, y: p.sy(Lm + e), width: p.r.w, height: p.sy(Lm - e) - p.sy(Lm + e), fill: ACC, 'fill-opacity': 0.13 }, p.layer);
      p.hline(Lm + e, { stroke: ACC }); p.hline(Lm - e, { stroke: ACC });
      txt(p.layer, p.r.x + p.r.w - 8, p.sy(Lm + e) - 10, 12, 'end', '9 + ε = 19', halo({ fill: ACC }));
      ui.strip = el('rect', { fill: WARM, 'fill-opacity': 0.13 }, p.layer);
      ui.sl = p.vline(undefined, { stroke: WARM }); ui.sr = p.vline(undefined, { stroke: WARM });
      p.path({ d: p.fn(function (x) { return x * x; }), stroke: INK, 'stroke-width': 2 });
      el('line', { x1: p.sx(xCross), x2: p.sx(xCross), y1: p.sy(0), y2: p.sy(Lm + e), stroke: INK, 'stroke-width': 0.8, 'stroke-dasharray': '2 3' }, p.layer);
      txt(p.layer, p.sx(xCross) + 4, p.sy(0) + 14, 11, 'start', '√19 = ' + num(xCross, 4), halo());
      ui.piece = p.path({ stroke: WARM, 'stroke-width': 4 });
      ui.drop = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, p.layer);
      ui.pt = p.dot(5.5, INK);
      ui.ptlab = txt(p.layer, 0, 0, 12, 'start', '', halo());
      ui.title = txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', '', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: 0, x1: 20, y0: 0, y1: 3,
        xticks: [0, 5, 7, 10, 15, 20], yticks: [0, 1, 2, 3], xlabel: 'ε', ylabel: 'δ' });
      ui.ax = ax;
      el('path', { d: fnD(dmax, 0, 20, 200, ax.sx, ax.sy) + 'L' + ax.sx(20) + ' ' + ax.sy(0) + 'L' + ax.sx(0) + ' ' + ax.sy(0) + 'z', fill: ACC, 'fill-opacity': 0.12, stroke: 'none' }, svg);
      el('path', { d: fnD(dmax, 0, 20, 200, ax.sx, ax.sy), fill: 'none', stroke: ACC, 'stroke-width': 1.8 }, svg);
      el('path', { d: fnD(function (x) { return x / 7; }, 0, 20, 50, ax.sx, ax.sy), fill: 'none', stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, svg);
      el('path', { d: fnD(function (x) { return Math.min(1, x / 7); }, 0, 20, 200, ax.sx, ax.sy), fill: 'none', stroke: WARM, 'stroke-width': 2 }, svg);
      el('circle', { cx: ax.sx(7), cy: ax.sy(1), r: 3.5, fill: INK }, svg);
      txt(svg, ax.sx(7) + 4, ax.sy(1) + 14, 11, 'start', 'meet at ε = 7', halo());
      txt(svg, ax.sx(19.5), ax.sy(2.35), 11, 'end', 'ε/7', halo());
      txt(svg, ax.sx(19.5), ax.sy(1.75), 11, 'end', 'largest safe δ = √(9+ε) − 3', halo({ fill: ACC }));
      txt(svg, ax.sx(19.5), ax.sy(0.78), 11, 'end', 'min(1, ε/7)', halo({ fill: WARM }));
      ui.m1 = el('circle', { r: 4.5, fill: INK }, svg);
      ui.m2 = el('circle', { r: 4.5, fill: WARM }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function draw(f) {
      var p = ui.p, phase2 = f >= (P1b + P2a) / 2, d = phase2 ? dGood : dBad;
      var s = phase2 ? smooth(seg(f, P2a, P2b)) : smooth(seg(f, P1a, P1b));
      var x = A + d * s, y = x * x, out = y >= Lm + e;
      setRect(ui.strip, p.sx(A - d), p.r.y, p.sx(A + d) - p.sx(A - d), p.r.h);
      setLine(ui.sl, p.sx(A - d), p.r.y, p.sx(A - d), p.r.y + p.r.h);
      setLine(ui.sr, p.sx(A + d), p.r.y, p.sx(A + d), p.r.y + p.r.h);
      ui.piece.setAttribute('d', p.fn(function (t) { return t * t; }, A - d, A + d, 100));
      setPos(ui.pt, p.sx(x), p.sy(y)); ui.pt.style.fill = out ? WARM : INK;
      setLine(ui.drop, p.sx(x), p.sy(0), p.sx(x), p.sy(y));
      var left = x > 3.6;
      ui.ptlab.setAttribute('text-anchor', left ? 'end' : 'start');
      setXY(ui.ptlab, p.sx(x) + (left ? -10 : 10), p.sy(y) + (out ? -14 : 14));
      ui.ptlab.textContent = 'x = ' + num(x, 3) + ',  x² = ' + num(y, 3);
      ui.title.textContent = 'ε = 10,   ' + (phase2 ? 'δ = min(1, ε/7) = 1' : 'δ = ε/7 = ' + num(dBad, 4));
      ui.readout.textContent = phase2 ? 'right end x = 4:  16 < 19, inside the band'
        : out ? 'x² ≥ 19 once x > √19 = ' + num(xCross, 4) + ' < 3 + ε/7 = ' + num(A + dBad, 4) : 'x² still below 19';
      setPos(ui.m1, ui.ax.sx(e), ui.ax.sy(dBad)); show(ui.m1, !phase2);
      setPos(ui.m2, ui.ax.sx(e), ui.ax.sy(dGood)); show(ui.m2, phase2);
      ui.caption.textContent = phase2 ? 'The cap at 1 keeps |x + 3| < 7, so |x² − 9| < 7δ ≤ ε'
        : 'Above ε = 7, ε/7 overshoots the largest safe δ';
    }
    return { frames: END, poster: P1b + 10, build: build, draw: draw, check: { x: A + dBad, y: (A + dBad) * (A + dBad), dmax7: dmax(7) } };
  };

  /* =====================================================================
     NOTE 12-10-01  function transformations and inverses
     ===================================================================== */

  scenes['transform-sqrt'] = function () {
    // two routes to sqrt(2x+3): (A) compress by 1/2, then shift left 1.5; (B) shift left 3, then compress by 1/2
    var S0 = 1 * FPS, S1 = 4.5 * FPS, S2 = 5.5 * FPS, S3 = 9 * FPS, B0 = 10.5 * FPS, B1 = 13.5 * FPS, B2 = 14.5 * FPS, B3 = 17.5 * FPS, END = 21 * FPS;
    var ui = {};
    // stage maps an original input u to the current x
    function routeA(f) { var k = lerp(1, 0.5, smooth(seg(f, S0, S1))), h = lerp(0, -1.5, smooth(seg(f, S2, S3))); return function (u) { return k * u + h; }; }
    function routeB(f) { var h = lerp(0, -3, smooth(seg(f, B0, B1))), k = lerp(1, 0.5, smooth(seg(f, B2, B3))); return function (u) { return k * (u + h); }; }
    var NL = { x: BOX.x, y: PLOT.y + 10, w: BOX.w, h: 120 };

    function build(svg) {
      ui.p = new Plane(svg, svg, BOX, { x0: -4.5, x1: 5.5, y0: -1.2, y1: 3.4 }, { dx: 1, dy: 1 });
      var p = ui.p;
      p.path({ d: p.fn(Math.sqrt, 0, 5.5, 200), stroke: INK, 'stroke-width': 1.3, 'stroke-opacity': 0.35 });
      txt(p.layer, p.sx(5.3), p.sy(Math.sqrt(5.3)) - 12, 12, 'end', 'y = √x', halo({ 'fill-opacity': 0.6 }));
      ui.wrong = p.path({ d: p.fn(function (x) { return Math.sqrt(2 * x + 6); }, -3, 5.5, 300), stroke: INK, 'stroke-width': 1.3, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 });
      ui.wrongLab = txt(p.layer, p.sx(-2.6), p.sy(2.6), 12, 'start', '√(2x + 6): shift 3 after compressing', halo({ 'fill-opacity': 0.75 }));
      ui.curve = p.path({ stroke: WARM, 'stroke-width': 2.6 });
      ui.end = p.dot(5, WARM); ui.pt = p.dot(5, ACC);
      ui.endLab = txt(p.layer, 0, 0, 12, 'middle', '', halo({ fill: WARM }));
      ui.ptLab = txt(p.layer, 0, 0, 12, 'start', '', halo({ fill: ACC }));
      ui.title = txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', '', halo());
      ui.sub = txt(svg, BOX.x + 10, BOX.y + 38, 12, 'start', '', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      // number lines u (original input) -> x
      var ux = function (u) { return NL.x + 20 + (NL.w - 40) * (u + 4.5) / 10; };
      ui.ux = ux;
      [NL.y + 18, NL.y + 92].forEach(function (y, i) {
        el('line', { x1: NL.x + 10, x2: NL.x + NL.w - 10, y1: y, y2: y, stroke: INK, 'stroke-width': 1.1 }, svg);
        for (var t = -4; t <= 5; t++) {
          el('line', { x1: ux(t), x2: ux(t), y1: y - 4, y2: y + 4, stroke: INK, 'stroke-width': 1 }, svg);
          txt(svg, ux(t), y + (i ? 16 : -14), 11, 'middle', num(t, 0), { 'fill-opacity': 0.7 });
        }
        txt(svg, NL.x - 6, y, 13, 'end', i ? 'x' : 'u', { 'font-style': 'italic' });
      });
      ui.links = el('g', null, svg);
      ui.lk = [0, 1, 2, 3, 4].map(function (u) {
        return { u: u, l: el('line', { stroke: ACC, 'stroke-width': 1.2, 'stroke-opacity': 0.8 }, ui.links), d: el('circle', { r: 3.5, fill: ACC }, ui.links) };
      });
      ui.rule = txt(svg, NL.x, NL.y - 14, 12, 'start', '');
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function draw(f) {
      var p = ui.p, routeBOn = f >= (S3 + B0) / 2;
      var map = routeBOn ? routeB(f) : routeA(f);
      var pts = [];
      for (var i = 0; i <= 200; i++) { var u = 6 * i / 200; u = u * u / 6; pts.push([p.sx(map(u)), p.sy(Math.sqrt(u))]); }
      ui.curve.setAttribute('d', polyD(pts));
      var e = map(0), q = map(4);
      setPos(ui.end, p.sx(e), p.sy(0)); setXY(ui.endLab, p.sx(e), p.sy(0) - 16); ui.endLab.textContent = '(' + num(e, 2) + ', 0)';
      setPos(ui.pt, p.sx(q), p.sy(2)); setXY(ui.ptLab, p.sx(q) + 9, p.sy(2) - 12); ui.ptLab.textContent = '(' + num(q, 2) + ', 2)';
      var done = routeBOn ? f >= B3 : f >= S3;
      show(ui.wrong, f >= S3 - 10); show(ui.wrongLab, f >= S3 - 10);
      if (!routeBOn) {
        ui.title.textContent = f < S2 ? 'Route 1: compress by 1/2  →  y = √(2x)' : 'Route 1: then shift left 1.5  →  y = √(2(x + 1.5))';
      } else {
        ui.title.textContent = f < B2 ? 'Route 2: shift left 3  →  y = √(x + 3)' : 'Route 2: then compress by 1/2  →  y = √(2x + 3)';
      }
      ui.sub.textContent = 'target y = √(2x + 3): inner operations act inverted, in reverse order';
      ui.lk.forEach(function (k) {
        var x = map(k.u);
        setLine(k.l, ui.ux(k.u), NL.y + 18, ui.ux(x), NL.y + 92); setPos(k.d, ui.ux(x), NL.y + 92);
      });
      ui.rule.textContent = routeBOn ? (f < B2 ? 'x = u − 3' : 'x = (u − 3)/2') : (f < S2 ? 'x = u/2' : 'x = u/2 − 1.5 = (u − 3)/2');
      ui.rule.textContent = 'inputs u = 0…4 of √u land at  ' + ui.rule.textContent;
      ui.readout.textContent = 'endpoint (0, 0) → (' + num(e, 2) + ', 0)     (4, 2) → (' + num(q, 2) + ', 2)';
      ui.caption.textContent = done ? 'Both routes land on √(2x + 3); compressing first means shifting 1.5, not 3'
        : 'u is the old input; solve 2x + 3 = u for the new position';
    }
    return { frames: END, poster: S3 + 20, build: build, draw: draw, check: { a: routeA(S3)(4), b: routeB(B3)(4), e: routeB(B3)(0) } };
  };

  scenes['horizontal-line-test'] = function () {
    var END = 16 * FPS, C0 = -0.6, C1 = 4.2;
    var L = { x: BOX.x, y: BOX.y + 40, w: 220, h: 300 }, R = { x: BOX.x + 236, y: BOX.y + 40, w: 220, h: 300 };
    var ui = {};
    function cAt(f) { var t = f / (END - 1); var s = t < 0.45 ? smooth(t / 0.45) : t < 0.6 ? 1 : 1 - 0.47 * smooth((t - 0.6) / 0.25); return lerp(C0, C1, s); }

    function build(svg) {
      ui.pl = new Plane(svg, svg, L, { x0: -2.4, x1: 2.4, y0: -0.8, y1: 4.6 }, { dx: 1, dy: 1 });
      ui.pr = new Plane(svg, svg, R, { x0: -2.4, x1: 2.4, y0: -0.8, y1: 4.6 }, { dx: 1, dy: 1 });
      var sq = function (x) { return x * x; };
      ui.pl.path({ d: ui.pl.fn(sq), stroke: INK, 'stroke-width': 2.2 });
      ui.pr.path({ d: ui.pr.fn(sq, -2.4, 0), stroke: INK, 'stroke-width': 1.3, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.4 });
      ui.pr.path({ d: ui.pr.fn(sq, 0, 2.4), stroke: INK, 'stroke-width': 2.2 });
      ui.pr.dot(4, INK).setAttribute('cx', ui.pr.sx(0));
      ui.pr.layer.lastChild.setAttribute('cy', ui.pr.sy(0));
      txt(svg, L.x + L.w / 2, L.y - 16, 13, 'middle', 'y = x², all real x');
      txt(svg, R.x + R.w / 2, R.y - 16, 13, 'middle', 'y = x², x ≥ 0');
      [ui.pl, ui.pr].forEach(function (p) {
        p.hl = el('line', { stroke: ACC, 'stroke-width': 1.8 }, p.layer);
        p.d1 = p.dot(5, WARM); p.d2 = p.dot(5, WARM);
        p.cnt = txt(p.layer, p.r.x + p.r.w - 8, p.r.y + p.r.h - 14, 13, 'end', '', halo({ fill: WARM }));
      });
      ui.readout = txt(svg, BOX.x, L.y + L.h + 28, 13, 'start', '');
      ui.readout2 = txt(svg, BOX.x, L.y + L.h + 48, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: C0, x1: C1, y0: 0, y1: 2.5, xticks: [0, 1, 2, 3, 4], yticks: [0, 1, 2], xlabel: 'height c of the line y = c', ylabel: 'intersections' });
      ui.ax = ax;
      ui.trL = el('path', { fill: 'none', stroke: INK, 'stroke-width': 2 }, svg);
      ui.trR = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '6 3' }, svg);
      txt(svg, ax.sx(3.9), ax.sy(2) - 10, 11, 'end', 'all real x', halo());
      txt(svg, ax.sx(3.9), ax.sy(1) - 10, 11, 'end', 'x ≥ 0', halo({ fill: WARM }));
      ui.cdot = el('line', { stroke: ACC, 'stroke-width': 1.2, y1: PLOT.y, y2: PLOT.y + PLOT.h }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function count(c, half) { return c < 0 ? 0 : c === 0 ? 1 : half ? 1 : 2; }
    function step(maxc, half) {
      var pts = [], ax = ui.ax;
      var n = function (c) { return count(c, half); };
      var cs = [C0, -1e-9, 0, 1e-9, maxc];
      var d = '';
      // piecewise: 0 on [C0,0), value at 0, then constant
      if (maxc < 0) return 'M' + ax.sx(C0) + ' ' + ax.sy(0) + 'H' + ax.sx(maxc);
      d = 'M' + ax.sx(C0) + ' ' + ax.sy(0) + 'H' + ax.sx(0);
      d += 'M' + ax.sx(0) + ' ' + ax.sy(n(1)) + 'H' + ax.sx(maxc);
      return d;
    }
    function draw(f) {
      var c = cAt(f), cmax = -1;
      for (var g = 0; g <= f; g++) cmax = Math.max(cmax, cAt(g));
      [ui.pl, ui.pr].forEach(function (p, i) {
        setLine(p.hl, p.r.x, p.sy(c), p.r.x + p.r.w, p.sy(c));
        var r = c >= 0 ? Math.sqrt(c) : NaN, n = count(c, i === 1);
        show(p.d1, c >= 0 && (i === 0)); show(p.d2, c >= 0);
        if (c >= 0) { setPos(p.d1, p.sx(-r), p.sy(c)); setPos(p.d2, p.sx(r), p.sy(c)); }
        p.cnt.textContent = n + (n === 1 ? ' point' : ' points');
      });
      ui.trL.setAttribute('d', step(cmax, false));
      ui.trR.setAttribute('d', step(cmax, true));
      setLine(ui.cdot, ui.ax.sx(c), PLOT.y, ui.ax.sx(c), PLOT.y + PLOT.h);
      var r = Math.sqrt(Math.max(c, 0));
      ui.readout.textContent = 'y = ' + num(c, 2) + (c >= 0 ? ':  x² = ' + num(c, 2) + '  →  x = ±' + num(r, 3) : ':  no solution');
      ui.readout2.textContent = c >= 0 ? 'restricted to x ≥ 0  →  x = ' + num(r, 3) + ' only, so x = √y is the inverse' : '';
      ui.caption.textContent = c < 0 ? 'Below the vertex no height is reached'
        : 'Two intersections means two inputs share an output: no inverse';
      if (c >= 0 && f > END * 0.6) ui.caption.textContent = 'Cutting the domain at x = 0 leaves one input per output';
    }
    return { frames: END, poster: Math.round(END * 0.62), build: build, draw: draw };
  };

  scenes['inverse-reflection'] = function () {
    var ui = {}, END = 16 * FPS, M0 = 1.5 * FPS, M1 = 10 * FPS;
    var AS = [-2, -1, -0.5, 0, 0.5, 1, 1.25];
    var SQ = { x: BOX.x + 6, y: BOX.y + 6, w: 444, h: 444 };
    function build(svg) {
      ui.p = new Plane(svg, svg, BOX, { x0: -3, x1: 4.2, y0: -3, y1: 4.2 }, { dx: 1, dy: 1 });
      var p = ui.p;
      p.path({ d: 'M' + p.sx(-3) + ' ' + p.sy(-3) + 'L' + p.sx(4.2) + ' ' + p.sy(4.2), stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.6 });
      txt(p.layer, p.sx(3.9), p.sy(3.9) + 14, 12, 'end', 'y = x', halo());
      p.path({ d: p.fn(Math.exp, -3, Math.log(4.2), 200), stroke: INK, 'stroke-width': 2.2 });
      txt(p.layer, p.sx(1.1), p.sy(3.6), 13, 'end', 'y = eˣ', halo());
      ui.ln = p.path({ stroke: WARM, 'stroke-width': 2.4 });
      ui.lnLab = txt(p.layer, p.sx(4.0), p.sy(Math.log(4.0)) + 18, 13, 'end', 'y = ln x', halo({ fill: WARM }));
      ui.segs = AS.map(function () { return el('line', { stroke: ACC, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, p.layer); });
      ui.from = AS.map(function () { return p.dot(4, INK); });
      ui.to = AS.map(function () { return p.dot(4.5, WARM); });
      ui.tan1 = el('line', { stroke: INK, 'stroke-width': 1.4 }, p.layer);
      ui.tan2 = el('line', { stroke: WARM, 'stroke-width': 1.4 }, p.layer);
      ui.labs = el('g', null, p.layer);
      ui.l1 = txt(ui.labs, p.sx(0) - 8, p.sy(1) - 12, 12, 'end', '(0, 1)', halo());
      ui.l2 = txt(ui.labs, p.sx(1) + 8, p.sy(Math.E) - 4, 12, 'start', '(1, e)', halo());
      ui.l3 = txt(ui.labs, p.sx(1) + 6, p.sy(0) + 18, 12, 'start', '(1, 0)', halo({ fill: WARM }));
      ui.l4 = txt(ui.labs, p.sx(Math.E) + 6, p.sy(1) + 16, 12, 'start', '(e, 1)', halo({ fill: WARM }));
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: -2, x1: 1.3, y0: 0, y1: 4, xticks: [-2, -1, 0, 1], yticks: [0, 1, 2, 3, 4], xlabel: 'a', ylabel: 'slope' });
      ui.ax = ax;
      el('path', { d: fnD(Math.exp, -2, 1.3, 300, ax.sx, ax.sy, 0, 4), fill: 'none', stroke: INK, 'stroke-width': 1.8 }, svg);
      el('path', { d: fnD(function (a) { return Math.exp(-a); }, -2, 1.3, 300, ax.sx, ax.sy, 0, 4), fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg);
      el('line', { x1: ax.sx(-2), x2: ax.sx(1.3), y1: ax.sy(1), y2: ax.sy(1), stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, svg);
      txt(svg, ax.sx(1.25), ax.sy(3.3), 11, 'end', 'eˣ at (a, eᵃ)', halo());
      txt(svg, ax.sx(-1.95), ax.sy(3.3), 11, 'start', 'ln x at (eᵃ, a): 1/eᵃ', halo({ fill: WARM }));
      txt(svg, ax.sx(1.25), ax.sy(1) + 12, 11, 'end', 'product = 1', halo({ fill: ACC }));
      ui.s1 = el('circle', { r: 4, fill: INK }, svg); ui.s2 = el('circle', { r: 4, fill: WARM }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var p = ui.p, t = smooth(seg(f, M0, M1));
      AS.forEach(function (a, i) {
        var x0 = a, y0 = Math.exp(a), ti = smooth(clamp(t * 1.4 - i * 0.06, 0, 1));
        var x = lerp(x0, y0, ti), y = lerp(y0, x0, ti);
        setLine(ui.segs[i], p.sx(x0), p.sy(y0), p.sx(x), p.sy(y));
        setPos(ui.from[i], p.sx(x0), p.sy(y0)); setPos(ui.to[i], p.sx(x), p.sy(y));
      });
      var amax = lerp(-3, Math.log(4.2), t);
      var pts = [];
      for (var k = 0; k <= 160; k++) { var a = -3 + (amax + 3) * k / 160; pts.push([p.sx(Math.exp(a)), p.sy(a)]); }
      ui.ln.setAttribute('d', t > 0 ? polyD(pts) : '');
      show(ui.lnLab, t > 0.9); show(ui.l3, t > 0.6); show(ui.l4, t > 0.75);
      // tangent pair sweeping after the reflection
      var ta = f > M1 ? lerp(-1.3, 1.2, smooth(seg(f, M1, END - 10))) : 0.5;
      var on = f > M1;
      show(ui.tan1, on); show(ui.tan2, on); show(ui.s1, on); show(ui.s2, on);
      var ea = Math.exp(ta), h = 0.9;
      setLine(ui.tan1, p.sx(ta - h), p.sy(ea - h * ea), p.sx(ta + h), p.sy(ea + h * ea));
      setLine(ui.tan2, p.sx(ea - h * ea), p.sy(ta - h), p.sx(ea + h * ea), p.sy(ta + h));
      setPos(ui.s1, ui.ax.sx(ta), ui.ax.sy(ea)); setPos(ui.s2, ui.ax.sx(ta), ui.ax.sy(1 / ea));
      ui.readout.textContent = on ? 'a = ' + num(ta, 2) + ':  slope of eˣ ' + num(ea, 3) + ',  slope of ln x at (' + num(ea, 2) + ', ' + num(ta, 2) + ')  ' + num(1 / ea, 3)
        : '(a, eᵃ) → (eᵃ, a): the midpoint stays on y = x';
      ui.caption.textContent = on ? 'Mirrored tangent: slope 1/eᵃ, so (ln x)′ = 1/x' : 'Each point crosses y = x at a right angle';
    }
    return { frames: END, poster: M1 + 40, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 11-20-01  graphing polynomial and rational functions
     ===================================================================== */

  function rational(x) { return (x + 1) * (x - 2) * (x - 3) / ((x - 1) * (x + 3) * (x - 3)); }
  function reduced(x) { return (x + 1) * (x - 2) / ((x - 1) * (x + 3)); }

  scenes['rational-five-steps'] = function () {
    var ST = [1, 3.5, 6, 8.5, 11, 13.5].map(function (s) { return s * FPS; }), END = 19 * FPS;
    var ui = {};
    var B = [-3, -1, 1, 2]; // sign changes; x = 3 is the hole
    var cross = 1 / 3; // reduced(x) = 1  <=>  x^2 - x - 2 = x^2 + 2x - 3
    function build(svg) {
      ui.p = new Plane(svg, svg, BOX, { x0: -7, x1: 7, y0: -6, y1: 6 }, { dx: 1, dy: 1 });
      var p = ui.p;
      ui.g = [0, 1, 2, 3, 4, 5].map(function () { return el('g', null, p.layer); });
      // 1 ends
      el('line', { x1: p.r.x, x2: p.r.x + p.r.w, y1: p.sy(1), y2: p.sy(1), stroke: ACC, 'stroke-width': 1.3, 'stroke-dasharray': '6 4' }, ui.g[0]);
      txt(ui.g[0], p.r.x + p.r.w - 8, p.sy(1) - 10, 12, 'end', 'y = 1', halo({ fill: ACC }));
      // 2 zeros
      [-1, 2].forEach(function (z) { el('circle', { cx: p.sx(z), cy: p.sy(0), r: 5, fill: INK }, ui.g[1]); txt(ui.g[1], p.sx(z), p.sy(0) + 16, 11, 'middle', num(z, 0), halo()); });
      // 3 breaks
      [-3, 1].forEach(function (a) { el('line', { x1: p.sx(a), x2: p.sx(a), y1: p.r.y, y2: p.r.y + p.r.h, stroke: WARM, 'stroke-width': 1.3, 'stroke-dasharray': '6 4' }, ui.g[2]); txt(ui.g[2], p.sx(a) + 5, p.r.y + p.r.h - 40, 11, 'start', 'x = ' + num(a, 0), halo({ fill: WARM })); });
      el('circle', { cx: p.sx(3), cy: p.sy(1 / 3), r: 5, fill: 'var(--nv-paper)', stroke: INK, 'stroke-width': 1.8 }, ui.g[2]);
      txt(ui.g[2], p.sx(3) + 8, p.sy(1 / 3) + 14, 11, 'start', 'hole (3, 1/3)', halo());
      // 4 intercept
      el('circle', { cx: p.sx(0), cy: p.sy(2 / 3), r: 5, fill: ACC }, ui.g[3]);
      txt(ui.g[3], p.sx(0) + 8, p.sy(2 / 3) - 10, 11, 'start', '(0, 2/3)', halo({ fill: ACC }));
      // 5 signs
      var edges = [-7].concat(B).concat([7]);
      for (var i = 0; i < edges.length - 1; i++) {
        var m = (edges[i] + edges[i + 1]) / 2, s = rational(m) > 0;
        el('rect', { x: p.sx(edges[i]), width: p.sx(edges[i + 1]) - p.sx(edges[i]), y: s ? p.sy(6) : p.sy(0), height: p.sy(0) - p.sy(6), fill: s ? ACC : WARM, 'fill-opacity': 0.08 }, ui.g[4]);
        txt(ui.g[4], p.sx(m), s ? p.r.y + 52 : p.r.y + p.r.h - 18, 14, 'middle', s ? '+' : '−', halo({ fill: s ? ACC : WARM }));
      }
      ui.curve = p.path({ stroke: INK, 'stroke-width': 2.4 });
      ui.cross = p.dot(4, INK); ui.crossLab = txt(p.layer, p.sx(cross) + 8, p.sy(1) - 12, 11, 'start', 'crosses y = 1 at x = 1/3', halo());
      ui.hole2 = el('circle', { cx: p.sx(3), cy: p.sy(1 / 3), r: 5, fill: 'var(--nv-paper)', stroke: INK, 'stroke-width': 1.8 }, p.layer);
      txt(svg, BOX.x + 10, BOX.y + 18, 13, 'start', 'f(x) = (x+1)(x−2)(x−3) / ((x−1)(x+3)(x−3))', halo());
      // checklist below
      ui.items = ['1 ends: x → ±∞, f → 1', '2 zeros: x = −1, 2 (odd, crossing)', '3 breaks: hole (3, 1/3), asymptotes x = −3, 1', '4 intercept: f(0) = 2/3', '5 signs change at −3, −1, 1, 2'].map(function (s, i) {
        return txt(svg, BOX.x, BOX.y + BOX.h + 20 + i * 19, 12, 'start', s);
      });
      // sign chart rows
      var SC = { x: PLOT.x, y: PLOT.y + 76, w: PLOT.w, h: 90 };
      ui.sc = SC;
      var fac = ['x + 1', 'x − 2', 'x − 1', 'x + 3', 'f'];
      ui.chart = el('g', null, svg);
      var xs = function (x) { return SC.x + 60 + (SC.w - 60) * (x + 5) / 9; };
      [-3, -1, 1, 2, 3].forEach(function (b) { el('line', { x1: xs(b), x2: xs(b), y1: SC.y - 4, y2: SC.y + 5 * 17, stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.5, 'stroke-dasharray': b === 3 ? '2 2' : '' }, ui.chart); txt(ui.chart, xs(b), SC.y - 12, 11, 'middle', num(b, 0)); });
      var cells = [-4.5, -2, 0, 1.5, 2.5, 4];
      var fn = [function (x) { return x + 1; }, function (x) { return x - 2; }, function (x) { return x - 1; }, function (x) { return x + 3; }, rational];
      fac.forEach(function (name, r) {
        txt(ui.chart, SC.x + 50, SC.y + 8 + r * 17, 11, 'end', name, r === 4 ? { 'font-weight': 600 } : {});
        cells.forEach(function (c) { var v = fn[r](c) > 0; txt(ui.chart, xs(c), SC.y + 8 + r * 17, 13, 'middle', v ? '+' : '−', { fill: v ? ACC : WARM, 'font-weight': r === 4 ? 700 : 400 }); });
      });
      txt(ui.chart, SC.x + SC.w, SC.y + 5 * 17 + 4, 11, 'end', 'x − 3 cancels: no sign change at 3', { 'fill-opacity': 0.7 });
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var p = ui.p, step = 0;
      ST.forEach(function (s, i) { if (f >= s) step = i + 1; });
      ui.g.forEach(function (g, i) { g.style.opacity = f >= ST[i] ? Math.min(1, (f - ST[i]) / 8) : 0; });
      ui.items.forEach(function (t, i) { t.style.opacity = step > i ? 1 : 0.25; t.style.fontWeight = step === i + 1 ? 600 : 400; });
      ui.chart.style.opacity = step >= 5 ? 1 : 0.15;
      var t = smooth(seg(f, ST[5], END - 2 * FPS)), xm = lerp(-7, 7, t), d = '';
      if (t > 0) {
        var parts = [[-7, -3.0001], [-2.9999, 0.9999], [1.0001, 2.9999], [3.0001, 7]];
        parts.forEach(function (pp) { if (xm > pp[0]) d += p.fn(reduced, pp[0], Math.min(xm, pp[1]), 300); });
      }
      ui.curve.setAttribute('d', d);
      setPos(ui.cross, p.sx(cross), p.sy(1)); show(ui.cross, xm > cross); show(ui.crossLab, xm > cross);
      show(ui.hole2, xm > 3);
      ui.caption.textContent = step < 6 ? ['Five properties first, curve last', 'Ends: leading terms give y = 1', 'Zeros of the reduced numerator', 'Cancelled factor gives a hole, the rest asymptotes', 'One point pins the middle branch', 'Signs decide above or below'][step]
        : 'Join the pieces: every branch obeys the five marks';
    }
    return { frames: END, poster: END - 1, build: build, draw: draw, check: { hole: reduced(3), y0: rational(0), cross: reduced(cross) } };
  };

  scenes['sign-chart'] = function () {
    var P = function (x) { return (x + 2) * (x - 1) * (x - 1) * (x - 3); };
    var edges = [-3.2, -2, 1, 3, 4.2], IV = 2.6 * FPS, START = FPS, END = START + IV * 4 + 3 * FPS;
    var ui = {};
    // local extrema from P'(x) = 0 (numerical)
    var dP = function (x) { return (P(x + 1e-5) - P(x - 1e-5)) / 2e-5; };
    var ext = [findRoot(dP, -1.5, 0.5), findRoot(dP, 1.5, 2.9)];
    function build(svg) {
      ui.p = new Plane(svg, svg, BOX, { x0: -3.2, x1: 4.2, y0: -22, y1: 22 }, { dx: 1, dy: 5 });
      var p = ui.p;
      ui.fill = el('g', null, p.layer);
      ui.full = p.path({ d: p.fn(P), stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.15 });
      ui.pieces = [0, 1, 2, 3].map(function (i) { var neg = P((edges[i] + edges[i + 1]) / 2) < 0; return p.path({ stroke: neg ? WARM : ACC, 'stroke-width': 2.6 }); });
      [-2, 1, 3].forEach(function (z) { el('circle', { cx: p.sx(z), cy: p.sy(0), r: 4.5, fill: INK }, p.layer); });
      txt(p.layer, p.sx(1), p.sy(0) - 14, 11, 'middle', 'touch (double)', halo());
      txt(p.layer, p.sx(-2) - 6, p.sy(0) - 14, 11, 'end', 'cross', halo());
      txt(p.layer, p.sx(3) + 6, p.sy(0) - 14, 11, 'start', 'cross', halo());
      el('circle', { cx: p.sx(0), cy: p.sy(P(0)), r: 4, fill: INK }, p.layer);
      txt(p.layer, p.sx(0) + 8, p.sy(P(0)) + 12, 11, 'start', '(0, −6)', halo());
      ext.forEach(function (x) { el('circle', { cx: p.sx(x), cy: p.sy(P(x)), r: 3, fill: 'var(--nv-paper)', stroke: INK, 'stroke-width': 1.2 }, p.layer); txt(p.layer, p.sx(x), p.sy(P(x)) + 14, 10, 'middle', '(' + num(x, 3) + ', ' + num(P(x), 2) + ')', halo({ 'fill-opacity': 0.75 })); });
      txt(svg, BOX.x + 10, BOX.y + 18, 13, 'start', 'P(x) = (x + 2)(x − 1)²(x − 3)', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var SC = { x: PLOT.x - 30, y: PLOT.y - 10, w: PLOT.w + 30 };
      var fac = [['x + 2', function (x) { return x + 2; }], ['(x − 1)²', function (x) { return (x - 1) * (x - 1); }], ['x − 3', function (x) { return x - 3; }], ['P(x)', P]];
      var xs = function (x) { return SC.x + 80 + (SC.w - 80) * (x + 3.2) / 7.4; };
      ui.cols = [0, 1, 2, 3].map(function (i) {
        var g = el('g', null, svg), m = (edges[i] + edges[i + 1]) / 2;
        el('rect', { x: xs(edges[i]), width: xs(edges[i + 1]) - xs(edges[i]), y: SC.y, height: 4 * 30 + 6, fill: ACC, 'fill-opacity': 0.08 }, g);
        fac.forEach(function (fc, r) { var v = fc[1](m); txt(g, xs(m), SC.y + 18 + r * 30, 15, 'middle', v > 0 ? '+' : '−', { fill: v > 0 ? ACC : WARM, 'font-weight': r === 3 ? 700 : 400 }); });
        return g;
      });
      fac.forEach(function (fc, r) { txt(svg, SC.x + 70, SC.y + 18 + r * 30, 12, 'end', fc[0], r === 3 ? { 'font-weight': 600 } : {}); });
      el('line', { x1: SC.x + 76, x2: SC.x + SC.w, y1: SC.y + 18 + 2.5 * 30, y2: SC.y + 18 + 2.5 * 30, stroke: INK, 'stroke-width': 0.8 }, svg);
      [-2, 1, 3].forEach(function (b) { el('line', { x1: xs(b), x2: xs(b), y1: SC.y, y2: SC.y + 126, stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.6 }, svg); txt(svg, xs(b), SC.y - 10, 11, 'middle', num(b, 0)); });
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var p = ui.p, cur = clamp(Math.floor((f - START) / IV), -1, 3);
      ui.cols.forEach(function (g, i) { g.style.opacity = i < cur ? 1 : i === cur ? Math.min(1, (f - START - i * IV) / 10) : 0; });
      ui.pieces.forEach(function (pc, i) {
        var t = smooth(seg(f, START + i * IV + 12, START + (i + 1) * IV));
        pc.setAttribute('d', t > 0 ? p.fn(P, edges[i], lerp(edges[i], edges[i + 1], t), 200) : '');
      });
      if (cur >= 0) {
        var m = (edges[cur] + edges[cur + 1]) / 2, v = P(m);
        ui.readout.textContent = 'interval ' + ['(−∞, −2)', '(−2, 1)', '(1, 3)', '(3, ∞)'][cur] + ':  P(' + num(m, 2) + ') = ' + num(v, 2) + (v > 0 ? ' > 0, above' : ' < 0, below');
      } else ui.readout.textContent = '';
      ui.caption.textContent = cur === 2 ? 'The square never changes sign: both sides of x = 1 are negative'
        : f >= START + 4 * IV ? 'Sign flips at odd multiplicity only' : 'Fill one interval, draw its piece';
    }
    return { frames: END, poster: END - 1, build: build, draw: draw, check: { ext: ext, Pext: ext.map(P) } };
  };

  scenes['asymptote-to-hole'] = function () {
    var E0 = 1, E1 = 0.003, RUN0 = FPS, RUN1 = 13 * FPS, HOLE = 14 * FPS, END = 18 * FPS;
    var ui = {};
    function fe(e) { return function (x) { return (x - 2 + e) * (x + 1) / ((x - 2) * (x - 3)); }; }
    function epsAt(f) { return f >= HOLE ? 0 : logLerp(E0, E1, smooth(seg(f, RUN0, RUN1))); }
    function build(svg) {
      ui.p = new Plane(svg, svg, BOX, { x0: -3, x1: 6.5, y0: -8, y1: 8 }, { dx: 1, dy: 2 });
      var p = ui.p;
      p.vline(3, { stroke: WARM });
      ui.va = p.vline(2, { stroke: WARM });
      p.hline(1, { stroke: ACC });
      ui.curve = p.path({ stroke: INK, 'stroke-width': 2.2 });
      ui.zero = p.dot(5, ACC); ui.zlab = txt(p.layer, 0, 0, 11, 'end', '', halo({ fill: ACC }));
      ui.hole = p.hole();
      ui.hlab = txt(p.layer, p.sx(2) + 9, p.sy(-3) + 14, 12, 'start', 'hole (2, −3)', halo());
      txt(p.layer, p.sx(3) + 5, p.r.y + 14, 11, 'start', 'x = 3', halo({ fill: WARM }));
      ui.title = txt(svg, BOX.x + 10, BOX.y + 18, 13, 'start', 'f_ε(x) = (x − 2 + ε)(x + 1) / ((x − 2)(x − 3))', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: 0, x1: 1, y0: -3.2, y1: 0.2, xticks: [0, 0.25, 0.5, 0.75, 1], yticks: [-3, -2, -1, 0], xlabel: 'ε', ylabel: 'pole coefficient' });
      ui.ax = ax;
      el('path', { d: fnD(function (e) { return -3 * e; }, 0, 1, 10, ax.sx, ax.sy), fill: 'none', stroke: INK, 'stroke-width': 1.8 }, svg);
      txt(svg, ax.sx(0.95), ax.sy(-2.4), 11, 'end', 'f_ε ≈ −3ε / (x − 2) near x = 2', halo());
      ui.cd = el('circle', { r: 4.5, fill: WARM }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var p = ui.p, e = epsAt(f), g = fe(e);
      var d = p.fn(g, -3, 1.9999, 400) + p.fn(g, 2.0001, 2.9999, 500) + p.fn(g, 3.0001, 6.5, 300);
      if (e > 0) {
        var a = Math.max(2.0001, 2 - 6 * e), b = Math.min(2.9999, 2 + 6 * e); // refine near the pole
        d = p.fn(g, -3, 1.99999, 600) + p.fn(g, 2.00001, 2.9999, 900) + p.fn(g, 3.0001, 6.5, 300);
      } else d = p.fn(function (x) { return (x + 1) / (x - 3); }, -3, 2.9999, 600) + p.fn(function (x) { return (x + 1) / (x - 3); }, 3.0001, 6.5, 300);
      ui.curve.setAttribute('d', d);
      show(ui.va, e > 0); show(ui.zero, e > 0); show(ui.zlab, e > 0);
      setPos(ui.zero, p.sx(2 - e), p.sy(0)); setXY(ui.zlab, p.sx(2 - e) - 8, p.sy(0) + 14); ui.zlab.textContent = 'zero 2 − ε';
      show(ui.hole, e === 0); show(ui.hlab, e === 0);
      setPos(ui.hole, p.sx(2), p.sy(-3));
      setPos(ui.cd, ui.ax.sx(e), ui.ax.sy(-3 * e));
      ui.readout.textContent = e > 0 ? 'ε = ' + num(e, 4) + '   zero at x = ' + num(2 - e, 4) + '   near x = 2:  f ≈ ' + num(-3 * e, 4) + ' / (x − 2)'
        : 'ε = 0:  (x − 2) cancels, f = (x + 1)/(x − 3) except at x = 2';
      ui.caption.textContent = e === 0 ? 'The asymptote is gone; one missing point remains' : 'The zero slides onto the asymptote and the spike thins';
    }
    return { frames: END, poster: END - 1, build: build, draw: draw };
  };

  /* =====================================================================
     NOTE 11-30-01  residue theorem, dz / (z^2 + 1) on a growing semicircle
     ===================================================================== */

  scenes['contour-growing'] = function () {
    var R0 = 0.4, R1 = 20, RUN0 = FPS, RUN1 = 15 * FPS, END = 18 * FPS;
    var ui = {};
    function seg(R) { return 2 * Math.atan(R); }
    function arcNum(R) { // integral over z = R e^{i t}, t in [0, pi], dz = i z dt, computed by Simpson
      var v = simpsonC(function (t) {
        var zr = R * Math.cos(t), zi = R * Math.sin(t);
        var dr = -zi, di = zr; // i z
        var ar = zr * zr - zi * zi + 1, ai = 2 * zr * zi, m = ar * ar + ai * ai;
        return [(dr * ar + di * ai) / m, (di * ar - dr * ai) / m];
      }, 0, Math.PI, 600);
      return v;
    }
    function ML(R) { return Math.PI * R / (R * R - 1); }
    var Rs = [], arcs = [];
    for (var i = 0; i <= 240; i++) { var R = logLerp(1.05, R1, i / 240); Rs.push(R); arcs.push(arcNum(R)[0]); }
    function Rat(f) { var t = seg2(f); return t < 0.18 ? lerp(R0, 0.9, t / 0.18) : logLerp(1.15, R1, (t - 0.18) / 0.82); }
    function seg2(f) { return smooth(U.seg(f, RUN0, RUN1)); }
    function build(svg) {
      var C = { x: BOX.x, y: BOX.y, w: BOX.w, h: 300 };
      ui.p = new Plane(svg, svg, C, { x0: -2.4, x1: 2.4, y0: -0.5, y1: 2.65 }, { dx: 1, dy: 1 });
      var p = ui.p, arr = arrowMarker(svg, WARM);
      ui.segL = el('line', { stroke: ACC, 'stroke-width': 3 }, p.layer);
      ui.arc = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 3 }, p.layer);
      ui.arrow = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2, 'marker-end': arr }, p.layer);
      ui.pole = el('g', null, p.layer);
      [[0, 1, 'i'], [0, -1, '−i']].forEach(function (z) {
        var x = p.sx(z[0]), y = p.sy(z[1]);
        el('path', { d: 'M' + (x - 5) + ' ' + (y - 5) + 'L' + (x + 5) + ' ' + (y + 5) + 'M' + (x - 5) + ' ' + (y + 5) + 'L' + (x + 5) + ' ' + (y - 5), stroke: INK, 'stroke-width': 2 }, ui.pole);
        txt(ui.pole, x + 9, y - 9, 12, 'start', z[2], halo());
      });
      ui.scale = txt(p.layer, C.x + C.w - 8, C.y + C.h - 12, 11, 'end', '', halo());
      ui.rlab = txt(p.layer, 0, 0, 12, 'start', '', halo({ fill: WARM }));
      txt(svg, BOX.x + 10, BOX.y + 18, 13, 'start', '∮ dz/(z² + 1) over the upper semicircle of radius R', halo());
      ui.view = { x0: -2.4, x1: 2.4, y0: -0.5, y1: 2.65 };
      ui.r1 = txt(svg, BOX.x, C.y + C.h + 22, 13, 'start', '');
      ui.r2 = txt(svg, BOX.x, C.y + C.h + 44, 13, 'start', '');
      ui.r3 = txt(svg, BOX.x, C.y + C.h + 66, 13, 'start', '');
      ui.r4 = txt(svg, BOX.x, C.y + C.h + 88, 13, 'start', '', { 'font-weight': 600 });
      var Q = { x: PLOT.x, y: PLOT.y + 10, w: PLOT.w, h: PLOT.h - 10 };
      var ax = axes(svg, Q, { x0: 1, x1: 20, y0: 0.05, y1: 20, xlog: true, ylog: true,
        xticks: [{ v: 1, l: '1' }, { v: 2, l: '2' }, { v: 5, l: '5' }, { v: 10, l: '10' }, { v: 20, l: '20' }],
        yticks: [{ v: 0.1, l: '0.1' }, { v: 1, l: '1' }, { v: 10, l: '10' }], xlabel: 'R', ylabel: 'arc integral' });
      ui.ax = ax;
      el('path', { d: fnD(ML, 1.02, 20, 300, ax.sx, ax.sy, 0.05, 20), fill: 'none', stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, svg);
      el('path', { d: fnD(function (R) { return 2 * Math.atan(1 / R); }, 1, 20, 200, ax.sx, ax.sy), fill: 'none', stroke: WARM, 'stroke-width': 1.2, 'stroke-opacity': 0.35 }, svg);
      ui.numPath = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2.2 }, svg);
      txt(svg, ax.sx(2.2), ax.sy(9), 11, 'start', 'ML bound πR/(R² − 1)', halo());
      txt(svg, ax.sx(19), ax.sy(0.07) - 4, 11, 'end', 'numerical arc = 2 arctan(1/R)', halo({ fill: WARM }));
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var R = Rat(f), p = ui.p;
      var half = Math.max(2.4, R * 1.12), view = { x0: -half, x1: half, y0: -half * 0.208, y1: half * 1.104 };
      p.set(view);
      setLine(ui.segL, p.sx(-R), p.sy(0), p.sx(R), p.sy(0));
      var a = '';
      for (var k = 0; k <= 120; k++) { var t = Math.PI * k / 120; a += (k ? 'L' : 'M') + p.sx(R * Math.cos(t)).toFixed(1) + ' ' + p.sy(R * Math.sin(t)).toFixed(1); }
      ui.arc.setAttribute('d', a);
      var t1 = 0.45, t2 = 0.55;
      ui.arrow.setAttribute('d', 'M' + p.sx(R * Math.cos(t1)) + ' ' + p.sy(R * Math.sin(t1)) + 'L' + p.sx(R * Math.cos(t2)) + ' ' + p.sy(R * Math.sin(t2)));
      ui.pole.setAttribute('transform', 'translate(' + (p.sx(0) - 228 - BOX.x + BOX.x) + ',0)');
      ui.pole.setAttribute('transform', '');
      // reposition pole marks for the zoom
      var kids = ui.pole.childNodes, zz = [[0, 1], [0, -1]];
      for (var j = 0; j < 2; j++) {
        var x = p.sx(zz[j][0]), y = p.sy(zz[j][1]);
        kids[2 * j].setAttribute('d', 'M' + (x - 5) + ' ' + (y - 5) + 'L' + (x + 5) + ' ' + (y + 5) + 'M' + (x - 5) + ' ' + (y + 5) + 'L' + (x + 5) + ' ' + (y - 5));
        setXY(kids[2 * j + 1], x + 9, y - 9);
      }
      setXY(ui.rlab, p.sx(R * Math.cos(1.0)) + 8, p.sy(R * Math.sin(1.0)) - 8); ui.rlab.textContent = 'R = ' + num(R, R < 10 ? 2 : 1);
      var arcv = arcNum(R), sg = seg(R), total = sg + arcv[0], enclosed = R > 1;
      ui.r1.textContent = 'segment  ∫ dx/(x² + 1) from −R to R = 2 arctan R = ' + num(sg, 4);
      ui.r2.textContent = 'arc (Simpson, 600 steps) = ' + num(arcv[0], 4) + (enclosed ? '    exact 2 arctan(1/R) = ' + num(2 * Math.atan(1 / R), 4) : '');
      ui.r3.textContent = enclosed ? 'ML bound πR/(R² − 1) = ' + num(ML(R), 4) : 'pole i outside the contour';
      ui.r4.textContent = 'contour total = ' + num(total, 4) + (enclosed ? ' = 2πi · Res(i) = 2πi · 1/(2i) = π' : ' = 0 (no pole inside)');
      var pts = [];
      for (var i = 0; i < Rs.length && Rs[i] <= R; i++) pts.push([ui.ax.sx(Rs[i]), ui.ax.sy(arcs[i])]);
      ui.numPath.setAttribute('d', pts.length > 1 ? polyD(pts) : '');
      ui.caption.textContent = !enclosed ? 'Before the pole is enclosed the two pieces cancel'
        : R < 3 ? 'Once i is inside, the total jumps to π and stays' : 'The arc dies like 2/R; the segment carries all of π';
    }
    return { frames: END, poster: Math.round(RUN0 + 0.6 * (RUN1 - RUN0)), build: build, draw: draw,
      check: { a5: arcNum(5)[0], e5: 2 * Math.atan(0.2), im: arcNum(5)[1] } };
  };

  scenes['jordan-arcs'] = function () {
    var R0 = 1.2, R1 = 20, RUN0 = FPS, RUN1 = 15 * FPS, END = 18 * FPS;
    var ui = {};
    function arcInt(R, sign) { // sign +1: upper arc t in [0, pi]; -1: lower arc t in [0, -pi] (clockwise)
      var n = Math.max(800, Math.ceil(R * 120));
      return simpsonC(function (s) {
        var t = sign * s, zr = R * Math.cos(t), zi = R * Math.sin(t);
        var m = Math.exp(-zi), er = m * Math.cos(zr), ei = m * Math.sin(zr); // e^{iz}
        var ar = zr * zr - zi * zi + 1, ai = 2 * zr * zi, dd = ar * ar + ai * ai;
        var qr = (er * ar + ei * ai) / dd, qi = (ei * ar - er * ai) / dd; // e^{iz}/(z^2+1)
        var dr = -zi * sign, di = zr * sign; // dz/ds = i z sign
        return [qr * dr - qi * di, qr * di + qi * dr];
      }, 0, Math.PI, n);
    }
    var target = 2 * Math.PI * Math.sinh(1);
    var Rs = [], up = [], lo = [];
    for (var i = 0; i <= 200; i++) { var R = lerp(R0, R1, i / 200); Rs.push(R); up.push(arcInt(R, 1)); lo.push(arcInt(R, -1)); }
    function Rat(f) { return lerp(R0, R1, smooth(seg(f, RUN0, RUN1))); }
    var TOP = { x: BOX.x, y: BOX.y + 30, w: BOX.w, h: 250 };
    function build(svg) {
      var ax = axes(svg, TOP, { x0: 0, x1: 180, y0: 1e-9, y1: 1e9, ylog: true, xticks: [0, 45, 90, 135, 180],
        yticks: [{ v: 1e-8, l: '10⁻⁸' }, { v: 1e-4, l: '10⁻⁴' }, { v: 1, l: '1' }, { v: 1e4, l: '10⁴' }, { v: 1e8, l: '10⁸' }],
        xlabel: 'position on the arc |θ| (°)', ylabel: '|e^{iz}|' });
      ui.ax1 = ax;
      txt(svg, BOX.x + 10, BOX.y + 12, 13, 'start', '∫ e^{iz}/(z² + 1) dz: close upward or downward?');
      ui.mu = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2 }, svg);
      ui.ml = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2 }, svg);
      txt(svg, TOP.x + 8, TOP.y + TOP.h - 18, 11, 'start', 'upper arc: e^{−R sin θ}', halo({ fill: ACC }));
      txt(svg, TOP.x + 8, TOP.y + 14, 11, 'start', 'lower arc: e^{+R sin θ}', halo({ fill: WARM }));
      ui.rr = txt(svg, TOP.x + TOP.w - 8, TOP.y + 14, 12, 'end', '', halo());
      ui.r1 = txt(svg, BOX.x, TOP.y + TOP.h + 66, 13, 'start', '');
      ui.r2 = txt(svg, BOX.x, TOP.y + TOP.h + 88, 13, 'start', '');
      ui.r3 = txt(svg, BOX.x, TOP.y + TOP.h + 110, 13, 'start', '');
      var Q = { x: PLOT.x, y: PLOT.y + 10, w: PLOT.w, h: PLOT.h - 10 };
      var a2 = axes(svg, Q, { x0: 0, x1: 20, y0: -1, y1: 9, xticks: [0, 5, 10, 15, 20], yticks: [0, 2, 4, 6, 8], xlabel: 'R', ylabel: 'Re arc integral' });
      ui.ax2 = a2;
      el('line', { x1: a2.sx(0), x2: a2.sx(20), y1: a2.sy(target), y2: a2.sy(target), stroke: WARM, 'stroke-width': 1, 'stroke-dasharray': '5 4' }, svg);
      txt(svg, a2.sx(19.5), a2.sy(target) - 10, 11, 'end', '2π sinh 1 = ' + num(target, 4), halo({ fill: WARM }));
      el('line', { x1: a2.sx(0), x2: a2.sx(20), y1: a2.sy(0), y2: a2.sy(0), stroke: ACC, 'stroke-width': 1, 'stroke-dasharray': '5 4' }, svg);
      ui.pu = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2 }, svg);
      ui.pl = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2 }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var R = Rat(f), ax = ui.ax1;
      var du = '', dl = '';
      for (var k = 0; k <= 180; k++) {
        var th = k * Math.PI / 180, s = Math.sin(th);
        du += (k ? 'L' : 'M') + ax.sx(k).toFixed(1) + ' ' + ax.sy(Math.max(1e-9, Math.exp(-R * s))).toFixed(1);
        dl += (k ? 'L' : 'M') + ax.sx(k).toFixed(1) + ' ' + ax.sy(Math.min(1e9, Math.exp(R * s))).toFixed(1);
      }
      ui.mu.setAttribute('d', du); ui.ml.setAttribute('d', dl);
      ui.rr.textContent = 'R = ' + num(R, 1);
      var u = arcInt(R, 1), l = arcInt(R, -1);
      ui.r1.textContent = 'upper arc (numerical) = ' + num(u[0], 4) + (u[1] >= 0 ? ' + ' : ' − ') + num(Math.abs(u[1]), 4) + 'i';
      ui.r2.textContent = 'lower arc (numerical) = ' + num(l[0], 4) + (l[1] >= 0 ? ' + ' : ' − ') + num(Math.abs(l[1]), 4) + 'i';
      ui.r3.textContent = 'segment → π/e = ' + num(Math.PI / Math.E, 4) + ';  lower closed loop = πe, so lower arc → πe − π/e';
      var pu = [], pl = [];
      for (var i = 0; i < Rs.length && Rs[i] <= R; i++) { pu.push([ui.ax2.sx(Rs[i]), ui.ax2.sy(up[i][0])]); pl.push([ui.ax2.sx(Rs[i]), ui.ax2.sy(lo[i][0])]); }
      ui.pu.setAttribute('d', pu.length > 1 ? polyD(pu) : ''); ui.pl.setAttribute('d', pl.length > 1 ? polyD(pl) : '');
      ui.caption.textContent = R < 6 ? 'e^{iz} shrinks above the real axis and blows up below it'
        : 'Close upward: the arc vanishes. Downward: it tends to 2π sinh 1';
    }
    return { frames: END, poster: END - 1, build: build, draw: draw, check: { u20: arcInt(20, 1), l20: arcInt(20, -1), target: target } };
  };

  /* =====================================================================
     NOTE 12-20-01  synthetic division and Horner's method
     ===================================================================== */

  scenes['synthetic-horner'] = function () {
    var a = [2, -5, 3, -7], c = 2;
    var b = [a[0]];
    for (var i = 1; i < a.length; i++) b.push(a[i] + c * b[i - 1]);
    var mul = [null]; for (i = 1; i < a.length; i++) mul.push(c * b[i - 1]);
    // steps: 0 bring down; then for each column k: multiply (arrow), add
    var steps = [{ k: 0, kind: 'down' }];
    for (i = 1; i < a.length; i++) { steps.push({ k: i, kind: 'mul' }); steps.push({ k: i, kind: 'add' }); }
    var STEP = 1.6 * FPS, START = FPS, END = START + STEP * steps.length + 4 * FPS;
    var ui = {};
    var TX = BOX.x + 110, COL = 82, RY = [BOX.y + 80, BOX.y + 130, BOX.y + 190];
    function cx(k) { return TX + 40 + k * COL; }
    function build(svg) {
      txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', 'P(x) = 2x³ − 5x² + 3x − 7  divided by  x − 2', halo());
      el('line', { x1: TX, x2: TX, y1: RY[0] - 24, y2: RY[1] + 22, stroke: INK, 'stroke-width': 1.4 }, svg);
      el('line', { x1: TX, x2: cx(3) + 40, y1: RY[1] + 22, y2: RY[1] + 22, stroke: INK, 'stroke-width': 1.4 }, svg);
      txt(svg, TX - 22, RY[1], 16, 'end', 'c = 2', { fill: ACC });
      a.forEach(function (v, k) { txt(svg, cx(k), RY[0], 20, 'middle', num(v, 0)); });
      ['x³', 'x²', 'x', '1'].forEach(function (s, k) { txt(svg, cx(k), RY[0] - 30, 11, 'middle', s, { 'fill-opacity': 0.6 }); });
      ui.mul = mul.map(function (v, k) { return k ? txt(svg, cx(k), RY[1], 18, 'middle', num(v, 0), { fill: ACC }) : null; });
      ui.b = b.map(function (v, k) { return txt(svg, cx(k), RY[2], 22, 'middle', num(v, 0), { fill: k === 3 ? WARM : INK, 'font-weight': 600 }); });
      ui.arr = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.6, 'marker-end': arrowMarker(svg, ACC) }, svg);
      ui.hl = el('rect', { fill: ACC, 'fill-opacity': 0.12, rx: 4 }, svg);
      el('rect', { x: cx(3) - 26, y: RY[2] - 18, width: 52, height: 36, fill: 'none', stroke: WARM, 'stroke-width': 1.2, rx: 4 }, svg);
      txt(svg, cx(3), RY[2] + 32, 11, 'middle', 'remainder', { fill: WARM });
      txt(svg, (cx(0) + cx(2)) / 2, RY[2] + 32, 11, 'middle', 'quotient 2x² − x + 1', {});
      ui.op = txt(svg, BOX.x + 10, BOX.y + 260, 14, 'start', '');
      // Horner column
      txt(svg, BOX.x + 10, BOX.y + 300, 13, 'start', 'Horner:  P(2) = ((2·2 − 5)·2 + 3)·2 − 7');
      ui.hor = [0, 1, 2, 3].map(function (k) { return txt(svg, BOX.x + 30 + k * 108, BOX.y + 336, 16, 'start', ''); });
      ui.horArr = [1, 2, 3].map(function (k) { return txt(svg, BOX.x + 30 + k * 108 - 26, BOX.y + 336, 14, 'middle', '→', { 'fill-opacity': 0.6 }); });
      ui.check = txt(svg, BOX.x + 10, BOX.y + 380, 13, 'start', '');
      ui.check2 = txt(svg, BOX.x + 10, BOX.y + 402, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: -1, x1: 3.2, y0: -20, y1: 10, xticks: [-1, 0, 1, 2, 3], yticks: [-20, -10, 0, 10], xlabel: 'x', ylabel: 'y' });
      ui.ax = ax;
      var P = function (x) { return ((2 * x - 5) * x + 3) * x - 7; }, Q = function (x) { return (x - 2) * ((2 * x - 1) * x + 1); };
      el('line', { x1: ax.sx(-1), x2: ax.sx(3.2), y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.5 }, svg);
      ui.gP = el('path', { d: fnD(P, -1, 3.2, 200, ax.sx, ax.sy, -20, 10), fill: 'none', stroke: INK, 'stroke-width': 2 }, svg);
      ui.gQ = el('path', { d: fnD(Q, -1, 3.2, 200, ax.sx, ax.sy, -20, 10), fill: 'none', stroke: ACC, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, svg);
      ui.gpt = el('circle', { cx: ax.sx(2), cy: ax.sy(P(2)), r: 5, fill: WARM }, svg);
      ui.gl1 = txt(svg, ax.sx(-0.9), ax.sy(7), 11, 'start', 'P(x)', halo());
      ui.gl2 = txt(svg, ax.sx(-0.9), ax.sy(-17), 11, 'start', '(x − 2)(2x² − x + 1) = P(x) + 5', halo({ fill: ACC }));
      ui.gl3 = txt(svg, ax.sx(2) + 8, ax.sy(P(2)) + 12, 11, 'start', '(2, −5)', halo({ fill: WARM }));
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var si = Math.floor((f - START) / STEP), part = ((f - START) % STEP) / STEP;
      if (f < START) si = -1;
      var shownB = -1, shownM = 0;
      steps.forEach(function (s, i) { if (i <= si) { if (s.kind !== 'mul') shownB = Math.max(shownB, s.k); else shownM = Math.max(shownM, s.k); } });
      ui.b.forEach(function (t, k) { show(t, k <= shownB); });
      ui.mul.forEach(function (t, k) { if (t) show(t, k <= shownM); });
      var s = steps[clamp(si, 0, steps.length - 1)], fin = si >= steps.length;
      show(ui.arr, si >= 0 && !fin); show(ui.hl, si >= 0 && !fin);
      if (si >= 0 && !fin) {
        var k = s.k;
        if (s.kind === 'down') { ui.arr.setAttribute('d', 'M' + cx(0) + ' ' + (RY[0] + 14) + 'L' + cx(0) + ' ' + (RY[2] - 16)); setRect(ui.hl, cx(0) - 26, RY[0] - 18, 52, RY[2] - RY[0] + 36); ui.op.textContent = 'bring down the leading coefficient 2'; }
        if (s.kind === 'mul') { ui.arr.setAttribute('d', 'M' + (cx(k - 1) + 14) + ' ' + (RY[2] - 14) + 'Q' + (cx(k - 1) + COL / 2) + ' ' + (RY[1] + 30) + ' ' + (cx(k) - 12) + ' ' + (RY[1] + 10)); setRect(ui.hl, cx(k - 1) - 26, RY[1] - 18, COL + 52, RY[2] - RY[1] + 36); ui.op.textContent = 'multiply:  ' + num(b[k - 1], 0) + ' × 2 = ' + num(mul[k], 0); }
        if (s.kind === 'add') { ui.arr.setAttribute('d', 'M' + cx(k) + ' ' + (RY[1] + 14) + 'L' + cx(k) + ' ' + (RY[2] - 16)); setRect(ui.hl, cx(k) - 26, RY[0] - 18, 52, RY[2] - RY[0] + 36); ui.op.textContent = 'add:  ' + num(a[k], 0) + ' + ' + num(mul[k], 0) + ' = ' + num(b[k], 0); }
      } else if (fin) ui.op.textContent = 'P(x) = (x − 2)(2x² − x + 1) − 5';
      else ui.op.textContent = '';
      var hor = ['2', '2·2 − 5 = −1', '−1·2 + 3 = 1', '1·2 − 7 = −5'];
      ui.hor.forEach(function (t, k) { t.textContent = k <= shownB ? (k ? hor[k].split(' = ')[1] : '2') : ''; t.style.fill = k === 3 ? WARM : ''; t.style.fontWeight = k === shownB ? 700 : 400; });
      ui.horArr.forEach(function (t, k) { show(t, k + 1 <= shownB); });
      ui.check.textContent = shownB >= 1 ? 'Horner step b_k = a_k + c·b_(k−1):  ' + hor.slice(1, shownB + 1).join(',  ') : '';
      ui.check2.textContent = fin ? 'last entry −5 = remainder = P(2)   (remainder theorem)' : '';
      [ui.gQ, ui.gpt, ui.gl2, ui.gl3].forEach(function (n) { n.style.opacity = fin ? 1 : 0.15; });
      ui.caption.textContent = fin ? 'Same numbers, two readings: quotient coefficients and Horner partial values'
        : 'Bring down, multiply by c, add: one column per degree';
    }
    return { frames: END, poster: END - 1, build: build, draw: draw, check: { b: b } };
  };

  /* =====================================================================
     NOTE 11-10-02  L'Hopital: Cauchy mean value theorem and a counterexample
     ===================================================================== */

  scenes['secant-tangent'] = function () {
    var T0 = 1, T1 = 0.02, RUN0 = FPS, RUN1 = 14 * FPS, END = 17 * FPS;
    var ui = {};
    function tAt(f) { return logLerp(T0, T1, smooth(seg(f, RUN0, RUN1))); }
    function view(t) { var s = Math.max(t * t, 1e-6); return { x0: -0.2 * s, x1: 1.45 * s, y0: -0.35 * s * t, y1: 1.3 * s * t }; }
    function build(svg) {
      ui.p = new Plane(svg, svg, BOX, view(1), {});
      var p = ui.p;
      ui.curve = p.path({ stroke: INK, 'stroke-width': 2.2 });
      ui.sec = el('line', { stroke: ACC, 'stroke-width': 1.8 }, p.layer);
      ui.tan = el('line', { stroke: WARM, 'stroke-width': 1.8, 'stroke-dasharray': '7 4' }, p.layer);
      ui.ptan = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 3', 'stroke-opacity': 0.6 }, p.layer);
      ui.O = p.dot(4, INK); ui.P = p.dot(5, ACC); ui.C = p.dot(5, WARM);
      ui.lP = txt(p.layer, 0, 0, 12, 'start', '', halo({ fill: ACC }));
      ui.lC = txt(p.layer, 0, 0, 12, 'start', '', halo({ fill: WARM }));
      txt(svg, BOX.x + 10, BOX.y + 18, 13, 'start', 'curve (g, f) = (x², x³),  f(0) = g(0) = 0', halo());
      ui.zoom = txt(svg, BOX.x + BOX.w - 10, BOX.y + BOX.h - 14, 11, 'end', '', halo());
      ui.r1 = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: 0.02, x1: 1, y0: 0, y1: 1.6, xlog: true, xticks: [{ v: 0.02, l: '0.02' }, { v: 0.1, l: '0.1' }, { v: 0.5, l: '0.5' }, { v: 1, l: '1' }], yticks: [0, 0.5, 1, 1.5], xlabel: 'x', ylabel: 'slope' });
      ui.ax = ax;
      el('path', { d: fnD(function (x) { return x; }, 0.02, 1, 200, ax.sx, ax.sy), fill: 'none', stroke: ACC, 'stroke-width': 2 }, svg);
      el('path', { d: fnD(function (x) { return 1.5 * x; }, 0.02, 1, 200, ax.sx, ax.sy), fill: 'none', stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '2 3' }, svg);
      txt(svg, ax.sx(0.95), ax.sy(0.8), 11, 'end', 'f/g = x = f′(c)/g′(c)', halo({ fill: ACC }));
      txt(svg, ax.sx(0.6), ax.sy(1.25), 11, 'end', 'f′(x)/g′(x) = 3x/2', halo({ 'fill-opacity': 0.7 }));
      ui.m1 = el('circle', { r: 4, fill: ACC }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var t = tAt(f), p = ui.p, v = view(t);
      p.set(v);
      var pts = [];
      for (var i = 0; i <= 200; i++) { var s = -0.1 * t + 1.25 * t * i / 200; pts.push([p.sx(s * s), p.sy(s * s * s)]); }
      ui.curve.setAttribute('d', polyD(pts));
      var gx = t * t, fx = t * t * t, c = 2 * t / 3, gc = c * c, fc = c * c * c, m = t;
      var L = v.x1 - v.x0;
      setLine(ui.sec, p.sx(-L), p.sy(-L * m), p.sx(2 * L), p.sy(2 * L * m));
      setLine(ui.tan, p.sx(gc - L), p.sy(fc - L * m), p.sx(gc + L), p.sy(fc + L * m));
      var mt = 1.5 * t;
      setLine(ui.ptan, p.sx(gx - L), p.sy(fx - L * mt), p.sx(gx + L), p.sy(fx + L * mt));
      setPos(ui.O, p.sx(0), p.sy(0)); setPos(ui.P, p.sx(gx), p.sy(fx)); setPos(ui.C, p.sx(gc), p.sy(fc));
      setXY(ui.lP, p.sx(gx) + 9, p.sy(fx) + 14); ui.lP.textContent = 'x = ' + num(t, 3);
      setXY(ui.lC, p.sx(gc) + 9, p.sy(fc) - 12); ui.lC.textContent = 'c = 2x/3 = ' + num(c, 3);
      ui.zoom.textContent = 'view width ' + (L < 0.01 ? L.toExponential(1) : num(L, 3)) + ' (zooms with x²)';
      ui.r1.textContent = 'secant slope f/g = ' + num(fx / gx, 4) + '    tangent at c: 3c/2 = ' + num(1.5 * c, 4);
      setPos(ui.m1, ui.ax.sx(t), ui.ax.sy(t));
      ui.caption.textContent = 'Secant from the origin is parallel to the tangent at c; c is squeezed to 0 with x';
    }
    return { frames: END, poster: Math.round(RUN0 + 0.3 * (RUN1 - RUN0)), build: build, draw: draw };
  };

  scenes['gprime-zero'] = function () {
    var X1 = 40, RUN0 = FPS, RUN1 = 15 * FPS, END = 17.5 * FPS;
    var ui = {};
    var fg = function (x) { return Math.exp(-Math.sin(x)); };
    var fpgp = function (x) { var f = x + Math.sin(x) * Math.cos(x); return 2 * Math.cos(x) / (Math.exp(Math.sin(x)) * (f + 2 * Math.cos(x))); };
    var A = { x: BOX.x, y: BOX.y + 40, w: BOX.w, h: 220 };
    function xAt(f) { return lerp(0.6, X1, seg(f, RUN0, RUN1)); }
    function build(svg) {
      txt(svg, BOX.x + 10, BOX.y + 12, 13, 'start', 'f = x + sin x cos x,   g = e^{sin x} f,   x → ∞');
      var a1 = axes(svg, A, { x0: 0, x1: X1, y0: 0, y1: 3, xticks: [0, 10, 20, 30, 40], yticks: [{ v: 1 / Math.E, l: '1/e' }, { v: 1, l: '1' }, { v: Math.E, l: 'e' }], ylabel: 'f/g' });
      ui.a1 = a1;
      var Q = { x: PLOT.x, y: PLOT.y - 150, w: PLOT.w, h: 250 };
      var a2 = axes(svg, Q, { x0: 0, x1: X1, y0: -0.6, y1: 0.6, xticks: [0, 10, 20, 30, 40], yticks: [-0.5, 0, 0.5], xlabel: 'x', ylabel: 'f′/g′' });
      ui.a2 = a2;
      var zeros = '';
      for (var k = 0; Math.PI / 2 + k * Math.PI < X1; k++) {
        var z = Math.PI / 2 + k * Math.PI;
        zeros += 'M' + a1.sx(z).toFixed(1) + ' ' + A.y + 'V' + (A.y + A.h) + 'M' + a2.sx(z).toFixed(1) + ' ' + Q.y + 'V' + (Q.y + Q.h);
      }
      el('path', { d: zeros, stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.3 }, svg);
      [1 / Math.E, Math.E].forEach(function (y) { el('line', { x1: A.x, x2: A.x + A.w, y1: a1.sy(y), y2: a1.sy(y), stroke: WARM, 'stroke-width': 0.8, 'stroke-dasharray': '4 4' }, svg); });
      el('line', { x1: Q.x, x2: Q.x + Q.w, y1: a2.sy(0), y2: a2.sy(0), stroke: INK, 'stroke-width': 0.7 }, svg);
      el('path', { d: fnD(function (x) { return 2 * Math.E / x; }, 4, X1, 200, a2.sx, a2.sy, -0.6, 0.6), fill: 'none', stroke: ACC, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      el('path', { d: fnD(function (x) { return -2 * Math.E / x; }, 4, X1, 200, a2.sx, a2.sy, -0.6, 0.6), fill: 'none', stroke: ACC, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      txt(svg, a2.sx(39), a2.sy(0.5), 11, 'end', 'envelope ±2e/x', halo({ fill: ACC }));
      txt(svg, a1.sx(39), A.y + 14, 11, 'end', 'grey lines: g′ = 0 at x = π/2 + kπ', halo({ 'fill-opacity': 0.7 }));
      ui.c1 = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2 }, svg);
      ui.c2 = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2 }, svg);
      ui.d1 = el('circle', { r: 4.5, fill: WARM }, svg); ui.d2 = el('circle', { r: 4.5, fill: ACC }, svg);
      ui.r1 = txt(svg, BOX.x, A.y + A.h + 30, 13, 'start', '');
      ui.r2 = txt(svg, BOX.x, A.y + A.h + 52, 13, 'start', '');
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }
    function draw(f) {
      var x = xAt(f), a1 = ui.a1, a2 = ui.a2;
      ui.c1.setAttribute('d', fnD(fg, 0.6, x, Math.ceil(x * 12), a1.sx, a1.sy));
      ui.c2.setAttribute('d', fnD(fpgp, 0.6, x, Math.ceil(x * 20), a2.sx, a2.sy, -0.6, 0.6));
      setPos(ui.d1, a1.sx(x), a1.sy(fg(x))); setPos(ui.d2, a2.sx(x), a2.sy(clamp(fpgp(x), -0.6, 0.6)));
      ui.r1.textContent = 'x = ' + num(x, 2) + '    f/g = e^{−sin x} = ' + num(fg(x), 4);
      ui.r2.textContent = 'f′/g′ = 2cos x / (e^{sin x}(f + 2cos x)) = ' + num(fpgp(x), 4) + '    (cos x cancelled)';
      ui.caption.textContent = x < 12 ? 'f′/g′ shrinks toward 0 ...' : '... while f/g keeps swinging between 1/e and e: the rule fails because g′ has zeros';
    }
    return { frames: END, poster: END - 1, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
