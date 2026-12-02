/*
 * NotesViz relativity scenes (Physics 48: special and general relativity).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Special relativity (units with c = 1 on the diagrams, beta = v/c):
 *   gamma = 1 / sqrt(1 - beta^2)
 *   x' = gamma (x - beta ct),  ct' = gamma (ct - beta x)       Lorentz transformation
 *   u = (u' + v) / (1 + u' v / c^2)                             velocity addition
 * General relativity (Schwarzschild exterior, rs = 2GM/c^2, u = 1/r):
 *   light:     u'' + u = (3/2) rs u^2
 *   particle:  u'' + u = GM/h^2 + (3/2) rs u^2
 *   weak-field clock rate at radius r, speed v:  1 - GM/(r c^2) - v^2/(2 c^2)
 * Constants: c = 299 792 458 m/s, GM(Earth) = 3.986004418e14 m^3/s^2,
 * R(Earth) = 6371 km, muon mean life 2.1969811 us.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W, DEG = U.DEG;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', WARM2 = 'var(--nv-warm2)';
  var C = 299792458, GME = 3.986004418e14, RE = 6.371e6, TAU_MU = 2.1969811e-6;

  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }
  function sgn(v, d) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function gam(b) { return 1 / Math.sqrt(1 - b * b); }
  function setLine(node, x1, y1, x2, y2) {
    node.setAttribute('x1', x1.toFixed(1)); node.setAttribute('y1', y1.toFixed(1));
    node.setAttribute('x2', x2.toFixed(1)); node.setAttribute('y2', y2.toFixed(1));
  }
  function setXY(node, x, y) { node.setAttribute('x', x.toFixed(1)); node.setAttribute('y', y.toFixed(1)); }
  function setC(node, x, y) { node.setAttribute('cx', x.toFixed(1)); node.setAttribute('cy', y.toFixed(1)); }
  function show(node, on) { node.style.visibility = on ? 'visible' : 'hidden'; }

  /* ---------- Minkowski diagram: x to the right, ct upward, same scale ---------- */

  function mink(svg, o) {
    var r = { x: o.ox + o.s * o.x0, y: o.oy - o.s * o.t1, w: o.s * (o.x1 - o.x0), h: o.s * (o.t1 - o.t0) };
    var g = el('g', { 'clip-path': clipFor(svg, r) }, svg);
    function X(x) { return o.ox + o.s * x; }
    function Y(t) { return o.oy - o.s * t; }
    var k;
    for (k = Math.ceil(o.x0); k <= o.x1; k++) if (k) el('line', { x1: X(k), x2: X(k), y1: r.y, y2: r.y + r.h, stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.14 }, g);
    for (k = Math.ceil(o.t0); k <= o.t1; k++) if (k) el('line', { y1: Y(k), y2: Y(k), x1: r.x, x2: r.x + r.w, stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.14 }, g);
    el('line', { x1: r.x, x2: r.x + r.w, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-width': 1.3 }, g);
    el('line', { x1: X(0), x2: X(0), y1: r.y, y2: r.y + r.h, stroke: INK, 'stroke-width': 1.3 }, g);
    var a = Math.max(o.x0, o.t0), b = Math.min(o.x1, o.t1);
    el('line', { x1: X(a), y1: Y(a), x2: X(b), y2: Y(b), stroke: WARM2, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, g);
    txt(g, X(b) - 26, Y(b) + 12, 12, 'end', 'light', halo({ fill: WARM2 }));
    txt(svg, r.x + r.w + 6, Y(0), 14, 'start', 'x');
    txt(svg, X(0), r.y - 12, 14, 'middle', 'ct');
    return { g: g, X: X, Y: Y, r: r, o: o };
  }

  /* axes and unit grid of the frame moving at beta; returns update(beta) */
  function primed(m, grid) {
    var o = m.o, g = m.g, gl = [], k;
    if (grid) for (k = -8; k <= 12; k++) if (k) {
      gl.push({ k: k, t: false, n: el('line', { stroke: ACC, 'stroke-width': 0.7, 'stroke-opacity': 0.3 }, g) });
      gl.push({ k: k, t: true, n: el('line', { stroke: ACC, 'stroke-width': 0.7, 'stroke-opacity': 0.3 }, g) });
    }
    var at = el('line', { stroke: ACC, 'stroke-width': 1.8 }, g), ax = el('line', { stroke: ACC, 'stroke-width': 1.8 }, g);
    var lt = txt(g, 0, 0, 14, 'start', 'ct′', halo({ fill: ACC })), lx = txt(g, 0, 0, 14, 'end', 'x′', halo({ fill: ACC }));
    return function (b) {
      var G = gam(b);
      setLine(at, m.X(b * o.t0), m.Y(o.t0), m.X(b * o.t1), m.Y(o.t1));
      setLine(ax, m.X(o.x0), m.Y(b * o.x0), m.X(o.x1), m.Y(b * o.x1));
      gl.forEach(function (q) {
        var c = q.k / G;
        if (q.t) setLine(q.n, m.X(o.x0), m.Y(c + b * o.x0), m.X(o.x1), m.Y(c + b * o.x1));
        else setLine(q.n, m.X(c + b * o.t0), m.Y(o.t0), m.X(c + b * o.t1), m.Y(o.t1));
      });
      var tt = o.t1 - 0.35, xx = Math.min(o.x1 - 0.25, (o.t1 - 0.3) / Math.max(b, 0.01));
      setXY(lt, m.X(b * tt) + 8, m.Y(tt));
      setXY(lx, m.X(xx), m.Y(b * xx) - 13);
    };
  }

  /* =====================================================================
     48-10-01 Fig. 1: two light pulses in a train car, seen in two frames
     ===================================================================== */

  scenes['sr-simultaneity'] = function () {
    var B = 0.6, G = gam(B), A = 90, TMAX = 2.4, RUN = 8 * FPS, END = RUN + 2 * FPS;
    var Y1 = 110, Y2 = 285, XC1 = 300, XE = 180, HC = 44;
    var HR = (1 / G) / (1 + B), HF = (1 / G) / (1 - B);   // hit times in S, units a/c
    var ui = {};
    function car(svg, y) {
      var o = {};
      o.box = el('rect', { y: y - HC / 2, height: HC, fill: 'none', stroke: INK, 'stroke-width': 1.5 }, svg);
      o.lamp = el('circle', { cy: y, r: 3.2, fill: INK }, svg);
      o.dr = el('rect', { y: y - 9, width: 7, height: 18, stroke: INK, 'stroke-width': 1.2 }, svg);
      o.df = el('rect', { y: y - 9, width: 7, height: 18, stroke: INK, 'stroke-width': 1.2 }, svg);
      o.pl = el('circle', { cy: y, r: 5, fill: WARM }, svg);
      o.pr = el('circle', { cy: y, r: 5, fill: WARM }, svg);
      return o;
    }
    function place(o, xc, half, tau, hr, hf, xe) {
      o.box.setAttribute('x', (xc - half).toFixed(1)); o.box.setAttribute('width', (2 * half).toFixed(1));
      o.lamp.setAttribute('cx', xc.toFixed(1));
      o.dr.setAttribute('x', (xc - half).toFixed(1)); o.df.setAttribute('x', (xc + half - 7).toFixed(1));
      o.dr.style.setProperty('fill', tau >= hr ? WARM : 'none'); o.df.style.setProperty('fill', tau >= hf ? WARM : 'none');
      show(o.pl, tau < hr && tau > 0); show(o.pr, tau < hf && tau > 0);
      o.pl.setAttribute('cx', (xe - A * tau).toFixed(1)); o.pr.setAttribute('cx', (xe + A * tau).toFixed(1));
    }
    function build(svg) {
      txt(svg, 24, 40, 13, 'start', 'frame S′ (train at rest)', { 'fill-opacity': 0.8 });
      txt(svg, 24, 215, 13, 'start', 'frame S (platform): train moves at β = ' + num(B, 1), { 'fill-opacity': 0.8 });
      el('line', { x1: 40, x2: 560, y1: Y2 + HC / 2 + 8, y2: Y2 + HC / 2 + 8, stroke: INK, 'stroke-width': 1 }, svg);
      el('line', { x1: XE, x2: XE, y1: Y2 + HC / 2 + 2, y2: Y2 + HC / 2 + 16, stroke: INK, 'stroke-width': 1.2 }, svg);
      txt(svg, XE, Y2 + HC / 2 + 27, 11, 'middle', 'flash here', { 'fill-opacity': 0.75 });
      ui.a = car(svg, Y1); ui.b = car(svg, Y2);
      ui.r1 = txt(svg, W / 2, Y1 + 52, 14, 'middle', '');
      ui.r2 = txt(svg, W / 2, Y2 + 78, 14, 'middle', '');
    }
    function hit(t, h) { return t >= h ? num(h, 2) + ' a/c' : '…'; }
    function draw(f) {
      var tau = TMAX * seg(f, 0, RUN);
      place(ui.a, XC1, A, tau, 1, 1, XC1);
      place(ui.b, XE + B * A * tau, A / G, tau, HR, HF, XE);
      ui.r1.textContent = 't′ = ' + num(tau, 2) + ' a/c   ·   rear hit ' + hit(tau, 1) + '   ·   front hit ' + hit(tau, 1);
      ui.r2.textContent = 't = ' + num(tau, 2) + ' a/c   ·   rear hit ' + hit(tau, HR) + '   ·   front hit ' + hit(tau, HF);
    }
    return { frames: END, poster: Math.round(RUN * 0.8 / TMAX), height: 400, build: build, draw: draw,
      check: { rear: HR, front: HF } };
  };

  /* =====================================================================
     48-10-01 Fig. 2: the Lorentz factor
     ===================================================================== */

  scenes['sr-gamma'] = function () {
    var SWEEP = 9 * FPS, END = SWEEP + 2 * FPS, BMAX = 0.995;
    var P = { x: 84, y: 40, w: 456, h: 300 }, ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 1, y0: 0, y1: 6, xticks: [0, 0.2, 0.4, 0.6, 0.8, 1], yticks: [0, 1, 2, 3, 4, 5, 6],
        xlabel: 'β = v / c', ylabel: 'γ and 1/γ' });
      ui.ax = ax;
      var cp = clipFor(svg, P), a = [], b = [];
      for (var i = 0; i <= 600; i++) { var x = 0.9995 * i / 600; a.push([ax.sx(x), ax.sy(gam(x))]); b.push([ax.sx(x), ax.sy(1 / gam(x))]); }
      el('path', { d: polyD(a), fill: 'none', stroke: ACC, 'stroke-width': 2.2, 'clip-path': cp }, svg);
      el('path', { d: polyD(b), fill: 'none', stroke: WARM, 'stroke-width': 2.2, 'clip-path': cp }, svg);
      txt(svg, ax.sx(0.84), ax.sy(2.6), 14, 'end', 'γ', halo({ fill: ACC }));
      txt(svg, ax.sx(0.5), ax.sy(0.62), 14, 'middle', '1/γ', halo({ fill: WARM }));
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1.2 }, svg);
      ui.d1 = el('circle', { r: 4.5, fill: ACC, 'clip-path': cp }, svg);
      ui.d2 = el('circle', { r: 4.5, fill: WARM }, svg);
      ui.read = txt(svg, W / 2, P.y + P.h + 72, 15, 'middle', '');
    }
    function draw(f) {
      var b = BMAX * seg(f, 0, SWEEP), g = gam(b), x = ui.ax.sx(b);
      setLine(ui.cur, x, P.y, x, P.y + P.h);
      setC(ui.d1, x, ui.ax.sy(g)); setC(ui.d2, x, ui.ax.sy(1 / g));
      ui.read.textContent = 'β = ' + num(b, 3) + '   ·   γ = ' + num(g, 3) + '   ·   1/γ = ' + num(1 / g, 3);
    }
    return { frames: END, poster: Math.round(SWEEP * 0.8 / BMAX), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     48-10-02 Fig. 1: one event, two sets of axes
     ===================================================================== */

  scenes['lorentz-minkowski'] = function () {
    var BMAX = 0.6, EX = 3, ET = 4.5, SWEEP = 8 * FPS, END = SWEEP + 3 * FPS;
    var ui = {};
    function build(svg) {
      var m = mink(svg, { ox: 110, oy: 366, s: 58, x0: -0.6, x1: 7.2, t0: -0.4, t1: 5.6 });
      ui.m = m; ui.pr = primed(m, true);
      el('line', { x1: m.X(EX), y1: m.Y(ET), x2: m.X(EX), y2: m.Y(0), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, m.g);
      el('line', { x1: m.X(EX), y1: m.Y(ET), x2: m.X(0), y2: m.Y(ET), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, m.g);
      ui.p1 = el('line', { stroke: ACC, 'stroke-width': 1.4, 'stroke-dasharray': '5 3' }, m.g);
      ui.p2 = el('line', { stroke: ACC, 'stroke-width': 1.4, 'stroke-dasharray': '5 3' }, m.g);
      ui.f1 = el('circle', { r: 3.5, fill: ACC }, m.g); ui.f2 = el('circle', { r: 3.5, fill: ACC }, m.g);
      el('circle', { cx: m.X(EX), cy: m.Y(ET), r: 5.5, fill: WARM }, m.g);
      txt(m.g, m.X(EX) + 10, m.Y(ET) - 10, 14, 'start', 'E', halo({ fill: WARM }));
      ui.r1 = txt(svg, W / 2, 408, 14, 'middle', '');
      ui.r2 = txt(svg, W / 2, 430, 14, 'middle', '');
    }
    function draw(f) {
      var b = BMAX * smooth(seg(f, 0, SWEEP)), G = gam(b), m = ui.m;
      var xp = G * (EX - b * ET), tp = G * (ET - b * EX);
      ui.pr(b);
      setLine(ui.p1, m.X(EX), m.Y(ET), m.X(G * xp), m.Y(G * b * xp)); setC(ui.f1, m.X(G * xp), m.Y(G * b * xp));
      setLine(ui.p2, m.X(EX), m.Y(ET), m.X(G * b * tp), m.Y(G * tp)); setC(ui.f2, m.X(G * b * tp), m.Y(G * tp));
      ui.r1.textContent = 'β = ' + num(b, 2) + '   ·   (x, ct) = (' + num(EX, 2) + ', ' + num(ET, 2) + ')   ·   (x′, ct′) = (' + num(xp, 2) + ', ' + num(tp, 2) + ')';
      ui.r2.textContent = '(ct)² − x² = ' + num(ET * ET - EX * EX, 2) + '   ·   (ct′)² − x′² = ' + num(tp * tp - xp * xp, 2);
    }
    return { frames: END, poster: SWEEP, height: 450, build: build, draw: draw };
  };

  /* =====================================================================
     48-10-02 Fig. 2: rotation keeps x² + y², a boost keeps (ct)² − x²
     ===================================================================== */

  scenes['lorentz-hyperbolic-rotation'] = function () {
    var PMAX = 1.0, SWEEP = 8 * FPS, END = SWEEP + 2 * FPS, S = 68, R = 1.8, CY = 205, CL = 152, CR = 448;
    var ui = {};
    function panel(svg, cx, lab) {
      var r = { x: cx - R * S, y: CY - R * S, w: 2 * R * S, h: 2 * R * S };
      var g = el('g', { 'clip-path': clipFor(svg, r) }, svg);
      el('line', { x1: r.x, x2: r.x + r.w, y1: CY, y2: CY, stroke: INK, 'stroke-width': 1.2 }, g);
      el('line', { x1: cx, x2: cx, y1: r.y, y2: r.y + r.h, stroke: INK, 'stroke-width': 1.2 }, g);
      txt(svg, r.x + r.w + 4, CY, 13, 'start', 'x'); txt(svg, cx, r.y - 10, 13, 'middle', lab);
      return g;
    }
    function build(svg) {
      var g1 = panel(svg, CL, 'y'), g2 = panel(svg, CR, 'ct'), i, p, a = [], b = [], c = [], d = [];
      el('circle', { cx: CL, cy: CY, r: S, fill: 'none', stroke: WARM, 'stroke-width': 1.4 }, g1);
      for (i = -100; i <= 100; i++) {
        p = 1.4 * i / 100;
        var ch = Math.cosh(p) * S, sh = Math.sinh(p) * S;
        a.push([CR + ch, CY - sh]); b.push([CR - ch, CY - sh]); c.push([CR + sh, CY - ch]); d.push([CR + sh, CY + ch]);
      }
      [a, b, c, d].forEach(function (q) { el('path', { d: polyD(q), fill: 'none', stroke: WARM, 'stroke-width': 1.4 }, g2); });
      [[-1, -1, 1, 1], [-1, 1, 1, -1]].forEach(function (q) {
        el('line', { x1: CR + q[0] * R * S, y1: CY - q[1] * R * S, x2: CR + q[2] * R * S, y2: CY - q[3] * R * S, stroke: WARM2, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' }, g2);
      });
      ui.l = [0, 1, 2, 3].map(function (k) { return el('line', { stroke: ACC, 'stroke-width': 1.8 }, k < 2 ? g1 : g2); });
      ui.d = [0, 1, 2, 3].map(function (k) { return el('circle', { r: 4.5, fill: ACC }, k < 2 ? g1 : g2); });
      ui.t = [txt(g1, 0, 0, 13, 'start', 'x′', halo({ fill: ACC })), txt(g1, 0, 0, 13, 'start', 'y′', halo({ fill: ACC })),
        txt(g2, 0, 0, 13, 'start', 'x′', halo({ fill: ACC })), txt(g2, 0, 0, 13, 'start', 'ct′', halo({ fill: ACC }))];
      ui.r = [txt(svg, CL, 352, 13, 'middle', ''), txt(svg, CL, 374, 13, 'middle', ''), txt(svg, CR, 352, 13, 'middle', ''), txt(svg, CR, 374, 13, 'middle', '')];
    }
    function axis(k, cx, ux, uy, len) {
      setLine(ui.l[k], cx - len * ux * S, CY + len * uy * S, cx + len * ux * S, CY - len * uy * S);
      setC(ui.d[k], cx + ux * S, CY - uy * S);
    }
    function draw(f) {
      var p = PMAX * smooth(seg(f, 0, SWEEP)), c = Math.cos(p), s = Math.sin(p), ch = Math.cosh(p), sh = Math.sinh(p);
      axis(0, CL, c, s, 3); axis(1, CL, -s, c, 3);
      axis(2, CR, ch, sh, 3); axis(3, CR, sh, ch, 3);
      setXY(ui.t[0], CL + 1.5 * c * S + 6, CY - 1.5 * s * S + 12); setXY(ui.t[1], CL - 1.5 * s * S + 8, CY - 1.5 * c * S);
      var q = 1.55 / ch;
      setXY(ui.t[2], CR + q * ch * S - 4, CY - q * sh * S + 14); setXY(ui.t[3], CR + q * sh * S - 30, CY - q * ch * S + 4);
      ui.r[0].textContent = 'rotation by θ = ' + num(p, 2) + ' rad';
      ui.r[1].textContent = '(cos θ, sin θ) = (' + num(c, 3) + ', ' + num(s, 3) + ')';
      ui.r[2].textContent = 'boost by φ = ' + num(p, 2) + ',  β = tanh φ = ' + num(Math.tanh(p), 3);
      ui.r[3].textContent = '(cosh φ, sinh φ) = (' + num(ch, 3) + ', ' + num(sh, 3) + ')';
    }
    return { frames: END, poster: Math.round(SWEEP * 0.75), height: 400, build: build, draw: draw };
  };

  /* =====================================================================
     48-10-02 Fig. 3: velocity addition never passes c
     ===================================================================== */

  scenes['lorentz-velocity-addition'] = function () {
    var V0 = 0, V1 = 0.95, SWEEP = 9 * FPS, END = SWEEP + 2 * FPS, UP = 0.5;
    var P = { x: 84, y: 40, w: 456, h: 300 }, ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 1, y0: 0, y1: 2, xticks: [0, 0.2, 0.4, 0.6, 0.8, 1], yticks: [0, 0.5, 1, 1.5, 2],
        xlabel: 'speed in the moving frame, u′ / c', ylabel: 'speed in S, u / c' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(1), y2: ax.sy(1), stroke: WARM2, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, svg);
      txt(svg, P.x + 10, ax.sy(1) - 11, 12, 'start', 'c', halo({ fill: WARM2 }));
      var cp = clipFor(svg, P);
      ui.gal = el('line', { stroke: INK, 'stroke-width': 1.4, 'stroke-dasharray': '3 4', 'clip-path': cp }, svg);
      ui.rel = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.4, 'clip-path': cp }, svg);
      ui.lg = txt(svg, 0, 0, 12, 'end', 'u′ + v', halo());
      ui.d1 = el('circle', { r: 4.5, fill: ACC }, svg);
      ui.d2 = el('circle', { r: 4, fill: 'var(--nv-paper)', stroke: INK, 'stroke-width': 1.4 }, svg);
      ui.read = txt(svg, W / 2, P.y + P.h + 72, 15, 'middle', '');
    }
    function draw(f) {
      var v = lerp(V0, V1, seg(f, 0, SWEEP)), ax = ui.ax, pts = [];
      for (var i = 0; i <= 100; i++) { var u = i / 100; pts.push([ax.sx(u), ax.sy((u + v) / (1 + u * v))]); }
      ui.rel.setAttribute('d', polyD(pts));
      setLine(ui.gal, ax.sx(0), ax.sy(v), ax.sx(1), ax.sy(1 + v));
      setXY(ui.lg, ax.sx(0.93), ax.sy(0.93 + v) + 16);
      var w = (UP + v) / (1 + UP * v);
      setC(ui.d1, ax.sx(UP), ax.sy(w)); setC(ui.d2, ax.sx(UP), ax.sy(UP + v));
      ui.read.textContent = 'v = ' + num(v, 2) + ' c,  u′ = ' + num(UP, 2) + ' c   →   u = ' + num(w, 3) + ' c   (u′ + v = ' + num(UP + v, 2) + ' c)';
    }
    return { frames: END, poster: Math.round(SWEEP * 0.5 / V1), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     48-10-03 Fig. 1: light clock at rest and in motion
     ===================================================================== */

  scenes['light-clock'] = function () {
    var B = 0.6, G = gam(B), D = 64, YT = 110, YB = YT + D, X0 = 70, X1 = 150;
    var TICKS = 5, TMAX = 2 * TICKS, RUN = 10 * FPS, END = RUN + 2 * FPS;   // time in units of D/c
    var ui = {};
    function tri(p) { p = p % 2; return p < 1 ? p : 2 - p; }       // 0 at the bottom mirror, 1 at the top
    function mirrors(svg, half) {
      return [el('line', { y1: YT, y2: YT, stroke: INK, 'stroke-width': 3 }, svg), el('line', { y1: YB, y2: YB, stroke: INK, 'stroke-width': 3 }, svg), half];
    }
    function setM(m, x) { m[0].setAttribute('x1', x - m[2]); m[0].setAttribute('x2', x + m[2]); m[1].setAttribute('x1', x - m[2]); m[1].setAttribute('x2', x + m[2]); }
    function build(svg) {
      txt(svg, X0, 60, 13, 'middle', 'at rest', { 'fill-opacity': 0.8 });
      txt(svg, 360, 60, 13, 'middle', 'moving at β = ' + num(B, 1), { 'fill-opacity': 0.8 });
      el('line', { x1: X1 - 30, x2: 575, y1: YB + 14, y2: YB + 14, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.5 }, svg);
      ui.m0 = mirrors(svg, 18); setM(ui.m0, X0);
      ui.trail = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.3, 'stroke-opacity': 0.8 }, svg);
      ui.m1 = mirrors(svg, 18);
      ui.p0 = el('circle', { cx: X0, r: 5, fill: WARM }, svg);
      ui.p1 = el('circle', { r: 5, fill: WARM }, svg);
      // the right triangle of the first half tick
      var xa = X1, xb = X1 + B * G * D, g = el('g', null, svg);
      el('line', { x1: xb, x2: xb, y1: YB, y2: YT, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, g);
      txt(g, xb + 8, (YT + YB) / 2, 12, 'start', 'D', halo());
      txt(g, (xa + xb) / 2 - 8, (YT + YB) / 2 - 6, 12, 'end', 'c Δt/2', halo({ fill: ACC }));
      txt(g, (xa + xb) / 2, YB + 27, 12, 'middle', 'v Δt/2', halo());
      ui.bar0 = el('rect', { x: 150, y: 250, height: 16, fill: WARM, 'fill-opacity': 0.85 }, svg);
      ui.bar1 = el('rect', { x: 150, y: 284, height: 16, fill: ACC, 'fill-opacity': 0.85 }, svg);
      for (var k = 0; k <= TICKS; k++) {
        var x = 150 + k * 80;
        el('line', { x1: x, x2: x, y1: 244, y2: 306, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.5 }, svg);
        txt(svg, x, 320, 11, 'middle', String(k), { 'fill-opacity': 0.75 });
      }
      txt(svg, 142, 258, 12, 'end', 'clock at rest'); txt(svg, 142, 292, 12, 'end', 'moving clock');
      txt(svg, 150 + TICKS * 40, 340, 12, 'middle', 'elapsed ticks (one tick = light there and back)', { 'fill-opacity': 0.75 });
      ui.read = txt(svg, W / 2, 374, 15, 'middle', '');
    }
    function draw(f) {
      var t = TMAX * seg(f, 0, RUN), xm = X1 + B * D * t, p1 = t / G;
      setM(ui.m1, xm);
      ui.p0.setAttribute('cy', (YB - D * tri(t)).toFixed(1));
      setC(ui.p1, xm, YB - D * tri(p1));
      var pts = [[X1, YB]], n = Math.floor(p1);
      for (var k = 1; k <= n; k++) pts.push([X1 + B * D * G * k, k % 2 ? YT : YB]);
      pts.push([xm, YB - D * tri(p1)]);
      ui.trail.setAttribute('d', polyD(pts));
      ui.bar0.setAttribute('width', (80 * t / 2).toFixed(1)); ui.bar1.setAttribute('width', (80 * p1 / 2).toFixed(1));
      ui.read.textContent = 't = ' + num(t, 1) + ' D/c   ·   clock at rest ' + num(t / 2, 2) + ' ticks   ·   moving clock ' + num(p1 / 2, 2) + ' ticks';
    }
    return { frames: END, poster: Math.round(RUN * 0.5), height: 400, build: build, draw: draw };
  };

  /* =====================================================================
     48-10-03 Fig. 2: the same two ticks on a spacetime diagram
     ===================================================================== */

  scenes['time-dilation-diagram'] = function () {
    var BMAX = 0.8, SWEEP = 8 * FPS, END = SWEEP + 3 * FPS, ui = {};
    function build(svg) {
      var m = mink(svg, { ox: 190, oy: 356, s: 72, x0: -1.6, x1: 4.8, t0: -0.3, t1: 4.3 });
      ui.m = m; ui.pr = primed(m, false);
      var h = [];
      for (var i = 0; i <= 120; i++) { var x = -1.6 + 6.4 * i / 120; h.push([m.X(x), m.Y(Math.sqrt(1 + x * x))]); }
      el('path', { d: polyD(h), fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.55 }, m.g);
      txt(m.g, m.X(-1.5), m.Y(Math.sqrt(1 + 2.25)) + 16, 11, 'start', '(ct)² − x² = 1', halo({ 'fill-opacity': 0.75 }));
      ui.h = el('line', { stroke: WARM, 'stroke-width': 1.5, 'stroke-dasharray': '5 3' }, m.g);
      ui.s = el('line', { stroke: ACC, 'stroke-width': 1.5, 'stroke-dasharray': '5 3' }, m.g);
      ui.P = el('circle', { r: 5, fill: WARM }, m.g); ui.Ph = el('circle', { r: 3.5, fill: WARM }, m.g);
      ui.R = el('circle', { r: 3.5, fill: ACC }, m.g);
      el('circle', { cx: m.X(0), cy: m.Y(1), r: 5, fill: ACC }, m.g);
      ui.lP = txt(m.g, 0, 0, 13, 'start', 'P: ct′ = 1', halo({ fill: WARM }));
      txt(m.g, m.X(0) - 10, m.Y(1) + 2, 13, 'end', 'Q: ct = 1', halo({ fill: ACC }));
      ui.r1 = txt(svg, W / 2, 398, 14, 'middle', '');
      ui.r2 = txt(svg, W / 2, 420, 14, 'middle', '');
    }
    function draw(f) {
      var b = BMAX * smooth(seg(f, 0, SWEEP)), G = gam(b), m = ui.m;
      ui.pr(b);
      setC(ui.P, m.X(G * b), m.Y(G)); setC(ui.Ph, m.X(0), m.Y(G));
      setLine(ui.h, m.X(G * b), m.Y(G), m.X(0), m.Y(G));
      setC(ui.R, m.X(b * G * G), m.Y(G * G));
      setLine(ui.s, m.X(0), m.Y(1), m.X(b * G * G), m.Y(G * G));
      setXY(ui.lP, m.X(G * b) + 10, m.Y(G) + 12);
      ui.r1.textContent = 'β = ' + num(b, 2) + '   ·   P (moving clock reads 1) is at ct = γ = ' + num(G, 3);
      ui.r2.textContent = 'Q (clock at rest reads 1) is at ct′ = γ = ' + num(G, 3);
    }
    return { frames: END, poster: Math.round(SWEEP * 0.72), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     48-10-03 Fig. 3: a rod on a spacetime diagram
     ===================================================================== */

  scenes['length-contraction'] = function () {
    var BMAX = 0.8, L0 = 3, SWEEP = 8 * FPS, END = SWEEP + 3 * FPS, ui = {};
    function build(svg) {
      var o = { ox: 100, oy: 336, s: 62, x0: -0.6, x1: 7.4, t0: -0.5, t1: 4.7 };
      var m = mink(svg, o);
      ui.m = m;
      ui.strip = el('path', { fill: WARM2, 'fill-opacity': 0.22, stroke: 'none' }, m.g);
      ui.pr = primed(m, true);
      ui.e1 = el('line', { stroke: INK, 'stroke-width': 1.2 }, m.g); ui.e2 = el('line', { stroke: INK, 'stroke-width': 1.2 }, m.g);
      ui.own = el('line', { stroke: ACC, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, m.g);
      ui.lab = el('line', { stroke: WARM, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, m.g);
      el('line', { x1: m.X(L0), x2: m.X(L0), y1: m.Y(0) - 6, y2: m.Y(0) + 6, stroke: INK, 'stroke-width': 1.4 }, m.g);
      txt(m.g, m.X(L0), m.Y(0) + 17, 12, 'middle', 'L₀', halo());
      ui.t1 = txt(m.g, 0, 0, 13, 'middle', 'L', halo({ fill: WARM }));
      ui.t2 = txt(m.g, 0, 0, 13, 'end', 'L₀ along x′', halo({ fill: ACC }));
      ui.read = txt(svg, W / 2, 414, 15, 'middle', '');
    }
    function draw(f) {
      var b = BMAX * smooth(seg(f, 0, SWEEP)), G = gam(b), m = ui.m, o = m.o, L = L0 / G;
      ui.pr(b);
      setLine(ui.e1, m.X(b * o.t0), m.Y(o.t0), m.X(b * o.t1), m.Y(o.t1));
      setLine(ui.e2, m.X(L + b * o.t0), m.Y(o.t0), m.X(L + b * o.t1), m.Y(o.t1));
      ui.strip.setAttribute('d', polyD([[m.X(b * o.t0), m.Y(o.t0)], [m.X(b * o.t1), m.Y(o.t1)], [m.X(L + b * o.t1), m.Y(o.t1)], [m.X(L + b * o.t0), m.Y(o.t0)]]) + 'Z');
      setLine(ui.lab, m.X(0), m.Y(0), m.X(L), m.Y(0));
      setLine(ui.own, m.X(0), m.Y(0), m.X(G * L0), m.Y(G * b * L0));
      setXY(ui.t1, m.X(L / 2), m.Y(0) + 17);
      setXY(ui.t2, m.X(G * L0 / 2) - 8, m.Y(G * b * L0 / 2) - 16);
      show(ui.t2, b > 0.15);
      ui.read.textContent = 'β = ' + num(b, 2) + '   ·   γ = ' + num(G, 3) + '   ·   L = L₀/γ = ' + num(1 / G, 3) + ' L₀';
    }
    return { frames: END, poster: Math.round(SWEEP * 0.62), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     48-10-03 Fig. 4: muons from a mountain top to sea level
     ===================================================================== */

  scenes['muon-survival'] = function () {
    var B = 0.9952, G = gam(B), HM = 1907, SWEEP = 9 * FPS, END = SWEEP + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 300 }, ui = {};
    function tLab(d) { return d / (B * C); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: HM, y0: 0, y1: 1.05, xticks: [0, 500, 1000, 1500, { v: HM, l: '1907' }], yticks: [0, 0.25, 0.5, 0.75, 1],
        xlabel: 'distance fallen (m)', ylabel: 'fraction left' });
      ui.ax = ax;
      var a = [], b = [];
      for (var i = 0; i <= 200; i++) { var d = HM * i / 200, t = tLab(d); a.push([ax.sx(d), ax.sy(Math.exp(-t / (G * TAU_MU)))]); b.push([ax.sx(d), ax.sy(Math.exp(-t / TAU_MU))]); }
      el('path', { d: polyD(a), fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      el('path', { d: polyD(b), fill: 'none', stroke: INK, 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, svg);
      txt(svg, ax.sx(900), ax.sy(0.8), 13, 'start', 'lifetime γτ', halo({ fill: ACC }));
      txt(svg, P.x + P.w - 10, P.y + 16, 13, 'end', 'β = ' + B + ',  γ = ' + num(G, 2), halo({ 'fill-opacity': 0.8 }));
      txt(svg, ax.sx(520), ax.sy(0.3), 13, 'start', 'lifetime τ (no dilation)', halo());
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1.2 }, svg);
      ui.d1 = el('circle', { r: 4.5, fill: ACC }, svg); ui.d2 = el('circle', { r: 4.5, fill: INK }, svg);
      ui.r1 = txt(svg, W / 2, P.y + P.h + 66, 14, 'middle', '');
      ui.r2 = txt(svg, W / 2, P.y + P.h + 88, 14, 'middle', '');
    }
    function draw(f) {
      var d = HM * seg(f, 0, SWEEP), t = tLab(d), x = ui.ax.sx(d);
      var s1 = Math.exp(-t / (G * TAU_MU)), s0 = Math.exp(-t / TAU_MU);
      setLine(ui.cur, x, P.y, x, P.y + P.h);
      setC(ui.d1, x, ui.ax.sy(s1)); setC(ui.d2, x, ui.ax.sy(s0));
      ui.r1.textContent = 'fallen ' + num(d, 0) + ' m   ·   ground clock ' + num(t * 1e6, 2) + ' μs   ·   muon clock ' + num(t * 1e6 / G, 2) + ' μs';
      ui.r2.textContent = 'fraction left ' + num(s1, 3) + '   ·   without dilation ' + num(s0, 3);
    }
    return { frames: END, poster: SWEEP, height: 460, build: build, draw: draw,
      check: { gamma: G, t: tLab(HM), dil: Math.exp(-tLab(HM) / (G * TAU_MU)), plain: Math.exp(-tLab(HM) / TAU_MU) } };
  };

  /* =====================================================================
     48-20-01 Fig. 1: light crossing an accelerating box
     ===================================================================== */

  scenes['gr-elevator'] = function () {
    var RUN = 5 * FPS, END = RUN + 2 * FPS, BW = 180, BH = 150, DROP = 70, IN = 25;
    var XL = 60, XR = 330, TOP0 = 190, TOPR = 120;
    var ui = {};
    function build(svg) {
      txt(svg, XL + BW / 2, 36, 13, 'middle', 'outside view: the box accelerates up', { 'fill-opacity': 0.8 });
      txt(svg, XR + BW / 2, 36, 13, 'middle', 'inside the box', { 'fill-opacity': 0.8 });
      el('rect', { x: XL, y: TOP0, width: BW, height: BH, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, svg);
      ui.box = el('rect', { x: XL, width: BW, height: BH, fill: 'none', stroke: INK, 'stroke-width': 1.6 }, svg);
      ui.ray = el('line', { stroke: WARM, 'stroke-width': 1.8 }, svg);
      ui.p = el('circle', { r: 5, fill: WARM }, svg);
      ui.arr = el('line', { x1: XL + BW + 26, x2: XL + BW + 26, stroke: INK, 'stroke-width': 1.6, 'marker-end': arrowMarker(svg, INK) }, svg);
      ui.la = txt(svg, XL + BW + 36, 0, 14, 'start', 'a');
      el('rect', { x: XR, y: TOPR, width: BW, height: BH, fill: 'none', stroke: INK, 'stroke-width': 1.6 }, svg);
      el('line', { x1: XR, x2: XR + BW, y1: TOPR + IN, y2: TOPR + IN, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, svg);
      ui.curve = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg);
      ui.q = el('circle', { r: 5, fill: WARM }, svg);
      el('line', { x1: XR + BW + 26, x2: XR + BW + 26, y1: TOPR + 50, y2: TOPR + 100, stroke: INK, 'stroke-width': 1.6, 'marker-end': arrowMarker(svg, INK) }, svg);
      txt(svg, XR + BW + 36, TOPR + 75, 14, 'start', 'g = a');
      ui.gap = el('line', { x1: XR + BW + 8, x2: XR + BW + 8, stroke: WARM, 'stroke-width': 1.4 }, svg);
      ui.read = txt(svg, W / 2, 380, 15, 'middle', '');
    }
    function draw(f) {
      var s = seg(f, 0, RUN), rise = DROP * s * s, top = TOP0 - rise, y = TOP0 + IN;
      ui.box.setAttribute('y', top.toFixed(1));
      setLine(ui.ray, XL, y, XL + BW * s, y); setC(ui.p, XL + BW * s, y);
      setLine(ui.arr, XL + BW + 26, top + 100, XL + BW + 26, top + 50); ui.la.setAttribute('y', (top + 75).toFixed(1));
      var pts = [];
      for (var i = 0; i <= 40; i++) { var q = s * i / 40; pts.push([XR + BW * q, TOPR + IN + DROP * q * q]); }
      ui.curve.setAttribute('d', polyD(pts)); setC(ui.q, XR + BW * s, TOPR + IN + rise);
      setLine(ui.gap, XR + BW + 8, TOPR + IN, XR + BW + 8, TOPR + IN + rise);
      ui.read.textContent = 't = ' + num(s, 2) + ' T   ·   box has risen ' + num(s * s, 2) + ' × ½aT²   ·   light drop inside: the same';
    }
    return { frames: END, poster: Math.round(RUN * 0.8), height: 410, build: build, draw: draw };
  };

  /* =====================================================================
     48-20-01 Fig. 4: clock rate in circular Earth orbit against a ground clock
     ===================================================================== */

  function orbitRates(x) {                    // x = r / R, microseconds per day
    var k = GME / (RE * C * C) * 86400e6;
    return { v: -k / (2 * x), g: k * (1 - 1 / x), n: k * (1 - 1.5 / x) };
  }

  scenes['gr-clock-rate'] = function () {
    var X0 = 1, X1 = 7, SWEEP = 10 * FPS, END = SWEEP + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 300 }, ui = {};
    var MARK = [{ x: (RE + 4.2e5) / RE, l: 'ISS' }, { x: 2.656175e7 / RE, l: 'GPS' }, { x: 4.2164e7 / RE, l: 'GEO' }];
    function build(svg) {
      var ax = axes(svg, P, { x0: X0, x1: X1, y0: -40, y1: 60, xticks: [1, 2, 3, 4, 5, 6, 7], yticks: [-40, -20, 0, 20, 40, 60].map(function (v) { return { v: v, l: sgn(v, 0) }; }),
        xlabel: 'orbit radius r / R⊕', ylabel: 'gain per day (μs)' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.6 }, svg);
      MARK.forEach(function (q) {
        el('line', { x1: ax.sx(q.x), x2: ax.sx(q.x), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 0.9, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.6 }, svg);
        txt(svg, ax.sx(q.x) + 5, P.y + 12, 12, 'start', q.l, halo({ 'fill-opacity': 0.8 }));
      });
      var a = [], b = [], c = [];
      for (var i = 0; i <= 240; i++) { var x = X0 + (X1 - X0) * i / 240, r = orbitRates(x); a.push([ax.sx(x), ax.sy(r.v)]); b.push([ax.sx(x), ax.sy(r.g)]); c.push([ax.sx(x), ax.sy(r.n)]); }
      el('path', { d: polyD(a), fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg);
      el('path', { d: polyD(b), fill: 'none', stroke: ACC, 'stroke-width': 1.8 }, svg);
      el('path', { d: polyD(c), fill: 'none', stroke: INK, 'stroke-width': 2.6 }, svg);
      txt(svg, ax.sx(5.4), ax.sy(-11), 13, 'start', 'speed', halo({ fill: WARM }));
      txt(svg, ax.sx(5.4), ax.sy(56), 13, 'start', 'height', halo({ fill: ACC }));
      txt(svg, ax.sx(5.4), ax.sy(36), 13, 'start', 'sum', halo());
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1.2 }, svg);
      ui.d = el('circle', { r: 4.5, fill: INK }, svg);
      ui.read = txt(svg, W / 2, P.y + P.h + 72, 15, 'middle', '');
    }
    function draw(f) {
      var x = lerp(X0, X1, seg(f, 0, SWEEP)), r = orbitRates(x), px = ui.ax.sx(x);
      setLine(ui.cur, px, P.y, px, P.y + P.h); setC(ui.d, px, ui.ax.sy(r.n));
      ui.read.textContent = 'r = ' + num(x, 2) + ' R⊕   ·   speed ' + sgn(r.v, 1) + '   ·   height ' + sgn(r.g, 1) + '   ·   sum ' + sgn(r.n, 1) + ' μs/day';
    }
    return { frames: END, poster: Math.round(SWEEP * (2.656175e7 / RE - X0) / (X1 - X0)), height: 440, build: build, draw: draw,
      check: { iss: orbitRates(MARK[0].x), gps: orbitRates(MARK[1].x), geo: orbitRates(MARK[2].x) } };
  };

  /* =====================================================================
     48-20-01 Fig. 2: light rays past a mass (exact Schwarzschild paths)
     ===================================================================== */

  /* Null geodesic in the Schwarzschild exterior, lengths in units of rs.
     u'' + u = (3/2) u^2 is the orbit of a unit-speed particle under the
     central acceleration -(3/2) h^2 r / r^5 with h = b (Binet equation). */
  function traceRay(b, keep) {
    var s = [-2000, b, 1, 0], k = 1.5 * b * b, pts = [], t, n = 0;
    function acc(q) { var r2 = q[0] * q[0] + q[1] * q[1], r5 = r2 * r2 * Math.sqrt(r2); return [q[2], q[3], -k * q[0] / r5, -k * q[1] / r5]; }
    function add(q, d, h) { return [q[0] + h * d[0], q[1] + h * d[1], q[2] + h * d[2], q[3] + h * d[3]]; }
    while (n++ < 20000) {
      var r = Math.sqrt(s[0] * s[0] + s[1] * s[1]);
      if (r < 1) return { captured: true, pts: pts };
      if (r > 2000.5 && s[0] * s[2] + s[1] * s[3] > 0) break;
      if (keep && r < keep) pts.push([s[0], s[1]]);
      t = clamp(0.02 * r, 0.004, 40);
      var k1 = acc(s), k2 = acc(add(s, k1, t / 2)), k3 = acc(add(s, k2, t / 2)), k4 = acc(add(s, k3, t));
      s = [s[0] + t * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6, s[1] + t * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6,
        s[2] + t * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]) / 6, s[3] + t * (k1[3] + 2 * k2[3] + 2 * k3[3] + k4[3]) / 6];
    }
    var a = Math.atan2(-s[3], s[2]); if (a < 0) a += 2 * Math.PI;
    return { captured: false, defl: a, pts: pts };
  }

  scenes['gr-light-deflection'] = function () {
    var B0 = 12, B1 = 2.8, SWEEP = 10 * FPS, END = SWEEP + 2 * FPS, S = 15, CX = 330, CY = 215;
    var R = { x: 20, y: 44, w: 560, h: 342 }, ui = {};
    function bAt(f) { return B0 * Math.pow(B1 / B0, seg(f, 0, SWEEP)); }
    function build(svg) {
      var g = el('g', { 'clip-path': clipFor(svg, R) }, svg);
      el('circle', { cx: CX, cy: CY, r: 1.5 * S, fill: 'none', stroke: INK, 'stroke-width': 0.9, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.6 }, g);
      el('circle', { cx: CX, cy: CY, r: S, fill: INK }, g);
      txt(g, CX, CY + 1.5 * S + 12, 11, 'middle', 'r = rs (filled), 1.5 rs (dashed)', halo({ 'fill-opacity': 0.75 }));
      ui.st = el('line', { stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }, g);
      ui.ray = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2.2 }, g);
      txt(svg, 24, 24, 13, 'start', 'light from the left, impact parameter b', { 'fill-opacity': 0.8 });
      ui.read = txt(svg, W / 2, 410, 15, 'middle', '');
    }
    function draw(f) {
      var b = bAt(f), q = traceRay(b, 60);
      ui.ray.setAttribute('d', polyD(q.pts.map(function (p) { return [CX + S * p[0], CY - S * p[1]]; })));
      setLine(ui.st, R.x, CY - S * b, R.x + R.w, CY - S * b);
      ui.read.textContent = 'b = ' + num(b, 2) + ' rs   ·   deflection ' + num(q.defl / DEG, 1) + '°   ·   weak-field 2rs/b = ' + num(2 / b / DEG, 1) + '°';
    }
    return { frames: END, poster: Math.round(SWEEP * Math.log(5 / B0) / Math.log(B1 / B0)), height: 440, build: build, draw: draw,
      check: { trace: traceRay } };
  };

  /* =====================================================================
     48-20-01 Fig. 3: an orbit whose perihelion advances
     ===================================================================== */

  /* u'' + u = 1/p + 3 u^2 with lengths in GM/c^2; start at perihelion r = p/(1+e). */
  function precessingOrbit(p, e, turns) {
    var h = 0.002, n = Math.round(turns * 2 * Math.PI / h), u = (1 + e) / p, w = 0, phi = 0, t = 0;
    var out = { phi: [0], r: [1 / u], t: [0], peri: [0] };
    function d2(x) { return -x + 1 / p + 3 * x * x; }
    for (var i = 0; i < n; i++) {
      var k1u = w, k1w = d2(u), k2u = w + h / 2 * k1w, k2w = d2(u + h / 2 * k1u);
      var k3u = w + h / 2 * k2w, k3w = d2(u + h / 2 * k2u), k4u = w + h * k3w, k4w = d2(u + h * k3u);
      var un = u + h * (k1u + 2 * k2u + 2 * k3u + k4u) / 6, wn = w + h * (k1w + 2 * k2w + 2 * k3w + k4w) / 6;
      if (w > 0 && wn <= 0) out.peri.push(phi + h * w / (w - wn));
      t += h * 0.5 * (1 / (u * u) + 1 / (un * un));
      u = un; w = wn; phi += h;
      if (i % 5 === 4) { out.phi.push(phi); out.r.push(1 / u); out.t.push(t); }
    }
    return out;
  }

  scenes['gr-perihelion'] = function () {
    var PP = 40, EC = 0.5, TURNS = 6.6, RUN = 13 * FPS, END = RUN + 2 * FPS, S = 2.6, CX = 345, CY = 212;
    var orb = precessingOrbit(PP, EC, TURNS), N = orb.phi.length, TT = orb.t[N - 1];
    var adv = (orb.peri[orb.peri.length - 1] - orb.peri[0]) / (orb.peri.length - 1) - 2 * Math.PI;
    var first = 6 * Math.PI / PP, ui = {};
    var XY = orb.phi.map(function (a, i) { return [CX + S * orb.r[i] * Math.cos(a), CY - S * orb.r[i] * Math.sin(a)]; });
    function build(svg) {
      var g = el('g', { 'clip-path': clipFor(svg, { x: 20, y: 34, w: 560, h: 356 }) }, svg), nw = [];
      for (var i = 0; i <= 180; i++) { var a = 2 * Math.PI * i / 180, r = PP / (1 + EC * Math.cos(a)); nw.push([CX + S * r * Math.cos(a), CY - S * r * Math.sin(a)]); }
      el('path', { d: polyD(nw), fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }, g);
      ui.trail = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.5 }, g);
      ui.ap = el('line', { x1: CX, y1: CY, stroke: WARM, 'stroke-width': 1.3 }, g);
      ui.pd = orb.peri.map(function (a) { var r = PP / (1 + EC); return el('circle', { cx: CX + S * r * Math.cos(a), cy: CY - S * r * Math.sin(a), r: 4, fill: WARM }, g); });
      el('circle', { cx: CX, cy: CY, r: 5, fill: INK }, g);
      ui.b = el('circle', { r: 5, fill: ACC }, g);
      txt(svg, 24, 22, 13, 'start', 'p = ' + PP + ' GM/c²  (dashed: Newtonian ellipse, e = ' + EC + ')', { 'fill-opacity': 0.8 });
      ui.read = txt(svg, W / 2, 414, 15, 'middle', '');
    }
    function draw(f) {
      var t = TT * seg(f, 0, RUN), lo = 0, hi = N - 1;
      while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (orb.t[mid] <= t) lo = mid; else hi = mid; }
      ui.trail.setAttribute('d', polyD(XY.slice(0, lo + 1)));
      setC(ui.b, XY[lo][0], XY[lo][1]);
      var phi = orb.phi[lo], k = 0;
      orb.peri.forEach(function (a, i) { var on = a <= phi + 1e-9; show(ui.pd[i], on); if (on) k = i; });
      var r = PP / (1 + EC), a = orb.peri[k];
      ui.ap.setAttribute('x2', (CX + S * r * Math.cos(a)).toFixed(1)); ui.ap.setAttribute('y2', (CY - S * r * Math.sin(a)).toFixed(1));
      ui.read.textContent = 'orbit ' + k + '   ·   perihelion advance per orbit ' + num(adv / DEG, 1) + '°   ·   first order ' + num(first / DEG, 1) + '°';
    }
    return { frames: END, poster: Math.round(RUN * 0.62), height: 440, build: build, draw: draw,
      check: { adv: adv / DEG, first: first / DEG, peri: orb.peri, orbit: precessingOrbit } };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
