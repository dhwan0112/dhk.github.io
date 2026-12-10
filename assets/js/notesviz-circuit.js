/*
 * NotesViz circuit scenes (Physics 41-05: direct-current circuits).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * 41-05-01 Ohm's law:            ohm-vi, ohm-drift, ohm-wire, ohm-power
 * 41-05-02 series and parallel:  series-potential, parallel-currents, network-reduce
 * 41-05-03 Kirchhoff's laws:     kcl-junction, kvl-loop, kirchhoff-two-loop, wheatstone
 *
 * Moving dots mark the conventional current. Every wire carries the same number of dots per length,
 * so the speed of the dots is proportional to the current in that wire.
 * The drift scene is a small Drude simulation (random collisions, constant acceleration between them)
 * run once when the scene is built; everything else is evaluated from the closed forms in the notes.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', PAPER = 'var(--nv-paper)';

  function lerp(a, b, t) { return a + (b - a) * t; }
  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }
  function sgn(v, d) { return (v < 0 ? '− ' : '+ ') + Math.abs(v).toFixed(d); }
  function show(n, on) { n.style.display = on ? '' : 'none'; }

  /* ---------- physics used by the notes ---------- */

  var RHO_CU = 1.68e-8;              // Ω m at 20 °C
  var KB = 1.380649e-23, QE = 1.602176634e-19, ME = 9.1093837015e-31;

  function wireR(rho, L, d) { return rho * L / (Math.PI * d * d / 4); }
  // Shockley diode, I in A
  function diode(V, Is, T) { return (Is || 1e-12) * (Math.exp(V / (KB * (T || 300) / QE)) - 1); }
  // source with emf e and internal resistance r feeding a load R
  function load(e, r, R) { var I = e / (R + r); return { I: I, V: I * R, P: I * I * R, Pr: I * I * r, eff: R / (R + r) }; }
  function series(list) { return list.reduce(function (a, b) { return a + b; }, 0); }
  function parallel(list) { return 1 / list.reduce(function (a, b) { return a + 1 / b; }, 0); }
  // two sources e1 (with R1) and e2 (with R2) feeding a shared R3; I1 and I2 flow into the top junction, I3 out of it
  function twoLoop(e1, e2, R1, R2, R3) {
    var Va = (e1 / R1 + e2 / R2) / (1 / R1 + 1 / R2 + 1 / R3);
    return { Va: Va, I1: (e1 - Va) / R1, I2: (e2 - Va) / R2, I3: Va / R3 };
  }
  // Wheatstone bridge: source e between A and B; R1 A–C, R2 C–B, R3 A–D, Rx D–B, detector Rg from C to D
  function bridge(e, R1, R2, R3, Rx, Rg) {
    var a11 = 1 / R1 + 1 / R2 + 1 / Rg, a12 = -1 / Rg, a22 = 1 / R3 + 1 / Rx + 1 / Rg;
    var b1 = e / R1, b2 = e / R3, det = a11 * a22 - a12 * a12;
    var VC = (b1 * a22 - a12 * b2) / det, VD = (a11 * b2 - a12 * b1) / det;
    return { VC: VC, VD: VD, Ig: (VC - VD) / Rg, I1: (e - VC) / R1, I2: VC / R2, I3: (e - VD) / R3, Ix: VD / Rx,
      I: (e - VC) / R1 + (e - VD) / R3 };
  }

  function rng32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  // Drude picture in a box w × h: speed vth after each collision, collision probability 1/tau per step,
  // acceleration -a along x once the field is on. Returns the positions of the first nShow electrons
  // per frame and the mean displacement along x of all n electrons.
  function driftSim(o) {
    var n = o.n, rnd = rng32(o.seed || 7), x = [], y = [], ux = [], vx = [], vy = [], i, f, s;
    for (i = 0; i < n; i++) {
      var th = 2 * Math.PI * rnd();
      x.push(o.w * rnd()); y.push(o.h * rnd()); ux.push(0); vx.push(o.vth * Math.cos(th)); vy.push(o.vth * Math.sin(th));
    }
    var px = [], py = [], mean = [];
    for (f = 0; f < o.frames; f++) {
      var fx = new Float32Array(o.nShow), fy = new Float32Array(o.nShow), m = 0;
      for (i = 0; i < n; i++) { m += ux[i]; if (i < o.nShow) { fx[i] = ((x[i] % o.w) + o.w) % o.w; fy[i] = y[i]; } }
      px.push(fx); py.push(fy); mean.push(m / n);
      var acc = f >= o.fieldOn ? -o.a : 0;
      for (s = 0; s < o.sub; s++) {
        for (i = 0; i < n; i++) {
          if (rnd() < 1 / o.tau) { var t2 = 2 * Math.PI * rnd(); vx[i] = o.vth * Math.cos(t2); vy[i] = o.vth * Math.sin(t2); }
          vx[i] += acc;
          x[i] += vx[i]; ux[i] += vx[i]; y[i] += vy[i];
          if (y[i] < 0) { y[i] = -y[i]; vy[i] = -vy[i]; }
          if (y[i] > o.h) { y[i] = 2 * o.h - y[i]; vy[i] = -vy[i]; }
        }
      }
    }
    return { px: px, py: py, mean: mean };
  }
  var DRIFT = { n: 400, nShow: 36, w: 520, h: 190, vth: 1.2, tau: 12, a: 0.01, sub: 4, frames: 16 * 20, fieldOn: 6 * 20, seed: 7 };

  NV.circuit = { RHO_CU: RHO_CU, wireR: wireR, diode: diode, load: load, series: series, parallel: parallel,
    twoLoop: twoLoop, bridge: bridge, driftSim: driftSim, DRIFT: DRIFT };

  /* ---------- drawing helpers ---------- */

  function wire(g, pts, extra) {
    var a = { d: polyD(pts), fill: 'none', stroke: INK, 'stroke-width': 1.6, 'stroke-linejoin': 'round' };
    if (extra) for (var k in extra) a[k] = extra[k];
    return el('path', a, g);
  }
  // resistor between two points, leads included
  function resistor(g, x1, y1, x2, y2, extra) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    var body = Math.min(54, L - 12), a = (L - body) / 2, n = 6, amp = 7, pts = [[x1, y1], [x1 + ux * a, y1 + uy * a]];
    for (var i = 0; i < n; i++) {
      var s = a + body * (i + 0.5) / n, sg = i % 2 ? -1 : 1;
      pts.push([x1 + ux * s + nx * amp * sg, y1 + uy * s + ny * amp * sg]);
    }
    pts.push([x1 + ux * (a + body), y1 + uy * (a + body)], [x2, y2]);
    return wire(g, pts, extra);
  }
  // battery between two points; the positive plate faces (x2, y2)
  function battery(g, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    var cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, gp = 4;
    var mx = cx - ux * gp, my = cy - uy * gp, qx = cx + ux * gp, qy = cy + uy * gp;
    wire(g, [[x1, y1], [mx, my]]); wire(g, [[qx, qy], [x2, y2]]);
    el('line', { x1: mx - nx * 8, y1: my - ny * 8, x2: mx + nx * 8, y2: my + ny * 8, stroke: INK, 'stroke-width': 4 }, g);
    el('line', { x1: qx - nx * 15, y1: qy - ny * 15, x2: qx + nx * 15, y2: qy + ny * 15, stroke: INK, 'stroke-width': 1.8 }, g);
    txt(g, qx + ux * 9 + nx * 20, qy + uy * 9 + ny * 20, 13, 'middle', '+');
  }
  function node(g, x, y) { return el('circle', { cx: x, cy: y, r: 3.6, fill: INK }, g); }

  function mkPath(pts) {
    var cum = [0];
    for (var i = 1; i < pts.length; i++) {
      var dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1];
      cum.push(cum[i - 1] + Math.sqrt(dx * dx + dy * dy));
    }
    return { pts: pts, cum: cum, len: cum[cum.length - 1] };
  }
  function at(P, s) {
    s = clamp(s, 0, P.len);
    var i = 1;
    while (i < P.cum.length - 1 && P.cum[i] < s) i++;
    var t = (s - P.cum[i - 1]) / ((P.cum[i] - P.cum[i - 1]) || 1);
    return [lerp(P.pts[i - 1][0], P.pts[i][0], t), lerp(P.pts[i - 1][1], P.pts[i][1], t)];
  }
  // dots that travel along a polyline; phase is the distance travelled so far (either sign)
  function flow(g, pts, sp, colour) {
    var P = mkPath(pts), n = Math.floor(P.len / sp) + 1, dots = [];
    for (var i = 0; i < n; i++) dots.push(el('circle', { r: 3.1, fill: colour || ACC }, g));
    return function (phase, on) {
      var off = ((phase % sp) + sp) % sp;
      for (var i = 0; i < n; i++) {
        var s = off + i * sp;
        if (on === false || s > P.len) { show(dots[i], false); continue; }
        var p = at(P, s);
        dots[i].setAttribute('cx', p[0].toFixed(1)); dots[i].setAttribute('cy', p[1].toFixed(1)); show(dots[i], true);
      }
    };
  }
  // potential along a walk: comps = [[s0, s1, dV], ...]
  function potAt(comps, v0, s) {
    var v = v0;
    for (var i = 0; i < comps.length; i++) v += comps[i][2] * clamp((s - comps[i][0]) / (comps[i][1] - comps[i][0]), 0, 1);
    return v;
  }

  /* =====================================================================
     41-05-01 Fig. 1: current against voltage for a resistor and for a diode
     ===================================================================== */

  scenes['ohm-vi'] = function () {
    var PL = { x: 70, y: 44, w: 210, h: 250 }, PR = { x: 362, y: 44, w: 210, h: 250 };
    var RUN = 10 * FPS, END = RUN + 2 * FPS, VD0 = -0.2, VD1 = 0.655;
    var ui = {};
    function build(svg) {
      var a = axes(svg, PL, { x0: -6, x1: 6, y0: -3, y1: 3, xticks: [{ v: -6, l: '−6' }, { v: -3, l: '−3' }, 0, 3, 6],
        yticks: [{ v: -3, l: '−3' }, { v: -1.5, l: '−1.5' }, 0, 1.5, 3], xlabel: 'V (V)', ylabel: 'I (A)' });
      var b = axes(svg, PR, { x0: VD0, x1: 0.8, y0: -10, y1: 100, xticks: [0, 0.2, 0.4, 0.6, 0.8],
        yticks: [0, 25, 50, 75, 100], xlabel: 'V (V)', ylabel: 'I (mA)' });
      ui.a = a; ui.b = b;
      var ga = el('g', { 'clip-path': clipFor(svg, PL) }, svg), gb = el('g', { 'clip-path': clipFor(svg, PR) }, svg);
      [[a, PL, ga], [b, PR, gb]].forEach(function (q) {
        el('line', { x1: q[1].x, x2: q[1].x + q[1].w, y1: q[0].sy(0), y2: q[0].sy(0), stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.4 }, q[2]);
        el('line', { x1: q[0].sx(0), x2: q[0].sx(0), y1: q[1].y, y2: q[1].y + q[1].h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.4 }, q[2]);
      });
      [[2, 0.45], [4, 1], [8, 0.45]].forEach(function (r) {
        el('line', { x1: a.sx(-6), y1: a.sy(-6 / r[0]), x2: a.sx(6), y2: a.sy(6 / r[0]), stroke: ACC, 'stroke-width': r[1] === 1 ? 2.4 : 1.6, 'stroke-opacity': r[1] }, ga);
      });
      txt(svg, a.sx(3.2), a.sy(2.55), 12, 'middle', '2 Ω', halo());
      txt(svg, a.sx(4.9), a.sy(1.6), 12, 'middle', '4 Ω', halo({ fill: ACC }));
      txt(svg, a.sx(4.9), a.sy(0.3), 12, 'middle', '8 Ω', halo());
      var pts = [];
      for (var i = 0; i <= 300; i++) { var v = VD0 + (0.67 - VD0) * i / 300; pts.push([b.sx(v), b.sy(diode(v) * 1e3)]); }
      el('path', { d: polyD(pts), fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, gb);
      txt(svg, PL.x + PL.w / 2, PL.y - 16, 14, 'middle', 'resistor: straight line through 0');
      txt(svg, PR.x + PR.w / 2, PR.y - 16, 14, 'middle', 'diode: not a straight line');
      ui.da = el('circle', { r: 5.5, fill: ACC, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      ui.db = el('circle', { r: 5.5, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      ui.ra = [txt(svg, PL.x + PL.w / 2, PL.y + PL.h + 66, 14, 'middle', ''), txt(svg, PL.x + PL.w / 2, PL.y + PL.h + 90, 15, 'middle', '', { fill: ACC })];
      ui.rb = [txt(svg, PR.x + PR.w / 2, PR.y + PR.h + 66, 14, 'middle', ''), txt(svg, PR.x + PR.w / 2, PR.y + PR.h + 90, 15, 'middle', '', { fill: WARM })];
    }
    function draw(f) {
      var t = clamp(f / RUN, 0, 1), va = lerp(-6, 6, t), ia = va / 4, vb = lerp(VD0, VD1, t), ib = diode(vb);
      ui.da.setAttribute('cx', ui.a.sx(va).toFixed(1)); ui.da.setAttribute('cy', ui.a.sy(ia).toFixed(1));
      ui.db.setAttribute('cx', ui.b.sx(vb).toFixed(1)); ui.db.setAttribute('cy', ui.b.sy(ib * 1e3).toFixed(1));
      ui.ra[0].textContent = 'V = ' + num(va, 2) + ' V,  I = ' + num(ia, 2) + ' A';
      ui.ra[1].textContent = 'V / I = 4.00 Ω';
      ui.rb[0].textContent = 'V = ' + num(vb, 2) + ' V,  I ' + (Math.abs(ib) < 5e-5 ? '< 0.05' : '= ' + num(ib * 1e3, 1)) + ' mA';
      var r = vb / ib, s;
      if (vb < 0.3 || !isFinite(r)) s = 'V / I > 10⁶ Ω';
      else if (r >= 1000) s = 'V / I = ' + num(r / 1000, r >= 1e5 ? 0 : 1) + ' kΩ';
      else s = 'V / I = ' + num(r, r >= 100 ? 0 : 1) + ' Ω';
      ui.rb[1].textContent = s;
    }
    return { frames: END, poster: Math.round(RUN * 0.94), height: 410, build: build, draw: draw };
  };

  /* =====================================================================
     41-05-01 Fig. 2: Drude picture, random motion with and without a field
     ===================================================================== */

  scenes['ohm-drift'] = function () {
    var o = DRIFT, B = { x: 40, y: 56, w: o.w, h: o.h }, P = { x: 84, y: 318, w: 456, h: 130 };
    var END = o.frames, TR = 50;
    var ui = {}, sim = null;
    var vd = o.a * o.tau * o.sub;          // predicted drift, px per frame
    function build(svg) {
      sim = driftSim(o);
      el('rect', { x: B.x, y: B.y, width: B.w, height: B.h, fill: 'none', stroke: INK, 'stroke-width': 1.2 }, svg);
      var g = el('g', { 'clip-path': clipFor(svg, B) }, svg);
      for (var ix = 0; ix < 13; ix++) for (var iy = 0; iy < 5; iy++) {
        el('circle', { cx: B.x + 20 + ix * 40, cy: B.y + 15 + iy * 40, r: 5, fill: INK, 'fill-opacity': 0.16 }, g);
      }
      ui.trail = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 1.4, 'stroke-opacity': 0.75 }, g);
      ui.e = [];
      for (var i = 0; i < o.nShow; i++) ui.e.push(el('circle', { r: i ? 3 : 4.5, fill: i ? ACC : WARM }, g));
      ui.field = el('g', null, svg);
      el('line', { x1: B.x + B.w / 2 - 60, x2: B.x + B.w / 2 + 60, y1: B.y - 18, y2: B.y - 18, stroke: INK, 'stroke-width': 2, 'marker-end': arrowMarker(svg, INK) }, ui.field);
      txt(ui.field, B.x + B.w / 2 + 74, B.y - 18, 14, 'start', 'E');
      ui.state = txt(svg, B.x, B.y - 18, 14, 'start', '');
      var ax = axes(svg, P, { x0: 0, x1: END / FPS, y0: -120, y1: 30, xticks: [0, 4, 8, 12, 16],
        yticks: [{ v: -100, l: '−100' }, { v: -50, l: '−50' }, 0], xlabel: 'time (s)', ylabel: 'mean Δx (px)' });
      ui.ax = ax;
      var gp = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.4 }, gp);
      el('line', { x1: ax.sx(o.fieldOn / FPS), x2: ax.sx(o.fieldOn / FPS), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.6 }, gp);
      el('line', { x1: ax.sx(o.fieldOn / FPS), y1: ax.sy(0), x2: ax.sx(END / FPS), y2: ax.sy(-vd * (END - o.fieldOn)), stroke: INK, 'stroke-width': 1.3, 'stroke-dasharray': '6 4' }, gp);
      txt(svg, ax.sx(o.fieldOn / FPS) + 6, P.y + 12, 12, 'start', 'field on', halo());
      txt(svg, P.x + P.w - 8, P.y + 14, 12, 'end', 'dashed: −a τ t', halo());
      ui.curve = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, gp);
      ui.read = txt(svg, W / 2, P.y + P.h + 66, 15, 'middle', '');
    }
    function draw(f) {
      f = Math.min(Math.round(f), END - 1);
      for (var i = 0; i < o.nShow; i++) {
        ui.e[i].setAttribute('cx', (B.x + sim.px[f][i]).toFixed(1)); ui.e[i].setAttribute('cy', (B.y + sim.py[f][i]).toFixed(1));
      }
      var d = '', prev = null;
      for (var k = Math.max(0, f - TR); k <= f; k++) {
        var x = sim.px[k][0], y = sim.py[k][0];
        d += (prev === null || Math.abs(x - prev) > o.w / 2 ? 'M' : 'L') + (B.x + x).toFixed(1) + ' ' + (B.y + y).toFixed(1);
        prev = x;
      }
      ui.trail.setAttribute('d', d);
      var pts = [];
      for (var j = 0; j <= f; j += 2) pts.push([ui.ax.sx(j / FPS), ui.ax.sy(sim.mean[j])]);
      pts.push([ui.ax.sx(f / FPS), ui.ax.sy(sim.mean[f])]);
      ui.curve.setAttribute('d', polyD(pts));
      var on = f >= o.fieldOn;
      show(ui.field, on);
      ui.state.textContent = on ? 'field on' : 'no field';
      ui.read.textContent = 'mean displacement of ' + o.n + ' electrons: ' + num(sim.mean[f], 1) + ' px' +
        (on ? '   ·   −a τ t = ' + num(-vd * (f - o.fieldOn), 1) + ' px' : '');
    }
    return { frames: END, poster: END - 1, height: 530, build: build, draw: draw };
  };

  /* =====================================================================
     41-05-01 Fig. 3: resistance of a copper wire, R = ρ L / A
     ===================================================================== */

  scenes['ohm-wire'] = function () {
    var ST = [[1, 1], [2, 1], [2, 2]];             // length in m, diameter in mm
    var HOLD = 2.5 * FPS, MORPH = 3 * FPS, END = 3 * HOLD + 2 * MORPH + FPS;
    var X0 = 70, YC = 120, MPX = 220, MMPX = 44, G = { x: 70, y: 262, w: 460 }, RMAX = 50;
    var ui = {};
    function state(f) {
      var t1 = smooth(seg(f, HOLD, HOLD + MORPH)), t2 = smooth(seg(f, 2 * HOLD + MORPH, 2 * HOLD + 2 * MORPH));
      return { L: lerp(ST[0][0], ST[1][0], t1), d: lerp(ST[1][1], ST[2][1], t2) };
    }
    function build(svg) {
      ui.body = el('rect', { fill: WARM, 'fill-opacity': 0.25, stroke: INK, 'stroke-width': 1.4 }, svg);
      ui.capL = el('ellipse', { fill: PAPER, stroke: INK, 'stroke-width': 1.4 }, svg);
      ui.capLf = el('ellipse', { fill: WARM, 'fill-opacity': 0.25, stroke: 'none' }, svg);
      ui.capR = el('ellipse', { fill: PAPER, stroke: INK, 'stroke-width': 1.4 }, svg);
      ui.capRf = el('ellipse', { fill: WARM, 'fill-opacity': 0.55, stroke: 'none' }, svg);
      ui.lenLine = el('line', { stroke: INK, 'stroke-width': 1.1, 'marker-start': arrowMarker(svg, INK), 'marker-end': arrowMarker(svg, INK) }, svg);
      ui.lenTxt = txt(svg, 0, YC + 78, 14, 'middle', '');
      ui.dTxt = txt(svg, 0, YC, 14, 'end', '');
      el('line', { x1: G.x, x2: G.x + G.w, y1: G.y + 26, y2: G.y + 26, stroke: INK, 'stroke-width': 1.1 }, svg);
      for (var v = 0; v <= RMAX; v += 10) {
        var x = G.x + G.w * v / RMAX;
        el('line', { x1: x, x2: x, y1: G.y + 26, y2: G.y + 32, stroke: INK, 'stroke-width': 1.1 }, svg);
        txt(svg, x, G.y + 44, 12, 'middle', String(v));
      }
      txt(svg, G.x + G.w / 2, G.y + 68, 14, 'middle', 'R (mΩ)');
      ui.bar = el('rect', { x: G.x, y: G.y, height: 22, fill: ACC }, svg);
      ui.read = txt(svg, W / 2, G.y + 104, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, G.y + 130, 14, 'middle', 'copper at 20 °C,  ρ = 1.68×10⁻⁸ Ω·m', { 'fill-opacity': 0.85 });
      ui.step = txt(svg, W / 2, 28, 15, 'middle', '');
    }
    function draw(f) {
      var s = state(f), Lp = s.L * MPX, hp = s.d * MMPX, rx = Math.max(4, hp * 0.22);
      ui.body.setAttribute('x', X0); ui.body.setAttribute('y', (YC - hp / 2).toFixed(1));
      ui.body.setAttribute('width', Lp.toFixed(1)); ui.body.setAttribute('height', hp.toFixed(1));
      [[ui.capL, X0], [ui.capLf, X0], [ui.capR, X0 + Lp], [ui.capRf, X0 + Lp]].forEach(function (c) {
        c[0].setAttribute('cx', c[1].toFixed(1)); c[0].setAttribute('cy', YC); c[0].setAttribute('rx', rx.toFixed(1)); c[0].setAttribute('ry', (hp / 2).toFixed(1));
      });
      ui.lenLine.setAttribute('x1', X0 + 4); ui.lenLine.setAttribute('x2', (X0 + Lp - 4).toFixed(1));
      ui.lenLine.setAttribute('y1', YC + 60); ui.lenLine.setAttribute('y2', YC + 60);
      ui.lenTxt.setAttribute('x', (X0 + Lp / 2).toFixed(1)); ui.lenTxt.textContent = 'L = ' + num(s.L, 2) + ' m';
      ui.dTxt.setAttribute('x', (X0 + Lp + rx).toFixed(1)); ui.dTxt.setAttribute('y', (YC - hp / 2 - 18).toFixed(1)); ui.dTxt.textContent = 'd = ' + num(s.d, 2) + ' mm';
      var R = wireR(RHO_CU, s.L, s.d * 1e-3) * 1e3, A = Math.PI * s.d * s.d / 4;
      ui.bar.setAttribute('width', (G.w * R / RMAX).toFixed(1));
      ui.read.textContent = 'A = ' + num(A, 3) + ' mm²   ·   R = ρ L / A = ' + num(R, 1) + ' mΩ';
      ui.step.textContent = f < HOLD ? 'start' : f < 2 * HOLD + MORPH ? 'length ×2: resistance ×2' : 'diameter ×2: area ×4, resistance ÷4';
    }
    return { frames: END, poster: Math.round(HOLD + MORPH + HOLD / 2), height: 410, build: build, draw: draw };
  };

  /* =====================================================================
     41-05-01 Fig. 4: terminal voltage and load power of a source with internal resistance
     ===================================================================== */

  scenes['ohm-power'] = function () {
    var E = 1.5, RI = 0.5, RMAX = 4;
    var P1 = { x: 84, y: 36, w: 456, h: 120 }, P2 = { x: 84, y: 186, w: 456, h: 170 };
    var RUN = 10 * FPS, END = RUN + 2 * FPS;
    var ui = {};
    function build(svg) {
      var a = axes(svg, P1, { x0: 0, x1: RMAX, y0: 0, y1: 1.6, xticks: [{ v: 0, l: '' }, { v: 1, l: '' }, { v: 2, l: '' }, { v: 3, l: '' }, { v: 4, l: '' }],
        yticks: [0, 0.5, 1, 1.5], ylabel: 'V (V)' });
      var b = axes(svg, P2, { x0: 0, x1: RMAX, y0: 0, y1: 1.25, xticks: [0, { v: 0.5, l: 'r' }, 1, 2, 3, 4],
        yticks: [0, 0.25, 0.5, 0.75, 1], xlabel: 'load resistance R (Ω)', ylabel: 'P (W)' });
      ui.a = a; ui.b = b;
      var ga = el('g', { 'clip-path': clipFor(svg, P1) }, svg), gb = el('g', { 'clip-path': clipFor(svg, P2) }, svg);
      el('line', { x1: P1.x, x2: P1.x + P1.w, y1: a.sy(E), y2: a.sy(E), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.6 }, ga);
      [[ga, P1], [gb, P2]].forEach(function (q) {
        el('line', { x1: a.sx(RI), x2: a.sx(RI), y1: q[1].y, y2: q[1].y + q[1].h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.6 }, q[0]);
      });
      var pv = [], pp = [], pr = [];
      for (var i = 0; i <= 400; i++) {
        var R = RMAX * i / 400, L = load(E, RI, R);
        pv.push([a.sx(R), a.sy(L.V)]); pp.push([b.sx(R), b.sy(L.P)]); pr.push([b.sx(R), b.sy(L.Pr)]);
      }
      el('path', { d: polyD(pv), fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, ga);
      el('path', { d: polyD(pr), fill: 'none', stroke: INK, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, gb);
      el('path', { d: polyD(pp), fill: 'none', stroke: WARM, 'stroke-width': 2.2 }, gb);
      txt(svg, a.sx(RI) + 8, a.sy(E) + 14, 12, 'start', 'emf ε = 1.5 V', halo());
      txt(svg, P1.x + P1.w - 8, P1.y + P1.h - 14, 13, 'end', 'terminal voltage ε R / (R + r)', halo({ fill: ACC }));
      txt(svg, P2.x + P2.w - 8, P2.y + 16, 13, 'end', 'power in the load', halo({ fill: WARM }));
      txt(svg, P2.x + P2.w - 8, P2.y + 36, 13, 'end', 'dashed: lost in r', halo());
      ui.vl = [el('line', { y1: P1.y, y2: P1.y + P1.h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.55 }, ga),
        el('line', { y1: P2.y, y2: P2.y + P2.h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.55 }, gb)];
      ui.d = [el('circle', { r: 5, fill: ACC }, ga), el('circle', { r: 5, fill: WARM }, gb)];
      ui.read = txt(svg, W / 2, P2.y + P2.h + 66, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, P2.y + P2.h + 92, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var R = lerp(0.02, RMAX, clamp(f / RUN, 0, 1)), L = load(E, RI, R), x = ui.a.sx(R).toFixed(1);
      ui.vl.forEach(function (l) { l.setAttribute('x1', x); l.setAttribute('x2', x); });
      ui.d[0].setAttribute('cx', x); ui.d[0].setAttribute('cy', ui.a.sy(L.V).toFixed(1));
      ui.d[1].setAttribute('cx', x); ui.d[1].setAttribute('cy', ui.b.sy(L.P).toFixed(1));
      ui.read.textContent = 'R = ' + num(R, 2) + ' Ω   ·   I = ' + num(L.I, 2) + ' A   ·   V = ' + num(L.V, 2) + ' V   ·   P = ' + num(L.P, 3) + ' W';
      ui.read2.textContent = 'share of the power that reaches the load: R / (R + r) = ' + num(L.eff * 100, 0) + ' %';
    }
    return { frames: END, poster: Math.round(RUN * (RI - 0.02) / (RMAX - 0.02)), height: 470, build: build, draw: draw };
  };

  /* =====================================================================
     41-05-02 Fig. 1: series circuit and the potential along the loop
     ===================================================================== */

  scenes['series-potential'] = function () {
    var X1 = 90, X2 = 510, Y1 = 56, Y2 = 176, P = { x: 84, y: 250, w: 456, h: 160 };
    var LOOP = [[X1, Y2], [X1, Y1], [X2, Y1], [X2, Y2], [X1, Y2]], LEN = 2 * (X2 - X1) + 2 * (Y2 - Y1);
    var RS = [[150, 230, 2], [260, 340, 4], [370, 450, 6]], EMF = 12;
    var COMPS = [[30, 90, EMF]].concat(RS.map(function (r) { return [120 + r[0] - X1, 120 + r[1] - X1, -r[2]]; }));
    var SPEED = 3, END = Math.round(LEN / SPEED), SP = LEN / 36;
    var ui = {};
    function build(svg) {
      var g = el('g', null, svg);
      battery(g, X1, Y2 - 30, X1, Y1 + 30);
      wire(g, [[X1, Y2], [X1, Y2 - 30]]); wire(g, [[X1, Y1 + 30], [X1, Y1], [RS[0][0], Y1]]);
      RS.forEach(function (r, i) {
        resistor(g, r[0], Y1, r[1], Y1);
        wire(g, [[r[1], Y1], [i < 2 ? RS[i + 1][0] : X2, Y1]]);
        txt(g, (r[0] + r[1]) / 2, Y1 - 22, 14, 'middle', r[2] + ' Ω');
        txt(g, (r[0] + r[1]) / 2, Y1 + 26, 13, 'middle', r[2] + ' V', { fill: WARM });
      });
      wire(g, [[X2, Y1], [X2, Y2], [X1, Y2]]);
      txt(g, X1 - 30, (Y1 + Y2) / 2, 14, 'end', '12 V');
      ui.flow = flow(svg, LOOP, SP, ACC);
      ui.me = el('circle', { r: 6, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      var ax = axes(svg, P, { x0: 0, x1: LEN, y0: -1, y1: 13.5, xticks: [], yticks: [0, 6, 10, 12],
        xlabel: 'position along the loop, starting below the battery', ylabel: 'potential (V)' });
      ui.ax = ax;
      var gp = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      COMPS.forEach(function (c, i) {
        el('rect', { x: ax.sx(c[0]), width: ax.sx(c[1]) - ax.sx(c[0]), y: P.y, height: P.h, fill: i ? WARM : ACC, 'fill-opacity': 0.1 }, gp);
        txt(svg, (ax.sx(c[0]) + ax.sx(c[1])) / 2, P.y + P.h + 14, 12, 'middle', i ? RS[i - 1][2] + ' Ω' : 'battery');
      });
      var pts = [];
      for (var s = 0; s <= LEN; s += 2) pts.push([ax.sx(s), ax.sy(potAt(COMPS, 0, s))]);
      el('path', { d: polyD(pts), fill: 'none', stroke: INK, 'stroke-width': 2 }, gp);
      ui.pm = el('circle', { r: 6, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, gp);
      ui.read = txt(svg, W / 2, P.y + P.h + 70, 15, 'middle', '');
      txt(svg, W / 2, Y2 + 30, 14, 'middle', 'I = 12 V / (2 + 4 + 6) Ω = 1.00 A in every part of the loop', { 'fill-opacity': 0.9 });
    }
    function draw(f) {
      var s = (f * SPEED) % LEN, p = at(mkPath(LOOP), s), v = potAt(COMPS, 0, s);
      ui.flow(f * SPEED);
      ui.me.setAttribute('cx', p[0].toFixed(1)); ui.me.setAttribute('cy', p[1].toFixed(1));
      ui.pm.setAttribute('cx', ui.ax.sx(s).toFixed(1)); ui.pm.setAttribute('cy', ui.ax.sy(v).toFixed(1));
      ui.read.textContent = 'potential of the marked charge: ' + num(v, 1) + ' V   ·   12 − 2 − 4 − 6 = 0';
    }
    return { frames: END, poster: Math.round((120 + 300 - X1) / SPEED), height: 500, build: build, draw: draw };
  };

  /* =====================================================================
     41-05-02 Fig. 2: parallel branches switched in one after another
     ===================================================================== */

  scenes['parallel-currents'] = function () {
    var XB = 80, YT = 64, YB = 264, BX = [240, 370, 500], RV = [2, 4, 6], EMF = 12;
    var STAGE = 5 * FPS, END = 3 * STAGE + FPS, K = 0.33, SP = 22;
    var ui = {};
    function stageOf(f) { return Math.min(2, Math.floor(f / STAGE)); }
    // currents in each segment for a stage: trunk, top1, top2, branches, bottom2, bottom1
    function currents(st) {
      var ib = RV.map(function (r, i) { return i <= st ? EMF / r : 0; });
      return { b: ib, trunk: ib[0] + ib[1] + ib[2], t1: ib[1] + ib[2], t2: ib[2] };
    }
    function build(svg) {
      var g = el('g', null, svg);
      battery(g, XB, (YT + YB) / 2 + 30, XB, (YT + YB) / 2 - 30);
      wire(g, [[XB, (YT + YB) / 2 - 30], [XB, YT], [BX[2], YT]]);
      wire(g, [[XB, (YT + YB) / 2 + 30], [XB, YB], [BX[2], YB]]);
      txt(g, XB - 30, (YT + YB) / 2, 14, 'end', '12 V');
      ui.br = []; ui.lab = [];
      BX.forEach(function (x, i) {
        var gb = el('g', null, g);
        wire(gb, [[x, YT], [x, YT + 60]]); resistor(gb, x, YT + 60, x, YB - 60); wire(gb, [[x, YB - 60], [x, YB]]);
        txt(gb, x - 20, (YT + YB) / 2, 14, 'end', RV[i] + ' Ω');
        ui.br.push(gb);
        ui.lab.push(txt(svg, x + 16, (YT + YB) / 2, 14, 'start', '', { fill: ACC }));
        if (i < 2) { node(g, x, YT); node(g, x, YB); }
      });
      ui.f = {
        trunk: flow(svg, [[XB, YB], [XB, YT], [BX[0], YT]], SP), back: flow(svg, [[BX[0], YB], [XB, YB]], SP),
        t1: flow(svg, [[BX[0], YT], [BX[1], YT]], SP), t2: flow(svg, [[BX[1], YT], [BX[2], YT]], SP),
        u1: flow(svg, [[BX[1], YB], [BX[0], YB]], SP), u2: flow(svg, [[BX[2], YB], [BX[1], YB]], SP),
        b: BX.map(function (x) { return flow(svg, [[x, YT], [x, YB]], SP); })
      };
      ui.trunk = txt(svg, (XB + BX[0]) / 2, YT - 20, 14, 'middle', '', { fill: ACC });
      ui.read = txt(svg, W / 2, YB + 50, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, YB + 78, 15, 'middle', '');
    }
    function draw(f) {
      var st = stageOf(f), c = currents(st), ph = {};
      // distance travelled so far in each segment: sum over finished stages plus the current one
      function travelled(pick) {
        var d = 0;
        for (var s = 0; s <= st; s++) d += pick(currents(s)) * (s < st ? STAGE : f - st * STAGE);
        return d * K;
      }
      ui.f.trunk(travelled(function (q) { return q.trunk; })); ui.f.back(travelled(function (q) { return q.trunk; }));
      ph.t1 = travelled(function (q) { return q.t1; }); ph.t2 = travelled(function (q) { return q.t2; });
      ui.f.t1(ph.t1, c.t1 > 0); ui.f.u1(ph.t1, c.t1 > 0); ui.f.t2(ph.t2, c.t2 > 0); ui.f.u2(ph.t2, c.t2 > 0);
      BX.forEach(function (x, i) {
        ui.f.b[i](travelled(function (q) { return q.b[i]; }), i <= st);
        ui.br[i].setAttribute('opacity', i <= st ? 1 : 0.25);
        ui.lab[i].textContent = i <= st ? num(c.b[i], 0) + ' A' : 'open';
        ui.lab[i].setAttribute('fill-opacity', i <= st ? 1 : 0.5);
      });
      ui.trunk.textContent = num(c.trunk, 0) + ' A';
      var used = RV.slice(0, st + 1), Req = parallel(used);
      ui.read.textContent = '1/R = ' + used.map(function (r) { return '1/' + r; }).join(' + ') + '   →   R = ' + num(Req, 3) + ' Ω';
      ui.read2.textContent = 'I = ' + (used.length > 1 ? used.map(function (r) { return num(EMF / r, 0); }).join(' + ') + ' = ' : '') + num(c.trunk, 0) + ' A = 12 V / ' + num(Req, 3) + ' Ω';
    }
    return { frames: END, poster: Math.round(2.6 * STAGE), height: 370, build: build, draw: draw };
  };

  /* =====================================================================
     41-05-02 Fig. 3: reducing a network step by step and working back
     ===================================================================== */

  scenes['network-reduce'] = function () {
    var XB = 80, YT = 80, YB = 240, XN = 290, XR = 480, YM = (YT + YB) / 2;
    var STEP = 4 * FPS, FADE = 0.5 * FPS, NS = 5, END = NS * STEP + FPS;
    var MSG = ['2 Ω and 4 Ω carry the same current: series, 2 + 4 = 6 Ω',
      'the two 6 Ω share both ends: parallel, 1/(1/6 + 1/6) = 3 Ω',
      '2 Ω and 3 Ω in series: 2 + 3 = 5 Ω',
      'one resistor left: I = 12 V / 5 Ω = 2.4 A',
      'back through the steps: 7.2 V across the pair, 1.2 A in each branch'];
    var ui = {};
    function base(g) {
      battery(g, XB, YM + 30, XB, YM - 30);
      wire(g, [[XB, YM - 30], [XB, YT], [130, YT]]); wire(g, [[XB, YM + 30], [XB, YB]]);
      txt(g, XB - 30, YM, 14, 'end', '12 V');
    }
    function lab(g, x, y, s, c, anchor) { return txt(g, x, y, 14, anchor || 'middle', s, c ? { fill: c } : null); }
    function rH(g, x1, x2, y, s, c) { resistor(g, x1, y, x2, y, c ? { stroke: c, 'stroke-width': 2.2 } : null); lab(g, (x1 + x2) / 2, y - 22, s, c); }
    function rV(g, x, y1, y2, s, c) { resistor(g, x, y1, x, y2, c ? { stroke: c, 'stroke-width': 2.2 } : null); lab(g, x + 18, (y1 + y2) / 2, s, c, 'start'); }
    function build(svg) {
      ui.g = [];
      for (var i = 0; i < NS; i++) ui.g.push(el('g', null, svg));
      var g = ui.g[0];                                  // full network
      base(g); rH(g, 130, 230, YT, '2 Ω'); wire(g, [[230, YT], [XN, YT]]);
      rV(g, XN, YT, YB, '6 Ω'); rH(g, 330, 430, YT, '2 Ω', WARM); wire(g, [[XN, YT], [330, YT]]); wire(g, [[430, YT], [XR, YT]]);
      rV(g, XR, YT, YB, '4 Ω', WARM); wire(g, [[XR, YB], [XB, YB]]); node(g, XN, YT); node(g, XN, YB);
      g = ui.g[1];                                      // series pair merged
      base(g); rH(g, 130, 230, YT, '2 Ω'); wire(g, [[230, YT], [XR, YT]]);
      rV(g, XN, YT, YB, '6 Ω', WARM); rV(g, XR, YT, YB, '6 Ω', WARM); wire(g, [[XR, YB], [XB, YB]]); node(g, XN, YT); node(g, XN, YB);
      g = ui.g[2];                                      // parallel pair merged
      base(g); rH(g, 130, 230, YT, '2 Ω', WARM); wire(g, [[230, YT], [XN, YT]]);
      rV(g, XN, YT, YB, '3 Ω', WARM); wire(g, [[XN, YB], [XB, YB]]);
      g = ui.g[3];                                      // single equivalent
      base(g); rH(g, 130, 230, YT, '5 Ω', ACC); wire(g, [[230, YT], [XN, YT], [XN, YB], [XB, YB]]);
      lab(g, 180, YT + 26, '2.4 A', ACC);
      g = ui.g[4];                                      // full network with the values
      base(g); rH(g, 130, 230, YT, '2 Ω'); wire(g, [[230, YT], [XN, YT]]);
      rV(g, XN, YT, YB, '6 Ω'); rH(g, 330, 430, YT, '2 Ω'); wire(g, [[XN, YT], [330, YT]]); wire(g, [[430, YT], [XR, YT]]);
      rV(g, XR, YT, YB, '4 Ω'); wire(g, [[XR, YB], [XB, YB]]); node(g, XN, YT); node(g, XN, YB);
      lab(g, 180, YT + 26, '2.4 A, 4.8 V', ACC); lab(g, XN - 20, YM - 10, '1.2 A', ACC, 'end'); lab(g, XN - 20, YM + 10, '7.2 V', ACC, 'end');
      lab(g, 380, YT + 26, '1.2 A, 2.4 V', ACC); lab(g, XR + 18, YM + 22, '1.2 A', ACC, 'start'); lab(g, XR + 18, YM + 42, '4.8 V', ACC, 'start');
      ui.fl = [flow(svg, [[XB, YB], [XB, YT], [XN, YT]], 24), flow(svg, [[XN, YT], [XN, YB]], 24),
        flow(svg, [[XN, YT], [XR, YT], [XR, YB], [XN, YB]], 24), flow(svg, [[XN, YB], [XB, YB]], 24)];
      ui.msg = txt(svg, W / 2, YB + 56, 15, 'middle', '');
      ui.stepNo = txt(svg, W / 2, 30, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var k = Math.min(NS - 1, Math.floor(f / STEP)), into = f - k * STEP;
      for (var i = 0; i < NS; i++) {
        var o = i === k ? clamp(into / FADE, 0, 1) : (i === k - 1 ? 1 - clamp(into / FADE, 0, 1) : 0);
        if (k === 0 && i === 0) o = 1;
        ui.g[i].setAttribute('opacity', o.toFixed(2)); show(ui.g[i], o > 0);
      }
      var on = k === NS - 1, ph = into * 0.8;
      ui.fl[0](ph * 2.4, on); ui.fl[1](ph * 1.2, on); ui.fl[2](ph * 1.2, on); ui.fl[3](ph * 2.4, on);
      ui.msg.textContent = MSG[k];
      ui.stepNo.textContent = k < NS - 1 ? 'step ' + (k + 1) + ' of 4' : 'result';
    }
    return { frames: END, poster: END - FPS, height: 330, build: build, draw: draw };
  };

  /* =====================================================================
     41-05-03 Fig. 1: currents at a junction
     ===================================================================== */

  scenes['kcl-junction'] = function () {
    var C = [300, 176], ENDS = { L: [60, 176], T: [300, 46], R: [540, 176], B: [300, 306] };
    // signed current flowing INTO the junction along each wire, for the two stages
    var ST = [{ L: 3, T: 1, R: -2.5, B: -1.5 }, { L: 3, T: -1, R: -0.5, B: -1.5 }];
    var STAGE = 7 * FPS, END = 2 * STAGE + FPS, K = 0.9, SP = 24, KEYS = ['L', 'T', 'R', 'B'];
    var ui = {};
    function build(svg) {
      ui.fl = {}; ui.lab = {};
      KEYS.forEach(function (k) {
        wire(svg, [ENDS[k], C], { 'stroke-width': 2 });
        ui.fl[k] = flow(svg, [ENDS[k], C], SP);
      });
      el('circle', { cx: C[0], cy: C[1], r: 8, fill: INK }, svg);
      ui.lab.L = txt(svg, 150, C[1] - 22, 15, 'middle', '');
      ui.lab.R = txt(svg, 450, C[1] - 22, 15, 'middle', '');
      ui.lab.T = txt(svg, C[0] + 16, 96, 15, 'start', '');
      ui.lab.B = txt(svg, C[0] + 16, 262, 15, 'start', '');
      ui.sum = txt(svg, W / 2, 350, 16, 'middle', '');
      ui.q = txt(svg, W / 2, 380, 14, 'middle', '', { 'fill-opacity': 0.9 });
    }
    function draw(f) {
      var st = Math.min(1, Math.floor(f / STAGE)), cur = ST[st], into = f - st * STAGE, qin = 0, qout = 0, parts = [];
      KEYS.forEach(function (k) {
        var d = 0;
        for (var s = 0; s <= st; s++) d += ST[s][k] * (s < st ? STAGE : into);
        ui.fl[k](d * K);
        var I = cur[k];
        ui.lab[k].textContent = num(Math.abs(I), 1) + ' A ' + (I > 0 ? 'in' : 'out');
        ui.lab[k].style.setProperty('fill', I > 0 ? ACC : WARM);
        if (I > 0) qin += I; else qout -= I;
        parts.push(sgn(I, 1));
      });
      var t = into / FPS;
      ui.sum.textContent = 'ΣI = ' + parts.join(' ').replace(/^\+ /, '') + ' = 0   (A, into the junction counted +)';
      ui.q.textContent = 'charge after ' + num(t, 1) + ' s:   in ' + num(qin * t, 1) + ' C   ·   out ' + num(qout * t, 1) + ' C   ·   left at the junction 0.0 C';
    }
    return { frames: END, poster: Math.round(0.6 * STAGE), height: 410, build: build, draw: draw };
  };

  /* ---------- the two-loop circuit shared by Fig. 2 and Fig. 3 of 41-05-03 ---------- */

  var TL = { XL: 110, XM: 300, XR: 490, YT: 50, YB: 210, E1: 12, R1: 2, R2: 4, R3: 4 };
  function twoLoopDraw(g, e2txt) {
    var c = TL, out = {};
    battery(g, c.XL, 195, c.XL, 145); resistor(g, c.XL, 125, c.XL, 65);
    wire(g, [[c.XM, c.YB], [c.XL, c.YB], [c.XL, 195]]); wire(g, [[c.XL, 145], [c.XL, 125]]); wire(g, [[c.XL, 65], [c.XL, c.YT], [c.XM, c.YT]]);
    battery(g, c.XR, 195, c.XR, 145); resistor(g, c.XR, 125, c.XR, 65);
    wire(g, [[c.XM, c.YB], [c.XR, c.YB], [c.XR, 195]]); wire(g, [[c.XR, 145], [c.XR, 125]]); wire(g, [[c.XR, 65], [c.XR, c.YT], [c.XM, c.YT]]);
    wire(g, [[c.XM, c.YT], [c.XM, 90]]); resistor(g, c.XM, 90, c.XM, 170); wire(g, [[c.XM, 170], [c.XM, c.YB]]);
    node(g, c.XM, c.YT); node(g, c.XM, c.YB);
    txt(g, c.XM, c.YT - 16, 14, 'middle', 'a'); txt(g, c.XM, c.YB + 18, 14, 'middle', 'b');
    txt(g, c.XL - 28, 170, 14, 'end', 'ε₁ = 12 V'); txt(g, c.XL - 20, 95, 14, 'end', 'R₁ = 2 Ω');
    out.e2 = txt(g, c.XR + 28, 170, 14, 'start', e2txt || 'ε₂ = 4 V'); txt(g, c.XR + 20, 95, 14, 'start', 'R₂ = 4 Ω');
    txt(g, c.XM + 18, 130, 14, 'start', 'R₃ = 4 Ω');
    return out;
  }

  /* =====================================================================
     41-05-03 Fig. 2: walking around three loops of the same circuit
     ===================================================================== */

  scenes['kvl-loop'] = function () {
    var c = TL, P = { x: 84, y: 290, w: 456, h: 150 };
    var a = [c.XM, c.YT], b = [c.XM, c.YB];
    var LOOPS = [
      { name: 'left loop', v0: 0, pts: [b, [c.XL, c.YB], [c.XL, c.YT], a, b],
        comps: [[205, 255, 12, 'ε₁'], [275, 335, -5, 'R₁'], [580, 660, -7, 'R₃']] },
      { name: 'right loop', v0: 7, pts: [a, [c.XR, c.YT], [c.XR, c.YB], b, a],
        comps: [[205, 265, -3, 'R₂'], [285, 335, -4, 'ε₂'], [580, 660, 7, 'R₃']] },
      { name: 'outer loop', v0: 0, pts: [b, [c.XL, c.YB], [c.XL, c.YT], [c.XR, c.YT], [c.XR, c.YB], b],
        comps: [[205, 255, 12, 'ε₁'], [275, 335, -5, 'R₁'], [745, 805, -3, 'R₂'], [825, 875, -4, 'ε₂']] }
    ];
    var WALK = 6 * FPS, HOLD = 1.5 * FPS, STAGE = WALK + HOLD, END = 3 * STAGE;
    var ui = {};
    function build(svg) {
      ui.hl = LOOPS.map(function (L) {
        L.path = mkPath(L.pts);
        return el('path', { d: polyD(L.pts), fill: 'none', stroke: WARM, 'stroke-width': 9, 'stroke-opacity': 0.22, 'stroke-linejoin': 'round' }, svg);
      });
      twoLoopDraw(svg);
      txt(svg, c.XL + 16, 95, 13, 'start', '2.5 A ↑', { fill: ACC });
      txt(svg, c.XR - 16, 95, 13, 'end', '0.75 A ↓', { fill: ACC });
      txt(svg, c.XM - 16, 130, 13, 'end', '1.75 A ↓', { fill: ACC });
      ui.me = el('circle', { r: 6.5, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      var ax = axes(svg, P, { x0: 0, x1: 1, y0: -1.5, y1: 13.5, xticks: [], yticks: [0, 4, 7, 12],
        xlabel: 'distance walked around the loop', ylabel: 'potential (V)' });
      ui.ax = ax;
      var gp = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.35 }, gp);
      ui.bands = el('g', null, gp);
      ui.bandLab = el('g', null, svg);
      ui.curve = el('path', { fill: 'none', stroke: INK, 'stroke-width': 2.2 }, gp);
      ui.pm = el('circle', { r: 6, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, gp);
      ui.name = txt(svg, P.x + P.w - 8, P.y + 14, 13, 'end', '', halo());
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 16, 'middle', '');
      ui.shown = -1;
    }
    function draw(f) {
      var k = Math.min(2, Math.floor(f / STAGE)), L = LOOPS[k], t = clamp((f - k * STAGE) / WALK, 0, 1), s = t * L.path.len;
      var ax = ui.ax, i;
      if (ui.shown !== k) {
        ui.shown = k;
        while (ui.bands.firstChild) ui.bands.removeChild(ui.bands.firstChild);
        while (ui.bandLab.firstChild) ui.bandLab.removeChild(ui.bandLab.firstChild);
        L.comps.forEach(function (q) {
          var x0 = ax.sx(q[0] / L.path.len), x1 = ax.sx(q[1] / L.path.len);
          el('rect', { x: x0, width: x1 - x0, y: P.y, height: P.h, fill: q[3].charAt(0) === 'ε' ? ACC : WARM, 'fill-opacity': 0.1 }, ui.bands);
          txt(ui.bandLab, (x0 + x1) / 2, P.y + P.h + 14, 12, 'middle', q[3]);
        });
        for (i = 0; i < 3; i++) show(ui.hl[i], i === k);
        ui.name.textContent = L.name + ', starting at ' + (k === 1 ? 'a' : 'b');
      }
      var p = at(L.path, s), pts = [];
      ui.me.setAttribute('cx', p[0].toFixed(1)); ui.me.setAttribute('cy', p[1].toFixed(1));
      for (var q = 0; q < s; q += 3) pts.push([ax.sx(q / L.path.len), ax.sy(potAt(L.comps, L.v0, q))]);
      var v = potAt(L.comps, L.v0, s);
      pts.push([ax.sx(s / L.path.len), ax.sy(v)]);
      ui.curve.setAttribute('d', polyD(pts));
      ui.pm.setAttribute('cx', ax.sx(s / L.path.len).toFixed(1)); ui.pm.setAttribute('cy', ax.sy(v).toFixed(1));
      var terms = [], done = 0;
      L.comps.forEach(function (cmp) { if (s >= cmp[1]) { terms.push(sgn(cmp[2], 0)); done++; } });
      ui.read.textContent = 'ΣΔV = ' + (terms.length ? terms.join(' ').replace(/^− /, '−').replace(/^\+ /, '+') : '…') + (done === L.comps.length && t >= 1 ? ' = 0' : '') + '   (V)';
    }
    return { frames: END, poster: WALK + 2, height: 520, build: build, draw: draw };
  };

  /* =====================================================================
     41-05-03 Fig. 3: branch currents of the two-loop circuit as the second emf changes
     ===================================================================== */

  scenes['kirchhoff-two-loop'] = function () {
    var c = TL, P = { x: 84, y: 290, w: 456, h: 150 };
    var RUN = 12 * FPS, END = RUN + 2 * FPS, K = 1.0, SP = 24;
    var ui = {}, cum = null;
    function e2At(f) { return 12 * clamp(f / RUN, 0, 1); }
    function sol(e2) { return twoLoop(c.E1, e2, c.R1, c.R2, c.R3); }
    function build(svg) {
      cum = [[0, 0, 0]];
      for (var f = 1; f <= END; f++) {
        var s = sol(e2At(f - 0.5)), q = cum[f - 1];
        cum.push([q[0] + s.I1 * K, q[1] + s.I2 * K, q[2] + s.I3 * K]);
      }
      ui.c = twoLoopDraw(svg, '');
      ui.fl = [flow(svg, [[c.XM, c.YB], [c.XL, c.YB], [c.XL, c.YT], [c.XM, c.YT]], SP),
        flow(svg, [[c.XM, c.YB], [c.XR, c.YB], [c.XR, c.YT], [c.XM, c.YT]], SP),
        flow(svg, [[c.XM, c.YT], [c.XM, c.YB]], SP)];
      ui.il = [txt(svg, (c.XL + c.XM) / 2, c.YT - 16, 14, 'middle', '', { fill: ACC }),
        txt(svg, (c.XR + c.XM) / 2, c.YT - 16, 14, 'middle', '', { fill: WARM }),
        txt(svg, c.XM - 16, 130, 14, 'end', '')];
      var ax = axes(svg, P, { x0: 0, x1: 12, y0: -2, y1: 3.5, xticks: [0, 4, 8, 12],
        yticks: [{ v: -1.5, l: '−1.5' }, 0, 1.5, 3], xlabel: 'ε₂ (V)', ylabel: 'current (A)' });
      ui.ax = ax;
      var gp = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.4 }, gp);
      el('line', { x1: ax.sx(8), x2: ax.sx(8), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.6 }, gp);
      [['I1', ACC], ['I2', WARM], ['I3', INK]].forEach(function (q) {
        var s0 = sol(0), s1 = sol(12);
        el('line', { x1: ax.sx(0), y1: ax.sy(s0[q[0]]), x2: ax.sx(12), y2: ax.sy(s1[q[0]]), stroke: q[1], 'stroke-width': 2.2 }, gp);
      });
      txt(svg, ax.sx(1.2), ax.sy(sol(1.2).I1) - 12, 13, 'middle', 'I₁', halo({ fill: ACC }));
      txt(svg, ax.sx(1.2), ax.sy(sol(1.2).I2) - 12, 13, 'middle', 'I₂', halo({ fill: WARM }));
      txt(svg, ax.sx(1.2), ax.sy(sol(1.2).I3) - 12, 13, 'middle', 'I₃', halo());
      ui.vl = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.55 }, gp);
      ui.d = [el('circle', { r: 5, fill: ACC }, gp), el('circle', { r: 5, fill: WARM }, gp), el('circle', { r: 5, fill: INK }, gp)];
      ui.read = txt(svg, W / 2, P.y + P.h + 66, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, P.y + P.h + 92, 14, 'middle', '', { 'fill-opacity': 0.9 });
    }
    function draw(f) {
      var fi = clamp(Math.round(f), 0, END), e2 = e2At(f), s = sol(e2), ax = ui.ax, x = ax.sx(e2).toFixed(1);
      ui.fl.forEach(function (fl, i) { fl(cum[fi][i]); });
      ui.c.e2.textContent = 'ε₂ = ' + num(e2, 1) + ' V';
      ui.il[0].textContent = 'I₁ = ' + num(s.I1, 2) + ' A →';
      ui.il[1].textContent = (s.I2 >= 0 ? '← ' : '→ ') + 'I₂ = ' + num(s.I2, 2) + ' A';
      ui.il[2].textContent = 'I₃ = ' + num(s.I3, 2) + ' A ↓';
      ui.vl.setAttribute('x1', x); ui.vl.setAttribute('x2', x);
      [s.I1, s.I2, s.I3].forEach(function (v, i) { ui.d[i].setAttribute('cx', x); ui.d[i].setAttribute('cy', ax.sy(v).toFixed(1)); });
      ui.read.textContent = 'I₁ + I₂ = ' + num(s.I1, 2) + ' ' + sgn(s.I2, 2) + ' = ' + num(s.I3, 2) + ' A = I₃   ·   Vₐ = ' + num(s.Va, 2) + ' V';
      ui.read2.textContent = Math.abs(s.I2) < 0.02 ? 'ε₂ = Vₐ: no current in the right branch'
        : s.I2 < 0 ? 'ε₂ < Vₐ: current runs backwards through source 2 (it is being charged)'
        : 'ε₂ > Vₐ: both sources deliver current';
    }
    return { frames: END, poster: Math.round(RUN * 4 / 12), height: 550, build: build, draw: draw };
  };

  /* =====================================================================
     41-05-03 Fig. 4: Wheatstone bridge swept through balance
     ===================================================================== */

  scenes['wheatstone'] = function () {
    var A = [110, 160], C = [300, 50], B = [490, 160], D = [300, 270], YS = 330, XO1 = 44, XO2 = 556;
    var E = 10, R1 = 100, R2 = 200, R3 = 150, RG = 50, RX0 = 100, RX1 = 600;
    var P = { x: 84, y: 392, w: 456, h: 130 };
    var RUN = 12 * FPS, END = RUN + 2 * FPS, K = 0.055, SP = 24;
    var ui = {}, cum = null;
    function rxAt(f) { return lerp(RX0, RX1, clamp(f / RUN, 0, 1)); }
    function sol(rx) { return bridge(E, R1, R2, R3, rx, RG); }
    function mid(p, q, t) { return [lerp(p[0], q[0], t), lerp(p[1], q[1], t)]; }
    function arm(svg, p, q, label, dx, dy) {
      var m1 = mid(p, q, 0.25), m2 = mid(p, q, 0.75), m = mid(p, q, 0.5);
      wire(svg, [p, m1]); resistor(svg, m1[0], m1[1], m2[0], m2[1]); wire(svg, [m2, q]);
      return txt(svg, m[0] + dx, m[1] + dy, 14, 'middle', label);
    }
    function build(svg) {
      cum = [[0, 0, 0, 0, 0, 0]];
      for (var f = 1; f <= END; f++) {
        var s = sol(rxAt(f - 0.5)), q = cum[f - 1], k = K * 1e3;
        cum.push([q[0] + s.I * k, q[1] + s.I1 * k, q[2] + s.I2 * k, q[3] + s.I3 * k, q[4] + s.Ix * k, q[5] + s.Ig * k]);
      }
      arm(svg, A, C, 'R₁ = 100 Ω', -58, -12); arm(svg, C, B, 'R₂ = 200 Ω', 58, -12);
      arm(svg, A, D, 'R₃ = 150 Ω', -58, 14); ui.rx = arm(svg, D, B, '', 62, 14);
      wire(svg, [A, [XO1, A[1]], [XO1, YS], [270, YS]]); battery(svg, 330, YS, 270, YS); wire(svg, [[330, YS], [XO2, YS], [XO2, B[1]], B]);
      txt(svg, 300, YS + 30, 14, 'middle', 'ε = 10 V');
      wire(svg, [C, [C[0], 142]]); wire(svg, [[D[0], 178], D]);
      el('circle', { cx: 300, cy: 160, r: 18, fill: PAPER, stroke: INK, 'stroke-width': 1.6 }, svg);
      ui.needle = el('line', { x1: 300, y1: 170, x2: 300, y2: 146, stroke: WARM, 'stroke-width': 2.2 }, svg);
      [A, B, C, D].forEach(function (p) { node(svg, p[0], p[1]); });
      txt(svg, A[0], A[1] - 18, 14, 'middle', 'A'); txt(svg, B[0], B[1] - 18, 14, 'middle', 'B');
      txt(svg, C[0], C[1] - 16, 14, 'middle', 'C'); txt(svg, D[0] + 16, D[1] + 8, 14, 'start', 'D');
      ui.fl = [flow(svg, [B, [XO2, B[1]], [XO2, YS], [XO1, YS], [XO1, A[1]], A], SP), flow(svg, [A, C], SP), flow(svg, [C, B], SP),
        flow(svg, [A, D], SP), flow(svg, [D, B], SP), flow(svg, [C, D], SP, WARM)];
      ui.ig = txt(svg, 326, 160, 13, 'start', '', halo({ fill: WARM }));
      var ax = axes(svg, P, { x0: RX0, x1: RX1, y0: -8, y1: 17, xticks: [100, 200, 300, 400, 500, 600],
        yticks: [{ v: -5, l: '−5' }, 0, 5, 10, 15], xlabel: 'Rₓ (Ω)', ylabel: 'detector (mA)' });
      ui.ax = ax;
      var gp = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.4 }, gp);
      el('line', { x1: ax.sx(300), x2: ax.sx(300), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.6 }, gp);
      var pts = [];
      for (var i = 0; i <= 250; i++) { var rx = lerp(RX0, RX1, i / 250); pts.push([ax.sx(rx), ax.sy(sol(rx).Ig * 1e3)]); }
      el('path', { d: polyD(pts), fill: 'none', stroke: WARM, 'stroke-width': 2.2 }, gp);
      txt(svg, ax.sx(300) + 6, P.y + 14, 12, 'start', 'balance: R₁Rₓ = R₂R₃', halo());
      ui.dot = el('circle', { r: 5.5, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, gp);
      ui.read = txt(svg, W / 2, P.y + P.h + 66, 15, 'middle', '');
    }
    function draw(f) {
      var fi = clamp(Math.round(f), 0, END), rx = rxAt(f), s = sol(rx), ax = ui.ax;
      ui.fl.forEach(function (fl, i) { fl(cum[fi][i]); });
      ui.rx.textContent = 'Rₓ = ' + num(rx, 0) + ' Ω';
      var ang = clamp(s.Ig * 1e3 * 5, -70, 70);
      ui.needle.setAttribute('transform', 'rotate(' + ang.toFixed(1) + ' 300 170)');
      ui.ig.textContent = num(s.Ig * 1e3, 2) + ' mA';
      ui.dot.setAttribute('cx', ax.sx(rx).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(s.Ig * 1e3).toFixed(1));
      ui.read.textContent = 'potential at C ' + num(s.VC, 3) + ' V   ·   at D ' + num(s.VD, 3) + ' V   ·   detector current C → D ' + num(s.Ig * 1e3, 2) + ' mA';
    }
    return { frames: END, poster: Math.round(RUN * (300 - RX0) / (RX1 - RX0)), height: 610, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
