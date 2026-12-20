/*
 * NotesViz trigonometric identity scenes (NOTE 12-40-02, 12-40-03, 12-40-04). Load after
 * notesviz.js; uses its player shell and helpers (NotesViz.util) and mounts the players again.
 * Every length and value on screen is computed here from coordinates on the unit circle.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, smooth = U.smooth, seg = U.seg;
  var fnD = U.fnD, polyD = U.polyD;
  var FPS = U.FPS, W = U.W;
  var PI = Math.PI, TAU = 2 * Math.PI, D2R = Math.PI / 180;
  var WARM = 'var(--nv-warm)', ACC = 'var(--nv-accent)', INK = 'var(--nv-ink)';

  /* ---------- helpers ---------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function setLine(n, x1, y1, x2, y2) { n.setAttribute('x1', x1.toFixed(1)); n.setAttribute('y1', y1.toFixed(1)); n.setAttribute('x2', x2.toFixed(1)); n.setAttribute('y2', y2.toFixed(1)); }
  function setPos(n, x, y) { n.setAttribute('cx', x.toFixed(1)); n.setAttribute('cy', y.toFixed(1)); }
  function setXY(n, x, y) { n.setAttribute('x', x.toFixed(1)); n.setAttribute('y', y.toFixed(1)); }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function deg(t) { return num(t / D2R, 1) + '°'; }
  // value of a quotient whose denominator may vanish
  function quot(n, d) { return Math.abs(d) < 0.02 ? 'undefined' : Math.abs(n / d) > 99 ? (n / d > 0 ? '' : '−') + 'large' : num(n / d, 3); }
  function line(parent, attrs) { return el('line', Object.assign({ stroke: INK, 'stroke-width': 1.1 }, attrs || {}), parent); }
  function dot(parent, r, fill) { return el('circle', { r: r || 4.5, fill: fill || INK }, parent); }
  function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }

  // Equal-scale map: origin at (cx, cy) in screen px, s px per unit
  function Map(cx, cy, s) { this.cx = cx; this.cy = cy; this.s = s; }
  Map.prototype.x = function (x) { return this.cx + this.s * x; };
  Map.prototype.y = function (y) { return this.cy - this.s * y; };
  Map.prototype.p = function (q) { return [this.x(q[0]), this.y(q[1])]; };

  function arcD(m, r, a0, a1, ox, oy) {
    var n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.05)), pts = [];
    ox = ox || 0; oy = oy || 0;
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; pts.push([m.x(ox + r * Math.cos(a)), m.y(oy + r * Math.sin(a))]); }
    return polyD(pts);
  }
  function mline(n, m, a, b) { setLine(n, m.x(a[0]), m.y(a[1]), m.x(b[0]), m.y(b[1])); }
  function mpos(n, m, a) { setPos(n, m.x(a[0]), m.y(a[1])); }

  // Arrow = line + triangular head, both updated per frame
  function arrow(parent, colour, width) {
    return { l: line(parent, { stroke: colour, 'stroke-width': width || 2.2 }), h: el('path', { fill: colour }, parent) };
  }
  function setArrow(a, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, hl = 10, hw = 4.5;
    setLine(a.l, x1, y1, x2 - ux * hl * 0.8, y2 - uy * hl * 0.8);
    a.h.setAttribute('d', polyD([[x2, y2], [x2 - ux * hl - uy * hw, y2 - uy * hl + ux * hw], [x2 - ux * hl + uy * hw, y2 - uy * hl - ux * hw]]) + 'Z');
  }

  function axes(parent, m, x0, x1, y0, y1) {
    line(parent, { x1: m.x(x0), y1: m.cy, x2: m.x(x1), y2: m.cy, 'stroke-opacity': 0.6 });
    line(parent, { x1: m.cx, y1: m.y(y0), x2: m.cx, y2: m.y(y1), 'stroke-opacity': 0.6 });
  }
  function circleBase(parent, m, ext) {
    axes(parent, m, -ext, ext, -ext, ext);
    el('circle', { cx: m.cx, cy: m.cy, r: m.s, fill: 'none', stroke: INK, 'stroke-width': 1.4 }, parent);
  }
  function readouts(svg, y0, n, dy) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(txt(svg, 40, y0 + (dy || 24) * i, 13, 'start', ''));
    return out;
  }
  // back-and-forth parameter: a -> b over [f0, f1], then b -> c over [f1, f2]
  function swing(f, f0, f1, f2, a, b, c) { return f < f1 ? lerp(a, b, smooth(seg(f, f0, f1))) : lerp(b, c, smooth(seg(f, f1, f2))); }

  /* =====================================================================
     12-40-02  All six functions as segment lengths
     ===================================================================== */

  scenes['trig-six-segments'] = function () {
    var HEIGHT = 690, m = new Map(70, 470, 185);
    var END = 16 * FPS, ui = {};
    function thetaAt(f) { return swing(f, FPS, 8 * FPS, 14 * FPS, 28 * D2R, 62 * D2R, 40 * D2R); }

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      axes(svg, m, -0.08, 2.5, -0.08, 2.35);
      txt(svg, m.x(2.5) + 6, m.cy, 12, 'start', 'x'); txt(svg, m.cx, m.y(2.35) - 9, 12, 'middle', 'y');
      el('path', { d: arcD(m, 1, 0, PI / 2), fill: 'none', stroke: INK, 'stroke-width': 1.3, 'stroke-opacity': 0.55 }, svg);
      line(svg, { x1: m.x(1), y1: m.y(-0.05), x2: m.x(1), y2: m.y(2.3), 'stroke-dasharray': '5 4', 'stroke-opacity': 0.5 });
      line(svg, { x1: m.x(-0.05), y1: m.y(1), x2: m.x(2.45), y2: m.y(1), 'stroke-dasharray': '5 4', 'stroke-opacity': 0.5 });
      txt(svg, m.x(1) + 5, m.y(2.3) + 2, 11, 'start', 'x = 1', { 'fill-opacity': 0.75 });
      txt(svg, m.x(2.45) + 4, m.y(1) - 10, 11, 'end', 'y = 1', { 'fill-opacity': 0.75 });
      ui.ray = line(svg, { 'stroke-width': 1.3 });
      ui.ang = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.cot = line(svg, { stroke: ACC, 'stroke-width': 3.4, 'stroke-opacity': 0.75 });
      ui.tan = line(svg, { stroke: WARM, 'stroke-width': 3.4, 'stroke-opacity': 0.75 });
      ui.op = line(svg, { 'stroke-width': 2.6 });
      ui.cos = line(svg, { stroke: ACC, 'stroke-width': 3.4 });
      ui.sin = line(svg, { stroke: WARM, 'stroke-width': 3.4 });
      ui.pts = {};
      ['O', 'Q', 'A', 'B', 'P', 'T', 'C'].forEach(function (k) { ui.pts[k] = { d: dot(svg, 3.8), l: txt(svg, 0, 0, 13, 'middle', k, halo({ 'font-style': 'italic' })) }; });
      ui.lab = {
        cos: txt(svg, 0, 0, 12, 'middle', 'cos θ', halo({ fill: ACC })), sin: txt(svg, 0, 0, 12, 'end', 'sin θ', halo({ fill: WARM })),
        tan: txt(svg, 0, 0, 12, 'start', 'tan θ', halo({ fill: WARM })), cot: txt(svg, 0, 0, 12, 'middle', 'cot θ', halo({ fill: ACC }))
      };
      ui.r = readouts(svg, 524, 5);
      ui.caption = txt(svg, W / 2, HEIGHT - 22, 13, 'middle', '');
    }
    function put(k, q, dx, dy) { mpos(ui.pts[k].d, m, q); setXY(ui.pts[k].l, m.x(q[0]) + dx, m.y(q[1]) + dy); }
    function draw(f) {
      var t = thetaAt(f), c = Math.cos(t), s = Math.sin(t);
      var O = [0, 0], Q = [c, 0], A = [1, 0], B = [0, 1], P = [c, s], T = [1, s / c], C = [c / s, 1];
      var far = dist(O, T) > dist(O, C) ? T : C;
      mline(ui.ray, m, O, far); mline(ui.op, m, O, P);
      mline(ui.cos, m, O, Q); mline(ui.sin, m, Q, P); mline(ui.tan, m, A, T); mline(ui.cot, m, B, C);
      ui.ang.setAttribute('d', arcD(m, 0.2, 0, t));
      put('O', O, -12, 13); put('Q', Q, 0, 15); put('A', A, 10, 15); put('B', B, -13, 0);
      put('P', P, -11, -11); put('T', T, 13, 0); put('C', C, 0, -14);
      setXY(ui.lab.cos, m.x(c / 2), m.cy - 11); setXY(ui.lab.sin, m.x(c) - 7, m.y(s / 2));
      setXY(ui.lab.tan, m.x(1) + 8, m.y(s / c / 2)); setXY(ui.lab.cot, m.x(c / s / 2), m.y(1) - 12);
      var OQ = dist(O, Q), QP = dist(Q, P), AT = dist(A, T), OT = dist(O, T), BC = dist(B, C), OC = dist(O, C);
      ui.r[0].textContent = 'θ = ' + deg(t) + '      OQ = cos θ = ' + num(OQ, 3) + '      QP = sin θ = ' + num(QP, 3);
      ui.r[1].textContent = 'AT = tan θ = ' + num(AT, 3) + '      OT = sec θ = ' + num(OT, 3) + '      BC = cot θ = ' + num(BC, 3) + '      OC = csc θ = ' + num(OC, 3);
      ui.r[2].textContent = 'triangle OQP:  cos²θ + sin²θ = ' + num(OQ * OQ, 3) + ' + ' + num(QP * QP, 3) + ' = ' + num(OQ * OQ + QP * QP, 3);
      ui.r[3].textContent = 'triangle OAT:  1 + tan²θ = ' + num(1 + AT * AT, 3) + '      sec²θ = ' + num(OT * OT, 3);
      ui.r[4].textContent = 'triangle CBO:  1 + cot²θ = ' + num(1 + BC * BC, 3) + '      csc²θ = ' + num(OC * OC, 3);
      ui.caption.textContent = f < 8 * FPS ? 'Triangles OQP, OAT, CBO share the angle θ: all three are similar'
        : 'Pythagoras on each triangle gives one of the three identities';
    }
    return { frames: END, poster: 5 * FPS, height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     12-40-02  Even and odd: mirror in the x-axis
     ===================================================================== */

  scenes['trig-even-odd'] = function () {
    var HEIGHT = 650, m = new Map(300, 200, 140);
    var RUN0 = FPS, RUN1 = 15 * FPS, END = 17 * FPS, T0 = 35 * D2R, ui = {};
    function thetaAt(f) { return T0 + TAU * seg(f, RUN0, RUN1); }

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      circleBase(svg, m, 1.25);
      txt(svg, m.x(1.25) + 6, m.cy, 12, 'start', 'x'); txt(svg, m.cx, m.y(1.25) - 9, 12, 'middle', 'y');
      ui.a1 = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.a2 = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.1 }, svg);
      ui.cos = line(svg, { stroke: ACC, 'stroke-width': 3.2 });
      ui.up = line(svg, { stroke: WARM, 'stroke-width': 3.2 });
      ui.dn = line(svg, { stroke: WARM, 'stroke-width': 3.2, 'stroke-dasharray': '5 4' });
      ui.r1 = line(svg, { 'stroke-width': 1.5 }); ui.r2 = line(svg, { stroke: ACC, 'stroke-width': 1.5 });
      ui.p = dot(svg, 5.5, INK); ui.q = dot(svg, 5, ACC);
      ui.pl = txt(svg, 0, 0, 12, 'start', 'P(θ)', halo()); ui.ql = txt(svg, 0, 0, 12, 'start', 'P(−θ)', halo({ fill: ACC }));
      ui.r = readouts(svg, 410, 5);
      ui.caption = txt(svg, W / 2, HEIGHT - 22, 13, 'middle', '');
    }
    function draw(f) {
      var t = thetaAt(f), c = Math.cos(t), s = Math.sin(t), c2 = Math.cos(-t), s2 = Math.sin(-t);
      mline(ui.r1, m, [0, 0], [c, s]); mline(ui.r2, m, [0, 0], [c2, s2]);
      mline(ui.cos, m, [0, 0], [c, 0]); mline(ui.up, m, [c, 0], [c, s]); mline(ui.dn, m, [c, 0], [c2, s2]);
      mpos(ui.p, m, [c, s]); mpos(ui.q, m, [c2, s2]);
      ui.a1.setAttribute('d', arcD(m, 0.2, 0, t)); ui.a2.setAttribute('d', arcD(m, 0.28, 0, -t));
      var side = c >= 0 ? 1 : -1;
      [[ui.pl, s], [ui.ql, s2]].forEach(function (a) {
        a[0].setAttribute('text-anchor', side > 0 ? 'start' : 'end');
        setXY(a[0], m.x(c) + side * 10, m.y(a[1]) + (a[1] >= 0 ? -12 : 12));
      });
      ui.r[0].textContent = 'θ = ' + deg(t) + '      P(θ) = (' + num(c, 3) + ', ' + num(s, 3) + ')      P(−θ) = (' + num(c2, 3) + ', ' + num(s2, 3) + ')';
      ui.r[1].textContent = 'cos(−θ) = ' + num(c2, 3) + ' = cos θ            sin(−θ) = ' + num(s2, 3) + ' = −sin θ';
      ui.r[2].textContent = 'tan(−θ) = ' + quot(s2, c2) + ' = −tan θ            cot(−θ) = ' + quot(c2, s2) + ' = −cot θ';
      ui.r[3].textContent = 'sec(−θ) = ' + quot(1, c2) + ' = sec θ            csc(−θ) = ' + quot(1, s2) + ' = −csc θ';
      ui.r[4].textContent = 'cos θ = ' + num(c, 3) + '      sin θ = ' + num(s, 3) + '      tan θ = ' + quot(s, c);
      ui.caption.textContent = 'P(−θ) is the mirror image of P(θ) in the x-axis: same x, opposite y';
    }
    return { frames: END, poster: RUN0, height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     12-40-02  Cofunction: mirror in the line y = x
     ===================================================================== */

  scenes['trig-cofunction'] = function () {
    var HEIGHT = 650, m = new Map(300, 200, 140);
    var RUN0 = FPS, RUN1 = 15 * FPS, END = 17 * FPS, T0 = 25 * D2R, ui = {};
    function thetaAt(f) { return T0 + TAU * seg(f, RUN0, RUN1); }

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      circleBase(svg, m, 1.25);
      txt(svg, m.x(1.25) + 6, m.cy, 12, 'start', 'x'); txt(svg, m.cx, m.y(1.25) - 9, 12, 'middle', 'y');
      line(svg, { x1: m.x(-1.2), y1: m.y(-1.2), x2: m.x(1.2), y2: m.y(1.2), 'stroke-dasharray': '6 4', 'stroke-opacity': 0.65 });
      txt(svg, m.x(1.2) + 6, m.y(1.2), 12, 'start', 'y = x', halo({ 'fill-opacity': 0.8 }));
      ui.a1 = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.a2 = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '3 3' }, svg);
      ui.link = line(svg, { 'stroke-dasharray': '3 3', 'stroke-opacity': 0.6 });
      ui.pc = line(svg, { stroke: ACC, 'stroke-width': 3.2 }); ui.ps = line(svg, { stroke: WARM, 'stroke-width': 3.2 });
      ui.qc = line(svg, { stroke: ACC, 'stroke-width': 3.2 }); ui.qs = line(svg, { stroke: WARM, 'stroke-width': 3.2 });
      ui.r1 = line(svg, { 'stroke-width': 1.5 }); ui.r2 = line(svg, { 'stroke-width': 1.5, 'stroke-opacity': 0.6 });
      ui.p = dot(svg, 5.5, INK); ui.q = dot(svg, 5.5, INK);
      ui.pl = txt(svg, 0, 0, 12, 'start', 'P(θ)', halo()); ui.ql = txt(svg, 0, 0, 12, 'start', 'P(π/2 − θ)', halo());
      ui.r = readouts(svg, 410, 5);
      ui.caption = txt(svg, W / 2, HEIGHT - 22, 13, 'middle', '');
    }
    function draw(f) {
      var t = thetaAt(f), c = Math.cos(t), s = Math.sin(t), t2 = PI / 2 - t, c2 = Math.cos(t2), s2 = Math.sin(t2);
      mline(ui.r1, m, [0, 0], [c, s]); mline(ui.r2, m, [0, 0], [c2, s2]); mline(ui.link, m, [c, s], [c2, s2]);
      mline(ui.pc, m, [0, 0], [c, 0]); mline(ui.ps, m, [c, 0], [c, s]);
      mline(ui.qc, m, [0, 0], [0, s2]); mline(ui.qs, m, [0, s2], [c2, s2]);
      mpos(ui.p, m, [c, s]); mpos(ui.q, m, [c2, s2]);
      ui.a1.setAttribute('d', arcD(m, 0.22, 0, t)); ui.a2.setAttribute('d', arcD(m, 0.3, PI / 2, PI / 2 - t));
      [[ui.pl, c, s], [ui.ql, c2, s2]].forEach(function (a) {
        a[0].setAttribute('text-anchor', a[1] >= 0 ? 'start' : 'end');
        setXY(a[0], m.x(1.1 * a[1]) + (a[1] >= 0 ? 6 : -6), m.y(1.1 * a[2]) + (a[2] >= 0 ? -6 : 6));
      });
      ui.r[0].textContent = 'θ = ' + deg(t) + '      P(θ) = (' + num(c, 3) + ', ' + num(s, 3) + ')      P(π/2 − θ) = (' + num(c2, 3) + ', ' + num(s2, 3) + ')';
      ui.r[1].textContent = 'sin(π/2 − θ) = ' + num(s2, 3) + ' = cos θ            cos(π/2 − θ) = ' + num(c2, 3) + ' = sin θ';
      ui.r[2].textContent = 'tan(π/2 − θ) = ' + quot(s2, c2) + ' = cot θ            cot(π/2 − θ) = ' + quot(c2, s2) + ' = tan θ';
      ui.r[3].textContent = 'sec(π/2 − θ) = ' + quot(1, c2) + ' = csc θ            csc(π/2 − θ) = ' + quot(1, s2) + ' = sec θ';
      ui.r[4].textContent = 'cot θ = ' + quot(c, s) + '      tan θ = ' + quot(s, c) + '      csc θ = ' + quot(1, s) + '      sec θ = ' + quot(1, c);
      ui.caption.textContent = 'The mirror in y = x swaps the two coordinates: (x, y) → (y, x)';
    }
    return { frames: END, poster: RUN0, height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     12-40-02  Logical dependency of the 45 identities
     ===================================================================== */

  scenes['trig-identity-map'] = function () {
    var HEIGHT = 640, STEP = 1.3 * FPS;
    var N = {
      def: { x: 300, y: 50, w: 300, t: ['Unit circle', 'P(θ) = (cos θ, sin θ)'], at: 0 },
      quo: { x: 105, y: 150, w: 170, t: ['Quotient (2)', 'Reciprocal (6)'], at: 1 },
      pyt: { x: 300, y: 150, w: 150, t: ['Pythagorean (3)'], at: 2 },
      sym: { x: 495, y: 150, w: 170, t: ['Even / odd (6)', 'Cofunction (6)'], at: 3 },
      cdf: { x: 300, y: 250, w: 190, t: ['cos(θ − φ)', 'equal chords'], at: 4, key: true },
      sum: { x: 300, y: 350, w: 190, t: ['cos(θ + φ)', 'sin(θ ± φ)'], at: 5 },
      tan: { x: 505, y: 350, w: 130, t: ['tan(θ ± φ)'], at: 6 },
      dbl: { x: 300, y: 450, w: 160, t: ['Double angle (5)'], at: 7 },
      hlf: { x: 505, y: 450, w: 150, t: ['Half angle (3)'], at: 8 },
      p2s: { x: 100, y: 450, w: 170, t: ['Product → sum (4)'], at: 9 },
      s2p: { x: 100, y: 540, w: 170, t: ['Sum → product (4)'], at: 10 }
    };
    var E = [['def', 'quo'], ['def', 'pyt'], ['def', 'sym'], ['pyt', 'cdf'], ['cdf', 'sum'], ['sym', 'sum', 'v', 440, 384], ['sum', 'tan', 'h'],
      ['sum', 'dbl'], ['dbl', 'hlf', 'h'], ['sum', 'p2s'], ['p2s', 's2p']];
    var CAP = ['Everything starts from one definition', 'Quotient and reciprocal identities restate the definition',
      'The point lies on x² + y² = 1', 'Mirrors in the x-axis and in the line y = x',
      'Key step: a rotation keeps the length of a chord', 'Replace φ by −φ, then use the cofunction identities',
      'Divide sin(θ ± φ) by cos(θ ± φ): the quotient identity', 'Set φ = θ', 'Solve cos 2θ for sin²θ and for cos²θ',
      'Add or subtract a sum formula and a difference formula', 'Substitute u = (θ + φ)/2, v = (θ − φ)/2: 45 identities in all'];
    var ui = { nodes: [], edges: [] };
    function hh(n) { return n.t.length > 1 ? 50 : 34; }

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      E.forEach(function (e) {
        var a = N[e[0]], b = N[e[1]], g = el('g', null, svg), ar = arrow(g, INK, 1.2), x1, y1, x2, y2;
        if (e[2] === 'h') { x1 = a.x + a.w / 2; y1 = a.y; x2 = b.x - b.w / 2 - 2; y2 = b.y; }
        else {
          y1 = a.y + hh(a) / 2; y2 = b.y - hh(b) / 2 - 2;
          x1 = a.x + Math.max(-a.w / 2 + 14, Math.min(a.w / 2 - 14, (b.x - a.x) * 0.45));
          x2 = b.x + Math.max(-b.w / 2 + 14, Math.min(b.w / 2 - 14, (a.x - b.x) * 0.2));
          if (e[3]) { x1 = e[3]; x2 = e[4]; }
        }
        setArrow(ar, x1, y1, x2, y2);
        ui.edges.push({ g: g, at: Math.max(a.at, b.at) });
      });
      Object.keys(N).forEach(function (k) {
        var n = N[k], h = hh(n), g = el('g', null, svg);
        if (n.key) el('rect', { x: n.x - n.w / 2, y: n.y - h / 2, width: n.w, height: h, rx: 5, fill: 'var(--nv-paper)' }, g);
        el('rect', { x: n.x - n.w / 2, y: n.y - h / 2, width: n.w, height: h, rx: 5, fill: n.key ? ACC : 'var(--nv-paper)', 'fill-opacity': n.key ? 0.14 : 1, stroke: n.key ? ACC : INK, 'stroke-width': n.key || k === 'def' ? 1.8 : 1.1 }, g);
        n.t.forEach(function (s, i) { txt(g, n.x, n.y + (i - (n.t.length - 1) / 2) * 18, 12.5, 'middle', s); });
        ui.nodes.push({ g: g, at: n.at });
      });
      ui.caption = txt(svg, W / 2, HEIGHT - 22, 13, 'middle', '');
    }
    function draw(f) {
      var k = Math.min(10, Math.floor(f / STEP));
      ui.nodes.forEach(function (n) { show(n.g, n.at <= k); n.g.setAttribute('opacity', n.at === k ? smooth((f - k * STEP) / (0.4 * FPS)).toFixed(2) : 1); });
      ui.edges.forEach(function (e) { show(e.g, e.at <= k); e.g.setAttribute('opacity', e.at === k ? smooth((f - k * STEP) / (0.4 * FPS)).toFixed(2) : 1); });
      ui.caption.textContent = CAP[k];
    }
    return { frames: Math.round(11 * STEP + 2 * FPS), poster: Math.round(11 * STEP + FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     12-40-03  cos(θ − φ): a rotation keeps the chord
     ===================================================================== */

  scenes['trig-chord-rotation'] = function () {
    var HEIGHT = 640, m = new Map(300, 195, 135);
    var ROT0 = 2 * FPS, ROT1 = 7 * FPS, VAR0 = 9 * FPS, VAR1 = 16 * FPS, END = 18 * FPS, ui = {};
    function angles(f) {
      var u = smooth(seg(f, VAR0, VAR1));
      return { th: lerp(125, 215, u) * D2R, ph: lerp(40, 75, u) * D2R, k: smooth(seg(f, ROT0, ROT1)) };
    }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      circleBase(svg, m, 1.3);
      txt(svg, m.x(1.3) + 6, m.cy, 12, 'start', 'x'); txt(svg, m.cx, m.y(1.3) - 9, 12, 'middle', 'y');
      ui.w0 = el('path', { fill: INK, 'fill-opacity': 0.06 }, svg);
      ui.w1 = el('path', { fill: ACC, 'fill-opacity': 0.1 }, svg);
      ui.oa = line(svg, { 'stroke-opacity': 0.7 }); ui.ob = line(svg, { 'stroke-opacity': 0.7 });
      ui.od = line(svg, { stroke: ACC, 'stroke-opacity': 0.8 }); ui.oc = line(svg, { stroke: ACC, 'stroke-opacity': 0.8 });
      ui.ab = line(svg, { 'stroke-width': 3.2 });
      ui.dc = line(svg, { stroke: ACC, 'stroke-width': 3.2 });
      ui.arc = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, svg);
      ui.A = dot(svg, 5); ui.B = dot(svg, 5); ui.D = dot(svg, 5, ACC); ui.C = dot(svg, 5, ACC);
      ui.Al = txt(svg, 0, 0, 12, 'middle', 'A = P(θ)', halo()); ui.Bl = txt(svg, 0, 0, 12, 'middle', 'B = P(φ)', halo());
      ui.Dl = txt(svg, 0, 0, 12, 'middle', '', halo({ fill: ACC })); ui.Cl = txt(svg, 0, 0, 12, 'middle', '', halo({ fill: ACC }));
      ui.r = readouts(svg, 410, 5);
      ui.caption = txt(svg, W / 2, HEIGHT - 22, 13, 'middle', '');
    }
    function P(a) { return [Math.cos(a), Math.sin(a)]; }
    function lab(n, a, r) { setXY(n, m.x(r * Math.cos(a)), m.y(r * Math.sin(a))); }
    function wedge(n, a0, a1) { n.setAttribute('d', 'M' + m.cx + ' ' + m.cy + 'L' + arcD(m, 1, a0, a1).slice(1) + 'Z'); }
    function draw(f) {
      var s = angles(f), th = s.th, ph = s.ph, k = s.k, on = f >= ROT0, done = k >= 1;
      var A = P(th), B = P(ph), D = P(th - k * ph), C = P(ph - k * ph);
      mline(ui.oa, m, [0, 0], A); mline(ui.ob, m, [0, 0], B); mline(ui.ab, m, A, B);
      mline(ui.od, m, [0, 0], D); mline(ui.oc, m, [0, 0], C); mline(ui.dc, m, D, C);
      wedge(ui.w0, ph, th); wedge(ui.w1, ph - k * ph, th - k * ph);
      mpos(ui.A, m, A); mpos(ui.B, m, B); mpos(ui.D, m, D); mpos(ui.C, m, C);
      lab(ui.Al, th, 1.24); lab(ui.Bl, ph, 1.26); lab(ui.Dl, th - k * ph, 1.24); lab(ui.Cl, ph - k * ph - 0.12, 1.3);
      ui.Dl.textContent = done ? 'D = P(θ − φ)' : 'D'; ui.Cl.textContent = done ? 'C = (1, 0)' : 'C';
      ui.arc.setAttribute('d', k > 0.01 ? arcD(m, 1.1, ph, ph - k * ph) : '');
      [ui.od, ui.oc, ui.dc, ui.w1, ui.D, ui.C, ui.Dl, ui.Cl, ui.arc].forEach(function (n) { show(n, on); });
      var ab = dist(A, B), dc = dist(D, C), d = th - ph;
      var rhs = Math.cos(th) * Math.cos(ph) + Math.sin(th) * Math.sin(ph);
      ui.r[0].textContent = 'θ = ' + deg(th) + '      φ = ' + deg(ph) + '      θ − φ = ' + deg(d);
      ui.r[1].textContent = 'AB = ' + num(ab, 3) + (on ? '      DC = ' + num(dc, 3) + (done ? '' : '      (turned by ' + deg(-k * ph) + ')') : '');
      ui.r[2].textContent = 'AB² = 2 − 2(cos θ cos φ + sin θ sin φ) = ' + num(ab * ab, 3);
      ui.r[3].textContent = done ? 'DC² = 2 − 2 cos(θ − φ) = ' + num(dc * dc, 3) : '';
      ui.r[4].textContent = done ? 'cos θ cos φ + sin θ sin φ = ' + num(rhs, 3) + '      cos(θ − φ) = ' + num(Math.cos(d), 3) : '';
      ui.caption.textContent = !on ? 'Chord AB joins the points at angles θ and φ'
        : !done ? 'Turn the whole circle by −φ: the chord keeps its length'
        : f < VAR0 ? 'B has landed on (1, 0) and A on the point at angle θ − φ'
        : 'The two chords stay equal for every pair of angles';
    }
    return { frames: END, poster: Math.round(8 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     12-40-03  Sum formulas from two stacked right triangles (acute angles)
     ===================================================================== */

  scenes['trig-stacked-triangles'] = function () {
    var HEIGHT = 640, m = new Map(110, 430, 370);
    var END = 15 * FPS, ui = {};
    function angles(f) {
      return { a: swing(f, FPS, 7 * FPS, 13 * FPS, 22, 40, 30) * D2R, b: swing(f, FPS, 7 * FPS, 13 * FPS, 36, 22, 28) * D2R };
    }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      line(svg, { x1: m.x(-0.08), y1: m.cy, x2: m.x(1.15), y2: m.cy, 'stroke-opacity': 0.6 });
      line(svg, { x1: m.cx, y1: m.y(-0.05), x2: m.cx, y2: m.y(1.08), 'stroke-opacity': 0.6 });
      ui.fill1 = el('path', { fill: ACC, 'fill-opacity': 0.07 }, svg); ui.fill2 = el('path', { fill: WARM, 'fill-opacity': 0.07 }, svg);
      ui.drop = line(svg, { 'stroke-dasharray': '4 4', 'stroke-opacity': 0.55 });
      ui.of = line(svg, { stroke: ACC, 'stroke-width': 3.2 }); ui.hb = line(svg, { stroke: ACC, 'stroke-width': 3.2 });
      ui.bf = line(svg, { stroke: WARM, 'stroke-width': 3.2 }); ui.ah = line(svg, { stroke: WARM, 'stroke-width': 3.2 });
      ui.ob = line(svg, { 'stroke-width': 1.6 }); ui.ba = line(svg, { 'stroke-width': 1.6 }); ui.oa = line(svg, { 'stroke-width': 2.6 });
      ui.aa = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg); ui.ab = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.aA = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.sq = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1 }, svg);
      ui.O = dot(svg, 3.8); ui.A = dot(svg, 4.5); ui.B = dot(svg, 4.5); ui.H = dot(svg, 3.2);
      ui.t = {};
      [['O', 'middle', INK, 'O'], ['A', 'middle', INK, 'A'], ['B', 'start', INK, 'B'], ['H', 'end', INK, 'H'], ['al', 'start', INK, 'α'], ['be', 'start', INK, 'β'], ['aA', 'start', INK, 'α'],
        ['one', 'end', INK, '1'], ['cb', 'start', INK, 'cos β'], ['sb', 'start', INK, 'sin β'], ['of', 'middle', ACC, 'cos α cos β'], ['hb', 'middle', ACC, 'sin α sin β'],
        ['bf', 'start', WARM, 'sin α cos β'], ['ah', 'middle', WARM, 'cos α sin β']].forEach(function (d) {
        ui.t[d[0]] = txt(svg, 0, 0, 12, d[1], d[3], halo({ fill: d[2], 'font-style': d[3].length === 1 && d[3] !== '1' ? 'italic' : 'normal' }));
      });
      ui.r = readouts(svg, 496, 4);
      ui.caption = txt(svg, W / 2, HEIGHT - 22, 13, 'middle', '');
    }
    function at(k, q, dx, dy) { setXY(ui.t[k], m.x(q[0]) + dx, m.y(q[1]) + dy); }
    function draw(f) {
      var g = angles(f), a = g.a, b = g.b, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      var O = [0, 0], B = [cb * ca, cb * sa], A = [B[0] - sb * sa, B[1] + sb * ca], H = [A[0], B[1]], F = [B[0], 0], G = [A[0], 0];
      mline(ui.oa, m, O, A); mline(ui.ob, m, O, B); mline(ui.ba, m, B, A); mline(ui.drop, m, H, G);
      mline(ui.of, m, O, F); mline(ui.bf, m, F, B); mline(ui.ah, m, A, H); mline(ui.hb, m, H, B);
      ui.fill1.setAttribute('d', polyD([m.p(O), m.p(F), m.p(B)]) + 'Z'); ui.fill2.setAttribute('d', polyD([m.p(A), m.p(H), m.p(B)]) + 'Z');
      ui.aa.setAttribute('d', arcD(m, 0.2, 0, a)); ui.ab.setAttribute('d', arcD(m, 0.27, a, a + b));
      ui.aA.setAttribute('d', arcD(m, 0.1, -PI / 2, a - PI / 2, A[0], A[1]));
      var e = 0.035, u = [ca, sa], v = [-sa, ca]; // right-angle mark at B, between BO and BA
      ui.sq.setAttribute('d', polyD([m.p([B[0] - e * u[0], B[1] - e * u[1]]), m.p([B[0] - e * u[0] + e * v[0], B[1] - e * u[1] + e * v[1]]), m.p([B[0] + e * v[0], B[1] + e * v[1]])]));
      mpos(ui.O, m, O); mpos(ui.A, m, A); mpos(ui.B, m, B); mpos(ui.H, m, H);
      at('O', O, -12, 12); at('A', A, 0, -14); at('B', B, 10, -4); at('H', H, -8, 10);
      at('al', [0.24 * Math.cos(a / 2), 0.24 * Math.sin(a / 2)], 0, 0); at('be', [0.31 * Math.cos(a + b / 2), 0.31 * Math.sin(a + b / 2)], 0, 0);
      at('aA', [A[0] + 0.13 * Math.cos(a / 2 - PI / 2), A[1] + 0.13 * Math.sin(a / 2 - PI / 2)], -2, 0);
      at('one', [A[0] / 2, A[1] / 2], -10, -6); at('cb', [B[0] * 0.62, B[1] * 0.62], 6, 12);
      at('sb', [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], 9, -7);
      at('of', [F[0] / 2, 0], 0, 16); at('hb', [(H[0] + B[0]) / 2, B[1]], 0, 14); at('bf', [F[0], B[1] / 2], 8, 0);
      var ax = m.x(A[0]) - 10, ay = m.y((A[1] + H[1]) / 2); // AH label runs along the segment
      setXY(ui.t.ah, ax, ay); ui.t.ah.setAttribute('transform', 'rotate(-90 ' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ')');
      ui.r[0].textContent = 'α = ' + deg(a) + '      β = ' + deg(b) + '      α + β = ' + deg(a + b);
      ui.r[1].textContent = 'height of A = sin α cos β + cos α sin β = ' + num(B[1], 3) + ' + ' + num(A[1] - H[1], 3) + ' = ' + num(A[1], 3);
      ui.r[2].textContent = 'x of A = cos α cos β − sin α sin β = ' + num(F[0], 3) + ' − ' + num(B[0] - H[0], 3) + ' = ' + num(A[0], 3);
      ui.r[3].textContent = 'sin(α + β) = ' + num(Math.sin(a + b), 3) + '      cos(α + β) = ' + num(Math.cos(a + b), 3);
      ui.caption.textContent = 'A lies above B and to its left: sin adds, cos subtracts';
    }
    return { frames: END, poster: 4 * FPS, height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     12-40-03  sin 2θ = 2 sin θ cos θ: one isosceles triangle, two bases
     ===================================================================== */

  scenes['trig-double-area'] = function () {
    var HEIGHT = 600, S = 165, m1 = new Map(50, 200, S), m2 = new Map(390, 300, S);
    var END = 15 * FPS, ui = {};
    function thetaAt(f) { return swing(f, FPS, 8 * FPS, 13 * FPS, 22, 62, 35) * D2R; }
    function area(a, b, c) { return Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2; }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, 40, 20, 13, 'start', 'base UV, height OM'); txt(svg, 330, 20, 13, 'start', 'base OU, height from V');
      ui.arc1 = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.35 }, svg);
      ui.tri1 = el('path', { fill: ACC, 'fill-opacity': 0.1, stroke: INK, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, svg);
      ui.uv = line(svg, { stroke: WARM, 'stroke-width': 3.4 }); ui.om = line(svg, { stroke: ACC, 'stroke-width': 3.2 });
      ui.a1 = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.base2 = line(svg, { x1: m2.x(-0.75), y1: m2.cy, x2: m2.x(1.15), y2: m2.cy, 'stroke-opacity': 0.4 });
      ui.tri2 = el('path', { fill: ACC, 'fill-opacity': 0.1, stroke: INK, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, svg);
      ui.h2 = line(svg, { stroke: WARM, 'stroke-width': 3.2, 'stroke-dasharray': '6 3' });
      ui.ou = line(svg, { 'stroke-width': 3.2 });
      ui.a2 = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.t = {};
      [['O1', 'O', INK], ['U1', 'U', INK], ['V1', 'V', INK], ['M', 'M', INK], ['s1', 'sin θ', WARM], ['s2', 'sin θ', WARM], ['c1', 'cos θ', ACC], ['th', 'θ', INK], ['th2', 'θ', INK],
        ['O2', 'O', INK], ['U2', 'U', INK], ['V2', 'V', INK], ['h', 'sin 2θ', WARM], ['one', '1', INK], ['tt', '2θ', INK]].forEach(function (d) {
        ui.t[d[0]] = txt(svg, 0, 0, 12, 'middle', d[1], halo({ fill: d[2] }));
      });
      ui.r = readouts(svg, 440, 4);
      ui.caption = txt(svg, W / 2, HEIGHT - 22, 13, 'middle', '');
    }
    function at(k, m, q, dx, dy) { setXY(ui.t[k], m.x(q[0]) + dx, m.y(q[1]) + dy); }
    function draw(f) {
      var t = thetaAt(f), c = Math.cos(t), s = Math.sin(t);
      var O = [0, 0], Uu = [c, s], V = [c, -s], M = [c, 0];
      ui.arc1.setAttribute('d', arcD(m1, 1, -t - 0.25, t + 0.25));
      ui.tri1.setAttribute('d', polyD([m1.p(O), m1.p(Uu), m1.p(V)]) + 'Z');
      mline(ui.uv, m1, Uu, V); mline(ui.om, m1, O, M);
      ui.a1.setAttribute('d', arcD(m1, 0.14, -t, t));
      at('O1', m1, O, -12, 0); at('U1', m1, Uu, 8, -10); at('V1', m1, V, 8, 12); at('M', m1, M, 12, 0);
      at('s1', m1, [c, s / 2], 26, 0); at('s2', m1, [c, -s / 2], 26, 0); at('c1', m1, [0.68 * c, 0], 0, -11);
      at('th', m1, [0.21 * Math.cos(t / 2), 0.21 * Math.sin(t / 2)], 0, 0); at('th2', m1, [0.21 * Math.cos(t / 2), -0.21 * Math.sin(t / 2)], 0, 0);
      var U2 = [1, 0], V2 = [Math.cos(2 * t), Math.sin(2 * t)], F = [V2[0], 0];
      ui.tri2.setAttribute('d', polyD([m2.p(O), m2.p(U2), m2.p(V2)]) + 'Z');
      mline(ui.h2, m2, V2, F); mline(ui.ou, m2, O, U2);
      ui.a2.setAttribute('d', arcD(m2, 0.16, 0, 2 * t));
      at('O2', m2, O, -4, 14); at('U2', m2, U2, 8, 12); at('V2', m2, V2, 0, -13); at('one', m2, [0.5, 0], 0, 14);
      at('h', m2, [V2[0], V2[1] / 2], V2[0] > 0.45 ? -26 : 28, 0); at('tt', m2, [0.26 * Math.cos(t), 0.26 * Math.sin(t)], 0, 0);
      var A1 = area(O, Uu, V), A2 = area(O, U2, V2);
      ui.r[0].textContent = 'θ = ' + deg(t) + '      apex angle 2θ = ' + deg(2 * t);
      ui.r[1].textContent = 'left:  area = ½ · UV · OM = ½ · ' + num(dist(Uu, V), 3) + ' · ' + num(dist(O, M), 3) + ' = ' + num(A1, 3) + ' = sin θ cos θ';
      ui.r[2].textContent = 'right: area = ½ · OU · height = ½ · 1 · ' + num(dist(V2, F), 3) + ' = ' + num(A2, 3) + ' = ½ sin 2θ';
      ui.r[3].textContent = 'sin 2θ = ' + num(Math.sin(2 * t), 3) + '      2 sin θ cos θ = ' + num(2 * s * c, 3);
      ui.caption.textContent = 'The same triangle (legs 1, apex angle 2θ) measured on two different bases';
    }
    return { frames: END, poster: 4 * FPS, height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     12-40-03  Half-angle identities from the inscribed angle
     ===================================================================== */

  scenes['trig-inscribed-half'] = function () {
    var HEIGHT = 620, m = new Map(300, 290, 210);
    var END = 15 * FPS, ui = {};
    function thetaAt(f) { return swing(f, FPS, 8 * FPS, 13 * FPS, 16, 58, 30) * D2R; }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      el('path', { d: arcD(m, 1, 0, PI), fill: 'none', stroke: INK, 'stroke-width': 1.3, 'stroke-opacity': 0.6 }, svg);
      line(svg, { x1: m.x(-1), y1: m.cy, x2: m.x(1), y2: m.cy, 'stroke-width': 1.3 });
      ui.fill = el('path', { fill: ACC, 'fill-opacity': 0.07 }, svg);
      ui.ph = line(svg, { stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '5 3' });
      ui.op = line(svg, { 'stroke-opacity': 0.7 });
      ui.ap = line(svg, { 'stroke-width': 2.2 }); ui.bp = line(svg, { 'stroke-width': 2.2 });
      ui.ah = line(svg, { stroke: ACC, 'stroke-width': 4 }); ui.hb = line(svg, { stroke: WARM, 'stroke-width': 4 });
      ui.a1 = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg); ui.a2 = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.sq = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1 }, svg);
      ui.d = { A: dot(svg, 4), B: dot(svg, 4), O: dot(svg, 3.5), P: dot(svg, 5), H: dot(svg, 3.5) };
      mpos(ui.d.A, m, [-1, 0]); mpos(ui.d.B, m, [1, 0]); mpos(ui.d.O, m, [0, 0]);
      txt(svg, m.x(-1) - 12, m.cy, 13, 'middle', 'A', { 'font-style': 'italic' }); txt(svg, m.x(1) + 12, m.cy, 13, 'middle', 'B', { 'font-style': 'italic' });
      txt(svg, m.cx, m.cy - 13, 13, 'middle', 'O', halo({ 'font-style': 'italic' }));
      ui.t = {};
      [['P', 'P', INK], ['H', 'H', INK], ['th', 'θ', INK], ['tt', '2θ', INK], ['ap', '2 cos θ', INK], ['bp', '2 sin θ', INK],
        ['ah', 'AH = 1 + cos 2θ', ACC], ['hb', 'HB = 1 − cos 2θ', WARM], ['ph', 'sin 2θ', WARM]].forEach(function (d) {
        ui.t[d[0]] = txt(svg, 0, 0, 12, 'middle', d[1], halo({ fill: d[2] }));
      });
      ui.r = readouts(svg, 372, 6);
      ui.caption = txt(svg, W / 2, HEIGHT - 22, 13, 'middle', '');
    }
    function at(k, q, dx, dy) { setXY(ui.t[k], m.x(q[0]) + dx, m.y(q[1]) + dy); }
    function draw(f) {
      var t = thetaAt(f), A = [-1, 0], B = [1, 0], O = [0, 0], P = [Math.cos(2 * t), Math.sin(2 * t)], H = [P[0], 0];
      mline(ui.ap, m, A, P); mline(ui.bp, m, B, P); mline(ui.op, m, O, P); mline(ui.ph, m, P, H);
      setLine(ui.ah, m.x(-1), m.cy + 9, m.x(H[0]), m.cy + 9); setLine(ui.hb, m.x(H[0]), m.cy + 9, m.x(1), m.cy + 9);
      ui.fill.setAttribute('d', polyD([m.p(A), m.p(B), m.p(P)]) + 'Z');
      ui.a1.setAttribute('d', arcD(m, 0.2, 0, t, -1, 0)); ui.a2.setAttribute('d', arcD(m, 0.1, 0, 2 * t));
      var e = 0.04, u = [Math.cos(t), Math.sin(t)], v = [Math.sin(t), -Math.cos(t)]; // right angle at P between PA and PB
      ui.sq.setAttribute('d', polyD([m.p([P[0] - e * u[0], P[1] - e * u[1]]), m.p([P[0] - e * u[0] + e * v[0], P[1] - e * u[1] + e * v[1]]), m.p([P[0] + e * v[0], P[1] + e * v[1]])]));
      mpos(ui.d.P, m, P); mpos(ui.d.H, m, H);
      at('P', P, 6, -14); setXY(ui.t.H, m.x(H[0]) + 10, m.cy - 11);
      at('th', [-1 + 0.27 * Math.cos(t / 2), 0.27 * Math.sin(t / 2)], 0, 0); at('tt', [0.17 * Math.cos(t), 0.17 * Math.sin(t)], 4, -2);
      at('ap', [(P[0] - 1) / 2, P[1] / 2], -22, -14); at('bp', [(P[0] + 1) / 2, P[1] / 2], 30, -8); at('ph', [P[0], P[1] * 0.55], -26, 0);
      setXY(ui.t.ah, m.x((H[0] - 1) / 2), m.cy + 26); setXY(ui.t.hb, m.x((H[0] + 1) / 2), m.cy + 44);
      var AP = dist(A, P), BP = dist(B, P), AH = dist(A, H), HB = dist(H, B), PH = dist(P, H), c = Math.cos(t), s = Math.sin(t);
      ui.r[0].textContent = 'inscribed angle θ = ' + deg(t) + '      central angle 2θ = ' + deg(2 * t);
      ui.r[1].textContent = 'AP = ' + num(AP, 3) + ' = 2 cos θ      BP = ' + num(BP, 3) + ' = 2 sin θ';
      ui.r[2].textContent = 'AH = AP cos θ = 2 cos²θ = ' + num(2 * c * c, 3) + '      1 + cos 2θ = ' + num(AH, 3);
      ui.r[3].textContent = 'HB = BP sin θ = 2 sin²θ = ' + num(2 * s * s, 3) + '      1 − cos 2θ = ' + num(HB, 3);
      ui.r[4].textContent = 'tan θ = PH / AH = ' + num(PH, 3) + ' / ' + num(AH, 3) + ' = ' + num(PH / AH, 3);
      ui.r[5].textContent = 'tan²θ = ' + num(s * s / (c * c), 3) + '      (1 − cos 2θ) / (1 + cos 2θ) = ' + num(HB / AH, 3);
      ui.caption.textContent = 'The angle at A is half the angle at the centre O; the angle at P is a right angle';
    }
    return { frames: END, poster: 4 * FPS, height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     12-40-04  Sum to product: the rhombus of two unit vectors
     ===================================================================== */

  scenes['trig-rhombus'] = function () {
    var HEIGHT = 700, m = new Map(150, 400, 185);
    var END = 16 * FPS, ui = {};
    function angles(f) {
      return { th: swing(f, FPS, 8 * FPS, 14 * FPS, 72, 112, 80) * D2R, ph: swing(f, FPS, 8 * FPS, 14 * FPS, 14, 34, 20) * D2R };
    }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      axes(svg, m, -0.6, 2.25, -0.1, 2.1);
      txt(svg, m.x(2.25) + 6, m.cy, 12, 'start', 'x'); txt(svg, m.cx, m.y(2.1) - 9, 12, 'middle', 'y');
      el('path', { d: arcD(m, 1, -0.05, PI * 0.75), fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3 }, svg);
      ui.fill = el('path', { fill: ACC, 'fill-opacity': 0.08, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.9 }, svg);
      ui.ang = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.sq = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1 }, svg);
      ui.vu = arrow(svg, WARM, 2.2); ui.ow = arrow(svg, INK, 2.8);
      ui.u = arrow(svg, ACC, 2.4); ui.v = arrow(svg, ACC, 2.4);
      ui.M = dot(svg, 3.5); dot(svg, 3.5).setAttribute('cx', m.cx); svg.lastChild.setAttribute('cy', m.cy);
      ui.t = {};
      [['U', 'U = P(θ)', ACC], ['V', 'V = P(φ)', ACC], ['Wp', 'W = P(θ) + P(φ)', INK], ['M', 'M', INK], ['mean', '(θ + φ)/2', INK]].forEach(function (d) {
        ui.t[d[0]] = txt(svg, 0, 0, 12, 'start', d[1], halo({ fill: d[2] }));
      });
      ui.r = readouts(svg, 440, 6);
      ui.caption = txt(svg, W / 2, HEIGHT - 22, 13, 'middle', '');
    }
    function draw(f) {
      var g = angles(f), th = g.th, ph = g.ph, O = [0, 0], Uu = [Math.cos(th), Math.sin(th)], V = [Math.cos(ph), Math.sin(ph)];
      var Wp = [Uu[0] + V[0], Uu[1] + V[1]], M = [Wp[0] / 2, Wp[1] / 2], mean = (th + ph) / 2, hd = (th - ph) / 2;
      ui.fill.setAttribute('d', polyD([m.p(O), m.p(V), m.p(Wp), m.p(Uu)]) + 'Z');
      setArrow(ui.u, m.cx, m.cy, m.x(Uu[0]), m.y(Uu[1])); setArrow(ui.v, m.cx, m.cy, m.x(V[0]), m.y(V[1]));
      setArrow(ui.ow, m.cx, m.cy, m.x(Wp[0]), m.y(Wp[1])); setArrow(ui.vu, m.x(V[0]), m.y(V[1]), m.x(Uu[0]), m.y(Uu[1]));
      ui.ang.setAttribute('d', arcD(m, 0.3, 0, mean));
      var e = 0.05, a = [Math.cos(mean), Math.sin(mean)], b = [-Math.sin(mean), Math.cos(mean)];
      ui.sq.setAttribute('d', polyD([m.p([M[0] + e * a[0], M[1] + e * a[1]]), m.p([M[0] + e * a[0] + e * b[0], M[1] + e * a[1] + e * b[1]]), m.p([M[0] + e * b[0], M[1] + e * b[1]])]));
      mpos(ui.M, m, M);
      ui.t.U.setAttribute('text-anchor', 'end'); setXY(ui.t.U, m.x(Uu[0]) - 8, m.y(Uu[1]) - 10);
      setXY(ui.t.V, m.x(V[0]) + 10, m.y(V[1]) + 4); setXY(ui.t.Wp, m.x(Wp[0]) + 8, m.y(Wp[1]) - 8);
      setXY(ui.t.M, m.x(M[0]) + 9, m.y(M[1]) + 12); setXY(ui.t.mean, m.x(0.1), m.cy + 15);
      var cm = Math.cos(mean), sm = Math.sin(mean), ch = Math.cos(hd), sh = Math.sin(hd);
      ui.r[0].textContent = 'θ = ' + deg(th) + '      φ = ' + deg(ph) + '      (θ + φ)/2 = ' + deg(mean) + '      (θ − φ)/2 = ' + deg(hd);
      ui.r[1].textContent = '|OW| = ' + num(dist(O, Wp), 3) + ' = 2 cos((θ − φ)/2)      |VU| = ' + num(dist(V, Uu), 3) + ' = 2 sin((θ − φ)/2)';
      ui.r[2].textContent = 'sin θ + sin φ = ' + num(Wp[1], 3) + '      2 sin((θ + φ)/2) cos((θ − φ)/2) = ' + num(2 * sm * ch, 3);
      ui.r[3].textContent = 'cos θ + cos φ = ' + num(Wp[0], 3) + '      2 cos((θ + φ)/2) cos((θ − φ)/2) = ' + num(2 * cm * ch, 3);
      ui.r[4].textContent = 'sin θ − sin φ = ' + num(Uu[1] - V[1], 3) + '      2 cos((θ + φ)/2) sin((θ − φ)/2) = ' + num(2 * cm * sh, 3);
      ui.r[5].textContent = 'cos θ − cos φ = ' + num(Uu[0] - V[0], 3) + '      −2 sin((θ + φ)/2) sin((θ − φ)/2) = ' + num(-2 * sm * sh, 3);
      ui.caption.textContent = 'Diagonal OW bisects the angle; diagonal VU is perpendicular to it';
    }
    return { frames: END, poster: 4 * FPS, height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     12-40-04  sin 11t + sin 9t = 2 sin 10t cos t
     ===================================================================== */

  scenes['trig-beats'] = function () {
    var HEIGHT = 620, GX0 = 56, GX1 = 566, Y1 = 105, S1 = 46, Y2 = 320, S2 = 54;
    var RUN0 = FPS, RUN1 = 13 * FPS, END = 15 * FPS, ui = {};
    function gx(t) { return GX0 + (GX1 - GX0) * t / TAU; }
    function y1(v) { return Y1 - S1 * v; }
    function y2(v) { return Y2 - S2 * v; }
    function fa(t) { return Math.sin(11 * t); }
    function fb(t) { return Math.sin(9 * t); }
    function fs(t) { return fa(t) + fb(t); }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, GX0, 22, 13, 'start', 'sin 11t', { fill: ACC }); txt(svg, GX0 + 70, 22, 13, 'start', 'sin 9t', { fill: WARM });
      txt(svg, GX0, 186, 13, 'start', 'sum sin 11t + sin 9t,  envelope ±2 cos t');
      [[Y1, y1, 1], [Y2, y2, 2]].forEach(function (p) {
        line(svg, { x1: GX0, y1: p[0], x2: GX1 + 6, y2: p[0], 'stroke-opacity': 0.7 });
        [p[2], -p[2]].forEach(function (v) {
          line(svg, { x1: GX0, y1: p[1](v), x2: GX1, y2: p[1](v), 'stroke-opacity': 0.15, 'stroke-width': 0.7 });
          txt(svg, GX0 - 6, p[1](v), 11, 'end', num(v, 0), { 'fill-opacity': 0.8 });
        });
      });
      [[0, '0'], [PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2'], [TAU, '2π']].forEach(function (t) {
        line(svg, { x1: gx(t[0]), y1: Y2 - 4, x2: gx(t[0]), y2: Y2 + 4 });
        txt(svg, gx(t[0]), y2(-2) + 16, 11, 'middle', t[1], { 'fill-opacity': 0.8 });
      });
      txt(svg, GX1 + 12, Y2, 12, 'start', 't');
      ui.ca = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.5 }, svg);
      ui.cb = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 1.5 }, svg);
      el('path', { d: fnD(function (t) { return 2 * Math.cos(t); }, 0, TAU, 200, gx, y2), fill: 'none', stroke: WARM, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, svg);
      el('path', { d: fnD(function (t) { return -2 * Math.cos(t); }, 0, TAU, 200, gx, y2), fill: 'none', stroke: WARM, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, svg);
      ui.cs = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.8 }, svg);
      ui.cur = line(svg, { 'stroke-opacity': 0.45, 'stroke-dasharray': '3 3' });
      ui.pa = dot(svg, 4, ACC); ui.pb = dot(svg, 4, WARM); ui.ps = dot(svg, 4.5, INK);
      ui.r = readouts(svg, 476, 4);
      ui.caption = txt(svg, W / 2, HEIGHT - 22, 13, 'middle', '');
    }
    function draw(f) {
      var t = TAU * seg(f, RUN0, RUN1), n = Math.max(2, Math.ceil(t * 120));
      ui.ca.setAttribute('d', t > 0 ? fnD(fa, 0, t, n, gx, y1) : ''); ui.cb.setAttribute('d', t > 0 ? fnD(fb, 0, t, n, gx, y1) : '');
      ui.cs.setAttribute('d', t > 0 ? fnD(fs, 0, t, n, gx, y2) : '');
      setLine(ui.cur, gx(t), y1(1.2), gx(t), y2(-2.1));
      setPos(ui.pa, gx(t), y1(fa(t))); setPos(ui.pb, gx(t), y1(fb(t))); setPos(ui.ps, gx(t), y2(fs(t)));
      ui.r[0].textContent = 't = ' + num(t, 3) + ' rad';
      ui.r[1].textContent = 'sin 11t + sin 9t = ' + num(fa(t), 3) + ' + ' + num(fb(t), 3) + ' = ' + num(fs(t), 3);
      ui.r[2].textContent = '2 sin 10t cos t = 2 · ' + num(Math.sin(10 * t), 3) + ' · ' + num(Math.cos(t), 3) + ' = ' + num(2 * Math.sin(10 * t) * Math.cos(t), 3);
      ui.r[3].textContent = 'mean (11 + 9)/2 = 10      half-difference (11 − 9)/2 = 1';
      ui.caption.textContent = Math.abs(Math.cos(t)) < 0.25 ? 'The two waves are out of step here: the sum nearly cancels'
        : 'The sum oscillates at the mean rate 10 inside the envelope ±2 cos t';
    }
    return { frames: END, poster: Math.round(RUN0 + 0.62 * (RUN1 - RUN0)), height: HEIGHT, build: build, draw: draw };
  };

  NV.trigid = { num: num, quot: quot };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
