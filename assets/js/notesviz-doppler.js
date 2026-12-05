/*
 * NotesViz Doppler scenes (Physics 40-10: Doppler effect).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * All curves are evaluated from the closed forms in the note:
 *   moving source      f'/f = 1 / (1 - u cos θ)          u = v_s / v
 *   moving observer    f'/f = 1 + u                      u = v_o / v
 *   light              f'/f = 1 / (γ (1 - β cos θ))
 * The pass-by scene solves the retarded-time equation t = t_e + r(t_e) / v for each frame.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', WARM2 = 'var(--nv-warm2)', PAPER = 'var(--nv-paper)';
  var VSOUND = 343;                  // m/s, dry air at 20 °C

  function lerp(a, b, t) { return a + (b - a) * t; }
  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }
  function show(n, on) { n.style.display = on ? '' : 'none'; }

  // classical ratios; u > 0 means approach
  function srcRatio(u, cosT) { return 1 / (1 - u * (cosT === undefined ? 1 : cosT)); }
  function obsRatio(u) { return 1 + u; }
  // light: θ is the angle between the source velocity and the line from source to observer, in the observer's frame
  function relRatio(beta, cosT) { return Math.sqrt(1 - beta * beta) / (1 - beta * (cosT === undefined ? 1 : cosT)); }
  // angle at which light is neither blue- nor redshifted
  function zeroShiftAngle(beta) { return Math.acos((1 - Math.sqrt(1 - beta * beta)) / beta); }
  // emission time for a source on the line y = 0 moving at vs, heard at time t by an observer at (0, d)
  function emitTime(t, vs, d, c) {
    // (t - te)^2 c^2 = vs^2 te^2 + d^2, root with te < t
    var A = c * c - vs * vs, B = -2 * c * c * t, C0 = c * c * t * t - d * d;
    return (-B - Math.sqrt(B * B - 4 * A * C0)) / (2 * A);
  }
  function passFreq(t, f0, vs, d, c) {
    var te = emitTime(t, vs, d, c), x = vs * te, r = Math.sqrt(x * x + d * d);
    return { te: te, x: x, r: r, f: f0 / (1 + vs * x / (r * c)) };
  }

  NV.doppler = { VSOUND: VSOUND, srcRatio: srcRatio, obsRatio: obsRatio, relRatio: relRatio, zeroShiftAngle: zeroShiftAngle,
    emitTime: emitTime, passFreq: passFreq };

  /* =====================================================================
     40-10-01 Fig. 1: wavefronts of a source that starts to move
     ===================================================================== */

  scenes['doppler-wavefronts'] = function () {
    var B = { x: 30, y: 36, w: 540, h: 300 };
    var CW = 3, PER = 12, US = 0.5;            // wave speed px/frame, period in frames, source speed / wave speed
    var REST = 4 * FPS, END = 13 * FPS, X0 = 190, YC = B.y + B.h / 2, NC = 26;
    var ui = {};
    function xs(f) { return X0 + (f > REST ? (f - REST) * CW * US : 0); }
    function build(svg) {
      el('rect', { x: B.x, y: B.y, width: B.w, height: B.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      var g = el('g', { 'clip-path': clipFor(svg, B) }, svg);
      ui.rings = [];
      for (var i = 0; i < NC; i++) ui.rings.push(el('circle', { cy: YC, fill: 'none', stroke: ACC, 'stroke-width': 1.5 }, g));
      ui.src = el('circle', { cy: YC, r: 6, fill: WARM }, g);
      ui.vel = el('line', { y1: YC, y2: YC, stroke: WARM, 'stroke-width': 2, 'marker-end': arrowMarker(svg, WARM) }, g);
      [[B.x + 22, 'A'], [B.x + B.w - 22, 'B']].forEach(function (p) {
        el('rect', { x: p[0] - 6, y: YC - 6, width: 12, height: 12, fill: PAPER, stroke: INK, 'stroke-width': 1.6 }, svg);
        txt(svg, p[0], YC - 20, 14, 'middle', p[1], halo());
      });
      ui.la = txt(svg, B.x + 10, B.y + B.h + 26, 14, 'start', '');
      ui.lb = txt(svg, B.x + B.w - 10, B.y + B.h + 26, 14, 'end', '');
      ui.read = txt(svg, W / 2, B.y + B.h + 62, 16, 'middle', '');
      txt(svg, B.x, B.y - 14, 13, 'start', 'circles: wave crests, one per period T', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var k0 = Math.floor(f / PER), n = 0;
      for (var k = k0; k >= 0 && n < NC; k--) {
        var fe = k * PER, r = (f - fe) * CW;
        if (r > 700) break;
        var c = ui.rings[n++];
        c.setAttribute('cx', xs(fe).toFixed(1)); c.setAttribute('r', Math.max(r, 0.1).toFixed(1)); show(c, true);
      }
      for (; n < NC; n++) show(ui.rings[n], false);
      var x = xs(f), moving = f > REST;
      ui.src.setAttribute('cx', x.toFixed(1));
      show(ui.vel, moving); ui.vel.setAttribute('x1', (x + 9).toFixed(1)); ui.vel.setAttribute('x2', (x + 44).toFixed(1));
      // what A and B receive now: the crests reaching them were emitted before or after the start
      // the first crest emitted after the start reaches A and B at different times
      var movedA = moving && (f - REST) * CW > X0 - (B.x + 22);
      var movedB = moving && (f - REST) * CW > B.x + B.w - 22 - X0;
      ui.la.textContent = 'A (behind): λ′ = ' + (movedA ? num(1 + US, 2) : '1.00') + ' λ,  f′ = ' + (movedA ? num(1 / (1 + US), 2) : '1.00') + ' f';
      ui.lb.textContent = 'B (ahead): λ′ = ' + (movedB ? num(1 - US, 2) : '1.00') + ' λ,  f′ = ' + (movedB ? num(1 / (1 - US), 2) : '1.00') + ' f';
      ui.read.textContent = moving ? 'source speed v_s = ' + num(US, 2) + ' v' : 'source at rest';
    }
    return { frames: END, poster: Math.round(10.5 * FPS), height: 430, build: build, draw: draw };
  };

  /* =====================================================================
     40-10-01 Fig. 2: moving source, moving observer and light on one logarithmic axis
     ===================================================================== */

  scenes['doppler-compare'] = function () {
    var P = { x: 84, y: 36, w: 456, h: 340 };
    var RUN = 10 * FPS, END = RUN + 2 * FPS, UMAX = 0.95;
    var ui = {};
    function uAt(f) { return lerp(-UMAX, UMAX, clamp(f / RUN, 0, 1)); }
    function build(svg) {
      var ax = axes(svg, P, { x0: -1, x1: 1, y0: 0.1, y1: 10, ylog: true,
        xticks: [{ v: -1, l: '−1' }, { v: -0.5, l: '−0.5' }, 0, 0.5, 1],
        yticks: [0.1, 0.2, 0.5, 1, 2, 5, 10],
        xlabel: 'speed / wave speed  (− receding, + approaching)', ylabel: 'f′ / f' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(1), y2: ax.sy(1), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, g);
      el('line', { x1: ax.sx(0), x2: ax.sx(0), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, g);
      function curve(fn, colour, dash) {
        var pts = [];
        for (var i = 0; i <= 400; i++) { var u = -0.999 + 1.998 * i / 400, y = fn(u); if (y > 0.05 && y < 20) pts.push([ax.sx(u), ax.sy(y)]); }
        el('path', { d: polyD(pts), fill: 'none', stroke: colour, 'stroke-width': 2.2, 'stroke-dasharray': dash || 'none' }, g);
      }
      curve(function (u) { return srcRatio(u); }, WARM);
      curve(obsRatio, ACC);
      curve(function (u) { return relRatio(u); }, INK, '6 4');
      txt(svg, P.x + 12, P.y + 20, 13, 'start', 'source moves: 1 / (1 − u)', halo({ fill: WARM }));
      txt(svg, P.x + 12, P.y + 40, 13, 'start', 'observer moves: 1 + u', halo({ fill: ACC }));
      txt(svg, P.x + 12, P.y + 60, 13, 'start', 'light: √((1 + β) / (1 − β))', halo());
      ui.vl = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.55 }, g);
      ui.d = [el('circle', { r: 5, fill: WARM }, g), el('circle', { r: 5, fill: ACC }, g), el('circle', { r: 5, fill: INK }, g)];
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, P.y + P.h + 94, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var u = uAt(f), ax = ui.ax, v = [srcRatio(u), obsRatio(u), relRatio(u)], x = ax.sx(u).toFixed(1);
      ui.vl.setAttribute('x1', x); ui.vl.setAttribute('x2', x);
      v.forEach(function (y, i) { ui.d[i].setAttribute('cx', x); ui.d[i].setAttribute('cy', ax.sy(clamp(y, 0.05, 20)).toFixed(1)); });
      ui.read.textContent = 'u = ' + num(u, 2) + '   ·   source ' + num(v[0], 3) + '   ·   observer ' + num(v[1], 3) + '   ·   light ' + num(v[2], 3);
      ui.read2.textContent = '√(source × observer) = ' + num(Math.sqrt(v[0] * v[1]), 3);
    }
    return { frames: END, poster: Math.round(RUN * (0.6 + UMAX) / (2 * UMAX)), height: 490, build: build, draw: draw };
  };

  /* =====================================================================
     40-10-01 Fig. 3: a siren passing an observer beside the road
     ===================================================================== */

  scenes['doppler-passby'] = function () {
    var F0 = 700, VS = 30, D = 20, C = VSOUND;
    var T0 = -4, T1 = 4, RUN = 10 * FPS, END = RUN + 2 * FPS;
    var R = { x: 60, y: 40, w: 500, h: 110 };            // road panel, x from -130 m to 130 m
    var P = { x: 84, y: 220, w: 456, h: 230 };
    var XM = 130, ui = {};
    function rx(x) { return R.x + R.w * (x + XM) / (2 * XM); }
    var ROADY = R.y + 30, OBSY = ROADY + D * R.w / (2 * XM);
    function tAt(f) { return lerp(T0, T1, clamp(f / RUN, 0, 1)); }
    function build(svg) {
      var g = el('g', { 'clip-path': clipFor(svg, { x: R.x, y: R.y - 20, w: R.w, h: R.h + 40 }) }, svg);
      el('line', { x1: R.x, x2: R.x + R.w, y1: ROADY, y2: ROADY, stroke: INK, 'stroke-width': 1.2, 'stroke-opacity': 0.6 }, g);
      [-100, -50, 0, 50, 100].forEach(function (x) {
        el('line', { x1: rx(x), x2: rx(x), y1: ROADY - 4, y2: ROADY + 4, stroke: INK, 'stroke-width': 1 }, g);
        txt(svg, rx(x), ROADY - 16, 12, 'middle', (x > 0 ? '+' : '') + x + ' m', { 'fill-opacity': 0.75 });
      });
      ui.ray = el('line', { x2: rx(0), y2: OBSY, stroke: ACC, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, g);
      ui.ghost = el('circle', { cy: ROADY, r: 5, fill: PAPER, stroke: ACC, 'stroke-width': 1.6 }, g);
      ui.src = el('circle', { cy: ROADY, r: 6, fill: WARM }, g);
      el('rect', { x: rx(0) - 6, y: OBSY - 6, width: 12, height: 12, fill: PAPER, stroke: INK, 'stroke-width': 1.6 }, svg);
      txt(svg, rx(0) + 14, OBSY + 2, 13, 'start', 'observer, ' + D + ' m from the road', halo());
      txt(svg, R.x, R.y + R.h + 22, 13, 'start', 'filled: source now · open: where the sound heard now was emitted', { 'fill-opacity': 0.85 });
      var ax = axes(svg, P, { x0: T0, x1: T1, y0: 620, y1: 790, xticks: [{ v: -4, l: '−4' }, { v: -2, l: '−2' }, 0, 2, 4],
        yticks: [650, 700, 750], xlabel: 'time since the source passed the nearest point (s)', ylabel: 'heard frequency (Hz)' });
      ui.ax = ax;
      var gp = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      [F0 * C / (C - VS), F0, F0 * C / (C + VS)].forEach(function (fv, i) {
        el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(fv), y2: ax.sy(fv), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, gp);
        txt(svg, P.x + P.w - 8, ax.sy(fv) - 10, 12, 'end', num(fv, 1) + ' Hz' + (i === 1 ? ' (emitted)' : ''), halo({ 'fill-opacity': 0.85 }));
      });
      var pts = [];
      for (var i = 0; i <= 400; i++) { var t = lerp(T0, T1, i / 400); pts.push([ax.sx(t), ax.sy(passFreq(t, F0, VS, D, C).f)]); }
      el('path', { d: polyD(pts), fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, gp);
      ui.dot = el('circle', { r: 5.5, fill: WARM }, gp);
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 15, 'middle', '');
    }
    function draw(f) {
      var t = tAt(f), q = passFreq(t, F0, VS, D, C), ax = ui.ax;
      ui.src.setAttribute('cx', rx(VS * t).toFixed(1));
      ui.ghost.setAttribute('cx', rx(q.x).toFixed(1));
      ui.ray.setAttribute('x1', rx(q.x).toFixed(1)); ui.ray.setAttribute('y1', ROADY);
      ui.dot.setAttribute('cx', ax.sx(t).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(q.f).toFixed(1));
      ui.read.textContent = 't = ' + (t >= 0 ? '+' : '') + num(t, 2) + ' s   ·   f′ = ' + num(q.f, 1) + ' Hz   ·   emitted at x = ' + num(q.x, 1) + ' m';
    }
    return { frames: END, poster: Math.round(RUN * 0.42), height: 550, build: build, draw: draw };
  };

  /* =====================================================================
     40-10-01 Fig. 4: from subsonic to supersonic, the Mach cone
     ===================================================================== */

  scenes['doppler-mach'] = function () {
    var B = { x: 30, y: 36, w: 540, h: 320 };
    var XS = 430, YC = B.y + B.h / 2, R0 = 20, NC = 22, PER = 16;
    var KEY = [[0, 0], [4, 0.6], [6, 0.6], [9, 1], [11, 1], [15, 2], [17, 2]];   // seconds, Mach number
    var END = 17 * FPS, ui = {};
    function mAt(f) {
      var t = f / FPS;
      for (var i = 1; i < KEY.length; i++) if (t <= KEY[i][0]) return lerp(KEY[i - 1][1], KEY[i][1], smooth((t - KEY[i - 1][0]) / (KEY[i][0] - KEY[i - 1][0])));
      return KEY[KEY.length - 1][1];
    }
    function build(svg) {
      el('rect', { x: B.x, y: B.y, width: B.w, height: B.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      var g = el('g', { 'clip-path': clipFor(svg, B) }, svg);
      ui.rings = [];
      for (var i = 0; i < NC; i++) ui.rings.push(el('circle', { cy: YC, fill: 'none', stroke: ACC, 'stroke-width': 1.4 }, g));
      ui.cone = [el('line', { x1: XS, y1: YC, stroke: WARM, 'stroke-width': 2 }, g), el('line', { x1: XS, y1: YC, stroke: WARM, 'stroke-width': 2 }, g)];
      el('circle', { cx: XS, cy: YC, r: 6, fill: WARM }, g);
      el('line', { x1: XS + 9, x2: XS + 44, y1: YC, y2: YC, stroke: WARM, 'stroke-width': 2, 'marker-end': arrowMarker(svg, WARM) }, g);
      ui.read = txt(svg, W / 2, B.y + B.h + 30, 16, 'middle', '');
      ui.read2 = txt(svg, W / 2, B.y + B.h + 58, 14, 'middle', '', { 'fill-opacity': 0.85 });
      txt(svg, B.x, B.y - 14, 13, 'start', 'crests of a source that has always moved at this speed', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var M = mAt(f), ph = (f % PER) / PER;
      ui.rings.forEach(function (c, k) {
        var age = k + ph;                                  // periods since emission
        c.setAttribute('cx', (XS - M * age * R0).toFixed(1)); c.setAttribute('r', (age * R0).toFixed(1));
        c.setAttribute('stroke-opacity', (1 - 0.6 * age / NC).toFixed(2));
      });
      var sup = M > 1.0005;
      ui.cone.forEach(function (ln, i) {
        show(ln, sup);
        if (!sup) return;
        var mu = Math.asin(1 / M), L = 700, s = i ? 1 : -1;
        ln.setAttribute('x2', (XS - L * Math.cos(mu)).toFixed(1)); ln.setAttribute('y2', (YC + s * L * Math.sin(mu)).toFixed(1));
      });
      ui.read.textContent = 'M = v_s / v = ' + num(M, 2);
      ui.read2.textContent = sup ? 'no sound ahead of the source  ·  cone half-angle μ = arcsin(1/M) = ' + num(Math.asin(1 / M) * 180 / Math.PI, 1) + '°'
        : M > 0.9995 ? 'crests pile up at the source: λ′ ahead = 0'
        : 'ahead λ′ = ' + num(1 - M, 2) + ' λ   ·   behind λ′ = ' + num(1 + M, 2) + ' λ';
    }
    return { frames: END, poster: Math.round(15.5 * FPS), height: 440, build: build, draw: draw };
  };

  /* =====================================================================
     40-10-01 Fig. 5: light from a moving source, frequency ratio against direction
     ===================================================================== */

  scenes['doppler-relativistic'] = function () {
    var CX = 190, CY = 230, R0 = 62, BMAX = 0.9;
    var RUN = 10 * FPS, END = RUN + 2 * FPS, ui = {};
    function bAt(f) { return BMAX * smooth(clamp(f / RUN, 0, 1)); }
    function build(svg) {
      el('circle', { cx: CX, cy: CY, r: R0, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }, svg);
      txt(svg, CX - R0 - 8, CY - R0 * 0.9, 12, 'end', 'f′ = f', halo({ 'fill-opacity': 0.8 }));
      el('line', { x1: 30, x2: 570, y1: CY, y2: CY, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.35 }, svg);
      el('line', { x1: CX, x2: CX, y1: 40, y2: 420, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.35 }, svg);
      ui.blue = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.6 }, svg);
      ui.red = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2.6 }, svg);
      ui.z0 = [el('line', { x1: CX, y1: CY, stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '2 3' }, svg),
        el('line', { x1: CX, y1: CY, stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '2 3' }, svg)];
      ui.tdot = el('circle', { cx: CX, r: 4.5, fill: WARM }, svg);
      el('circle', { cx: CX, cy: CY, r: 5, fill: INK }, svg);
      ui.vel = el('line', { x1: CX + 8, y1: CY, y2: CY, stroke: INK, 'stroke-width': 2, 'marker-end': arrowMarker(svg, INK) }, svg);
      txt(svg, 34, 26, 13, 'start', 'radius ∝ f′/f toward each direction · blue: f′ > f · red: f′ < f', { 'fill-opacity': 0.85 });
      ui.r = [txt(svg, 330, 330, 14, 'start', ''), txt(svg, 330, 353, 14, 'start', ''), txt(svg, 330, 376, 14, 'start', ''),
        txt(svg, 330, 399, 14, 'start', '')];
      ui.read = txt(svg, W / 2, 446, 16, 'middle', '');
    }
    function draw(f) {
      var b = bAt(f), g = 1 / Math.sqrt(1 - b * b), blue = [], red = [], th0 = b > 1e-6 ? zeroShiftAngle(b) : Math.PI / 2;
      for (var i = 0; i <= 360; i++) {
        var th = -Math.PI + 2 * Math.PI * i / 360, r = R0 * relRatio(b, Math.cos(th));
        var p = [CX + r * Math.cos(th), CY - r * Math.sin(th)];
        if (Math.abs(th) <= th0 + 1e-9) blue.push(p); else red.push(p);
      }
      // the red part wraps through ±π: rotate the list so that it is one continuous arc
      var cut = 0; for (i = 1; i < red.length; i++) if (Math.abs(red[i][0] - red[i - 1][0]) + Math.abs(red[i][1] - red[i - 1][1]) > R0) { cut = i; break; }
      red = red.slice(cut).concat(red.slice(0, cut));
      ui.blue.setAttribute('d', blue.length > 1 ? polyD(blue) : ''); ui.red.setAttribute('d', red.length > 1 ? polyD(red) : '');
      ui.z0.forEach(function (ln, k) {
        var s = k ? 1 : -1, L = R0 * 1.9;
        ln.setAttribute('x2', (CX + L * Math.cos(th0)).toFixed(1)); ln.setAttribute('y2', (CY + s * L * Math.sin(th0)).toFixed(1));
        show(ln, b > 0.02);
      });
      ui.tdot.setAttribute('cy', (CY - R0 / g).toFixed(1));
      ui.vel.setAttribute('x2', (CX + 8 + 46 * b / BMAX).toFixed(1)); show(ui.vel, b > 0.02);
      ui.r[0].textContent = 'ahead (θ = 0°): ' + num(relRatio(b, 1), 3);
      ui.r[1].textContent = 'sideways (θ = 90°): 1/γ = ' + num(1 / g, 3);
      ui.r[2].textContent = 'behind (θ = 180°): ' + num(relRatio(b, -1), 3);
      ui.r[3].textContent = 'no shift at θ = ' + num(th0 * 180 / Math.PI, 1) + '°';
      ui.read.textContent = 'β = v/c = ' + num(b, 2) + '   ·   γ = ' + num(g, 3);
    }
    return { frames: END, poster: Math.round(RUN * 0.62), height: 480, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
