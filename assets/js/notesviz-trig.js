/*
 * NotesViz trigonometry scenes (NOTE 12-40-01). Load after notesviz.js; uses its
 * player shell and helpers (NotesViz.util) and mounts the players again once registered.
 * Every number on screen is computed here from the unit-circle definition in the note.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var clipFor = U.clipFor, fnD = U.fnD, polyD = U.polyD;
  var FPS = U.FPS, W = U.W;
  var PI = Math.PI, TAU = 2 * Math.PI;
  var WARM = 'var(--nv-warm)', ACC = 'var(--nv-accent)', INK = 'var(--nv-ink)';

  /* ---------- helpers ---------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function setLine(n, x1, y1, x2, y2) { n.setAttribute('x1', x1.toFixed(1)); n.setAttribute('y1', y1.toFixed(1)); n.setAttribute('x2', x2.toFixed(1)); n.setAttribute('y2', y2.toFixed(1)); }
  function setPos(n, x, y) { n.setAttribute('cx', x.toFixed(1)); n.setAttribute('cy', y.toFixed(1)); }
  function setXY(n, x, y) { n.setAttribute('x', x.toFixed(1)); n.setAttribute('y', y.toFixed(1)); }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function deg(t) { return num(t * 180 / PI, 1) + '°'; }
  function line(parent, attrs) { return el('line', Object.assign({ stroke: INK, 'stroke-width': 1.1 }, attrs || {}), parent); }
  function dot(parent, r, fill) { return el('circle', { r: r || 4.5, fill: fill || INK }, parent); }

  // Equal-scale map: origin at (cx, cy) in screen px, s px per unit
  function Map(cx, cy, s) { this.cx = cx; this.cy = cy; this.s = s; }
  Map.prototype.x = function (x) { return this.cx + this.s * x; };
  Map.prototype.y = function (y) { return this.cy - this.s * y; };

  function arcD(m, r, a0, a1) {
    var n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.05)), pts = [];
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; pts.push([m.x(r * Math.cos(a)), m.y(r * Math.sin(a))]); }
    return polyD(pts);
  }

  // Unit circle with both axes drawn to +-ext
  function circleBase(parent, m, ext) {
    ext = ext || 1.25;
    line(parent, { x1: m.x(-ext), y1: m.cy, x2: m.x(ext), y2: m.cy, 'stroke-opacity': 0.6 });
    line(parent, { x1: m.cx, y1: m.y(-ext), x2: m.cx, y2: m.y(ext), 'stroke-opacity': 0.6 });
    el('circle', { cx: m.cx, cy: m.cy, r: m.s, fill: 'none', stroke: INK, 'stroke-width': 1.4 }, parent);
  }

  // Graph axes over [t0, t1] with pi-fraction ticks; m maps (theta, value) -> px
  function thetaAxis(parent, gx, sy, t0, t1, ticks, yticks) {
    line(parent, { x1: gx(t0), y1: sy(0), x2: gx(t1) + 8, y2: sy(0), 'stroke-opacity': 0.75 });
    ticks.forEach(function (t) {
      line(parent, { x1: gx(t.v), y1: sy(0) - 4, x2: gx(t.v), y2: sy(0) + 4 });
      txt(parent, gx(t.v), sy(0) + 15, 11, 'middle', t.l, halo({ 'fill-opacity': 0.8 }));
    });
    (yticks || []).forEach(function (v) {
      line(parent, { x1: gx(t0), y1: sy(v), x2: gx(t1), y2: sy(v), 'stroke-opacity': 0.16, 'stroke-width': 0.7 });
      txt(parent, gx(t0) - 6, sy(v), 11, 'end', num(v, 0), { 'fill-opacity': 0.8 });
    });
  }

  function quadrant(t) {
    var a = ((t % TAU) + TAU) % TAU;
    return a < PI / 2 ? 0 : a < PI ? 1 : a < 3 * PI / 2 ? 2 : 3;
  }

  /* =====================================================================
     Radian: arc length divided by radius
     ===================================================================== */

  scenes['radian-arc'] = function () {
    var HEIGHT = 600, R = 150;
    var m = new Map(300, 215, R);
    var K = [[0, 0], [1, 0], [3.5, 1], [5, 1], [8, PI], [9.5, PI], [12.5, TAU], [15, TAU]]; // [seconds, theta]
    var END = 15 * FPS, BAR = { x: 72, y: 452, w: 456 };
    var ui = {};
    function thetaAt(f) {
      var s = f / FPS;
      for (var i = 1; i < K.length; i++) if (s <= K[i][0]) return lerp(K[i - 1][1], K[i][1], smooth((s - K[i - 1][0]) / (K[i][0] - K[i - 1][0])));
      return TAU;
    }
    function bx(s) { return BAR.x + BAR.w * s / TAU; }

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      el('circle', { cx: m.cx, cy: m.cy, r: R, fill: 'none', stroke: INK, 'stroke-width': 1.1, 'stroke-opacity': 0.4 }, svg);
      ui.sector = el('path', { fill: ACC, 'fill-opacity': 0.08 }, svg);
      ui.arc = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, svg);
      ui.arc1 = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, svg);
      line(svg, { x1: m.cx, y1: m.cy, x2: m.x(1), y2: m.cy, stroke: WARM, 'stroke-width': 3 });
      txt(svg, m.x(0.5), m.cy + 14, 13, 'middle', 'r', halo({ fill: WARM }));
      ui.rad = line(svg, { 'stroke-width': 1.6 });
      ui.ticks = [];
      for (var k = 1; k <= 6; k++) {
        var g = el('g', null, svg), c = Math.cos(k), s = Math.sin(k);
        line(g, { x1: m.x(0.94 * c), y1: m.y(0.94 * s), x2: m.x(1.06 * c), y2: m.y(1.06 * s), 'stroke-width': 1.6 });
        txt(g, m.x(1.17 * c), m.y(1.17 * s), 12, 'middle', k + ' rad', halo());
        ui.ticks.push(g);
      }
      dot(svg, 3.5).setAttribute('cx', m.cx); svg.lastChild.setAttribute('cy', m.cy);
      ui.p = dot(svg, 5, ACC);
      ui.ang = txt(svg, m.cx, m.cy - 22, 13, 'middle', '', halo());
      // unrolled arc length
      txt(svg, BAR.x, BAR.y - 24, 13, 'start', 'arc length s, unrolled (unit: r)');
      line(svg, { x1: BAR.x, y1: BAR.y, x2: BAR.x + BAR.w, y2: BAR.y, 'stroke-opacity': 0.5 });
      ui.fill = line(svg, { stroke: ACC, 'stroke-width': 4.5, 'stroke-linecap': 'round' });
      ui.fill1 = line(svg, { stroke: WARM, 'stroke-width': 4.5, 'stroke-linecap': 'round' });
      for (k = 0; k <= 6; k++) {
        line(svg, { x1: bx(k), y1: BAR.y - 6, x2: bx(k), y2: BAR.y + 6 });
        txt(svg, bx(k), BAR.y + 18, 11, 'middle', k === 0 ? '0' : k === 1 ? 'r' : k + 'r');
      }
      [[PI, 'πr'], [TAU, '2πr']].forEach(function (t) {
        line(svg, { x1: bx(t[0]), y1: BAR.y - 10, x2: bx(t[0]), y2: BAR.y + 6, stroke: ACC, 'stroke-width': 1.6 });
        txt(svg, bx(t[0]), BAR.y - 20, 12, 'middle', t[1], halo({ fill: ACC }));
      });
      ui.readout = txt(svg, BAR.x, BAR.y + 52, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var t = thetaAt(f), c = Math.cos(t), s = Math.sin(t);
      ui.arc.setAttribute('d', t > 1 ? arcD(m, 1, 1, t) : '');
      ui.arc1.setAttribute('d', t > 0.001 ? arcD(m, 1, 0, Math.min(t, 1)) : '');
      ui.sector.setAttribute('d', t > 0.001 ? 'M' + m.cx + ' ' + m.cy + 'L' + arcD(m, 1, 0, t).slice(1) + 'Z' : '');
      setLine(ui.rad, m.cx, m.cy, m.x(c), m.y(s)); setPos(ui.p, m.x(c), m.y(s));
      ui.ticks.forEach(function (g, i) { show(g, t >= i + 1 - 1e-9); });
      setLine(ui.fill, bx(Math.min(t, 1)), BAR.y, bx(t), BAR.y); show(ui.fill, t > 1);
      setLine(ui.fill1, bx(0), BAR.y, bx(Math.min(t, 1)), BAR.y); show(ui.fill1, t > 0.001);
      ui.ang.textContent = 'θ = ' + num(t, 2) + ' rad';
      ui.readout.textContent = 's = ' + num(t, 3) + ' r      θ = s / r = ' + num(t, 3) + ' rad = ' + deg(t);
      ui.caption.textContent = t < 1 - 1e-6 ? 'Lay the radius along the circle ...'
        : t < 1.02 ? 'An arc as long as the radius subtends 1 radian = 57.3°'
        : t < PI - 1e-6 ? 'Three radii do not quite reach half the circle'
        : t < PI + 0.02 ? 'Half the circle: s = πr, so π rad = 180°'
        : t < TAU - 1e-6 ? 'Six radii fall just short of the full circle'
        : 'Full circle: s = 2πr, so 2π rad = 360°';
    }
    return { frames: END, poster: Math.round(4.2 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Unit circle -> graphs of sin and cos
     ===================================================================== */

  scenes['unit-circle-trace'] = function () {
    var HEIGHT = 640, R = 92, GX0 = 300, GX1 = 560;
    var m1 = new Map(160, 150, R), m2 = new Map(160, 400, R);
    var RUN0 = FPS, RUN1 = 13 * FPS, END = 15 * FPS;
    var TICKS = [{ v: PI / 2, l: 'π/2' }, { v: PI, l: 'π' }, { v: 3 * PI / 2, l: '3π/2' }, { v: TAU, l: '2π' }];
    var QUAD = ['Quadrant I: cos θ > 0, sin θ > 0', 'Quadrant II: cos θ < 0, sin θ > 0', 'Quadrant III: cos θ < 0, sin θ < 0', 'Quadrant IV: cos θ > 0, sin θ < 0'];
    var ui = {};
    function gx(t) { return GX0 + (GX1 - GX0) * t / TAU; }
    function thetaAt(f) { return TAU * seg(f, RUN0, RUN1); }

    function panel(svg, m, colour, other, turned) {
      var p = {}, sy = function (v) { return m.y(v); };
      circleBase(svg, m, 1.22);
      if (turned) { txt(svg, m.cx + 9, m.y(1.22) + 4, 12, 'start', 'x'); txt(svg, m.x(-1.22) + 2, m.cy - 10, 12, 'start', 'y'); }
      else { txt(svg, m.x(1.22) - 2, m.cy - 10, 12, 'end', 'x'); txt(svg, m.cx + 9, m.y(1.22) + 4, 12, 'start', 'y'); }
      thetaAxis(svg, gx, sy, 0, TAU, TICKS, [1, -1]);
      line(svg, { x1: gx(0), y1: sy(-1.15), x2: gx(0), y2: sy(1.15), 'stroke-opacity': 0.75 });
      txt(svg, gx(TAU) + 14, sy(0), 12, 'start', 'θ');
      el('path', { d: fnD(turned ? Math.cos : Math.sin, 0, TAU, 200, gx, sy), fill: 'none', stroke: colour, 'stroke-width': 1, 'stroke-opacity': 0.25 }, svg);
      p.ang = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      p.oth = line(svg, { stroke: other, 'stroke-width': 2.2, 'stroke-opacity': 0.55 });
      p.rad = line(svg, { 'stroke-width': 1.4 });
      p.own = line(svg, { stroke: colour, 'stroke-width': 3.2 });
      p.link = line(svg, { stroke: colour, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.8 });
      p.curve = el('path', { fill: 'none', stroke: colour, 'stroke-width': 2.4 }, svg);
      p.bar = line(svg, { stroke: colour, 'stroke-width': 3.2 });
      p.pt = dot(svg, 5, INK); p.gpt = dot(svg, 4.5, colour);
      return p;
    }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      txt(svg, 72, 22, 13, 'start', 'sin θ = y-coordinate of the point at angle θ', { fill: ACC });
      txt(svg, 72, 272, 13, 'start', 'cos θ = x-coordinate (same circle turned a quarter turn, x axis up)', { fill: WARM });
      ui.a = panel(svg, m1, ACC, WARM, false);
      ui.b = panel(svg, m2, WARM, ACC, true);
      ui.readout = txt(svg, 72, 538, 13, 'start', '');
      ui.readout2 = txt(svg, 72, 562, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function drawPanel(p, m, t, turned) {
      var c = Math.cos(t), s = Math.sin(t);
      // screen position of the point, and of the foot of its own coordinate segment
      var px = turned ? m.x(-s) : m.x(c), py = turned ? m.y(c) : m.y(s), v = turned ? c : s;
      setLine(p.rad, m.cx, m.cy, px, py);
      setLine(p.own, px, m.cy, px, py);
      setLine(p.oth, m.cx, m.cy, px, m.cy);
      p.ang.setAttribute('d', t > 0.02 ? arcD(m, 0.24, turned ? PI / 2 : 0, (turned ? PI / 2 : 0) + t) : '');
      setPos(p.pt, px, py);
      setLine(p.link, px, py, gx(t), py);
      setLine(p.bar, gx(t), m.cy, gx(t), m.y(v));
      setPos(p.gpt, gx(t), m.y(v));
      p.curve.setAttribute('d', t > 0.001 ? fnD(turned ? Math.cos : Math.sin, 0, t, Math.max(2, Math.ceil(t * 40)), gx, function (y) { return m.y(y); }) : '');
    }
    function draw(f) {
      var t = thetaAt(f), c = Math.cos(t), s = Math.sin(t);
      drawPanel(ui.a, m1, t, false); drawPanel(ui.b, m2, t, true);
      ui.readout.textContent = 'θ = ' + num(t, 3) + ' rad = ' + deg(t) + '      cos θ = ' + num(c, 3) + '      sin θ = ' + num(s, 3);
      ui.readout2.textContent = 'cos²θ + sin²θ = ' + num(c * c, 3) + ' + ' + num(s * s, 3) + ' = ' + num(c * c + s * s, 3);
      ui.caption.textContent = f >= RUN1 ? 'One turn returns the point to its start: period 2π' : QUAD[quadrant(t)];
    }
    return { frames: END, poster: Math.round(RUN0 + (RUN1 - RUN0) * 0.36), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     tan as the height on the tangent line x = 1
     ===================================================================== */

  scenes['unit-circle-tan'] = function () {
    var HEIGHT = 610, S = 70, YM = 3.2;
    var L = { x: 72, y: 40, w: 196, h: 2 * YM * S };
    var m = new Map(L.x + 1.3 * S, L.y + YM * S, S);
    var G = { x: 310, y: L.y, w: 250, h: L.h }, T0 = -PI / 2, T1 = 3 * PI / 2, EPS = 0.03;
    var RUN0 = FPS, RUN1 = 14 * FPS, END = 16 * FPS;
    var ui = {};
    function gx(t) { return G.x + G.w * (t - T0) / (T1 - T0); }
    function sy(v) { return m.y(v); }
    function thetaAt(f) { return lerp(T0 + EPS, T1 - EPS, seg(f, RUN0, RUN1)); }

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var gl = el('g', { 'clip-path': clipFor(svg, L) }, svg);
      circleBase(gl, m, 4);
      line(gl, { x1: m.x(1), y1: L.y, x2: m.x(1), y2: L.y + L.h, stroke: WARM, 'stroke-width': 1.3, 'stroke-opacity': 0.6 });
      ui.ray = line(gl, { 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 });
      ui.rad = line(gl, { 'stroke-width': 1.6 });
      ui.seg = line(gl, { stroke: WARM, 'stroke-width': 3.4 });
      ui.p = dot(gl, 5, INK); ui.t = dot(gl, 5, WARM);
      el('rect', { x: L.x, y: L.y, width: L.w, height: L.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      txt(svg, m.x(1), L.y - 14, 12, 'middle', 'x = 1', { fill: WARM });
      txt(svg, m.x(1) + 7, m.cy + 13, 11, 'start', '1', halo({ 'fill-opacity': 0.8 }));

      var gg = el('g', { 'clip-path': clipFor(svg, G) }, svg);
      for (var v = -3; v <= 3; v++) {
        if (v) line(gg, { x1: G.x, y1: sy(v), x2: G.x + G.w, y2: sy(v), 'stroke-opacity': 0.16, 'stroke-width': 0.7 });
      }
      line(gg, { x1: G.x, y1: sy(0), x2: G.x + G.w, y2: sy(0), 'stroke-opacity': 0.75 });
      line(gg, { x1: gx(0), y1: G.y, x2: gx(0), y2: G.y + G.h, 'stroke-opacity': 0.75 });
      line(gg, { x1: gx(PI / 2), y1: G.y, x2: gx(PI / 2), y2: G.y + G.h, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.7 });
      el('path', { d: fnD(Math.tan, T0, T1, 600, gx, sy, -YM - 0.3, YM + 0.3), fill: 'none', stroke: WARM, 'stroke-width': 1, 'stroke-opacity': 0.25 }, gg);
      ui.curve = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, gg);
      ui.bar = line(gg, { stroke: WARM, 'stroke-width': 3.4 });
      ui.gpt = dot(gg, 4.5, WARM);
      el('rect', { x: G.x, y: G.y, width: G.w, height: G.h, fill: 'none', stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.7 }, svg);
      [[-PI / 2, '−π/2'], [0, '0'], [PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2']].forEach(function (t) {
        txt(svg, gx(t[0]), G.y + G.h + 15, 11, 'middle', t[1]);
      });
      for (v = -3; v <= 3; v++) if (v) txt(svg, G.x - 6, sy(v), 11, 'end', num(v, 0), halo({ 'fill-opacity': 0.8 }));
      txt(svg, G.x + G.w / 2, G.y - 14, 12, 'middle', 'y = tan θ', { fill: WARM });
      ui.link = line(svg, { stroke: WARM, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.8 });
      ui.readout = txt(svg, 72, L.y + L.h + 46, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var t = thetaAt(f), c = Math.cos(t), s = Math.sin(t), tn = s / c;
      var vis = Math.abs(tn) <= YM;
      setLine(ui.ray, m.x(-6 * c), m.y(-6 * s), m.x(6 * c), m.y(6 * s));
      setLine(ui.rad, m.cx, m.cy, m.x(c), m.y(s)); setPos(ui.p, m.x(c), m.y(s));
      var tc = clamp(tn, -YM - 1, YM + 1);
      setLine(ui.seg, m.x(1), m.cy, m.x(1), m.y(tc)); setPos(ui.t, m.x(1), m.y(tc));
      setLine(ui.bar, gx(t), sy(0), gx(t), sy(tc)); setPos(ui.gpt, gx(t), sy(tc));
      setLine(ui.link, m.x(1), m.y(tc), gx(t), sy(tc)); show(ui.link, vis);
      ui.curve.setAttribute('d', fnD(Math.tan, T0 + EPS, t, Math.max(2, Math.ceil((t - T0) * 90)), gx, sy, -YM - 0.3, YM + 0.3));
      ui.readout.textContent = 'θ = ' + num(t, 3) + ' rad = ' + deg(t) + '      tan θ = sin θ / cos θ = ' + num(s, 3) + ' / ' + num(c, 3) + ' = ' +
        (Math.abs(tn) > 99 ? (tn > 0 ? '' : '−') + 'large' : num(tn, 3));
      ui.caption.textContent = Math.abs(c) < 0.12 ? 'cos θ → 0: line OP turns parallel to x = 1 and never meets it'
        : t < PI / 2 ? 'tan θ is the height at which line OP meets the tangent line x = 1'
        : 'Half a turn later line OP is the same line again: period π';
    }
    return { frames: END, poster: Math.round(RUN0 + (RUN1 - RUN0) * 0.375), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Symmetries of the unit circle: -θ, π-θ, π+θ, π/2-θ
     ===================================================================== */

  scenes['unit-circle-symmetry'] = function () {
    var HEIGHT = 640, R = 140;
    var m = new Map(300, 215, R);
    var A0 = 20 * PI / 180, A1 = 70 * PI / 180;
    var RUN0 = FPS, MID = 8 * FPS, RUN1 = 15 * FPS, END = 17 * FPS;
    var ui = {};
    function thetaAt(f) { return f < MID ? lerp(A0, A1, smooth(seg(f, RUN0, MID))) : lerp(A1, A0, smooth(seg(f, MID, RUN1))); }
    var PTS = [
      { name: 'θ', a: function (t) { return t; }, fill: INK },
      { name: 'π − θ', a: function (t) { return PI - t; }, fill: ACC },
      { name: 'π + θ', a: function (t) { return PI + t; }, fill: ACC },
      { name: '−θ', a: function (t) { return -t; }, fill: ACC }
    ];

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      circleBase(svg, m, 1.2);
      txt(svg, m.x(1.2) + 6, m.cy, 12, 'start', 'x'); txt(svg, m.cx, m.y(1.2) - 9, 12, 'middle', 'y');
      ui.diag = line(svg, { x1: m.x(-1.25), y1: m.y(-1.25), x2: m.x(1.25), y2: m.y(1.25), stroke: WARM, 'stroke-dasharray': '6 4' });
      ui.diagL = txt(svg, m.x(1.25) + 6, m.y(1.25), 12, 'start', 'y = x', halo({ fill: WARM }));
      ui.box = el('path', { fill: ACC, 'fill-opacity': 0.06, stroke: ACC, 'stroke-width': 1.1, 'stroke-dasharray': '5 4' }, svg);
      ui.mir = line(svg, { stroke: WARM, 'stroke-width': 1.3, 'stroke-dasharray': '3 3' });
      ui.rad = line(svg, { 'stroke-width': 1.5 });
      ui.ang = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.radC = line(svg, { stroke: WARM, 'stroke-width': 1.5 });
      PTS.forEach(function (p) { p.dot = dot(svg, p.fill === INK ? 5.5 : 4.5, p.fill); p.lab = txt(svg, 0, 0, 12, 'start', '', halo({ fill: p.fill })); });
      ui.co = dot(svg, 5, WARM); ui.coL = txt(svg, 0, 0, 12, 'end', 'π/2 − θ', halo({ fill: WARM }));
      ui.r0 = txt(svg, 72, 432, 13, 'start', '');
      ui.r = [0, 1, 2, 3].map(function (i) { return txt(svg, 72, 462 + 24 * i, 13, 'start', '', i === 3 ? { fill: WARM } : { fill: i ? ACC : INK }); });
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var t = thetaAt(f), c = Math.cos(t), s = Math.sin(t), second = f >= MID;
      var corners = [];
      PTS.forEach(function (p) {
        var a = p.a(t), x = Math.cos(a), y = Math.sin(a);
        setPos(p.dot, m.x(x), m.y(y)); corners.push([m.x(x), m.y(y)]);
        p.lab.setAttribute('text-anchor', x >= 0 ? 'start' : 'end');
        setXY(p.lab, m.x(x) + (x >= 0 ? 10 : -10), m.y(y) + (y >= 0 ? -12 : 12));
        p.lab.textContent = p.name + ':  (' + num(x, 2) + ', ' + num(y, 2) + ')';
      });
      ui.box.setAttribute('d', polyD(corners) + 'Z');
      setLine(ui.rad, m.cx, m.cy, m.x(c), m.y(s));
      ui.ang.setAttribute('d', arcD(m, 0.2, 0, t));
      [ui.diag, ui.diagL, ui.mir, ui.co, ui.coL, ui.radC, ui.r[3]].forEach(function (n) { show(n, second); });
      setPos(ui.co, m.x(s), m.y(c)); setLine(ui.mir, m.x(c), m.y(s), m.x(s), m.y(c)); setLine(ui.radC, m.cx, m.cy, m.x(s), m.y(c));
      setXY(ui.coL, m.x(0.8 * s) - 6, m.y(0.8 * c) + (t > PI / 4 ? 12 : -12));
      ui.r0.textContent = 'θ = ' + deg(t) + '      cos θ = ' + num(c, 3) + '      sin θ = ' + num(s, 3);
      ui.r[0].textContent = 'cos(−θ) = cos θ = ' + num(c, 3) + '            sin(−θ) = −sin θ = ' + num(-s, 3);
      ui.r[1].textContent = 'cos(π − θ) = −cos θ = ' + num(-c, 3) + '      sin(π − θ) = sin θ = ' + num(s, 3);
      ui.r[2].textContent = 'cos(π + θ) = −cos θ = ' + num(-c, 3) + '      sin(π + θ) = −sin θ = ' + num(-s, 3);
      ui.r[3].textContent = 'cos(π/2 − θ) = sin θ = ' + num(s, 3) + '      sin(π/2 − θ) = cos θ = ' + num(c, 3);
      ui.caption.textContent = second ? 'Reflection in y = x swaps the two coordinates: sin and cos trade places'
        : 'Reflections in the axes change only the signs of the coordinates';
    }
    return { frames: END, poster: Math.round(RUN0 + 0.3 * (MID - RUN0)), height: HEIGHT, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
