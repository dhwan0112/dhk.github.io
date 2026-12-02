/*
 * NotesViz coordinate-system scenes (NOTE 12-50-01, 12-50-02). Load after notesviz.js; uses its
 * player shell and helpers (NotesViz.util) and mounts the players again once registered.
 * Every number on screen is computed here from the conversion formulas in the notes.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, smooth = U.smooth, seg = U.seg;
  var clipFor = U.clipFor, fnD = U.fnD, polyD = U.polyD;
  var FPS = U.FPS, W = U.W;
  var PI = Math.PI, TAU = 2 * Math.PI, RAD = PI / 180;
  var WARM = 'var(--nv-warm)', ACC = 'var(--nv-accent)', INK = 'var(--nv-ink)';

  /* ---------- helpers ---------- */

  function lerp(a, b, t) { return a + (b - a) * t; }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function setLine(n, x1, y1, x2, y2) { n.setAttribute('x1', x1.toFixed(1)); n.setAttribute('y1', y1.toFixed(1)); n.setAttribute('x2', x2.toFixed(1)); n.setAttribute('y2', y2.toFixed(1)); }
  function setPos(n, x, y) { n.setAttribute('cx', x.toFixed(1)); n.setAttribute('cy', y.toFixed(1)); }
  function setXY(n, x, y) { n.setAttribute('x', x.toFixed(1)); n.setAttribute('y', y.toFixed(1)); }
  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function deg(t, d) { return num(t / RAD, d === undefined ? 1 : d) + '°'; }
  function line(parent, attrs) { return el('line', Object.assign({ stroke: INK, 'stroke-width': 1.1 }, attrs || {}), parent); }
  function path(parent, attrs) { return el('path', Object.assign({ fill: 'none', stroke: INK, 'stroke-width': 1.1 }, attrs || {}), parent); }
  function dot(parent, r, fill) { return el('circle', { r: r || 4.5, fill: fill || INK }, parent); }
  // Piecewise value from [seconds, value] keys with eased segments
  function keyed(K, f) {
    var s = f / FPS;
    if (s <= K[0][0]) return K[0][1];
    for (var i = 1; i < K.length; i++) if (s <= K[i][0]) return lerp(K[i - 1][1], K[i][1], smooth((s - K[i - 1][0]) / (K[i][0] - K[i - 1][0])));
    return K[K.length - 1][1];
  }

  // Equal-scale map: origin at (cx, cy) in screen px, s px per unit
  function Map(cx, cy, s) { this.cx = cx; this.cy = cy; this.s = s; }
  Map.prototype.x = function (x) { return this.cx + this.s * x; };
  Map.prototype.y = function (y) { return this.cy - this.s * y; };

  function arcPts(m, r, a0, a1) {
    var n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.05)), pts = [];
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; pts.push([m.x(r * Math.cos(a)), m.y(r * Math.sin(a))]); }
    return pts;
  }
  function arcD(m, r, a0, a1) { return polyD(arcPts(m, r, a0, a1)); }
  // Annular sector r0..r1, a0..a1 as a closed path
  function sectorD(m, r0, r1, a0, a1) { return polyD(arcPts(m, r0, a0, a1).concat(arcPts(m, r1, a1, a0))) + 'Z'; }

  // Orthographic camera at azimuth az, elevation elv. p(x, y, z) -> [screen x, screen y, depth toward viewer]
  function Cam(cx, cy, s, az, elv) {
    var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(elv), se = Math.sin(elv);
    this.p = function (x, y, z) {
      var u = x * ca + y * sa;
      return [cx + s * (-x * sa + y * ca), cy - s * (-u * se + z * ce), u * ce + z * se];
    };
  }
  function sph(r, th, ph) { return [r * Math.sin(th) * Math.cos(ph), r * Math.sin(th) * Math.sin(ph), r * Math.cos(th)]; }
  // Path through 3D points given by fn(t), t in [a, b]; keep 'front', 'back' or 'all' parts by depth
  function curve3(cam, fn, a, b, n, part) {
    var d = '', pen = false;
    for (var i = 0; i <= n; i++) {
      var q = fn(a + (b - a) * i / n), s = cam.p(q[0], q[1], q[2]);
      var keep = part === 'all' || !part || (part === 'front' ? s[2] >= -1e-9 : s[2] < 1e-9);
      if (!keep) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + s[0].toFixed(1) + ' ' + s[1].toFixed(1);
      pen = true;
    }
    return d;
  }
  function setLine3(n, cam, a, b) { var p = cam.p(a[0], a[1], a[2]), q = cam.p(b[0], b[1], b[2]); setLine(n, p[0], p[1], q[0], q[1]); }
  function setPos3(n, cam, a) { var p = cam.p(a[0], a[1], a[2]); setPos(n, p[0], p[1]); }

  /* =====================================================================
     One point, two descriptions: (x, y) and (r, theta)
     ===================================================================== */

  scenes['polar-point'] = function () {
    var HEIGHT = 640, m = new Map(300, 222, 68), EXT = 2.75;
    var A0 = 25 * RAD, RUN0 = FPS, RUN1 = 15 * FPS, END = 17 * FPS;
    var CORR = ['θ = arctan(y/x)', 'θ = arctan(y/x) + 180°', 'θ = arctan(y/x) + 180°', 'θ = arctan(y/x) + 360°'];
    var ADD = [0, 180, 180, 360];
    var ui = {};
    function angAt(f) { return A0 + TAU * seg(f, RUN0, RUN1); }
    function rAt(a) { return 1.75 + 0.45 * Math.sin(2 * a + 0.6); }

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var k;
      for (k = 1; k <= 2; k++) el('circle', { cx: m.cx, cy: m.cy, r: m.s * k, fill: 'none', stroke: ACC, 'stroke-width': 0.8, 'stroke-opacity': 0.3 }, svg);
      for (k = 0; k < 12; k++) line(svg, { x1: m.cx, y1: m.cy, x2: m.x(2.5 * Math.cos(k * PI / 6)), y2: m.y(2.5 * Math.sin(k * PI / 6)), stroke: ACC, 'stroke-width': 0.7, 'stroke-opacity': 0.22 });
      line(svg, { x1: m.x(-EXT), y1: m.cy, x2: m.x(EXT), y2: m.cy, 'stroke-opacity': 0.75 });
      line(svg, { x1: m.cx, y1: m.y(-EXT), x2: m.cx, y2: m.y(EXT), 'stroke-opacity': 0.75 });
      for (k = -2; k <= 2; k++) if (k) {
        line(svg, { x1: m.x(k), y1: m.cy - 4, x2: m.x(k), y2: m.cy + 4 }); txt(svg, m.x(k), m.cy + 15, 11, 'middle', num(k, 0), halo({ 'fill-opacity': 0.8 }));
        line(svg, { x1: m.cx - 4, y1: m.y(k), x2: m.cx + 4, y2: m.y(k) }); txt(svg, m.cx - 9, m.y(k), 11, 'end', num(k, 0), halo({ 'fill-opacity': 0.8 }));
      }
      txt(svg, m.x(EXT) + 8, m.cy, 12, 'start', 'x'); txt(svg, m.cx, m.y(EXT) - 10, 12, 'middle', 'y');
      ui.trace = path(svg, { 'stroke-opacity': 0.3, 'stroke-dasharray': '2 4' });
      ui.arc = path(svg, { stroke: ACC, 'stroke-width': 1.6 });
      ui.xleg = line(svg, { stroke: WARM, 'stroke-width': 3 });
      ui.yleg = line(svg, { stroke: WARM, 'stroke-width': 3 });
      ui.rad = line(svg, { stroke: ACC, 'stroke-width': 2.6 });
      ui.p = dot(svg, 5.5, INK);
      ui.rL = txt(svg, 0, 0, 13, 'middle', 'r', halo({ fill: ACC }));
      ui.tL = txt(svg, 0, 0, 13, 'middle', 'θ', halo({ fill: ACC }));
      ui.xL = txt(svg, 0, 0, 13, 'middle', 'x', halo({ fill: WARM }));
      ui.yL = txt(svg, 0, 0, 13, 'start', 'y', halo({ fill: WARM }));
      ui.r1 = txt(svg, 72, 462, 13, 'start', '', { fill: WARM });
      ui.r2 = txt(svg, 72, 488, 13, 'start', '', { fill: ACC });
      ui.r3 = txt(svg, 72, 514, 13, 'start', '', { fill: ACC });
      ui.r4 = txt(svg, 72, 548, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var a = angAt(f), r = rAt(a), x = r * Math.cos(a), y = r * Math.sin(a);
      var th = Math.atan2(y, x); if (th < 0) th += TAU;
      var q = th < PI / 2 ? 0 : th < PI ? 1 : th < 3 * PI / 2 ? 2 : 3;
      var at = Math.atan(y / x);
      var tr = [], n = Math.max(2, Math.ceil((a - A0) / 0.04));
      for (var i = 0; i <= n; i++) { var t = A0 + (a - A0) * i / n, rr = rAt(t); tr.push([m.x(rr * Math.cos(t)), m.y(rr * Math.sin(t))]); }
      ui.trace.setAttribute('d', polyD(tr));
      ui.arc.setAttribute('d', arcD(m, 0.42, 0, th));
      setLine(ui.xleg, m.cx, m.cy, m.x(x), m.cy); setLine(ui.yleg, m.x(x), m.cy, m.x(x), m.y(y));
      setLine(ui.rad, m.cx, m.cy, m.x(x), m.y(y)); setPos(ui.p, m.x(x), m.y(y));
      // labels: r beside the radius (offset along the normal), theta outside the arc, x under/over its leg, y beside its leg
      var nx = -Math.sin(th), ny = Math.cos(th), side = (q === 0 || q === 2) ? 1 : -1;
      setXY(ui.rL, m.x(0.55 * x + 0.17 * side * nx), m.y(0.55 * y + 0.17 * side * ny));
      setXY(ui.tL, m.x(0.62 * Math.cos(th / 2)), m.y(0.62 * Math.sin(th / 2)));
      setXY(ui.xL, m.x(0.5 * x), m.cy + (y >= 0 ? 30 : -30));
      ui.yL.setAttribute('text-anchor', x >= 0 ? 'start' : 'end');
      setXY(ui.yL, m.x(x) + (x >= 0 ? 9 : -9), m.y(0.5 * y));
      ui.r1.textContent = 'Cartesian:  (x, y) = (' + num(x, 3) + ', ' + num(y, 3) + ')';
      ui.r2.textContent = 'polar:  r = √(x² + y²) = ' + num(r, 3) + '      θ = ' + deg(th) + ' = ' + num(th, 3) + ' rad';
      ui.r3.textContent = 'back again:  r cos θ = ' + num(r * Math.cos(th), 3) + '      r sin θ = ' + num(r * Math.sin(th), 3);
      ui.r4.textContent = 'arctan(y/x) = ' + deg(at) + (ADD[q] ? '      ' + deg(at) + ' + ' + ADD[q] + '° = ' + deg(th) : '      already equal to θ');
      ui.caption.textContent = 'Quadrant ' + ['I', 'II', 'III', 'IV'][q] + ' (' + (x >= 0 ? 'x > 0' : 'x < 0') + ', ' + (y >= 0 ? 'y > 0' : 'y < 0') + '):  ' + CORR[q];
    }
    return { frames: END, poster: Math.round(RUN0 + (RUN1 - RUN0) * 0.3), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Polar curve r = 1 + 2 cos(theta): the same function on two kinds of axes
     ===================================================================== */

  scenes['polar-curve'] = function () {
    var HEIGHT = 560;
    var G = { x: 72, y: 62, w: 196, h: 286 }, R0 = -1.4, R1 = 3.4;
    var m = new Map(374, 205, 58);
    var RUN0 = FPS, RUN1 = 15 * FPS, END = 17 * FPS;
    var Z1 = 2 * PI / 3, Z2 = 4 * PI / 3;
    var ui = {};
    function rf(t) { return 1 + 2 * Math.cos(t); }
    function gx(t) { return G.x + G.w * t / TAU; }
    function gy(r) { return G.y + G.h * (R1 - r) / (R1 - R0); }
    function polarPts(a, b) {
      var pts = [], n = Math.max(2, Math.ceil((b - a) / 0.03));
      for (var i = 0; i <= n; i++) { var t = a + (b - a) * i / n, r = rf(t); pts.push([m.x(r * Math.cos(t)), m.y(r * Math.sin(t))]); }
      return pts;
    }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var k;
      // left: r against theta on rectangular axes
      txt(svg, G.x, G.y - 30, 13, 'start', 'r against θ, rectangular axes');
      for (k = -1; k <= 3; k++) {
        line(svg, { x1: G.x, y1: gy(k), x2: G.x + G.w, y2: gy(k), 'stroke-opacity': k === 0 ? 0.75 : 0.16, 'stroke-width': k === 0 ? 1.1 : 0.7 });
        txt(svg, G.x - 7, gy(k), 11, 'end', num(k, 0), { 'fill-opacity': 0.8 });
      }
      line(svg, { x1: G.x, y1: G.y, x2: G.x, y2: G.y + G.h, 'stroke-opacity': 0.75 });
      [[PI / 2, 'π/2'], [PI, 'π'], [3 * PI / 2, '3π/2'], [TAU, '2π']].forEach(function (t) {
        line(svg, { x1: gx(t[0]), y1: gy(0) - 4, x2: gx(t[0]), y2: gy(0) + 4 });
        txt(svg, gx(t[0]), G.y + G.h + 14, 11, 'middle', t[1]);
      });
      txt(svg, G.x + G.w + 10, gy(0), 12, 'start', 'θ'); txt(svg, G.x, G.y - 10, 12, 'middle', 'r');
      el('rect', { x: gx(Z1), y: gy(0), width: gx(Z2) - gx(Z1), height: gy(R0) - gy(0), fill: WARM, 'fill-opacity': 0.07 }, svg);
      path(svg, { d: fnD(rf, 0, TAU, 200, gx, gy), 'stroke-opacity': 0.25 });
      ui.g1 = path(svg, { stroke: ACC, 'stroke-width': 2.4 });
      ui.g2 = path(svg, { stroke: WARM, 'stroke-width': 2.4 });
      ui.g3 = path(svg, { stroke: ACC, 'stroke-width': 2.4 });
      ui.bar = line(svg, { 'stroke-width': 3 });
      ui.gp = dot(svg, 4.5, ACC);
      // right: the same pairs (r, theta) as points of the plane
      txt(svg, m.x(-1.2), G.y - 30, 13, 'start', 'the same (r, θ) in the plane');
      for (k = 1; k <= 3; k++) el('circle', { cx: m.cx, cy: m.cy, r: m.s * k, fill: 'none', stroke: ACC, 'stroke-width': 0.8, 'stroke-opacity': 0.25, 'clip-path': clipFor(svg, { x: m.x(-1.25), y: m.y(2.35), w: m.s * 4.6, h: m.s * 4.7 }) }, svg);
      line(svg, { x1: m.x(-1.2), y1: m.cy, x2: m.x(3.3), y2: m.cy, 'stroke-opacity': 0.75 });
      line(svg, { x1: m.cx, y1: m.y(-2.3), x2: m.cx, y2: m.y(2.3), 'stroke-opacity': 0.75 });
      for (k = 1; k <= 3; k++) { line(svg, { x1: m.x(k), y1: m.cy - 4, x2: m.x(k), y2: m.cy + 4 }); txt(svg, m.x(k), m.cy + 15, 11, 'middle', num(k, 0), halo({ 'fill-opacity': 0.8 })); }
      txt(svg, m.x(3.3) + 8, m.cy, 12, 'start', 'x'); txt(svg, m.cx, m.y(2.3) - 10, 12, 'middle', 'y');
      path(svg, { d: polyD(polarPts(0, TAU)), 'stroke-opacity': 0.2 });
      ui.c1 = path(svg, { stroke: ACC, 'stroke-width': 2.4 });
      ui.c2 = path(svg, { stroke: WARM, 'stroke-width': 2.4 });
      ui.c3 = path(svg, { stroke: ACC, 'stroke-width': 2.4 });
      var gc = el('g', { 'clip-path': clipFor(svg, { x: m.x(-1.25), y: m.y(2.35), w: m.s * 4.6, h: m.s * 4.7 }) }, svg);
      ui.ray = line(gc, { 'stroke-width': 1.3 });
      ui.back = line(gc, { 'stroke-width': 1.1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.75 });
      ui.arc = path(svg, { 'stroke-width': 1.1 });
      ui.rad = line(svg, { 'stroke-width': 3 });
      ui.p = dot(svg, 5.5, ACC);
      ui.r1 = txt(svg, 72, 418, 13, 'start', '');
      ui.r2 = txt(svg, 72, 444, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function part(nodeG, nodeC, a, b, t) {
      var e = Math.min(t, b);
      nodeG.setAttribute('d', e > a + 1e-6 ? fnD(rf, a, e, Math.max(2, Math.ceil((e - a) * 40)), gx, gy) : '');
      nodeC.setAttribute('d', e > a + 1e-6 ? polyD(polarPts(a, e)) : '');
    }
    function draw(f) {
      var t = TAU * seg(f, RUN0, RUN1), r = rf(t), neg = r < 0, col = neg ? WARM : ACC;
      var x = r * Math.cos(t), y = r * Math.sin(t);
      part(ui.g1, ui.c1, 0, Z1, t); part(ui.g2, ui.c2, Z1, Z2, t); part(ui.g3, ui.c3, Z2, TAU, t);
      setLine(ui.bar, gx(t), gy(0), gx(t), gy(r)); ui.bar.style.setProperty('stroke', col);
      setPos(ui.gp, gx(t), gy(r)); ui.gp.style.setProperty('fill', col);
      setLine(ui.ray, m.cx, m.cy, m.x(3.1 * Math.cos(t)), m.y(3.1 * Math.sin(t)));
      setLine(ui.back, m.cx, m.cy, m.x(-1.2 * Math.cos(t)), m.y(-1.2 * Math.sin(t))); show(ui.back, neg);
      ui.arc.setAttribute('d', t > 0.02 ? arcD(m, 0.3, 0, t) : '');
      setLine(ui.rad, m.cx, m.cy, m.x(x), m.y(y)); ui.rad.style.setProperty('stroke', col);
      setPos(ui.p, m.x(x), m.y(y)); ui.p.style.setProperty('fill', col);
      ui.r1.textContent = 'θ = ' + deg(t) + '      r = 1 + 2 cos θ = ' + num(r, 3);
      ui.r2.textContent = '(x, y) = (r cos θ, r sin θ) = (' + num(x, 3) + ', ' + num(y, 3) + ')';
      ui.caption.textContent = f >= RUN1 ? 'r = 0 at θ = 2π/3 and 4π/3: the curve passes through the origin twice'
        : neg ? 'r < 0: the point lies on the opposite ray, |r| from the origin'
        : 'r > 0: the point lies on the ray at angle θ';
    }
    return { frames: END, poster: Math.round(RUN0 + (RUN1 - RUN0) * 0.43), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Area element: a fixed cell of the (r, theta) chart and its patch in the plane
     ===================================================================== */

  scenes['polar-area-element'] = function () {
    var HEIGHT = 560, DR = 0.5, DT = 15 * RAD, T0 = 30 * RAD;
    var C = { x: 72, y: 70, w: 190, h: 250 }, RMAX = 3, TMAX = PI / 2;
    var m = new Map(318, 320, 82);
    var K = [[0, 0.25], [1, 0.25], [8, 2.5], [9.5, 2.5], [14, 0.25], [15, 0.25]];
    var END = 15 * FPS, ui = {};
    function cx(r) { return C.x + C.w * r / RMAX; }
    function cy(t) { return C.y + C.h * (1 - t / TMAX); }

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var k;
      txt(svg, C.x, C.y - 30, 13, 'start', '(r, θ) chart');
      for (k = 0; k <= 6; k++) line(svg, { x1: cx(k * 0.5), y1: C.y, x2: cx(k * 0.5), y2: C.y + C.h, 'stroke-opacity': k ? 0.18 : 0.75, 'stroke-width': k ? 0.7 : 1.1 });
      for (k = 0; k <= 6; k++) line(svg, { x1: C.x, y1: cy(k * DT), x2: C.x + C.w, y2: cy(k * DT), 'stroke-opacity': k ? 0.18 : 0.75, 'stroke-width': k ? 0.7 : 1.1 });
      for (k = 1; k <= 3; k++) txt(svg, cx(k), C.y + C.h + 14, 11, 'middle', num(k, 0));
      [[30, '30°'], [60, '60°'], [90, '90°']].forEach(function (t) { txt(svg, C.x - 7, cy(t[0] * RAD), 11, 'end', t[1]); });
      txt(svg, C.x + C.w + 10, C.y + C.h, 12, 'start', 'r'); txt(svg, C.x, C.y - 10, 12, 'middle', 'θ');
      ui.cell = el('rect', { fill: ACC, 'fill-opacity': 0.3, stroke: ACC, 'stroke-width': 1.6 }, svg);
      ui.cdr = txt(svg, 0, 0, 12, 'middle', 'Δr', halo({ fill: ACC }));
      ui.cdt = txt(svg, 0, 0, 12, 'start', 'Δθ', halo({ fill: ACC }));

      txt(svg, m.cx, C.y - 30, 13, 'start', 'the same cell in the plane');
      for (k = 1; k <= 6; k++) path(svg, { d: arcD(m, k * 0.5, 0, PI / 2), stroke: ACC, 'stroke-width': 0.8, 'stroke-opacity': 0.28 });
      for (k = 1; k < 6; k++) line(svg, { x1: m.cx, y1: m.cy, x2: m.x(3 * Math.cos(k * DT)), y2: m.y(3 * Math.sin(k * DT)), stroke: ACC, 'stroke-width': 0.8, 'stroke-opacity': 0.28 });
      line(svg, { x1: m.cx, y1: m.cy, x2: m.x(3.15), y2: m.cy, 'stroke-opacity': 0.75 });
      line(svg, { x1: m.cx, y1: m.cy, x2: m.cx, y2: m.y(3.15), 'stroke-opacity': 0.75 });
      for (k = 1; k <= 3; k++) { txt(svg, m.x(k), m.cy + 14, 11, 'middle', num(k, 0)); txt(svg, m.cx - 7, m.y(k), 11, 'end', num(k, 0)); }
      txt(svg, m.x(3.15) + 8, m.cy, 12, 'start', 'x'); txt(svg, m.cx, m.y(3.15) - 10, 12, 'middle', 'y');
      ui.patch = path(svg, { fill: WARM, 'fill-opacity': 0.3, stroke: WARM, 'stroke-width': 1.6 });
      ui.side = line(svg, { stroke: INK, 'stroke-width': 2.6 });
      ui.arc = path(svg, { stroke: INK, 'stroke-width': 2.6 });
      ui.pdr = txt(svg, 0, 0, 12, 'start', 'Δr', halo());
      ui.pdt = txt(svg, 0, 0, 12, 'start', 'r Δθ', halo());
      ui.r1 = txt(svg, 72, 392, 13, 'start', '');
      ui.r2 = txt(svg, 72, 418, 13, 'start', '', { fill: ACC });
      ui.r3 = txt(svg, 72, 444, 13, 'start', '', { fill: WARM });
      ui.r4 = txt(svg, 72, 470, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var r0 = keyed(K, f), r1 = r0 + DR, rm = r0 + DR / 2, t1 = T0 + DT;
      ui.cell.setAttribute('x', cx(r0).toFixed(1)); ui.cell.setAttribute('y', cy(t1).toFixed(1));
      ui.cell.setAttribute('width', (cx(r1) - cx(r0)).toFixed(1)); ui.cell.setAttribute('height', (cy(T0) - cy(t1)).toFixed(1));
      setXY(ui.cdr, cx(rm), cy(T0) + 13); setXY(ui.cdt, cx(r1) + 6, cy(T0 + DT / 2));
      ui.patch.setAttribute('d', sectorD(m, r0, r1, T0, t1));
      setLine(ui.side, m.x(r0 * Math.cos(T0)), m.y(r0 * Math.sin(T0)), m.x(r1 * Math.cos(T0)), m.y(r1 * Math.sin(T0)));
      ui.arc.setAttribute('d', arcD(m, r1, T0, t1));
      setXY(ui.pdr, m.x(rm * Math.cos(T0 - 0.02)) + 4, m.y(rm * Math.sin(T0 - 0.02)) + 15);
      setXY(ui.pdt, m.x(r1 * Math.cos(T0 + DT / 2)) + 8, m.y(r1 * Math.sin(T0 + DT / 2)) - 4);
      var exact = 0.5 * (r1 * r1 - r0 * r0) * DT;
      ui.r1.textContent = 'cell:  r from ' + num(r0, 2) + ' to ' + num(r1, 2) + ',  θ from 30° to 45° (Δθ = π/12)';
      ui.r2.textContent = 'area on the chart = Δr Δθ = 0.5 × ' + num(DT, 4) + ' = ' + num(DR * DT, 4) + '  (the same everywhere)';
      ui.r3.textContent = 'area in the plane = ½(r₂² − r₁²) Δθ = ' + num(exact, 4);
      ui.r4.textContent = 'ratio = ' + num(exact / (DR * DT), 3) + ' = mean radius r = ' + num(rm, 3) + '      outer arc = ' + num(r1 * DT, 3);
      ui.caption.textContent = 'Same Δr and Δθ, but the patch is r times larger: dA = r dr dθ';
    }
    return { frames: END, poster: Math.round(6 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Spherical -> Cartesian in two right triangles: (r, theta) -> (rho, z), then (rho, phi) -> (x, y)
     ===================================================================== */

  scenes['spherical-two-triangles'] = function () {
    var HEIGHT = 640;
    var a = new Map(96, 232, 72), b = new Map(436, 232, 62);
    var KT = [[0, 50], [1, 50], [5, 125], [7, 35], [8, 35], [16, 35]];
    var KP = [[0, 35], [8, 35], [14, 310], [16, 310]];
    var R = 2, END = 16 * FPS, ui = {};

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var k;
      // left: the half-plane through the z axis and the point
      txt(svg, 72, 24, 13, 'start', '1. plane through the z axis and P', { fill: ACC });
      path(svg, { d: arcD(a, R, -PI / 2, PI / 2), 'stroke-opacity': 0.3, 'stroke-dasharray': '2 4' });
      line(svg, { x1: a.cx, y1: a.y(-2.35), x2: a.cx, y2: a.y(2.35), 'stroke-opacity': 0.75 });
      line(svg, { x1: a.cx, y1: a.cy, x2: a.x(2.45), y2: a.cy, 'stroke-opacity': 0.75 });
      for (k = 1; k <= 2; k++) { line(svg, { x1: a.x(k), y1: a.cy - 4, x2: a.x(k), y2: a.cy + 4 }); line(svg, { x1: a.cx - 4, y1: a.y(k), x2: a.cx + 4, y2: a.y(k) }); line(svg, { x1: a.cx - 4, y1: a.y(-k), x2: a.cx + 4, y2: a.y(-k) }); }
      txt(svg, a.cx, a.y(2.35) - 10, 12, 'middle', 'z'); txt(svg, a.x(2.45) + 8, a.cy, 12, 'start', 'ρ');
      ui.aArc = path(svg, { stroke: ACC, 'stroke-width': 1.6 });
      ui.aRho = line(svg, { stroke: WARM, 'stroke-width': 3 });
      ui.aZ = line(svg, { stroke: INK, 'stroke-width': 3, 'stroke-opacity': 0.7 });
      ui.aDrop = line(svg, { 'stroke-dasharray': '4 4', 'stroke-opacity': 0.7 });
      ui.aR = line(svg, { stroke: ACC, 'stroke-width': 2.6 });
      ui.aP = dot(svg, 5.5, INK);
      ui.aRL = txt(svg, 0, 0, 13, 'middle', 'r', halo({ fill: ACC }));
      ui.aTL = txt(svg, 0, 0, 13, 'middle', 'θ', halo({ fill: ACC }));
      ui.aRhoL = txt(svg, 0, 0, 12, 'middle', 'ρ = r sin θ', halo({ fill: WARM }));
      ui.aZL = txt(svg, 0, 0, 12, 'end', 'z', halo());
      // right: the xy-plane seen from the +z side
      txt(svg, b.x(-2.2) + 36, 24, 13, 'start', '2. xy-plane seen from +z', { fill: WARM });
      ui.bCirc = el('circle', { cx: b.cx, cy: b.cy, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.3, 'stroke-dasharray': '2 4' }, svg);
      line(svg, { x1: b.x(-2.2), y1: b.cy, x2: b.x(2.2), y2: b.cy, 'stroke-opacity': 0.75 });
      line(svg, { x1: b.cx, y1: b.y(-2.2), x2: b.cx, y2: b.y(2.2), 'stroke-opacity': 0.75 });
      for (k = -2; k <= 2; k++) if (k) { line(svg, { x1: b.x(k), y1: b.cy - 4, x2: b.x(k), y2: b.cy + 4 }); line(svg, { x1: b.cx - 4, y1: b.y(k), x2: b.cx + 4, y2: b.y(k) }); }
      txt(svg, b.x(2.2) + 8, b.cy, 12, 'start', 'x'); txt(svg, b.cx, b.y(2.2) - 10, 12, 'middle', 'y');
      ui.bArc = path(svg, { stroke: WARM, 'stroke-width': 1.6 });
      ui.bX = line(svg, { stroke: INK, 'stroke-width': 3, 'stroke-opacity': 0.7 });
      ui.bY = line(svg, { stroke: INK, 'stroke-width': 3, 'stroke-opacity': 0.7 });
      ui.bRho = line(svg, { stroke: WARM, 'stroke-width': 3 });
      ui.bP = dot(svg, 5.5, INK);
      ui.bRhoL = txt(svg, 0, 0, 13, 'middle', 'ρ', halo({ fill: WARM }));
      ui.bPL = txt(svg, 0, 0, 13, 'middle', 'φ', halo({ fill: WARM }));
      ui.r1 = txt(svg, 72, 442, 13, 'start', '');
      ui.r2 = txt(svg, 72, 472, 13, 'start', '', { fill: ACC });
      ui.r3 = txt(svg, 72, 498, 13, 'start', '', { fill: WARM });
      ui.r4 = txt(svg, 72, 532, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var th = keyed(KT, f) * RAD, ph = keyed(KP, f) * RAD;
      var rho = R * Math.sin(th), z = R * Math.cos(th), x = rho * Math.cos(ph), y = rho * Math.sin(ph);
      // left panel: theta is measured from the +z axis, so the point is at (rho, z) = (r sin, r cos)
      ui.aArc.setAttribute('d', arcD(a, 0.45, PI / 2, PI / 2 - th));
      setLine(ui.aR, a.cx, a.cy, a.x(rho), a.y(z)); setLine(ui.aRho, a.cx, a.y(z), a.x(rho), a.y(z));
      setLine(ui.aZ, a.cx, a.cy, a.cx, a.y(z)); setLine(ui.aDrop, a.x(rho), a.cy, a.x(rho), a.y(z));
      setPos(ui.aP, a.x(rho), a.y(z));
      setXY(ui.aRL, a.x(0.5 * rho) + 13 * Math.cos(th), a.y(0.5 * z) + 13 * Math.sin(th));
      setXY(ui.aTL, a.x(0.68 * Math.sin(th / 2)), a.y(0.68 * Math.cos(th / 2)));
      setXY(ui.aRhoL, Math.max(a.x(0.5 * rho), a.cx + 44), a.y(z) + (z >= 0 ? -14 : 14));
      setXY(ui.aZL, a.cx - 9, a.y(0.5 * z));
      // right panel
      ui.bCirc.setAttribute('r', (b.s * rho).toFixed(1));
      ui.bArc.setAttribute('d', arcD(b, 0.4, 0, ph));
      setLine(ui.bRho, b.cx, b.cy, b.x(x), b.y(y)); setLine(ui.bX, b.cx, b.cy, b.x(x), b.cy); setLine(ui.bY, b.x(x), b.cy, b.x(x), b.y(y));
      setPos(ui.bP, b.x(x), b.y(y));
      var side = Math.sin(2 * ph) >= 0 ? 1 : -1;
      setXY(ui.bRhoL, b.x(0.55 * x) - 13 * side * Math.sin(ph), b.y(0.55 * y) - 13 * side * Math.cos(ph));
      setXY(ui.bPL, b.x(0.62 * Math.cos(ph / 2)), b.y(0.62 * Math.sin(ph / 2)));
      ui.r1.textContent = '(r, θ, φ) = (' + num(R, 0) + ', ' + deg(th) + ', ' + deg(ph) + ')';
      ui.r2.textContent = 'ρ = r sin θ = ' + num(rho, 3) + '      z = r cos θ = ' + num(z, 3);
      ui.r3.textContent = 'x = ρ cos φ = ' + num(x, 3) + '      y = ρ sin φ = ' + num(y, 3);
      ui.r4.textContent = 'check:  √(x² + y² + z²) = ' + num(Math.sqrt(x * x + y * y + z * z), 3);
      var s = f / FPS;
      ui.caption.textContent = s < 8 ? (th > PI / 2 ? 'θ > 90°: z = r cos θ is negative, ρ = r sin θ stays positive' : 'θ sets how r splits into the height z and the distance ρ from the z axis')
        : 'φ turns the half-plane about the z axis: ρ and z do not change';
    }
    return { frames: END, poster: Math.round(3.2 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Coordinate curves in space: change one of (r, theta, phi) at a time
     ===================================================================== */

  scenes['spherical-coordinate-curves'] = function () {
    var HEIGHT = 680, cam = new Cam(300, 232, 150, 28 * RAD, 20 * RAD);
    var TH0 = 55, PH0 = 40;
    var KP = [[0, PH0], [1, PH0], [6.5, PH0 + 360], [18, PH0 + 360]];
    var KT = [[0, TH0], [7, TH0], [9, 170], [11.5, 8], [13, TH0], [18, TH0]];
    var KR = [[0, 1], [13.5, 1], [14.7, 0.35], [16.2, 1.3], [17.2, 1], [18, 1]];
    var END = 18 * FPS, ui = {};

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var o = cam.p(0, 0, 0), e;
      // reference sphere r = 1: outline and equator
      el('circle', { cx: o[0], cy: o[1], r: 150, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.35 }, svg);
      function eq(t) { return [Math.cos(t), Math.sin(t), 0]; }
      path(svg, { d: curve3(cam, eq, 0, TAU, 120, 'front'), 'stroke-opacity': 0.35 });
      path(svg, { d: curve3(cam, eq, 0, TAU, 120, 'back'), 'stroke-opacity': 0.25, 'stroke-dasharray': '3 4' });
      [[1.45, 0, 0, 'x'], [0, 1.45, 0, 'y'], [0, 0, 1.4, 'z']].forEach(function (q) {
        e = cam.p(q[0], q[1], q[2]);
        line(svg, { x1: o[0], y1: o[1], x2: e[0], y2: e[1], 'stroke-opacity': 0.75 });
        txt(svg, e[0] + (q[3] === 'x' ? -10 : q[3] === 'y' ? 10 : 0), e[1] + (q[3] === 'z' ? -10 : 0), 12, 'middle', q[3]);
      });
      e = cam.p(0, 0, -1.2); line(svg, { x1: o[0], y1: o[1], x2: e[0], y2: e[1], 'stroke-opacity': 0.3, 'stroke-dasharray': '3 4' });
      ui.cPhi = path(svg, { stroke: WARM, 'stroke-width': 2.2 });
      ui.cTh = path(svg, { stroke: ACC, 'stroke-width': 2.2 });
      ui.cR = line(svg, { stroke: INK, 'stroke-width': 2.2, 'stroke-opacity': 0.55 });
      ui.aPhi = path(svg, { stroke: WARM, 'stroke-width': 1.5 });
      ui.aTh = path(svg, { stroke: ACC, 'stroke-width': 1.5 });
      ui.rho = line(svg, { stroke: WARM, 'stroke-width': 2.2, 'stroke-dasharray': '6 3' });
      ui.drop = line(svg, { 'stroke-dasharray': '4 4', 'stroke-opacity': 0.75 });
      ui.rad = line(svg, { stroke: INK, 'stroke-width': 2.6 });
      ui.foot = dot(svg, 3.5, WARM);
      ui.p = dot(svg, 6, INK);
      ui.lTh = txt(svg, 0, 0, 13, 'middle', 'θ', halo({ fill: ACC }));
      ui.lPhi = txt(svg, 0, 0, 13, 'middle', 'φ', halo({ fill: WARM }));
      ui.lR = txt(svg, 0, 0, 13, 'middle', 'r', halo());
      ui.r1 = txt(svg, 72, 468, 13, 'start', '');
      ui.r2 = txt(svg, 72, 494, 13, 'start', '');
      ui.r3 = txt(svg, 72, 520, 13, 'start', '');
      ui.leg = [txt(svg, 72, 560, 12, 'start', 'only φ changes: circle of radius r sin θ about the z axis', { fill: WARM }),
        txt(svg, 72, 582, 12, 'start', 'only θ changes: half circle from +z to −z', { fill: ACC }),
        txt(svg, 72, 604, 12, 'start', 'only r changes: ray from the origin')];
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function draw(f) {
      var s = f / FPS, th = keyed(KT, f) * RAD, phd = keyed(KP, f), ph = phd * RAD, r = keyed(KR, f);
      var P = sph(r, th, ph), F = [P[0], P[1], 0], rho = r * Math.sin(th);
      var th0 = TH0 * RAD, ph0 = PH0 * RAD;
      // traced coordinate curves, kept once drawn
      ui.cPhi.setAttribute('d', phd > PH0 + 0.5 ? curve3(cam, function (t) { return sph(1, th0, t); }, ph0, ph, 120, 'all') : '');
      var tmin = s >= 11.5 ? 8 * RAD : Math.min(th, th0), tmax = s >= 9 ? 170 * RAD : Math.max(th, th0);
      ui.cTh.setAttribute('d', s > 7 ? curve3(cam, function (t) { return sph(1, t, ph0); }, tmin, tmax, 90, 'all') : '');
      var rmin = s >= 14.7 ? 0.35 : Math.min(r, 1), rmax = s >= 16.2 ? 1.3 : Math.max(r, 1);
      setLine3(ui.cR, cam, sph(rmin, th0, ph0), sph(rmax, th0, ph0)); show(ui.cR, s > 13.5);
      ui.leg.forEach(function (n, i) { n.setAttribute('fill-opacity', (i === 0 ? s >= 1 : i === 1 ? s >= 7 : s >= 13.5) ? 1 : 0.25); });
      // the point with its construction lines
      var pm = ((ph % TAU) + TAU) % TAU;
      ui.aPhi.setAttribute('d', curve3(cam, function (t) { return [0.34 * Math.cos(t), 0.34 * Math.sin(t), 0]; }, 0, pm, 60, 'all'));
      ui.aTh.setAttribute('d', curve3(cam, function (t) { return sph(0.3, t, ph); }, 0, th, 40, 'all'));
      setLine3(ui.rad, cam, [0, 0, 0], P); setLine3(ui.rho, cam, [0, 0, 0], F); setLine3(ui.drop, cam, F, P);
      setPos3(ui.p, cam, P); setPos3(ui.foot, cam, F);
      var q = cam.p.apply(null, sph(0.44, th / 2, ph)); setXY(ui.lTh, q[0], q[1]);
      q = cam.p(0.48 * Math.cos(pm / 2), 0.48 * Math.sin(pm / 2), 0); setXY(ui.lPhi, q[0], q[1]);
      q = cam.p.apply(null, sph(0.62 * r, th, ph)); var o = cam.p(0, 0, 0), dx = q[0] - o[0], dy = q[1] - o[1], dl = Math.sqrt(dx * dx + dy * dy) || 1;
      setXY(ui.lR, q[0] + 13 * dy / dl * (dx >= 0 ? 1 : -1), q[1] - 13 * dx / dl * (dx >= 0 ? 1 : -1));
      ui.r1.textContent = 'spherical:  (r, θ, φ) = (' + num(r, 2) + ', ' + deg(th) + ', ' + deg(pm) + ')';
      ui.r2.textContent = 'cylindrical:  (ρ, φ, z) = (' + num(rho, 3) + ', ' + deg(pm) + ', ' + num(P[2], 3) + ')';
      ui.r3.textContent = 'Cartesian:  (x, y, z) = (' + num(P[0], 3) + ', ' + num(P[1], 3) + ', ' + num(P[2], 3) + ')';
      ui.caption.textContent = s < 1 ? 'A point is fixed by r, θ (from the +z axis) and φ (about the z axis)'
        : s < 7 ? 'Only φ changes: z and ρ stay fixed'
        : s < 13.5 ? (th < 12 * RAD || th > 166 * RAD ? 'Near θ = 0 or 180° the point is on the z axis and φ no longer matters' : 'Only θ changes: the point moves along a meridian')
        : 'Only r changes: the direction (θ, φ) stays fixed';
    }
    return { frames: END, poster: Math.round(4.6 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  /* =====================================================================
     Surface patch on a sphere: same d(theta), d(phi), area shrinks as sin(theta)
     ===================================================================== */

  scenes['sphere-surface-patch'] = function () {
    var HEIGHT = 650, AZ = 30 * RAD, cam = new Cam(300, 232, 168, AZ, 32 * RAD);
    var DT = 15 * RAD, DP = 15 * RAD, P0 = AZ - DP / 2;
    var K = [[0, 75], [1, 75], [9, 0], [10.5, 0], [15, 75], [16, 75]];
    var END = 16 * FPS, ui = {};

    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var o = cam.p(0, 0, 0), k, e;
      el('circle', { cx: o[0], cy: o[1], r: 168, fill: ACC, 'fill-opacity': 0.04, stroke: INK, 'stroke-width': 1.1, 'stroke-opacity': 0.6 }, svg);
      for (k = 1; k < 12; k++) (function (t) {
        path(svg, { d: curve3(cam, function (p) { return sph(1, t, p); }, 0, TAU, 180, 'front'), 'stroke-opacity': k === 6 ? 0.5 : 0.22, 'stroke-width': 0.8 });
      })(k * DT);
      for (k = 0; k < 24; k++) (function (p) {
        path(svg, { d: curve3(cam, function (t) { return sph(1, t, p); }, 0, PI, 90, 'front'), 'stroke-opacity': 0.22, 'stroke-width': 0.8 });
      })(P0 + k * DP);
      e = cam.p(0, 0, 1); var e2 = cam.p(0, 0, 1.3);
      line(svg, { x1: e[0], y1: e[1], x2: e2[0], y2: e2[1], 'stroke-opacity': 0.75 }); txt(svg, e2[0], e2[1] - 10, 12, 'middle', 'z');
      ui.patch = path(svg, { fill: WARM, 'fill-opacity': 0.4, stroke: WARM, 'stroke-width': 1.6 });
      ui.sT = path(svg, { stroke: INK, 'stroke-width': 2.8 });
      ui.sP = path(svg, { stroke: ACC, 'stroke-width': 2.8 });
      ui.lT = txt(svg, 0, 0, 12, 'end', 'r Δθ', halo());
      ui.lP = txt(svg, 0, 0, 12, 'middle', 'r sin θ Δφ', halo({ fill: ACC }));
      ui.r1 = txt(svg, 72, 446, 13, 'start', '');
      ui.r2 = txt(svg, 72, 472, 13, 'start', '');
      ui.r3 = txt(svg, 72, 498, 13, 'start', '', { fill: ACC });
      ui.r4 = txt(svg, 72, 532, 13, 'start', '', { fill: WARM });
      ui.r5 = txt(svg, 72, 558, 13, 'start', '');
      ui.caption = txt(svg, W / 2, HEIGHT - 24, 13, 'middle', '');
    }
    function edge(fn, a, b, n) { var pts = []; for (var i = 0; i <= n; i++) { var q = fn(a + (b - a) * i / n), s = cam.p(q[0], q[1], q[2]); pts.push([s[0], s[1]]); } return pts; }
    function draw(f) {
      var t1 = keyed(K, f) * RAD, t2 = t1 + DT, tm = t1 + DT / 2, p1 = P0 + DP;
      var pts = edge(function (p) { return sph(1, t1, p); }, P0, p1, 12)
        .concat(edge(function (t) { return sph(1, t, p1); }, t1, t2, 12))
        .concat(edge(function (p) { return sph(1, t2, p); }, p1, P0, 12))
        .concat(edge(function (t) { return sph(1, t, P0); }, t2, t1, 12));
      ui.patch.setAttribute('d', polyD(pts) + 'Z');
      ui.sT.setAttribute('d', polyD(edge(function (t) { return sph(1, t, P0); }, t1, t2, 12)));
      ui.sP.setAttribute('d', polyD(edge(function (p) { return sph(1, t2, p); }, P0, p1, 12)));
      var q = cam.p.apply(null, sph(1, tm, P0)); setXY(ui.lT, q[0] - 9, q[1]);
      q = cam.p.apply(null, sph(1, t2, AZ)); setXY(ui.lP, q[0], q[1] + 15);
      var exact = DP * (Math.cos(t1) - Math.cos(t2)), approx = Math.sin(tm) * DT * DP;
      ui.r1.textContent = 'patch:  θ from ' + deg(t1) + ' to ' + deg(t2) + ',  Δθ = Δφ = 15° = ' + num(DT, 4) + ' rad,  r = 1';
      ui.r2.textContent = 'side along a meridian = r Δθ = ' + num(DT, 4) + '  (the same everywhere)';
      ui.r3.textContent = 'lower side along a parallel = r sin θ₂ Δφ = ' + num(Math.sin(t2) * DP, 4);
      ui.r4.textContent = 'area = r² (cos θ₁ − cos θ₂) Δφ = ' + num(exact, 5);
      ui.r5.textContent = 'r² sin θ Δθ Δφ at the mid angle ' + deg(tm) + ' = ' + num(approx, 5) + '      ratio ' + num(approx / exact, 4);
      ui.caption.textContent = t1 < 1e-6 ? 'At the pole the upper side has length 0: the patch is a triangle'
        : 'Same Δθ and Δφ, but the patch narrows as sin θ: dA = r² sin θ dθ dφ';
    }
    return { frames: END, poster: Math.round(4 * FPS), height: HEIGHT, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
