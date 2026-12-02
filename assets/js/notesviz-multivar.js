/*
 * NotesViz multivariable calculus scenes (NOTE 11-60-01 partial derivatives, NOTE 11-60-02 nabla).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util) and mounts the
 * players again once registered. Every number on screen is computed here from the formulas
 * in the notes: slopes, fluxes and circulations are evaluated, not typed in.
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

  /* ---------- helpers ---------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function setLine(n, a, b) { n.setAttribute('x1', a[0].toFixed(1)); n.setAttribute('y1', a[1].toFixed(1)); n.setAttribute('x2', b[0].toFixed(1)); n.setAttribute('y2', b[1].toFixed(1)); }
  function setPos(n, p) { n.setAttribute('cx', p[0].toFixed(1)); n.setAttribute('cy', p[1].toFixed(1)); }
  function setXY(n, x, y) { n.setAttribute('x', x.toFixed(1)); n.setAttribute('y', y.toFixed(1)); }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function sgn(v, d) { return (v >= 0 ? '+' : '') + num(v, d); }
  function line(parent, attrs) { return el('line', Object.assign({ stroke: INK, 'stroke-width': 1.1 }, attrs || {}), parent); }
  function dot(parent, r, fill) { return el('circle', { r: r || 4.5, fill: fill || INK }, parent); }
  function path(parent, attrs) { return el('path', Object.assign({ fill: 'none', stroke: INK, 'stroke-width': 1.1 }, attrs || {}), parent); }
  function keys(K, s) { // piecewise smooth interpolation through [seconds, value] pairs
    if (s <= K[0][0]) return K[0][1];
    for (var i = 1; i < K.length; i++) if (s <= K[i][0]) return lerp(K[i - 1][1], K[i][1], smooth((s - K[i - 1][0]) / (K[i][0] - K[i - 1][0])));
    return K[K.length - 1][1];
  }
  // Simpson's rule for the line integrals on the box sides
  function simpson(g, a, b, n) {
    var h = (b - a) / n, s = g(a) + g(b);
    for (var i = 1; i < n; i++) s += g(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  }

  // Equal-scale map: origin at (cx, cy) in screen px, s px per unit
  function Map(cx, cy, s) { this.cx = cx; this.cy = cy; this.s = s; }
  Map.prototype.x = function (x) { return this.cx + this.s * x; };
  Map.prototype.y = function (y) { return this.cy - this.s * y; };
  Map.prototype.p = function (x, y) { return [this.x(x), this.y(y)]; };

  /* ---------- the surface used in both notes ---------- */

  function f0(x, y) { return 3 - x * x - y * y / 2; }
  function fx0(x) { return -2 * x; }
  function fy0(x, y) { return -y; }
  var L0 = 1.5;

  // Axonometric view: x toward the lower left, y to the right, z up
  function Proj(cx, cy, s) {
    var az = 25 * DEG, elv = 28 * DEG, zs = 0.75;
    var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(elv), se = Math.sin(elv);
    return {
      pt: function (x, y, z) { var d = x * ca + y * sa; return [cx + s * (-x * sa + y * ca), cy + s * (d * se - z * zs * ce)]; },
      depth: function (x, y) { return x * ca + y * sa; }
    };
  }

  // Axes, then the surface as quads painted far to near so nearer quads cover farther ones
  function surface(svg, pr) {
    var g = el('g', null, svg), mk = arrowMarker(svg, INK), o = pr.pt(0, 0, 0);
    [[2.15, 0, 0, 'x'], [0, 2.15, 0, 'y']].forEach(function (a) {
      var e = pr.pt(a[0], a[1], a[2]);
      line(g, { x1: o[0], y1: o[1], x2: e[0], y2: e[1], 'marker-end': mk, 'stroke-opacity': 0.8 });
      txt(g, e[0] + (a[3] === 'x' ? -12 : 12), e[1] + 4, 13, 'middle', a[3]);
    });
    var n = 12, h = 2 * L0 / n, quads = [];
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      var x = -L0 + i * h, y = -L0 + j * h;
      quads.push({ d: pr.depth(x + h / 2, y + h / 2), c: [[x, y], [x + h, y], [x + h, y + h], [x, y + h]] });
    }
    quads.sort(function (a, b) { return a.d - b.d; });
    quads.forEach(function (q) {
      el('path', { d: polyD(q.c.map(function (c) { return pr.pt(c[0], c[1], f0(c[0], c[1])); })) + 'Z',
        fill: PAPER, 'fill-opacity': 0.86, stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.42 }, g);
    });
    var z0 = pr.pt(0, 0, 3), z1 = pr.pt(0, 0, 3.75);
    line(g, { x1: z0[0], y1: z0[1], x2: z1[0], y2: z1[1], 'marker-end': mk, 'stroke-opacity': 0.8 });
    txt(g, z1[0] + 12, z1[1], 13, 'middle', 'z');
    return g;
  }

  /* =====================================================================
     Partial derivative: slope of the curve cut by a plane y = const or x = const
     ===================================================================== */

  scenes['partial-slice'] = function () {
    var HEIGHT = 770, HALF = 9 * FPS, END = 2 * HALF;
    var pr = Proj(300, 320, 105);
    var PLOT = { x: 84, y: 508, w: 432, h: 150 };
    var K = [[0.6, -1.25], [5, 1.25], [7, 1], [9, 1]];
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      surface(svg, pr);
      ui.plane = path(svg, { 'stroke-width': 1, 'fill-opacity': 0.1 });
      ui.curve = path(svg, { 'stroke-width': 3, 'stroke-linecap': 'round' });
      ui.tan = line(svg, { 'stroke-width': 2 });
      ui.p = dot(svg, 5);
      ui.title = txt(svg, 72, 34, 14, 'start', '');
      ui.ax = ['x', 'y'].map(function (v) {
        var a = axes(svg, PLOT, { x0: -1.5, x1: 1.5, y0: 0, y1: 3, xticks: [-1.5, -1, -0.5, 0, 0.5, 1, 1.5], yticks: [0, 1, 2, 3],
          xlabel: v === 'x' ? 'x   (y held at 1)' : 'y   (x held at 1)', ylabel: 'z' });
        return a;
      });
      ui.c2 = path(svg, { 'stroke-width': 2.4 });
      ui.t2 = path(svg, { 'stroke-width': 1.6, 'clip-path': clipFor(svg, PLOT) });
      ui.p2 = dot(svg, 4.5);
      ui.readout = txt(svg, 72, HEIGHT - 52, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var inX = f < HALF, s = (inX ? f : f - HALF) / FPS, v = keys(K, s), col = inX ? ACC : WARM;
      var P = inX ? function (t, z) { return pr.pt(t, 1, z); } : function (t, z) { return pr.pt(1, t, z); };
      var g = inX ? function (t) { return f0(t, 1); } : function (t) { return f0(1, t); };
      var slope = inX ? fx0(v, 1) : fy0(1, v);
      ui.plane.setAttribute('d', polyD([P(-L0, -0.6), P(L0, -0.6), P(L0, 3.3), P(-L0, 3.3)]) + 'Z');
      ui.plane.style.fill = col; ui.plane.style.stroke = col;
      var pts = [];
      for (var i = 0; i <= 60; i++) { var t = -L0 + 2 * L0 * i / 60; pts.push(P(t, g(t))); }
      ui.curve.setAttribute('d', polyD(pts)); ui.curve.style.stroke = col;
      var w = 0.55 / Math.sqrt(1 + slope * slope * 0.3);
      setLine(ui.tan, P(v - w, g(v) - slope * w), P(v + w, g(v) + slope * w));
      setPos(ui.p, P(v, g(v)));
      show(ui.ax[0].g, inX); show(ui.ax[1].g, !inX);
      var a = ui.ax[0];
      ui.c2.setAttribute('d', fnD(g, -1.5, 1.5, 90, a.sx, a.sy, 0, 3)); ui.c2.style.stroke = col;
      ui.t2.setAttribute('d', 'M' + a.sx(v - 0.6).toFixed(1) + ' ' + a.sy(g(v) - 0.6 * slope).toFixed(1) + 'L' + a.sx(v + 0.6).toFixed(1) + ' ' + a.sy(g(v) + 0.6 * slope).toFixed(1));
      setPos(ui.p2, [a.sx(v), a.sy(g(v))]);
      ui.title.textContent = 'z = f(x, y) = 3 − x² − y²/2      cut by the plane ' + (inX ? 'y = 1' : 'x = 1');
      ui.readout.textContent = inX
        ? 'f(x, 1) = 2.5 − x²      x = ' + num(v, 2) + '      slope ∂f/∂x = −2x = ' + num(slope, 2)
        : 'f(1, y) = 2 − y²/2      y = ' + num(v, 2) + '      slope ∂f/∂y = −y = ' + num(slope, 2);
      ui.caption.textContent = inX ? 'Hold y fixed: the surface becomes a curve in x, and ∂f/∂x is its slope'
        : 'Hold x fixed instead: a different curve through the same point, with slope ∂f/∂y';
    }
    return { frames: END, poster: Math.round(7.5 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Tangent plane and the error of the linear approximation
     ===================================================================== */

  scenes['tangent-plane'] = function () {
    var HEIGHT = 770, END = 16 * FPS, T0 = 6 * FPS, T1 = 15 * FPS, RMAX = 0.6;
    var pr = Proj(300, 320, 105);
    var PLOT = { x: 84, y: 508, w: 432, h: 150 };
    var A = [1, 1], FA = f0(1, 1), GX = fx0(1, 1), GY = fy0(1, 1);
    function lin(x, y) { return FA + GX * (x - A[0]) + GY * (y - A[1]); }
    function probe(f) {
      var u = seg(f, T0, T1), r = RMAX * smooth(u), ph = 2 * TAU * u + 0.4;
      return { r: r, x: A[0] + r * Math.cos(ph), y: A[1] + r * Math.sin(ph) };
    }
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      surface(svg, pr);
      var c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (k) { var x = 1 + 0.6 * k[0], y = 1 + 0.6 * k[1]; return pr.pt(x, y, lin(x, y)); });
      ui.plane = path(svg, { d: polyD(c) + 'Z', fill: ACC, 'fill-opacity': 0.16, stroke: ACC, 'stroke-width': 1 });
      ui.tx = line(svg, { stroke: ACC, 'stroke-width': 2.4 }); setLine(ui.tx, pr.pt(0.3, 1, lin(0.3, 1)), pr.pt(1.7, 1, lin(1.7, 1)));
      ui.ty = line(svg, { stroke: WARM, 'stroke-width': 2.4 }); setLine(ui.ty, pr.pt(1, 0.3, lin(1, 0.3)), pr.pt(1, 1.7, lin(1, 1.7)));
      ui.gap = line(svg, { stroke: WARM, 'stroke-width': 2.2 });
      ui.qs = dot(svg, 4); ui.ql = dot(svg, 4, ACC);
      setPos(dot(svg, 5), pr.pt(1, 1, FA));
      var pa = pr.pt(1, 1, FA);
      txt(svg, pa[0] + 10, pa[1] - 12, 12, 'start', 'P (1, 1, 1.5)', halo());
      ui.title = txt(svg, 72, 34, 14, 'start', 'z = 3 − x² − y²/2      tangent plane at P:  z = 1.5 − 2(x − 1) − (y − 1)');
      var a = axes(svg, PLOT, { x0: 0, x1: RMAX, y0: 0, y1: 0.4, xticks: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6], yticks: [0, 0.1, 0.2, 0.3, 0.4],
        xlabel: 'distance from P in the xy-plane, r', ylabel: 'plane − surface' });
      ui.a = a;
      [[1, 'r²'], [0.5, 'r²/2']].forEach(function (k) {
        path(svg, { d: fnD(function (r) { return k[0] * r * r; }, 0, RMAX, 60, a.sx, a.sy, 0, 0.4), 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 });
        txt(svg, a.sx(0.5) - 6, a.sy(k[0] * 0.25) - 9, 11, 'end', k[1], halo());
      });
      ui.trace = path(svg, { stroke: WARM, 'stroke-width': 2 });
      ui.pd = dot(svg, 4, WARM);
      ui.readout = txt(svg, 72, HEIGHT - 52, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var s = f / FPS, q = probe(f), fs = f0(q.x, q.y), fl = lin(q.x, q.y), on = f >= T0;
      ui.tx.style.opacity = seg(s, 1, 2.2); ui.ty.style.opacity = seg(s, 2.6, 3.8); ui.plane.style.opacity = seg(s, 4.2, 5.4);
      [ui.gap, ui.qs, ui.ql, ui.pd].forEach(function (n) { show(n, on); });
      var ps = pr.pt(q.x, q.y, fs), pl = pr.pt(q.x, q.y, fl);
      setLine(ui.gap, ps, pl); setPos(ui.qs, ps); setPos(ui.ql, pl);
      var pts = [];
      for (var k = T0; k <= f; k++) { var w = probe(k); pts.push([ui.a.sx(w.r), ui.a.sy(lin(w.x, w.y) - f0(w.x, w.y))]); }
      ui.trace.setAttribute('d', pts.length > 1 ? polyD(pts) : '');
      setPos(ui.pd, [ui.a.sx(q.r), ui.a.sy(fl - fs)]);
      ui.readout.textContent = on
        ? '(x, y) = (' + num(q.x, 3) + ', ' + num(q.y, 3) + ')      f = ' + num(fs, 4) + '      plane = ' + num(fl, 4) + '      gap = ' + num(fl - fs, 4)
        : '∂f/∂x = −2 and ∂f/∂y = −1 at P';
      ui.caption.textContent = s < 2.6 ? 'Tangent line of the cut y = 1: slope ∂f/∂x = −2'
        : s < 4.2 ? 'Tangent line of the cut x = 1: slope ∂f/∂y = −1'
        : !on ? 'The two tangent lines span the tangent plane'
        : 'The gap between plane and surface shrinks like r², faster than the distance r';
    }
    return { frames: END, poster: Math.round(11 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Total differential: df = f_x dx + f_y dy against the actual change
     ===================================================================== */

  scenes['total-differential'] = function () {
    var HEIGHT = 720, END = 15 * FPS, H0 = 0.8, H1 = 0.05, DIR = [0.8, -0.6];
    var BOX = { x: 90, y: 40, w: 420, h: 420 };
    var ROW = [{ l: '(∂f/∂x) dx', c: ACC }, { l: '(∂f/∂y) dy', c: WARM }, { l: 'df = sum of the two', c: INK }, { l: 'Δf, actual change', c: INK }];
    var BX = 300, BS = 58, BY = 506;
    var ui = {};
    function hAt(f) { var u = smooth(seg(f, 3 * FPS, 12.5 * FPS)); return H0 * Math.pow(H1 / H0, u); }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = el('g', { 'clip-path': clipFor(svg, BOX) }, svg);
      ui.cont = path(g, { 'stroke-width': 0.9, 'stroke-opacity': 0.55 });
      ui.diag = line(g, { 'stroke-dasharray': '5 4', 'stroke-width': 1.3 });
      ui.lx = line(g, { stroke: ACC, 'stroke-width': 3, 'marker-end': arrowMarker(svg, ACC) });
      ui.ly = line(g, { stroke: WARM, 'stroke-width': 3, 'marker-end': arrowMarker(svg, WARM) });
      ui.p0 = dot(g, 5); ui.p1 = dot(g, 5);
      ui.l0 = txt(g, 0, 0, 12, 'end', 'P (1, 1)', halo());
      ui.dxl = txt(g, 0, 0, 12, 'middle', 'dx', halo({ fill: ACC }));
      ui.dyl = txt(g, 0, 0, 12, 'start', 'dy', halo({ fill: WARM }));
      el('rect', { x: BOX.x, y: BOX.y, width: BOX.w, height: BOX.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.zoom = txt(svg, BOX.x + BOX.w - 8, BOX.y + 16, 12, 'end', '', halo());
      txt(svg, 72, BY - 22, 12, 'start', 'each change divided by the step length h');
      line(svg, { x1: BX, y1: BY - 8, x2: BX, y2: BY + 4 * 24 - 4, 'stroke-opacity': 0.6 });
      ui.bars = ROW.map(function (r, i) {
        var y = BY + i * 24;
        txt(svg, 72, y + 7, 12, 'start', r.l, { fill: r.c });
        var b = el('rect', { y: y, height: 14, fill: i === 3 ? 'none' : r.c, stroke: r.c, 'stroke-width': 1.2, 'fill-opacity': 0.8 }, svg);
        return { b: b, v: txt(svg, 528, y + 7, 12, 'end', '', { 'font-family': 'var(--font-mono, monospace)' }) };
      });
      ui.readout = txt(svg, 72, HEIGHT - 82, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
      ui.caption2 = txt(svg, W / 2, HEIGHT - 46, 13, 'middle', '');
    }
    function draw(f) {
      var h = hAt(f), dx = DIR[0] * h, dy = DIR[1] * h;
      var m = new Map(300 - 210 * H0 / h, 250 + 210 * H0 / h, 210 * H0 / h);
      var half = h / H0, k2 = Math.round(Math.log(H0 / h) / Math.LN2), dc = 0.25 / Math.pow(2, k2);
      var lo = f0(1 + half, 1 + half), hi = f0(1 - half, 1 - half), d = '';
      for (var c = Math.ceil(lo / dc) * dc; c <= hi + 1e-9; c += dc) {
        var k = 3 - c; if (k <= 0) continue;
        var a = Math.sqrt(k), b = Math.sqrt(2 * k), pts = [];
        // only the part of the ellipse near the window: angles where x is within the window
        var t0 = Math.acos(clamp((1 + half * 1.2) / a, -1, 1)), t1 = Math.acos(clamp((1 - half * 1.2) / a, -1, 1));
        for (var i = 0; i <= 40; i++) { var t = t0 + (t1 - t0) * i / 40; pts.push(m.p(a * Math.cos(t), b * Math.sin(t))); }
        d += polyD(pts);
      }
      ui.cont.setAttribute('d', d);
      var p0 = m.p(1, 1), pm = m.p(1 + dx, 1), p1 = m.p(1 + dx, 1 + dy);
      setLine(ui.lx, p0, pm); setLine(ui.ly, pm, p1); setLine(ui.diag, p0, p1); setPos(ui.p0, p0); setPos(ui.p1, p1);
      setXY(ui.l0, p0[0] - 10, p0[1] - 12); setXY(ui.dxl, (p0[0] + pm[0]) / 2, p0[1] - 14); setXY(ui.dyl, pm[0] + 10, (pm[1] + p1[1]) / 2);
      var px = fx0(1, 1) * dx, py = fy0(1, 1) * dy, df = px + py, Df = f0(1 + dx, 1 + dy) - f0(1, 1);
      [px, py, df, Df].forEach(function (v, i) {
        var w = v / h * BS, b = ui.bars[i];
        b.b.setAttribute('x', Math.min(BX, BX + w).toFixed(1)); b.b.setAttribute('width', Math.abs(w).toFixed(1));
        b.v.textContent = num(v, 4) + '   / h = ' + num(v / h, 3);
      });
      ui.zoom.textContent = 'view ×' + num(H0 / h, 1) + '      contours every Δf = ' + dc;
      ui.readout.textContent = 'h = ' + num(h, 3) + '      (dx, dy) = (' + num(dx, 3) + ', ' + num(dy, 3) + ')      Δf − df = ' + num(Df - df, 4);
      ui.caption2.textContent = h > 0.6 ? 'Step from P in two legs: first along x, then along y'
        : h > H1 * 1.05 ? 'Shrink the step and zoom in: the contours straighten and space out evenly' : 'Close to P the function is its tangent plane';
      ui.caption.textContent = 'Δf / h = ' + num(Df / h, 3) + '   approaches   df / h = ' + num(df / h, 3);
    }
    return { frames: END, poster: Math.round(7 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Gradient: normal to the contours; directional derivative = grad . u
     ===================================================================== */

  scenes['gradient-compass'] = function () {
    var HEIGHT = 772, TA = 8 * FPS, TB = 9 * FPS, TC = 17.5 * FPS, END = 18.5 * FPS;
    var m = new Map(300, 250, 125), BOX = { x: 87.5, y: 37.5, w: 425, h: 425 };
    var PLOT = { x: 84, y: 520, w: 432, h: 130 };
    var R = Math.SQRT2, GS = 0.3, G = [fx0(1, 1), fy0(1, 1)], GM = Math.hypot(G[0], G[1]);
    var PG = ((Math.atan2(G[1], G[0]) / DEG) + 360) % 360;
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = el('g', { 'clip-path': clipFor(svg, BOX) }, svg), d = '';
      for (var c = -1.5; c <= 2.76; c += 0.25) {
        var k = 3 - c, a = Math.sqrt(k), b = Math.sqrt(2 * k), pts = [];
        for (var i = 0; i <= 120; i++) { var t = TAU * i / 120; pts.push(m.p(a * Math.cos(t), b * Math.sin(t))); }
        d += polyD(pts) + 'Z';
      }
      path(g, { d: d, 'stroke-width': 0.9, 'stroke-opacity': 0.5 });
      [[2.5, 'f = 2.5'], [1.5, '1.5'], [0.5, '0.5']].forEach(function (k) {
        txt(g, m.x(0), m.y(-Math.sqrt(2 * (3 - k[0]))) , 11, 'middle', k[1], halo({ 'fill-opacity': 0.85 }));
      });
      setPos(dot(g, 3), m.p(0, 0)); txt(g, m.x(0) + 8, m.y(0) - 10, 11, 'start', 'max f = 3', halo());
      ui.tang = line(g, { 'stroke-dasharray': '5 4', 'stroke-width': 1.4 });
      ui.sq = path(g, { 'stroke-width': 1 });
      ui.grad = line(g, { stroke: ACC, 'stroke-width': 3, 'marker-end': arrowMarker(svg, ACC) });
      ui.u = line(g, { stroke: WARM, 'stroke-width': 3, 'marker-end': arrowMarker(svg, WARM) });
      ui.p = dot(g, 5);
      ui.gl = txt(g, 0, 0, 13, 'middle', '∇f', halo({ fill: ACC }));
      ui.ul = txt(g, 0, 0, 13, 'middle', 'u', halo({ fill: WARM }));
      el('rect', { x: BOX.x, y: BOX.y, width: BOX.w, height: BOX.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      txt(svg, BOX.x + 8, BOX.y + 16, 12, 'start', 'contours of f = 3 − x² − y²/2, every 0.25', halo());
      var a2 = axes(svg, PLOT, { x0: 0, x1: 360, y0: -2.6, y1: 2.6, xticks: [0, 90, 180, 270, 360], yticks: [-2, 0, 2],
        xlabel: 'direction of u, φ (degrees from the x-axis)', ylabel: 'D_u f at (1, 1)' });
      ui.a = a2;
      line(svg, { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: a2.sy(0), y2: a2.sy(0), 'stroke-opacity': 0.35, 'stroke-width': 0.8 });
      ui.curve = path(svg, { stroke: WARM, 'stroke-width': 2.2 });
      ui.pd = dot(svg, 4.5, WARM);
      ui.readout = txt(svg, 72, HEIGHT - 50, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var second = f >= TB;
      var th = PI / 4 + TAU * smooth(seg(f, 0.5 * FPS, TA));
      var x = R * Math.cos(th), y = R * Math.sin(th);
      if (second) { x = 1; y = 1; }
      var gx = fx0(x, y), gy = fy0(x, y), gm = Math.hypot(gx, gy), p = m.p(x, y);
      setPos(ui.p, p);
      setLine(ui.grad, p, m.p(x + GS * gx, y + GS * gy));
      setXY(ui.gl, m.x(x + GS * gx * 1.18), m.y(y + GS * gy * 1.18));
      var tx = -gy / gm, ty = gx / gm, nx = gx / gm, ny = gy / gm, q = 0.09;
      setLine(ui.tang, m.p(x - 0.45 * tx, y - 0.45 * ty), m.p(x + 0.45 * tx, y + 0.45 * ty));
      ui.sq.setAttribute('d', polyD([m.p(x + q * tx, y + q * ty), m.p(x + q * tx + q * nx, y + q * ty + q * ny), m.p(x + q * nx, y + q * ny)]));
      var ph = 360 * seg(f, TB, TC), ux = Math.cos(ph * DEG), uy = Math.sin(ph * DEG), D = G[0] * ux + G[1] * uy;
      [ui.u, ui.ul, ui.curve, ui.pd].forEach(function (n) { show(n, second); });
      setLine(ui.u, p, m.p(x + 0.6 * ux, y + 0.6 * uy)); setXY(ui.ul, m.x(x + 0.74 * ux), m.y(y + 0.74 * uy));
      ui.curve.setAttribute('d', second && ph > 0 ? fnD(function (t) { return G[0] * Math.cos(t * DEG) + G[1] * Math.sin(t * DEG); }, 0, ph, Math.max(2, Math.round(ph / 3)), ui.a.sx, ui.a.sy) : '');
      setPos(ui.pd, [ui.a.sx(ph), ui.a.sy(D)]);
      var dA = Math.abs(((ph - PG + 540) % 360) - 180);
      if (!second) {
        ui.readout.textContent = 'P = (' + num(x, 2) + ', ' + num(y, 2) + ')      ∇f = (−2x, −y) = (' + num(gx, 2) + ', ' + num(gy, 2) + ')      |∇f| = ' + num(gm, 3);
        ui.caption.textContent = '∇f is perpendicular to the contour through P and longer where contours crowd';
      } else {
        ui.readout.textContent = 'φ = ' + num(ph, 0) + '°      D_u f = ∇f · u = ' + num(D, 3) + '      |∇f| = ' + num(GM, 3);
        ui.caption.textContent = dA < 10 ? 'u along ∇f: steepest ascent, D_u f = |∇f| = ' + num(GM, 3)
          : dA > 170 ? 'u opposite to ∇f: steepest descent, D_u f = −|∇f|'
          : Math.abs(dA - 90) < 8 ? 'u along the contour: f does not change, D_u f = 0'
          : 'D_u f = |∇f| cos(angle between u and ∇f)';
      }
    }
    return { frames: END, poster: Math.round(TB + 0.57 * (TC - TB)), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Divergence (flux out of a small box) and curl (circulation around it)
     ===================================================================== */

  function rot(p, a) { var c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }

  var FIELDS = {
    uniform: { label: 'F = (1, 0.4)', F: function () { return [1, 0.4]; }, flow: function (p, t) { return [p[0] + t, p[1] + 0.4 * t]; },
      div: 'Flow passes through, but as much leaves as enters: div F = 0' },
    source: { label: 'F = (x, y)', F: function (x, y) { return [x, y]; }, flow: function (p, t) { var e = Math.exp(t); return [p[0] * e, p[1] * e]; },
      div: 'More leaves than enters, wherever the box sits: div F = 2' },
    saddle: { label: 'F = (x, −y)', F: function (x, y) { return [x, -y]; }, flow: function (p, t) { return [p[0] * Math.exp(t), p[1] * Math.exp(-t)]; },
      div: 'Stretching along x cancels squeezing along y: div F = 0' },
    rigid: { label: 'F = (−y, x)', F: function (x, y) { return [-y, x]; }, flow: function (p, t) { return rot(p, t); },
      curl: 'Rigid rotation: the wheel turns at the same rate everywhere, (curl F)z = 2' },
    shear: { label: 'F = (y, 0)', F: function (x, y) { return [y, 0]; }, flow: function (p, t) { return [p[0] + p[1] * t, p[1]]; },
      curl: 'Straight streamlines, yet the top of the wheel is pushed harder: (curl F)z = −1' },
    vortex: { label: 'F = (−y, x) / (x² + y²)', F: function (x, y) { var r2 = x * x + y * y; return [-y / r2, x / r2]; },
      flow: function (p, t) { return rot(p, t / (p[0] * p[0] + p[1] * p[1])); },
      curl: 'Circular streamlines, but speed falls as 1/r: the wheel does not turn, (curl F)z = 0' }
  };

  function boxScene(names, mode) {
    var HEIGHT = 640, PER = 6.5 * FPS, END = PER * names.length, RATE = 0.55, LIFE = 3.2;
    var m = new Map(300, 250, 130), BOX = { x: 92, y: 42, w: 416, h: 416 };
    var C = [0.6, 0.5], A = 0.35, AREA = 4 * A * A;
    var seeds = [];
    for (var i = 0; i < 11; i++) for (var j = 0; j < 11; j++) {
      var k = i * 11 + j;
      seeds.push({ p: [-2.5 + 0.5 * i + 0.17 * Math.sin(12.9898 * k + 1.3), -2.5 + 0.5 * j + 0.17 * Math.sin(78.233 * k + 0.7)],
        ph: (k * 0.6180339887) % 1 });
    }
    // Outward flux (mode 'div') or counterclockwise circulation (mode 'curl') on each side: right, top, left, bottom
    function sides(F) {
      var n = 60, x0 = C[0] - A, x1 = C[0] + A, y0 = C[1] - A, y1 = C[1] + A;
      if (mode === 'div') return [
        simpson(function (y) { return F(x1, y)[0]; }, y0, y1, n), simpson(function (x) { return F(x, y1)[1]; }, x0, x1, n),
        -simpson(function (y) { return F(x0, y)[0]; }, y0, y1, n), -simpson(function (x) { return F(x, y0)[1]; }, x0, x1, n)];
      return [
        simpson(function (y) { return F(x1, y)[1]; }, y0, y1, n), -simpson(function (x) { return F(x, y1)[0]; }, x0, x1, n),
        -simpson(function (y) { return F(x0, y)[1]; }, y0, y1, n), simpson(function (x) { return F(x, y0)[0]; }, x0, x1, n)];
    }
    var data = names.map(function (nm) { var fl = FIELDS[nm], s = sides(fl.F); return { fl: fl, s: s, net: s[0] + s[1] + s[2] + s[3] }; });
    var MID = [[C[0] + A, C[1]], [C[0], C[1] + A], [C[0] - A, C[1]], [C[0], C[1] - A]];
    var NRM = [[1, 0], [0, 1], [-1, 0], [0, -1]], TNG = [[0, 1], [-1, 0], [0, -1], [1, 0]];
    var ui = {};
    function arrowsD(F) {
      var d = '';
      for (var i = -3; i <= 3; i++) for (var j = -3; j <= 3; j++) {
        var x = i * 0.45, y = j * 0.45;
        if (Math.hypot(x, y) < 0.2 && !isFinite(F(x, y)[0])) continue;
        var v = F(x, y), mag = Math.hypot(v[0], v[1]); if (!(mag > 1e-9)) continue;
        var len = Math.min(0.36, 0.2 * mag), ux = v[0] / mag, uy = v[1] / mag;
        var a = m.p(x - ux * len / 2, y - uy * len / 2), b = m.p(x + ux * len / 2, y + uy * len / 2);
        var hx = ux * 6, hy = -uy * 6;
        d += 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) +
          'M' + (b[0] - hx - hy * 0.5).toFixed(1) + ' ' + (b[1] - hy + hx * 0.5).toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) +
          'L' + (b[0] - hx + hy * 0.5).toFixed(1) + ' ' + (b[1] - hy - hx * 0.5).toFixed(1);
      }
      return d;
    }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = el('g', { 'clip-path': clipFor(svg, BOX) }, svg);
      line(g, { x1: BOX.x, y1: m.y(0), x2: BOX.x + BOX.w, y2: m.y(0), 'stroke-opacity': 0.25 });
      line(g, { x1: m.x(0), y1: BOX.y, x2: m.x(0), y2: BOX.y + BOX.h, 'stroke-opacity': 0.25 });
      ui.arrows = data.map(function (dd) { return path(g, { d: arrowsD(dd.fl.F), 'stroke-width': 1.2, 'stroke-opacity': 0.55 }); });
      ui.tr = seeds.map(function () { return dot(g, 2.6, WARM); });
      ui.box = el('rect', { x: m.x(C[0] - A), y: m.y(C[1] + A), width: 2 * A * m.s, height: 2 * A * m.s, fill: ACC, 'fill-opacity': 0.1, stroke: ACC, 'stroke-width': 2 }, g);
      var mk = arrowMarker(svg, ACC);
      ui.sa = MID.map(function () { return line(g, { stroke: ACC, 'stroke-width': 3, 'marker-end': mk }); });
      ui.sl = MID.map(function (p, i) {
        var lx = i % 2 ? p[0] + 0.3 : p[0] + NRM[i][0] * 0.36, ly = i % 2 ? p[1] + NRM[i][1] * 0.15 : p[1] + 0.15;
        return txt(g, m.x(lx), m.y(ly), 12, 'middle', '', halo({ fill: ACC, 'font-family': 'var(--font-mono, monospace)' }));
      });
      if (mode === 'curl') {
        ui.wheel = el('g', null, g);
        for (var k = 0; k < 4; k++) line(ui.wheel, { x1: 0, y1: 0, x2: 26, y2: 0, 'stroke-width': 3, transform: 'rotate(' + 90 * k + ')' });
        line(ui.wheel, { x1: 0, y1: 0, x2: 26, y2: 0, stroke: WARM, 'stroke-width': 3 });
        el('circle', { r: 4, fill: INK }, ui.wheel);
      }
      el('rect', { x: BOX.x, y: BOX.y, width: BOX.w, height: BOX.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.title = txt(svg, BOX.x + 10, BOX.y + 18, 14, 'start', '', halo());
      ui.r1 = txt(svg, 72, BOX.y + BOX.h + 30, 13, 'start', '');
      ui.r2 = txt(svg, 72, BOX.y + BOX.h + 54, 13, 'start', '');
      ui.r3 = txt(svg, 72, BOX.y + BOX.h + 78, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var idx = Math.min(names.length - 1, Math.floor(f / PER)), dd = data[idx], t = f / FPS;
      ui.arrows.forEach(function (a, i) { show(a, i === idx); });
      seeds.forEach(function (sd, i) {
        var tau = ((t / LIFE + sd.ph) % 1), q = dd.fl.flow(sd.p, tau * LIFE * RATE);
        setPos(ui.tr[i], m.p(q[0], q[1]));
        ui.tr[i].style.opacity = (Math.min(1, tau * 6, (1 - tau) * 6) * 0.85).toFixed(2);
      });
      var dirs = mode === 'div' ? NRM : TNG;
      dd.s.forEach(function (v, i) {
        var len = clamp(Math.abs(v) * 0.42, 0, 0.5), s = v >= 0 ? 1 : -1, small = Math.abs(v) < 5e-4;
        show(ui.sa[i], !small);
        if (mode === 'div') {
          var b0 = s > 0 ? MID[i] : [MID[i][0] + NRM[i][0] * len, MID[i][1] + NRM[i][1] * len];
          var b1 = s > 0 ? [MID[i][0] + NRM[i][0] * len, MID[i][1] + NRM[i][1] * len] : MID[i];
          setLine(ui.sa[i], m.p(b0[0], b0[1]), m.p(b1[0], b1[1]));
        } else {
          setLine(ui.sa[i], m.p(MID[i][0] - s * dirs[i][0] * len / 2, MID[i][1] - s * dirs[i][1] * len / 2),
            m.p(MID[i][0] + s * dirs[i][0] * len / 2, MID[i][1] + s * dirs[i][1] * len / 2));
        }
        ui.sl[i].textContent = sgn(v, 3);
      });
      if (mode === 'curl') ui.wheel.setAttribute('transform', 'translate(' + m.x(C[0]).toFixed(1) + ' ' + m.y(C[1]).toFixed(1) +
        ') rotate(' + (-(dd.net / AREA) / 2 * RATE * (t - idx * PER / FPS) / DEG).toFixed(1) + ')'); // a small wheel turns at half the curl
      ui.title.textContent = dd.fl.label;
      var w = mode === 'div' ? 'outward flux' : 'circulation';
      ui.r1.setAttribute('font-size', '13.4');
      ui.r1.textContent = w + ':   right ' + sgn(dd.s[0], 3) + '   top ' + sgn(dd.s[1], 3) + '   left ' + sgn(dd.s[2], 3) + '   bottom ' + sgn(dd.s[3], 3);
      ui.r2.textContent = (mode === 'div' ? 'total out of the box = ' : 'total, counterclockwise = ') + num(dd.net, 4) + '      box area = ' + num(AREA, 2);
      ui.r3.textContent = 'total / area = ' + num(dd.net / AREA, 3) + (mode === 'div' ? '  =  div F at the box' : '  =  (curl F)z at the box');
      ui.caption.textContent = dd.fl[mode];
    }
    return { frames: END, poster: Math.round(PER * 1.5), height: HEIGHT, build: build, draw: draw,
      check: data.map(function (dd) { return [dd.fl.label, dd.s.map(function (v) { return +v.toFixed(5); }), +(dd.net / AREA).toFixed(5)]; }) };
  }

  scenes['divergence-box'] = function () { return boxScene(['uniform', 'source', 'saddle'], 'div'); };
  scenes['curl-paddle'] = function () { return boxScene(['rigid', 'shear', 'vortex'], 'curl'); };

  /* =====================================================================
     Laplacian: how the average over a small circle differs from the centre value
     ===================================================================== */

  scenes['laplacian-mean'] = function () {
    var HEIGHT = 792, END = 15 * FPS, RHO = 0.3, NS = 16, ANG = 20 * DEG;
    var m = new Map(300, 250, 95), BOX = { x: 91, y: 41, w: 418, h: 418 };
    var PLOT = { x: 84, y: 516, w: 432, h: 150 };
    function g(x, y) { return Math.exp(-(x * x + y * y)); }
    function lap(r) { return (4 * r * r - 4) * Math.exp(-r * r); }
    function mean(x, y) { var s = 0, n = 360; for (var i = 0; i < n; i++) { var a = TAU * i / n; s += g(x + RHO * Math.cos(a), y + RHO * Math.sin(a)); } return s / n; }
    var ui = {};
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var gg = el('g', { 'clip-path': clipFor(svg, BOX) }, svg);
      for (var c = 0.1; c < 0.95; c += 0.1) {
        var r = Math.sqrt(-Math.log(c));
        el('circle', { cx: m.cx, cy: m.cy, r: m.s * r, fill: 'none', stroke: INK, 'stroke-width': 0.9, 'stroke-opacity': 0.5 }, gg);
        if (Math.round(c * 10) % 2 === 1) txt(gg, m.x(0), m.y(-r), 11, 'middle', num(c, 1), halo({ 'fill-opacity': 0.85 }));
      }
      el('circle', { cx: m.cx, cy: m.cy, r: m.s, fill: 'none', stroke: ACC, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, gg);
      txt(gg, m.x(-0.71), m.y(0.71) - 12, 11, 'end', '∇²f = 0 on r = 1', halo({ fill: ACC }));
      line(gg, { x1: m.cx, y1: m.cy, x2: m.x(2.4 * Math.cos(ANG)), y2: m.y(2.4 * Math.sin(ANG)), 'stroke-opacity': 0.4 });
      ui.ring = el('circle', { r: m.s * RHO, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, gg);
      ui.s = []; for (var i = 0; i < NS; i++) ui.s.push(dot(gg, 4));
      ui.p = dot(gg, 5);
      el('rect', { x: BOX.x, y: BOX.y, width: BOX.w, height: BOX.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      txt(svg, BOX.x + 8, BOX.y + 16, 12, 'start', 'contours of f = exp(−x² − y²)', halo());
      ui.legend = txt(svg, BOX.x + 8, BOX.y + BOX.h - 14, 11, 'start', '', halo());
      var a = axes(svg, PLOT, { x0: 0, x1: 2.2, y0: -4.3, y1: 1.3, xticks: [0, 0.5, 1, 1.5, 2], yticks: [-4, -3, -2, -1, 0, 1], xlabel: 'distance from the peak, r' });
      ui.a = a;
      line(svg, { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: a.sy(0), y2: a.sy(0), 'stroke-opacity': 0.35, 'stroke-width': 0.8 });
      path(svg, { d: fnD(function (r) { return Math.exp(-r * r); }, 0, 2.2, 80, a.sx, a.sy), 'stroke-width': 1.8 });
      path(svg, { d: fnD(lap, 0, 2.2, 80, a.sx, a.sy), stroke: ACC, 'stroke-width': 2.2 });
      txt(svg, a.sx(0.2), a.sy(1) - 2, 12, 'start', 'f', halo());
      txt(svg, a.sx(0.3), a.sy(-3.1), 12, 'start', '∇²f = (4r² − 4) exp(−r²)', halo({ fill: ACC }));
      ui.vl = line(svg, { 'stroke-opacity': 0.4, 'stroke-dasharray': '3 3' });
      ui.est = dot(svg, 5, WARM);
      ui.r1 = txt(svg, 72, HEIGHT - 58, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var r = 2 * smooth(seg(f, 1.5 * FPS, 13.5 * FPS)), x = r * Math.cos(ANG), y = r * Math.sin(ANG);
      var fc = g(x, y), mn = mean(x, y), est = 4 * (mn - fc) / (RHO * RHO), p = m.p(x, y);
      setPos(ui.p, p); setPos(ui.ring, p);
      ui.s.forEach(function (n, i) {
        var a = TAU * i / NS, sx = x + RHO * Math.cos(a), sy = y + RHO * Math.sin(a);
        setPos(n, m.p(sx, sy)); n.style.fill = g(sx, sy) >= fc ? ACC : WARM;
      });
      setLine(ui.vl, [ui.a.sx(r), PLOT.y], [ui.a.sx(r), PLOT.y + PLOT.h]);
      setPos(ui.est, [ui.a.sx(r), ui.a.sy(est)]);
      ui.legend.textContent = 'ring radius ρ = ' + RHO + '     blue dot: above the centre value, red: below';
      ui.r1.textContent = 'f(P) = ' + num(fc, 4) + '   ring mean = ' + num(mn, 4) + '   4(mean − f)/ρ² = ' + num(est, 3) + '   ∇²f = ' + num(lap(r), 3);
      ui.caption.textContent = r < 0.75 ? 'Near the peak the surroundings are lower than the centre: ∇²f < 0'
        : r < 1.25 ? 'At r = 1 the higher and lower neighbours balance: ∇²f = 0'
        : 'On the outer slope the ring mean exceeds the centre value: ∇²f > 0';
    }
    return { frames: END, poster: Math.round(4.2 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Polar coordinates: unit vectors that turn with the point, and the arc r dθ
     ===================================================================== */

  scenes['polar-unit-vectors'] = function () {
    var HEIGHT = 640, TA = 8.5 * FPS, TB = 9.5 * FPS, END = 16 * FPS, DTH = 0.3, TH0 = 30 * DEG;
    var m = new Map(300, 250, 88), BOX = { x: 89, y: 39, w: 422, h: 422 };
    var ui = {};
    function arc(r, a0, a1) {
      var n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.04)), pts = [];
      for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; pts.push(m.p(r * Math.cos(a), r * Math.sin(a))); }
      return polyD(pts);
    }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var g = el('g', { 'clip-path': clipFor(svg, BOX) }, svg);
      [0.5, 1, 1.5, 2].forEach(function (r) { el('circle', { cx: m.cx, cy: m.cy, r: m.s * r, fill: 'none', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': r % 1 ? 0.2 : 0.4 }, g); });
      for (var k = 0; k < 12; k++) { var a = k * 30 * DEG; line(g, { x1: m.cx, y1: m.cy, x2: m.x(2.6 * Math.cos(a)), y2: m.y(2.6 * Math.sin(a)), 'stroke-opacity': k % 3 ? 0.2 : 0.5, 'stroke-width': 0.8 }); }
      txt(g, m.x(1) + 4, m.cy + 12, 11, 'start', 'r = 1', halo({ 'fill-opacity': 0.8 })); txt(g, m.x(2) + 4, m.cy + 12, 11, 'start', 'r = 2', halo({ 'fill-opacity': 0.8 }));
      ui.wedge = path(g, { fill: INK, 'fill-opacity': 0.06, stroke: 'none' });
      ui.arcs = [1, 2].map(function () { return path(g, { stroke: WARM, 'stroke-width': 4, 'stroke-linecap': 'round' }); });
      ui.al = [1, 2].map(function () { return txt(g, 0, 0, 12, 'start', '', halo({ fill: WARM })); });
      ui.arcP = path(g, { stroke: WARM, 'stroke-width': 4, 'stroke-linecap': 'round' });
      ui.rad = line(g, { 'stroke-width': 1.4 });
      ui.ang = path(g, { 'stroke-width': 1.2 });
      ui.er = line(g, { stroke: ACC, 'stroke-width': 3, 'marker-end': arrowMarker(svg, ACC) });
      ui.et = line(g, { stroke: WARM, 'stroke-width': 3, 'marker-end': arrowMarker(svg, WARM) });
      ui.erl = txt(g, 0, 0, 13, 'middle', 'r-hat', halo({ fill: ACC })); ui.etl = txt(g, 0, 0, 13, 'middle', 'θ-hat', halo({ fill: WARM }));
      ui.p = dot(g, 5);
      // fixed Cartesian unit vectors for comparison
      var o = [BOX.x + 34, BOX.y + BOX.h - 34], mk = arrowMarker(svg, INK);
      line(g, { x1: o[0], y1: o[1], x2: o[0] + 44, y2: o[1], 'stroke-width': 2.2, 'marker-end': mk }); txt(g, o[0] + 66, o[1], 13, 'middle', 'x-hat', halo());
      line(g, { x1: o[0], y1: o[1], x2: o[0], y2: o[1] - 44, 'stroke-width': 2.2, 'marker-end': mk }); txt(g, o[0], o[1] - 56, 13, 'middle', 'y-hat', halo());
      el('rect', { x: BOX.x, y: BOX.y, width: BOX.w, height: BOX.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.r1 = txt(svg, 72, BOX.y + BOX.h + 30, 13, 'start', '');
      ui.r2 = txt(svg, 72, BOX.y + BOX.h + 54, 13, 'start', '');
      ui.r3 = txt(svg, 72, BOX.y + BOX.h + 78, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var second = f >= TB, th, r;
      if (!second) { th = lerp(20, 320, smooth(seg(f, 0.5 * FPS, TA))) * DEG; r = 1.5; }
      else { th = TH0 + DTH; r = lerp(1, 2, smooth(seg(f, TB + 1.5 * FPS, END - 1.5 * FPS))); }
      var c = Math.cos(th), s = Math.sin(th), x = r * c, y = r * s, p = m.p(x, y), LEN = 0.6;
      setPos(ui.p, p); setLine(ui.rad, m.p(0, 0), p);
      ui.ang.setAttribute('d', arc(0.3, 0, th));
      setLine(ui.er, p, m.p(x + LEN * c, y + LEN * s)); setLine(ui.et, p, m.p(x - LEN * s, y + LEN * c));
      setXY(ui.erl, m.x(x + (LEN + 0.24) * c), m.y(y + (LEN + 0.24) * s)); setXY(ui.etl, m.x(x - (LEN + 0.24) * s), m.y(y + (LEN + 0.24) * c));
      [ui.wedge, ui.arcP].concat(ui.arcs, ui.al).forEach(function (n) { show(n, second); });
      if (second) {
        ui.wedge.setAttribute('d', 'M' + m.cx + ' ' + m.cy + 'L' + arc(2.6, TH0, TH0 + DTH).slice(1) + 'Z');
        [1, 2].forEach(function (rr, i) {
          ui.arcs[i].setAttribute('d', arc(rr, TH0, TH0 + DTH)); ui.arcs[i].style.opacity = 0.35;
          setXY(ui.al[i], m.x(rr * Math.cos(TH0)) + 8, m.y(rr * Math.sin(TH0)) + 14); ui.al[i].textContent = num(rr * DTH, 2);
        });
        ui.arcP.setAttribute('d', arc(r, TH0, TH0 + DTH));
      }
      ui.r1.textContent = 'r = ' + num(r, 2) + '      θ = ' + num(th / DEG, 1) + '°';
      ui.r2.textContent = 'r-hat = (cos θ, sin θ) = (' + num(c, 2) + ', ' + num(s, 2) + ')      θ-hat = (−sin θ, cos θ) = (' + num(-s, 2) + ', ' + num(c, 2) + ')';
      ui.r3.textContent = second ? 'same dθ = ' + DTH + ' rad      arc length = r dθ = ' + num(r * DTH, 3)
        : 'x-hat and y-hat are the same everywhere';
      ui.caption.textContent = second ? 'A step dθ covers the length r dθ, so the θ-component of ∇f carries the factor 1/r'
        : 'r-hat points away from the origin, θ-hat a quarter turn ahead: both turn with the point';
    }
    return { frames: END, poster: Math.round(4.5 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
