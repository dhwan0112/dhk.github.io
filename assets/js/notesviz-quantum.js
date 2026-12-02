/*
 * NotesViz quantum scenes (Physics 46: quantum mechanics).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Setting: two spin-1/2 particles in the singlet state, measured along directions
 * a (left) and b (right) that lie in one plane; theta is the angle between them.
 *   quantum mechanics:  E(theta) = -cos(theta),  P(same result) = sin^2(theta/2)
 *   local model:        lambda uniform on [0, 2 pi),
 *                       A = sign cos(lambda - a),  B = -sign cos(lambda - b)
 *                       =>  E(theta) = -1 + 2 theta / pi   (0 <= theta <= pi)
 * CHSH: S = E(a,b) - E(a,b') + E(a',b) + E(a',b'),  |S| <= 2 for every local model,
 * |S| <= 2 sqrt 2 in quantum mechanics.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, fnD = U.fnD;
  var FPS = U.FPS, W = U.W;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)';
  var RAD = Math.PI / 180, SQ8 = 2 * Math.SQRT2;

  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }

  // correlation as a function of the angle between the two analysers (degrees, any value)
  function fold(deg) { var t = Math.abs(deg) % 360; return t > 180 ? 360 - t : t; }
  function eQuantum(deg) { return -Math.cos(fold(deg) * RAD); }
  function eLocal(deg) { return -1 + 2 * fold(deg) / 180; }

  // CHSH combination for a = 0, b = phi, a' = 2 phi, b' = 3 phi
  function chsh(E, phi) { return E(phi) - E(3 * phi) + E(phi) + E(phi); }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* =====================================================================
     46-10-01 Fig. 1: the singlet correlation is a cosine, the local model a straight line
     ===================================================================== */

  scenes['bell-correlation'] = function () {
    var SWEEP = 10 * FPS, END = SWEEP + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 320 };
    var ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 180, y0: -1.1, y1: 1.1,
        xticks: [0, 45, 90, 135, 180].map(function (v) { return { v: v, l: v + '°' }; }),
        yticks: [{ v: -1, l: '−1' }, { v: 0, l: '0' }, { v: 1, l: '1' }],
        xlabel: 'angle θ between the two analysers', ylabel: 'E(θ)' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, svg);
      el('path', { d: fnD(eLocal, 0, 180, 2, ax.sx, ax.sy), fill: 'none', stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
      el('path', { d: fnD(eQuantum, 0, 180, 180, ax.sx, ax.sy), fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      txt(svg, ax.sx(118), ax.sy(0.86), 13, 'end', 'quantum: −cos θ', halo({ fill: ACC }));
      txt(svg, ax.sx(62), ax.sy(-0.62), 13, 'start', 'local model: −1 + 2θ/π', halo({ fill: WARM }));
      ui.gap = el('line', { stroke: INK, 'stroke-width': 1.4 }, svg);
      ui.dq = el('circle', { r: 5, fill: ACC }, svg);
      ui.dl = el('circle', { r: 5, fill: WARM }, svg);
      ui.read = txt(svg, W / 2, P.y + P.h + 70, 15, 'middle', '');
    }
    function draw(f) {
      var th = 180 * clamp(f / SWEEP, 0, 1), ax = ui.ax;
      var q = eQuantum(th), l = eLocal(th), x = ax.sx(th);
      ui.dq.setAttribute('cx', x.toFixed(1)); ui.dq.setAttribute('cy', ax.sy(q).toFixed(1));
      ui.dl.setAttribute('cx', x.toFixed(1)); ui.dl.setAttribute('cy', ax.sy(l).toFixed(1));
      ui.gap.setAttribute('x1', x.toFixed(1)); ui.gap.setAttribute('x2', x.toFixed(1));
      ui.gap.setAttribute('y1', ax.sy(q).toFixed(1)); ui.gap.setAttribute('y2', ax.sy(l).toFixed(1));
      ui.read.textContent = 'θ = ' + num(th, 0) + '° · quantum ' + num(q, 3) + ' · local model ' + num(l, 3);
    }
    return { frames: END, poster: Math.round(0.25 * SWEEP), height: 450, build: build, draw: draw };
  };

  /* =====================================================================
     46-10-01 Fig. 2: |S| against the spacing of the four analyser directions
     ===================================================================== */

  scenes['chsh-angles'] = function () {
    var SWEEP = 10 * FPS, END = SWEEP + 2 * FPS;
    var P = { x: 84, y: 220, w: 456, h: 250 };
    var CX = 170, CY = 110, R = 78;
    var DIRS = [{ l: 'a', m: 0, col: ACC }, { l: 'b', m: 1, col: WARM }, { l: 'a′', m: 2, col: ACC }, { l: 'b′', m: 3, col: WARM }];
    var ui = {};
    function build(svg) {
      el('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.4 }, svg);
      ui.dir = DIRS.map(function (d) {
        return { line: el('line', { x1: CX, y1: CY, stroke: d.col, 'stroke-width': 2.2, 'marker-end': arrowMarker(svg, d.col) }, svg),
          lab: txt(svg, 0, 0, 14, 'middle', d.l, halo({ fill: d.col })) };
      });
      ui.r1 = txt(svg, 300, 84, 15, 'start', '');
      ui.r2 = txt(svg, 300, 112, 15, 'start', '', { fill: ACC });
      ui.r3 = txt(svg, 300, 140, 15, 'start', '', { fill: WARM });
      var ax = axes(svg, P, { x0: 0, x1: 90, y0: 0, y1: 3.2,
        xticks: [0, 22.5, 45, 67.5, 90].map(function (v) { return { v: v, l: v + '°' }; }),
        yticks: [0, 1, 2, 3], xlabel: 'spacing φ of the directions a, b, a′, b′', ylabel: '|S|' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(2), y2: ax.sy(2), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(SQ8), y2: ax.sy(SQ8), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.7 }, svg);
      txt(svg, P.x + P.w - 6, ax.sy(SQ8) - 8, 12, 'end', '2√2', halo());
      txt(svg, P.x + P.w - 6, ax.sy(2) - 8, 12, 'end', 'local bound 2', halo());
      el('path', { d: fnD(function (p) { return Math.abs(chsh(eLocal, p)); }, 0, 90, 180, ax.sx, ax.sy), fill: 'none', stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
      el('path', { d: fnD(function (p) { return Math.abs(chsh(eQuantum, p)); }, 0, 90, 180, ax.sx, ax.sy), fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      ui.dq = el('circle', { r: 5, fill: ACC }, svg);
      ui.dl = el('circle', { r: 5, fill: WARM }, svg);
    }
    function draw(f) {
      var phi = 90 * clamp(f / SWEEP, 0, 1), ax = ui.ax;
      DIRS.forEach(function (d, i) {
        var ang = d.m * phi * RAD, c = Math.cos(ang), s = Math.sin(ang);
        ui.dir[i].line.setAttribute('x2', (CX + (R - 8) * c).toFixed(1));
        ui.dir[i].line.setAttribute('y2', (CY - (R - 8) * s).toFixed(1));
        ui.dir[i].lab.setAttribute('x', (CX + (R + 16) * c).toFixed(1));
        ui.dir[i].lab.setAttribute('y', (CY - (R + 16) * s + 5).toFixed(1));
      });
      var q = Math.abs(chsh(eQuantum, phi)), l = Math.abs(chsh(eLocal, phi));
      ui.dq.setAttribute('cx', ax.sx(phi).toFixed(1)); ui.dq.setAttribute('cy', ax.sy(q).toFixed(1));
      ui.dl.setAttribute('cx', ax.sx(phi).toFixed(1)); ui.dl.setAttribute('cy', ax.sy(l).toFixed(1));
      ui.r1.textContent = 'φ = ' + num(phi, 1) + '°';
      ui.r2.textContent = 'quantum |S| = ' + num(q, 3);
      ui.r3.textContent = 'local model |S| = ' + num(l, 3);
    }
    return { frames: END, poster: Math.round(0.5 * SWEEP), height: 530, build: build, draw: draw };
  };

  /* =====================================================================
     46-10-01 Fig. 3: |S| estimated from N sampled pairs
     ===================================================================== */

  // Running CHSH estimates for N pairs at a = 0, a' = 90, b = 45, b' = 135 degrees.
  // Each pair gets one of the four setting pairs at random. Returns [[N, S_local, S_quantum], ...].
  function sampleChsh(NT, seed, NPTS) {
    var rnd = mulberry32(seed);
    var A = [0, 90], B = [45, 135];
    var sumL = [0, 0, 0, 0], sumQ = [0, 0, 0, 0], cnt = [0, 0, 0, 0];
    var out = [], next = 0, marks = [];
    for (var i = 0; i <= NPTS; i++) marks.push(Math.round(Math.pow(10, 1.3 + (Math.log10(NT) - 1.3) * i / NPTS)));
    function S(sum) {
      var e = sum.map(function (s, j) { return cnt[j] ? s / cnt[j] : 0; });
      return e[0] - e[1] + e[2] + e[3];
    }
    for (var n = 1; n <= NT; n++) {
      var ia = rnd() < 0.5 ? 0 : 1, ib = rnd() < 0.5 ? 0 : 1, j = 2 * ia + ib;   // j: ab, ab', a'b, a'b'
      var a = A[ia] * RAD, b = B[ib] * RAD;
      // local model: one shared lambda, each side uses only its own setting
      var lam = 2 * Math.PI * rnd();
      var rA = Math.cos(lam - a) >= 0 ? 1 : -1, rB = Math.cos(lam - b) >= 0 ? -1 : 1;
      sumL[j] += rA * rB;
      // quantum mechanics: joint distribution, P(same) = sin^2(theta/2)
      var same = rnd() < Math.pow(Math.sin((b - a) / 2), 2);
      sumQ[j] += same ? 1 : -1;
      cnt[j]++;
      while (next < marks.length && marks[next] <= n) {
        if (marks[next] === n) out.push([n, S(sumL), S(sumQ)]);
        next++;
      }
    }
    return out;
  }

  scenes['chsh-sampling'] = function () {
    var NT = 20000, RUN = 10 * FPS, END = RUN + 3 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 320 };
    var Y0 = 1.2, Y1 = 3.4;
    var data = sampleChsh(NT, 1964, 240), ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: 20, x1: NT, xlog: true, y0: Y0, y1: Y1,
        xticks: [{ v: 20, l: '20' }, { v: 100, l: '100' }, { v: 1000, l: '1 000' }, { v: 10000, l: '10 000' }],
        yticks: [1.5, 2, 2.5, 3], xlabel: 'number of pairs N', ylabel: '|S| estimate' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(2), y2: ax.sy(2), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(SQ8), y2: ax.sy(SQ8), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4', 'stroke-opacity': 0.7 }, svg);
      txt(svg, P.x + P.w - 6, ax.sy(SQ8) - 14, 12, 'end', '2√2', halo());
      txt(svg, P.x + P.w - 6, ax.sy(2) + 16, 12, 'end', 'local bound 2', halo());
      ui.l = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 1.8 }, svg);
      ui.q = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 1.8 }, svg);
      ui.r1 = txt(svg, P.x, P.y + P.h + 68, 15, 'start', '');
      ui.r2 = txt(svg, P.x, P.y + P.h + 92, 15, 'start', '', { fill: ACC });
      ui.r3 = txt(svg, P.x + 240, P.y + P.h + 92, 15, 'start', '', { fill: WARM });
    }
    function draw(f) {
      var ax = ui.ax, m = Math.max(1, Math.round(data.length * smooth(seg(f, 0, RUN))));
      var part = data.slice(0, m), last = part[part.length - 1];
      function path(col) { return polyD(part.map(function (r) { return [ax.sx(r[0]), ax.sy(clamp(Math.abs(r[col]), Y0, Y1))]; })); }
      ui.l.setAttribute('d', path(1)); ui.q.setAttribute('d', path(2));
      ui.r1.textContent = 'N = ' + last[0];
      ui.r2.textContent = 'quantum |S| = ' + num(Math.abs(last[2]), 3);
      ui.r3.textContent = 'local model |S| = ' + num(Math.abs(last[1]), 3);
    }
    return { frames: END, poster: END - 1, height: 470, build: build, draw: draw };
  };

  NV.quantum = { eQuantum: eQuantum, eLocal: eLocal, chsh: chsh, sampleChsh: sampleChsh };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
