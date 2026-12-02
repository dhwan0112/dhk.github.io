/*
 * NotesViz calculus scenes (NOTE 11-15-01, 11-25-01, 11-25-02). Load after notesviz.js; uses its
 * player shell and helpers (NotesViz.util) and mounts the players again once registered.
 * Every number on screen is computed here from the difference quotient or from the finite sums in the notes.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, clipFor = U.clipFor, fnD = U.fnD;
  var FPS = U.FPS, W = U.W;
  var WARM = 'var(--nv-warm)', ACC = 'var(--nv-accent)', INK = 'var(--nv-ink)';

  /* ---------- helpers ---------- */

  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function setLine(n, x1, y1, x2, y2) { n.setAttribute('x1', x1.toFixed(1)); n.setAttribute('y1', y1.toFixed(1)); n.setAttribute('x2', x2.toFixed(1)); n.setAttribute('y2', y2.toFixed(1)); }
  function setPos(n, x, y) { n.setAttribute('cx', x.toFixed(1)); n.setAttribute('cy', y.toFixed(1)); }
  function setXY(n, x, y) { n.setAttribute('x', x.toFixed(1)); n.setAttribute('y', y.toFixed(1)); }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function signed(v, d) { return (v >= 0 ? '+' : '') + num(v, d); }
  function line(parent, attrs) { return el('line', Object.assign({ stroke: INK, 'stroke-width': 1.1 }, attrs || {}), parent); }
  function dot(parent, r, fill) { return el('circle', { r: r || 4.5, fill: fill || INK }, parent); }
  function ring(parent, x, y) { return el('circle', { cx: x, cy: y, r: 4.5, fill: 'var(--nv-paper)', stroke: INK, 'stroke-width': 1.5 }, parent); }

  // Linear map of [x0, x1] x [y0, y1] onto the screen box b
  function Plot(b, x0, x1, y0, y1) { this.b = b; this.x0 = x0; this.x1 = x1; this.y0 = y0; this.y1 = y1; }
  Plot.prototype.x = function (x) { return this.b.x + this.b.w * (x - this.x0) / (this.x1 - this.x0); };
  Plot.prototype.y = function (y) { return this.b.y + this.b.h * (this.y1 - y) / (this.y1 - this.y0); };
  Plot.prototype.fx = function () { var p = this; return function (x) { return p.x(x); }; };
  Plot.prototype.fy = function () { var p = this; return function (y) { return p.y(y); }; };
  // Axes through the origin (or along the box edge when 0 is outside the range)
  Plot.prototype.axes = function (parent, xt, yt, xl, yl) {
    var p = this, b = this.b;
    var ay = p.y(clamp(0, p.y0, p.y1)), ax = p.x(clamp(0, p.x0, p.x1));
    line(parent, { x1: b.x, y1: ay, x2: b.x + b.w, y2: ay, 'stroke-opacity': 0.75 });
    line(parent, { x1: ax, y1: b.y, x2: ax, y2: b.y + b.h, 'stroke-opacity': 0.75 });
    (xt || []).forEach(function (t) {
      var v = typeof t === 'number' ? t : t.v, l = typeof t === 'number' ? num(t, 0) : t.l;
      line(parent, { x1: p.x(v), y1: ay - 4, x2: p.x(v), y2: ay + 4 });
      txt(parent, p.x(v), ay + 15, 11, 'middle', l, halo({ 'fill-opacity': 0.8 }));
    });
    (yt || []).forEach(function (t) {
      var v = typeof t === 'number' ? t : t.v, l = typeof t === 'number' ? num(t, 0) : t.l;
      line(parent, { x1: ax - 4, y1: p.y(v), x2: ax + 4, y2: p.y(v) });
      txt(parent, ax - 8, p.y(v), 11, 'end', l, halo({ 'fill-opacity': 0.8 }));
    });
    if (xl) txt(parent, b.x + b.w + 6, ay, 12, 'start', xl);
    if (yl) txt(parent, ax + 8, b.y + 2, 12, 'start', yl);
  };

  // Closed rectangles from x = l to x = r with height v (v may be negative), as one path
  function rectsD(p, list) {
    var d = '', y0 = p.y(0);
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      d += 'M' + p.x(r[0]).toFixed(1) + ' ' + y0.toFixed(1) + 'V' + p.y(r[2]).toFixed(1) + 'H' + p.x(r[1]).toFixed(1) + 'V' + y0.toFixed(1) + 'Z';
    }
    return d;
  }
  // Step index for a list of n values shown `step` seconds each
  function stepAt(f, count, step) { return Math.min(count - 1, Math.floor(f / (step * FPS))); }

  /* ---------- the sums used in the notes ---------- */

  // Uniform Riemann sum of f on [a, b] with n strips; tag = 0 left, 0.5 midpoint, 1 right
  function uniformSum(f, a, b, n, tag) {
    var dx = (b - a) / n, s = 0, list = [];
    for (var i = 0; i < n; i++) {
      var l = a + i * dx, v = f(l + tag * dx);
      s += v * dx; list.push([l, l + dx, v]);
    }
    return { sum: s, rects: list, dx: dx };
  }
  // Deterministic pseudo-random numbers in [0, 1) (linear congruential generator)
  function lcg(seed) { var s = seed >>> 0; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  // Non-uniform partition of [a, b] into n subintervals with one random tag in each
  function taggedPartition(f, a, b, n, seed) {
    var rnd = lcg(seed + 7919 * n), xs = [a], i;
    for (i = 1; i < n; i++) xs.push(a + (b - a) * (i + 0.8 * (rnd() - 0.5)) / n);
    xs.push(b);
    var s = 0, mesh = 0, wide = 0, list = [], tags = [];
    for (i = 0; i < n; i++) {
      var w = xs[i + 1] - xs[i], t = xs[i] + w * rnd(), v = f(t);
      if (w > mesh) { mesh = w; wide = i; }
      s += v * w; list.push([xs[i], xs[i + 1], v]); tags.push([t, v]);
    }
    return { sum: s, rects: list, tags: tags, mesh: mesh, wide: wide, xs: xs };
  }
  function sq(x) { return x * x; }
  function recip(x) { return 1 / x; }
  function para(x) { return x * x - 1; }
  NV.calc = { uniformSum: uniformSum, taggedPartition: taggedPartition, sq: sq, recip: recip, para: para };

  /* =====================================================================
     Difference quotient: secant through (a, f(a)) and (a + h, f(a + h)) as h -> 0 from both sides
     ===================================================================== */

  function dqScene(o) {
    return function () {
      var HEIGHT = 680;
      var P = new Plot({ x: 72, y: 44, w: 476, h: 300 }, o.x0, o.x1, o.y0, o.y1);
      var Q = new Plot({ x: 72, y: 412, w: 476, h: 130 }, -o.hmax, o.hmax, o.q0, o.q1);
      var H1 = 0.01, END = 17 * FPS, ui = {};
      var f = o.f, a = o.a, fa = f(a);
      function hAt(fr) {
        var s = fr / FPS;
        if (s < 1) return o.hR;
        if (s < 7) return o.hR * Math.pow(H1 / o.hR, (s - 1) / 6);
        if (s < 8.5) return H1;
        if (s < 9.5) return -o.hL;
        if (s < 15.5) return -o.hL * Math.pow(H1 / o.hL, (s - 9.5) / 6);
        return -H1;
      }
      function q(h) { return (f(a + h) - fa) / h; }

      function build(svg) {
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
        var clip = clipFor(svg, P.b), g = el('g', { 'clip-path': clip }, svg);
        txt(svg, 72, 20, 13, 'start', o.title);
        P.axes(svg, o.xt, o.yt, 'x', 'y');
        el('path', { d: fnD(f, o.x0, o.x1, 300, P.fx(), P.fy()), fill: 'none', stroke: INK, 'stroke-width': 2 }, g);
        o.limits.forEach(function (m) {
          line(g, { x1: P.x(o.x0), y1: P.y(fa + m * (o.x0 - a)), x2: P.x(o.x1), y2: P.y(fa + m * (o.x1 - a)), stroke: WARM, 'stroke-width': 1.3, 'stroke-dasharray': '6 5' });
        });
        ui.sec = line(g, { stroke: ACC, 'stroke-width': 2.2 });
        ui.run = line(g, { stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' });
        ui.rise = line(g, { stroke: ACC, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' });
        ui.runL = txt(svg, 0, 0, 12, 'middle', 'h', halo({ fill: ACC }));
        ui.riseL = txt(svg, 0, 0, 12, 'start', 'f(a + h) − f(a)', halo({ fill: ACC }));
        ui.b = dot(svg, 5, ACC);
        dot(svg, 5, INK); setPos(svg.lastChild, P.x(a), P.y(fa));
        txt(svg, P.x(a) + o.aLab[0], P.y(fa) + o.aLab[1], 12, 'middle', '(a, f(a))', halo());
        // quotient as a function of h
        txt(svg, 72, 388, 13, 'start', 'Difference quotient as a function of h (no value at h = 0)');
        Q.axes(svg, o.ht, [], 'h', '');
        o.qt.forEach(function (v) {
          line(svg, { x1: Q.b.x, y1: Q.y(v), x2: Q.b.x + Q.b.w, y2: Q.y(v), 'stroke-opacity': 0.16, 'stroke-width': 0.7 });
          txt(svg, Q.b.x - 6, Q.y(v), 11, 'end', num(v, 0), { 'fill-opacity': 0.8 });
        });
        var qc = clipFor(svg, Q.b), qg = el('g', { 'clip-path': qc }, svg);
        el('path', { d: fnD(q, -o.hmax, -1e-4, 150, Q.fx(), Q.fy()) + fnD(q, 1e-4, o.hmax, 150, Q.fx(), Q.fy()), fill: 'none', stroke: ACC, 'stroke-width': 2 }, qg);
        ui.guide = line(svg, { stroke: ACC, 'stroke-width': 1, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.8 });
        o.holes.forEach(function (m) { ring(svg, Q.x(0), Q.y(m)); });
        ui.qp = dot(svg, 5, ACC);
        ui.readout = txt(svg, 72, 584, 13, 'start', '');
        ui.readout2 = txt(svg, 72, 608, 13, 'start', '');
        ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
      }
      function draw(fr) {
        var h = hAt(fr), m = q(h), bx = a + h, by = f(bx);
        setLine(ui.sec, P.x(o.x0), P.y(fa + m * (o.x0 - a)), P.x(o.x1), P.y(fa + m * (o.x1 - a)));
        setLine(ui.run, P.x(a), P.y(fa), P.x(bx), P.y(fa));
        setLine(ui.rise, P.x(bx), P.y(fa), P.x(bx), P.y(by));
        setPos(ui.b, P.x(bx), P.y(by));
        var big = Math.abs(h) > 0.25;
        show(ui.runL, big); show(ui.riseL, big);
        setXY(ui.runL, P.x(a + h / 2), P.y(fa) + (by >= fa ? 14 : -14));
        ui.riseL.setAttribute('text-anchor', h > 0 ? 'start' : 'end');
        setXY(ui.riseL, P.x(bx) + (h > 0 ? 8 : -8), P.y((fa + by) / 2));
        setLine(ui.guide, Q.x(h), Q.y(clamp(0, o.q0, o.q1)), Q.x(h), Q.y(m)); setPos(ui.qp, Q.x(h), Q.y(m));
        var d = Math.abs(h) < 0.1 ? 4 : 3;
        ui.readout.textContent = 'h = ' + num(h, d) + '      f(a + h) − f(a) = ' + num(by - fa, 6);
        ui.readout2.textContent = 'difference quotient  [f(a + h) − f(a)] / h = ' + num(m, 4);
        ui.caption.textContent = o.caption(h, m);
      }
      return { frames: END, poster: Math.round(2.6 * FPS), height: HEIGHT, build: build, draw: draw };
    };
  }

  scenes['difference-quotient'] = dqScene({
    f: sq, a: 1, title: 'f(x) = x²,  a = 1', x0: -0.6, x1: 2.9, y0: -0.8, y1: 6.8, hR: 1.5, hL: 1.3,
    xt: [1, 2], yt: [2, 4, 6], aLab: [-36, -14], limits: [2], holes: [2],
    hmax: 1.6, q0: -0.2, q1: 4, ht: [-1, 1], qt: [2, 4],
    caption: function (h) {
      return Math.abs(h) <= 0.0101 ? (h > 0 ? 'From the right the secant slope approaches 2' : 'From the left the limit is the same: f′(1) = 2')
        : h > 0 ? 'Secant slope = 2 + h: move the second point towards a from the right'
        : 'Now from the left (h < 0): secant slope = 2 + h again';
    }
  });

  scenes['corner-quotient'] = dqScene({
    f: Math.abs, a: 0, title: 'f(x) = |x|,  a = 0', x0: -2, x1: 2, y0: -0.6, y1: 2.2, hR: 1.5, hL: 1.5,
    xt: [-1, 1], yt: [1, 2], aLab: [0, 20], limits: [], holes: [1, -1],
    hmax: 1.6, q0: -1.6, q1: 1.6, ht: [-1, 1], qt: [-1, 1],
    caption: function (h) {
      return h > 0 ? 'From the right every secant has slope +1' : 'From the left every secant has slope −1: the two-sided limit does not exist';
    }
  });

  /* =====================================================================
     Derivative as a function: tangent slope at each x plotted below the graph
     ===================================================================== */

  scenes['derivative-function'] = function () {
    var HEIGHT = 680, X0 = -2.1, X1 = 2.1, HH = 1e-6;
    var P = new Plot({ x: 72, y: 44, w: 476, h: 260 }, -2.3, 2.3, -3.4, 3.4);
    var D = new Plot({ x: 72, y: 356, w: 476, h: 190 }, -2.3, 2.3, -4, 11);
    var RUN0 = FPS, RUN1 = 14 * FPS, END = 16 * FPS, ui = {};
    function f(x) { return x * x * x - 3 * x; }
    function df(x) { return (f(x + HH) - f(x - HH)) / (2 * HH); }

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, 72, 20, 13, 'start', 'f(x) = x³ − 3x  and its tangent line at x');
      P.axes(svg, [-2, -1, 1, 2], [-2, 2], 'x', 'y');
      el('path', { d: fnD(f, X0, X1, 300, P.fx(), P.fy()), fill: 'none', stroke: INK, 'stroke-width': 2 }, svg);
      txt(svg, 72, 334, 13, 'start', 'slope of the tangent, plotted against x:  y = f′(x)', { fill: ACC });
      D.axes(svg, [-2, -1, 1, 2], [-3, 3, 6, 9], 'x', '');
      el('path', { d: fnD(df, X0, X1, 200, D.fx(), D.fy()), fill: 'none', stroke: ACC, 'stroke-width': 1, 'stroke-opacity': 0.25 }, svg);
      ui.link = line(svg, { stroke: ACC, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.7 });
      ui.tan = line(svg, { stroke: ACC, 'stroke-width': 2.6 });
      ui.curve = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      ui.bar = line(svg, { stroke: ACC, 'stroke-width': 3 });
      ui.p = dot(svg, 5, INK); ui.dp = dot(svg, 4.5, ACC);
      ui.readout = txt(svg, 72, 588, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(fr) {
      var t = clamp((fr - RUN0) / (RUN1 - RUN0), 0, 1), x = X0 + (X1 - X0) * t, y = f(x), m = df(x);
      // unit direction of the tangent in screen pixels
      var ux = P.b.w / (P.x1 - P.x0), uy = -m * P.b.h / (P.y1 - P.y0), n = Math.sqrt(ux * ux + uy * uy), L = 62;
      setLine(ui.tan, P.x(x) - L * ux / n, P.y(y) - L * uy / n, P.x(x) + L * ux / n, P.y(y) + L * uy / n);
      setPos(ui.p, P.x(x), P.y(y)); setPos(ui.dp, D.x(x), D.y(m));
      setLine(ui.link, P.x(x), P.y(y), D.x(x), D.y(m));
      setLine(ui.bar, D.x(x), D.y(0), D.x(x), D.y(m));
      ui.curve.setAttribute('d', t > 0 ? fnD(df, X0, x, Math.max(2, Math.ceil(t * 200)), D.fx(), D.fy()) : '');
      ui.readout.textContent = 'x = ' + num(x, 2) + '      f(x) = ' + num(y, 3) + '      f′(x) = ' + num(m, 3) + '      3x² − 3 = ' + num(3 * x * x - 3, 3);
      ui.caption.textContent = Math.abs(m) < 0.35 ? 'Horizontal tangent: f′(x) = 0 at x = ±1'
        : m > 0 ? 'f is rising: the tangent slope f′(x) is positive'
        : 'f is falling: the tangent slope f′(x) is negative';
    }
    return { frames: END, poster: Math.round(RUN0 + 0.3 * (RUN1 - RUN0)), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Area under y = x^2 on [0, 1]: lower and upper rectangle sums
     ===================================================================== */

  scenes['rect-sums'] = function () {
    var HEIGHT = 620, N = [1, 2, 4, 8, 16, 32, 64, 128], STEP = 1.8;
    var P = new Plot({ x: 72, y: 44, w: 468, h: 340 }, 0, 1.04, 0, 1.08);
    var BAR = { x: 72, y: 462, w: 468 }, END = Math.round((N.length * STEP + 1.6) * FPS), ui = { n: 0 };
    function bx(v) { return BAR.x + BAR.w * v; }

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, 72, 20, 13, 'start', 'Area under y = x² from 0 to 1, cut into n strips of width 1/n');
      ui.up = el('path', { fill: ACC, 'fill-opacity': 0.16, stroke: ACC, 'stroke-width': 1 }, svg);
      ui.lo = el('path', { fill: WARM, 'fill-opacity': 0.3, stroke: WARM, 'stroke-width': 1 }, svg);
      P.axes(svg, [{ v: 1, l: '1' }], [{ v: 1, l: '1' }], 'x', 'y');
      el('path', { d: fnD(sq, 0, 1, 200, P.fx(), P.fy()), fill: 'none', stroke: INK, 'stroke-width': 2.2 }, svg);
      txt(svg, P.x(0.06), P.y(0.98), 12, 'start', 'upper rectangles (height at the right end)', halo({ fill: ACC }));
      txt(svg, P.x(0.06), P.y(0.9), 12, 'start', 'lower rectangles (height at the left end)', halo({ fill: WARM }));
      // both sums on a number line from 0 to 1
      line(svg, { x1: bx(0), y1: BAR.y, x2: bx(1), y2: BAR.y, 'stroke-opacity': 0.5 });
      [0, 0.5, 1].forEach(function (v) { line(svg, { x1: bx(v), y1: BAR.y - 5, x2: bx(v), y2: BAR.y + 5 }); txt(svg, bx(v), BAR.y + 18, 11, 'middle', v === 0.5 ? '0.5' : String(v)); });
      ui.gap = line(svg, { stroke: INK, 'stroke-width': 5, 'stroke-opacity': 0.25 });
      line(svg, { x1: bx(1 / 3), y1: BAR.y - 12, x2: bx(1 / 3), y2: BAR.y + 7, 'stroke-width': 1.6 });
      txt(svg, bx(1 / 3), BAR.y - 22, 12, 'middle', '1/3', halo());
      ui.dl = dot(svg, 5, WARM); ui.du = dot(svg, 5, ACC);
      ui.readout = txt(svg, 72, 514, 13, 'start', '');
      ui.readout2 = txt(svg, 72, 538, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(fr) {
      var n = N[stepAt(fr, N.length, STEP)];
      if (n === ui.n) return;
      ui.n = n;
      var up = uniformSum(sq, 0, 1, n, 1), lo = uniformSum(sq, 0, 1, n, 0);
      ui.up.setAttribute('d', rectsD(P, up.rects)); ui.lo.setAttribute('d', rectsD(P, lo.rects));
      ui.up.setAttribute('stroke-width', n > 32 ? 0.4 : 1); ui.lo.setAttribute('stroke-width', n > 32 ? 0.4 : 1);
      setPos(ui.dl, bx(lo.sum), BAR.y); setPos(ui.du, bx(up.sum), BAR.y);
      setLine(ui.gap, bx(lo.sum), BAR.y, bx(up.sum), BAR.y);
      ui.readout.textContent = 'n = ' + n + '      lower sum = ' + num(lo.sum, 6) + '      upper sum = ' + num(up.sum, 6);
      ui.readout2.textContent = 'upper − lower = 1/n = ' + num(up.sum - lo.sum, 6) + '      limit = 1/3 = ' + num(1 / 3, 6);
      ui.caption.textContent = n === 1 ? 'One strip: the area lies between 0 and 1'
        : n < 16 ? 'Doubling n halves the gap between the two sums'
        : 'Both sums close in on 1/3 from below and from above';
    }
    return { frames: END, poster: Math.round(3.5 * STEP * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Volume of a cone as a stack of n discs (side view)
     ===================================================================== */

  scenes['cone-discs'] = function () {
    var HEIGHT = 650, N = [1, 2, 4, 8, 16, 32, 64], STEP = 2;
    var CX = 300, TOP = 96, BOT = 436, R = 165, END = Math.round((N.length * STEP + 1.6) * FPS), ui = { n: 0 };
    function stackD(n, shift) {
      var d = '', hh = (BOT - TOP) / n;
      for (var k = 1; k <= n; k++) {
        var w = R * (k - shift) / n;
        if (w <= 0) continue;
        d += 'M' + (CX - w).toFixed(1) + ' ' + (TOP + (k - 1) * hh).toFixed(1) + 'H' + (CX + w).toFixed(1) + 'V' + (TOP + k * hh).toFixed(1) + 'H' + (CX - w).toFixed(1) + 'Z';
      }
      return d;
    }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, 72, 20, 13, 'start', 'Cone of base radius r and height h, cut into n slabs of thickness h/n (side view)');
      ui.out = el('path', { fill: ACC, 'fill-opacity': 0.16, stroke: ACC, 'stroke-width': 1 }, svg);
      ui.inn = el('path', { fill: WARM, 'fill-opacity': 0.3, stroke: WARM, 'stroke-width': 1 }, svg);
      el('path', { d: 'M' + CX + ' ' + TOP + 'L' + (CX + R) + ' ' + BOT + 'H' + (CX - R) + 'Z', fill: 'none', stroke: INK, 'stroke-width': 2.2 }, svg);
      line(svg, { x1: CX, y1: TOP, x2: CX, y2: BOT, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.5 });
      line(svg, { x1: CX, y1: BOT + 16, x2: CX + R, y2: BOT + 16 }); txt(svg, CX + R / 2, BOT + 30, 13, 'middle', 'r');
      line(svg, { x1: CX - R - 22, y1: TOP, x2: CX - R - 22, y2: BOT }); txt(svg, CX - R - 34, (TOP + BOT) / 2, 13, 'middle', 'h');
      txt(svg, 72, 48, 12, 'start', 'outer discs (radius at the lower face)', { fill: ACC });
      txt(svg, 72, 68, 12, 'start', 'inner discs (radius at the upper face)', { fill: WARM });
      ui.readout = txt(svg, 72, 510, 13, 'start', '');
      ui.readout2 = txt(svg, 72, 534, 13, 'start', '');
      ui.readout3 = txt(svg, 72, 558, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(fr) {
      var n = N[stepAt(fr, N.length, STEP)];
      if (n === ui.n) return;
      ui.n = n;
      ui.out.setAttribute('d', stackD(n, 0)); ui.inn.setAttribute('d', stackD(n, 1));
      // disc k (from the apex) has radius r k/n and thickness h/n: volume pi r^2 h (k/n)^2 / n
      var up = uniformSum(sq, 0, 1, n, 1).sum, lo = uniformSum(sq, 0, 1, n, 0).sum;
      ui.readout.textContent = 'n = ' + n + '      outer stack = ' + num(up, 6) + ' πr²h      inner stack = ' + num(lo, 6) + ' πr²h';
      ui.readout2.textContent = 'outer − inner = πr²h / n = ' + num(up - lo, 6) + ' πr²h';
      ui.readout3.textContent = 'limit = πr²h / 3 = ' + num(1 / 3, 6) + ' πr²h';
      ui.caption.textContent = n === 1 ? 'One slab: the outer disc is the whole cylinder πr²h'
        : n < 16 ? 'The cone lies between the inner stack and the outer stack'
        : 'Both stacks approach one third of the cylinder';
    }
    return { frames: END, poster: Math.round(3.5 * STEP * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Riemann sums of 1/x on [1, 2] with left, midpoint and right sample points
     ===================================================================== */

  scenes['riemann-tags'] = function () {
    var HEIGHT = 500, N = [1, 2, 4, 8, 16, 32, 64], STEP = 2, LN2 = Math.log(2);
    var KIND = [['left endpoints', 0], ['midpoints', 0.5], ['right endpoints', 1]];
    var END = Math.round((N.length * STEP + 1.6) * FPS), ui = { n: 0, p: [] };

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, 40, 20, 13, 'start', 'f(x) = 1/x on [1, 2]: same n strips, three choices of the sample point in each strip');
      KIND.forEach(function (k, i) {
        var P = new Plot({ x: 40 + 180 * i, y: 76, w: 160, h: 230 }, 1, 2, 0, 1.1), p = { P: P, tag: k[1] };
        txt(svg, P.b.x + 80, 56, 13, 'middle', k[0], { fill: ACC });
        p.rects = el('path', { fill: ACC, 'fill-opacity': 0.16, stroke: ACC, 'stroke-width': 1 }, svg);
        line(svg, { x1: P.b.x, y1: P.y(0), x2: P.b.x + P.b.w, y2: P.y(0), 'stroke-opacity': 0.75 });
        txt(svg, P.x(1), P.y(0) + 15, 11, 'middle', '1'); txt(svg, P.x(2), P.y(0) + 15, 11, 'middle', '2');
        el('path', { d: fnD(recip, 1, 2, 100, P.fx(), P.fy()), fill: 'none', stroke: INK, 'stroke-width': 2 }, svg);
        p.dots = el('g', null, svg);
        p.s = txt(svg, P.b.x, 350, 13, 'start', '');
        p.e = txt(svg, P.b.x, 374, 13, 'start', '');
        ui.p.push(p);
      });
      ui.readout = txt(svg, 40, 418, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(fr) {
      var n = N[stepAt(fr, N.length, STEP)];
      if (n === ui.n) return;
      ui.n = n;
      ui.p.forEach(function (p) {
        var r = uniformSum(recip, 1, 2, n, p.tag);
        p.rects.setAttribute('d', rectsD(p.P, r.rects));
        while (p.dots.firstChild) p.dots.removeChild(p.dots.firstChild);
        if (n <= 16) r.rects.forEach(function (q) { var c = dot(p.dots, 3, WARM); setPos(c, p.P.x(q[0] + p.tag * r.dx), p.P.y(q[2])); });
        p.s.textContent = 'S = ' + num(r.sum, 6);
        p.e.textContent = 'S − ln 2 = ' + signed(r.sum - LN2, 6);
      });
      ui.readout.textContent = 'n = ' + n + '      Δx = 1/n = ' + num(1 / n, 6) + '      ln 2 = ' + num(LN2, 6);
      ui.caption.textContent = n < 8 ? 'The three sums differ, because the heights are read at different points'
        : 'As n grows all three sums approach the same number, ln 2';
    }
    return { frames: END, poster: Math.round(2.5 * STEP * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Riemann sums over non-uniform partitions with arbitrary tags: sin x on [0, pi]
     ===================================================================== */

  scenes['riemann-partition'] = function () {
    var HEIGHT = 600, N = [4, 8, 16, 32, 64, 128, 256], STEP = 2, SEED = 11;
    var P = new Plot({ x: 72, y: 50, w: 476, h: 320 }, -0.1, Math.PI + 0.1, 0, 1.12);
    var END = Math.round((N.length * STEP + 1.6) * FPS), ui = { n: 0 };

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, 72, 20, 13, 'start', 'f(x) = sin x on [0, π]: unequal subintervals, sample point anywhere in each');
      ui.rects = el('path', { fill: ACC, 'fill-opacity': 0.16, stroke: ACC, 'stroke-width': 1 }, svg);
      ui.wide = el('path', { fill: WARM, 'fill-opacity': 0.35, stroke: WARM, 'stroke-width': 1 }, svg);
      P.axes(svg, [{ v: Math.PI, l: 'π' }], [{ v: 1, l: '1' }], 'x', 'y');
      el('path', { d: fnD(Math.sin, 0, Math.PI, 200, P.fx(), P.fy()), fill: 'none', stroke: INK, 'stroke-width': 2.2 }, svg);
      ui.ticks = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1 }, svg);
      ui.dots = el('g', null, svg);
      txt(svg, 72, 426, 12, 'start', 'widest subinterval (its width is the norm ‖P‖ of the partition)', { fill: WARM });
      ui.readout = txt(svg, 72, 462, 13, 'start', '');
      ui.readout2 = txt(svg, 72, 486, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(fr) {
      var n = N[stepAt(fr, N.length, STEP)];
      if (n === ui.n) return;
      ui.n = n;
      var r = taggedPartition(Math.sin, 0, Math.PI, n, SEED), d = '', y0 = P.y(0);
      ui.rects.setAttribute('d', rectsD(P, r.rects)); ui.rects.setAttribute('stroke-width', n > 64 ? 0.4 : 1);
      ui.wide.setAttribute('d', rectsD(P, [r.rects[r.wide]]));
      r.xs.forEach(function (x) { d += 'M' + P.x(x).toFixed(1) + ' ' + (y0 + 26).toFixed(1) + 'v8'; });
      ui.ticks.setAttribute('d', d); ui.ticks.setAttribute('stroke-width', n > 64 ? 0.5 : 1);
      while (ui.dots.firstChild) ui.dots.removeChild(ui.dots.firstChild);
      if (n <= 32) r.tags.forEach(function (t) { setPos(dot(ui.dots, 3, WARM), P.x(t[0]), P.y(t[1])); });
      ui.readout.textContent = 'n = ' + n + '      ‖P‖ = ' + num(r.mesh, 4) + '      Riemann sum S = ' + num(r.sum, 6);
      ui.readout2.textContent = 'S − 2 = ' + signed(r.sum - 2, 6) + '      (exact value of the integral: 2)';
      ui.caption.textContent = n < 16 ? 'Any partition and any sample points give a Riemann sum'
        : 'What must shrink is the widest subinterval: as ‖P‖ → 0 the sums approach 2';
    }
    return { frames: END, poster: Math.round(1.5 * STEP * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Signed area: midpoint sums of x^2 - 1 on [0, 2]
     ===================================================================== */

  scenes['signed-area'] = function () {
    var HEIGHT = 600, N = [2, 4, 8, 16, 32, 64, 128], STEP = 2;
    var P = new Plot({ x: 72, y: 44, w: 476, h: 350 }, -0.15, 2.15, -1.3, 3.3);
    var END = Math.round((N.length * STEP + 1.6) * FPS), ui = { n: 0 };

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, 72, 20, 13, 'start', 'f(x) = x² − 1 on [0, 2]: where f < 0 the terms f(x) Δx are negative');
      ui.pos = el('path', { fill: ACC, 'fill-opacity': 0.16, stroke: ACC, 'stroke-width': 1 }, svg);
      ui.neg = el('path', { fill: WARM, 'fill-opacity': 0.3, stroke: WARM, 'stroke-width': 1 }, svg);
      P.axes(svg, [1, 2], [-1, 1, 2, 3], 'x', 'y');
      el('path', { d: fnD(para, 0, 2, 200, P.fx(), P.fy()), fill: 'none', stroke: INK, 'stroke-width': 2.2 }, svg);
      txt(svg, P.x(1.72), P.y(0.6), 20, 'middle', '+', halo({ fill: ACC }));
      txt(svg, P.x(0.4), P.y(-0.4), 20, 'middle', '−', halo({ fill: WARM }));
      ui.readout = txt(svg, 72, 462, 13, 'start', '');
      ui.readout2 = txt(svg, 72, 486, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(fr) {
      var n = N[stepAt(fr, N.length, STEP)];
      if (n === ui.n) return;
      ui.n = n;
      var r = uniformSum(para, 0, 2, n, 0.5), pos = [], neg = [], sp = 0, sn = 0;
      r.rects.forEach(function (q) { if (q[2] >= 0) { pos.push(q); sp += q[2] * r.dx; } else { neg.push(q); sn += q[2] * r.dx; } });
      ui.pos.setAttribute('d', rectsD(P, pos)); ui.neg.setAttribute('d', rectsD(P, neg));
      ui.pos.setAttribute('stroke-width', n > 32 ? 0.4 : 1); ui.neg.setAttribute('stroke-width', n > 32 ? 0.4 : 1);
      ui.readout.textContent = 'n = ' + n + '      positive terms = ' + signed(sp, 6) + '      negative terms = ' + num(sn, 6);
      ui.readout2.textContent = 'midpoint sum = ' + num(r.sum, 6) + '      limit = 4/3 − 2/3 = 2/3 = ' + num(2 / 3, 6);
      ui.caption.textContent = n < 16 ? 'The sum adds heights with their signs, not areas'
        : 'The definite integral is the area above the axis minus the area below it';
    }
    return { frames: END, poster: Math.round(2.5 * STEP * FPS), height: HEIGHT, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
