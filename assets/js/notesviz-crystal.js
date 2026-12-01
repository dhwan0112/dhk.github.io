/*
 * NotesViz crystal geometry scenes (Chemistry 44-05: Miller indices).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Nothing here is measured data. Every point on screen follows from the
 * definition: the plane (hkl) nearest the origin is h x + k y + l z = 1 in
 * fractional coordinates, so it cuts the axes at a/h, b/k and c/l.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth;
  var arrowMarker = U.arrowMarker, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W, DEG = U.DEG;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)';

  function setLine(n, x1, y1, x2, y2) { n.setAttribute('x1', x1.toFixed(1)); n.setAttribute('y1', y1.toFixed(1)); n.setAttribute('x2', x2.toFixed(1)); n.setAttribute('y2', y2.toFixed(1)); }
  function setXY(n, x, y) { n.setAttribute('x', x.toFixed(1)); n.setAttribute('y', y.toFixed(1)); }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  // Index symbol with crystallographic overbars for negative values: indexText(node, '(', [1, -1, 0], ')')
  function indexText(node, open, idx, close) {
    clear(node);
    node.textContent = open + idx.map(function (v) { return v < 0 ? String(-v) + '\u0305' : String(v); }).join('\u2009') + close;
  }
  function frac(sym, n) { // intercept a/n as text
    if (n === 0) return '∞';
    var s = n < 0 ? '−' : '';
    return s + (Math.abs(n) === 1 ? sym : sym + '/' + Math.abs(n));
  }

  /* =====================================================================
     44-05-01 Fig. 1: intercepts of the plane nearest the origin -> (hkl)
     ===================================================================== */

  // polygon where the plane n.(r - o) = 1 cuts the unit cube
  function cellSection(n, o) {
    var C = [], i, j, k;
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) for (k = 0; k < 2; k++) C.push([i, j, k]);
    function f(p) { return n[0] * (p[0] - o[0]) + n[1] * (p[1] - o[1]) + n[2] * (p[2] - o[2]) - 1; }
    var pts = [];
    function add(p) {
      for (var q = 0; q < pts.length; q++)
        if (Math.abs(pts[q][0] - p[0]) + Math.abs(pts[q][1] - p[1]) + Math.abs(pts[q][2] - p[2]) < 1e-9) return;
      pts.push(p);
    }
    for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) {
      var p = C[i], q = C[j];
      if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) !== 1) continue;   // cube edges only
      var fp = f(p), fq = f(q);
      if (Math.abs(fp) < 1e-9) add(p);
      if (Math.abs(fq) < 1e-9) add(q);
      if (fp * fq < -1e-12) { var t = fp / (fp - fq); add([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1]), p[2] + t * (q[2] - p[2])]); }
    }
    // order the corners around their centroid inside the plane
    var c = [0, 0, 0];
    pts.forEach(function (p) { c[0] += p[0] / pts.length; c[1] += p[1] / pts.length; c[2] += p[2] / pts.length; });
    var ref = Math.abs(n[2]) > Math.abs(n[0]) ? [1, 0, 0] : [0, 0, 1];
    var e1 = cross(n, ref), e2 = cross(n, e1);
    pts.sort(function (a, b) { return ang(a) - ang(b); });
    function ang(p) { var d = [p[0] - c[0], p[1] - c[1], p[2] - c[2]]; return Math.atan2(dot(d, e2), dot(d, e1)); }
    return pts;
  }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

  scenes['miller-intercepts'] = function () {
    var LIST = [
      { hkl: [1, 0, 0], o: [0, 0, 0] }, { hkl: [1, 1, 0], o: [0, 0, 0] }, { hkl: [1, 1, 1], o: [0, 0, 0] },
      { hkl: [2, 1, 0], o: [0, 0, 0] }, { hkl: [1, 1, 2], o: [0, 0, 0] }, { hkl: [-1, 1, 0], o: [1, 0, 0] }
    ];
    var STEP = 3 * FPS, END = STEP * LIST.length, HEIGHT = 440;
    var S = 190, OX = 250, OY = 290;
    var EX = [-0.50, 0.30], EY = [0.95, 0.12];
    var ui = {};
    function P(p) { return [OX + S * (p[0] * EX[0] + p[1] * EY[0]), OY + S * (p[0] * EX[1] + p[1] * EY[1] - p[2])]; }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var i, j, k, a, b, C = [];
      for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) for (k = 0; k < 2; k++) C.push([i, j, k]);
      for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) {
        if (Math.abs(C[i][0] - C[j][0]) + Math.abs(C[i][1] - C[j][1]) + Math.abs(C[i][2] - C[j][2]) !== 1) continue;
        a = P(C[i]); b = P(C[j]);
        // the three edges that meet at the origin corner are behind the cell: dashed
        var back = C[i][0] + C[i][1] + C[i][2] === 0;
        el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: INK, 'stroke-width': 1.1, 'stroke-opacity': 0.5,
          'stroke-dasharray': back ? '5 4' : 'none' }, svg);
      }
      ui.plane = el('path', { fill: ACC, 'fill-opacity': 0.28, stroke: ACC, 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
      ui.ax = []; ui.axl = [];
      var mk = arrowMarker(svg);
      ['a', 'b', 'c'].forEach(function (s) {
        ui.ax.push(el('line', { stroke: INK, 'stroke-width': 2.2, 'marker-end': mk }, svg));
        ui.axl.push(txt(svg, 0, 0, 14, 'middle', s, halo({ 'font-weight': 600, 'font-style': 'italic' })));
      });
      ui.org = el('circle', { r: 4.5, fill: INK }, svg);
      ui.orgl = txt(svg, 0, 0, 13, 'middle', 'O', halo());
      ui.dots = []; ui.dotl = [];
      for (i = 0; i < 3; i++) {
        ui.dots.push(el('circle', { r: 6.5, fill: 'var(--nv-paper)', stroke: WARM, 'stroke-width': 2.6 }, svg));
        ui.dotl.push(txt(svg, 0, 0, 14, 'middle', '', halo({ fill: WARM, 'font-weight': 600 })));
      }
      ui.title = txt(svg, 36, 34, 20, 'start', '', halo({ 'font-weight': 600 }));
      ui.read = txt(svg, 36, HEIGHT - 26, 14, 'start', '');
    }
    var AXV = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    var LAB = [[-16, 12], [12, 14], [-16, -4]];      // axis label offsets
    var DOFF = [[-26, -6], [22, -14], [24, -4]];     // intercept label offsets
    function draw(f) {
      var i = clamp(Math.floor(f / STEP), 0, LIST.length - 1), part = (f - i * STEP) / STEP;
      var it = LIST[i], n = it.hkl, o = it.o, op = smooth(part * 5);
      var poly = cellSection(n, o).map(P);
      var d = '';
      poly.forEach(function (p, q) { d += (q ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); });
      ui.plane.setAttribute('d', d + 'Z');
      ui.plane.style.opacity = op;
      var po = P(o);
      ui.org.setAttribute('cx', po[0].toFixed(1)); ui.org.setAttribute('cy', po[1].toFixed(1));
      setXY(ui.orgl, po[0] + (o[0] ? -4 : 16), po[1] + (o[0] ? 20 : 14));
      var parts = [];
      for (var k = 0; k < 3; k++) {
        var tip = P([o[0] + AXV[k][0] * 0.42, o[1] + AXV[k][1] * 0.42, o[2] + AXV[k][2] * 0.42]);
        setLine(ui.ax[k], po[0], po[1], tip[0], tip[1]);
        setXY(ui.axl[k], tip[0] + LAB[k][0], tip[1] + LAB[k][1]);
        var on = n[k] !== 0;
        ui.dots[k].style.display = on ? '' : 'none'; ui.dotl[k].style.display = on ? '' : 'none';
        var label = frac('abc'.charAt(k), n[k]);
        parts.push(label);
        if (!on) continue;
        var q = P([o[0] + AXV[k][0] / n[k], o[1] + AXV[k][1] / n[k], o[2] + AXV[k][2] / n[k]]);
        ui.dots[k].setAttribute('cx', q[0].toFixed(1)); ui.dots[k].setAttribute('cy', q[1].toFixed(1));
        ui.dots[k].style.opacity = op; ui.dotl[k].style.opacity = op;
        ui.dotl[k].textContent = label;
        setXY(ui.dotl[k], q[0] + DOFF[k][0], q[1] + DOFF[k][1]);
      }
      indexText(ui.title, '(', n, ')');
      ui.read.textContent = 'intercepts:\u00a0 ' + parts.join(',\u00a0 ') + (o[0] ? '\u00a0 \u00a0 (origin moved one cell along a)' : '');
    }
    return { frames: END, poster: STEP * 3 - 1, height: HEIGHT, build: build, draw: draw, section: cellSection };
  };

  /* =====================================================================
     44-05-01 Fig. 2: direction [110] against the normal of (110) as b/a grows
     ===================================================================== */

  function dirNormalAngle(r) { return Math.acos(2 * r / (1 + r * r)) / DEG; }   // a = 1, b = r

  scenes['direction-normal'] = function () {
    var RUN = 9 * FPS, END = RUN + FPS, HEIGHT = 440;
    var A = 78, OX = 120, OY = 350;
    var ui = {};
    function ratio(f) { var t = clamp(f / RUN, 0, 1); return 1 + 0.6 * smooth(1 - Math.abs(2 * t - 1)); }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var clip = clipFor(svg, { x: 60, y: 56, w: 480, h: 322 });
      ui.planes = el('g', { 'clip-path': clip }, svg);
      ui.pts = el('g', { 'clip-path': clip }, svg);
      ui.nrm = el('line', { stroke: ACC, 'stroke-width': 3, 'marker-end': arrowMarker(svg, ACC) }, svg);
      ui.dir = el('line', { stroke: WARM, 'stroke-width': 3, 'marker-end': arrowMarker(svg, WARM) }, svg);
      ui.nrml = txt(svg, 0, 0, 14, 'start', 'normal of (1 1 0)', halo({ fill: ACC, 'font-weight': 600 }));
      ui.dirl = txt(svg, 0, 0, 14, 'start', '[1 1 0]', halo({ fill: WARM, 'font-weight': 600 }));
      ui.al = txt(svg, OX + A / 2, OY + 16, 13, 'middle', 'a', halo({ 'font-style': 'italic', 'font-weight': 600 }));
      ui.bl = txt(svg, OX - 14, 0, 13, 'middle', 'b', halo({ 'font-style': 'italic', 'font-weight': 600 }));
      txt(svg, 36, 34, 20, 'start', '(1 1 0)\u00a0 and\u00a0 [1 1 0]', halo({ 'font-weight': 600 }));
      ui.read = txt(svg, 36, HEIGHT - 26, 14, 'start', '');
    }
    function draw(f) {
      var r = ratio(f), B = A * r, i, j;
      clear(ui.planes); clear(ui.pts);
      // (110) family: x/a + y/b = m
      for (var m = -2; m <= 12; m++)
        el('line', { x1: OX + m * A, y1: OY, x2: OX + (m - 8) * A, y2: OY - 8 * B, stroke: ACC, 'stroke-width': 1.3, 'stroke-opacity': 0.55 }, ui.planes);
      for (i = -1; i <= 6; i++) for (j = 0; j <= 4; j++)
        el('circle', { cx: OX + i * A, cy: OY - j * B, r: 4.5, fill: INK, 'fill-opacity': 0.75 }, ui.pts);
      // direction [110]: to the lattice point a + b
      setLine(ui.dir, OX, OY, OX + A, OY - B);
      // normal: along (1/a, 1/b), drawn to the plane m = 2 (which holds the point a + b)
      var q = 2 / (1 / (A * A) + 1 / (B * B)), nx = q / A, ny = q / B;
      setLine(ui.nrm, OX, OY, OX + nx, OY - ny);
      setXY(ui.dirl, OX + A + 10, OY - B - 12);
      setXY(ui.nrml, OX + nx + 12, OY - ny + 6);
      ui.nrml.style.display = r < 1.04 ? 'none' : '';
      ui.bl.setAttribute('y', (OY - B / 2).toFixed(1));
      var ang = dirNormalAngle(r);
      ui.read.textContent = 'b/a = ' + r.toFixed(2) + '\u00a0 \u00a0 \u00a0angle = ' + ang.toFixed(1) + '°';
    }
    return { frames: END, poster: Math.round(RUN * 0.5), height: HEIGHT, build: build, draw: draw, angle: dirNormalAngle };
  };

  /* =====================================================================
     44-05-01 Fig. 3: four-index (hkil) symbols in the hexagonal basal plane
     ===================================================================== */

  scenes['miller-bravais'] = function () {
    var LIST = [[1, 0], [0, 1], [-1, 1], [1, 1], [-1, 2], [-2, 1]];
    var STEP = 2.6 * FPS, END = STEP * LIST.length, HEIGHT = 460;
    var S = 92, OX = 300, OY = 232, R3 = Math.sqrt(3) / 2;
    var A1 = [1, 0], A2 = [-0.5, R3], A3 = [-0.5, -R3];
    var ui = {};
    function P(u, v) { return [OX + S * (u * A1[0] + v * A2[0]), OY - S * (u * A1[1] + v * A2[1])]; }
    function build(svg) {
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + HEIGHT);
      var clip = clipFor(svg, { x: 60, y: 58, w: 480, h: 350 });
      var g = el('g', { 'clip-path': clip }, svg), u, v, p;
      for (u = -4; u <= 4; u++) for (v = -4; v <= 4; v++) { p = P(u, v); el('circle', { cx: p[0], cy: p[1], r: 4.2, fill: INK, 'fill-opacity': 0.55 }, g); }
      var hex = [[1, 0], [1, 1], [0, 1], [-1, 0], [-1, -1], [0, -1]].map(function (c) { return P(c[0], c[1]); });
      el('path', { d: U.polyD(hex) + 'Z', fill: 'none', stroke: INK, 'stroke-width': 1.2, 'stroke-opacity': 0.5 }, svg);
      ui.line = el('line', { stroke: ACC, 'stroke-width': 3, 'clip-path': clip }, svg);
      var mk = arrowMarker(svg);
      [[A1, 'a₁'], [A2, 'a₂'], [A3, 'a₃']].forEach(function (a) {
        var tx = OX + S * 0.36 * a[0][0], ty = OY - S * 0.36 * a[0][1];
        el('line', { x1: OX, y1: OY, x2: tx, y2: ty, stroke: INK, 'stroke-width': 2.2, 'marker-end': mk }, svg);
        // label on the clockwise side of the arrow; intercept labels go on the other side
        txt(svg, OX + S * 0.26 * a[0][0] + 15 * a[0][1], OY - S * 0.26 * a[0][1] + 15 * a[0][0], 14, 'middle', a[1],
          halo({ 'font-weight': 600, 'font-style': 'italic' }));
      });
      el('circle', { cx: OX, cy: OY, r: 4.5, fill: INK }, svg);
      ui.dots = []; ui.dotl = [];
      for (var i = 0; i < 3; i++) {
        ui.dots.push(el('circle', { r: 6.5, fill: 'var(--nv-paper)', stroke: WARM, 'stroke-width': 2.6 }, svg));
        ui.dotl.push(txt(svg, 0, 0, 14, 'middle', '', halo({ fill: WARM, 'font-weight': 600 })));
      }
      ui.title = txt(svg, 36, 34, 20, 'start', '', halo({ 'font-weight': 600 }));
      ui.sub = txt(svg, W - 36, 34, 14, 'end', '', halo());
      ui.read = txt(svg, 36, HEIGHT - 26, 14, 'start', '');
    }
    var AX = [A1, A2, A3], NAME = ['a₁', 'a₂', 'a₃'];
    function draw(f) {
      var s = clamp(Math.floor(f / STEP), 0, LIST.length - 1), part = (f - s * STEP) / STEP;
      var h = LIST[s][0], k = LIST[s][1], i = -(h + k), idx = [h, k, i], op = smooth(part * 5);
      // trace of the plane nearest the origin: h u + k v = 1; direction along (k, -h) in (u, v)
      var q = h * h + k * k, u0 = h / q, v0 = k / q, L = 8;
      var p1 = P(u0 + L * k, v0 - L * h), p2 = P(u0 - L * k, v0 + L * h);
      setLine(ui.line, p1[0], p1[1], p2[0], p2[1]);
      ui.line.style.opacity = op;
      var parts = [];
      for (var j = 0; j < 3; j++) {
        var on = idx[j] !== 0;
        ui.dots[j].style.display = on ? '' : 'none'; ui.dotl[j].style.display = on ? '' : 'none';
        parts.push(frac(NAME[j], idx[j]));
        if (!on) continue;
        var x = OX + S * AX[j][0] / idx[j], y = OY - S * AX[j][1] / idx[j];
        ui.dots[j].setAttribute('cx', x.toFixed(1)); ui.dots[j].setAttribute('cy', y.toFixed(1));
        ui.dots[j].style.opacity = op; ui.dotl[j].style.opacity = op;
        ui.dotl[j].textContent = frac(NAME[j], idx[j]);
        // a1 is horizontal: label above the circle; a2 and a3: label beside it, away from the origin
        var out = x >= OX ? 1 : -1;
        if (j === 0) { ui.dotl[j].setAttribute('text-anchor', 'middle'); setXY(ui.dotl[j], x + out * 12, y - 19); }
        else { ui.dotl[j].setAttribute('text-anchor', out > 0 ? 'start' : 'end'); setXY(ui.dotl[j], x + out * 13, y + (y < OY ? -9 : 9)); }
      }
      indexText(ui.title, '(', [h, k, i, 0], ')');
      indexText(ui.sub, 'three-index\u00a0 (', [h, k, 0], ')');
      ui.read.textContent = 'intercepts:\u00a0 ' + parts.join(',\u00a0 ') + ',\u00a0 ∞ along c';
    }
    return { frames: END, poster: STEP * 3 - 1, height: HEIGHT, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
