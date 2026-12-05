/*
 * NotesViz redshift and expansion scenes (Earth Science 21-20: redshift and blueshift, Hubble-Lemaître law).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Cosmology: flat ΛCDM with h = 0.674, Ω_m = 0.315 (PDG 2024, from Planck 2018) and
 * Ω_r = 9.21e-5 (photons and massless neutrinos, N_eff = 3.044), the same set as NOTE 21-20-01.
 * HUBBLE1929 is Table 1 of Hubble (1929), Proc. Natl. Acad. Sci. 15, 168: distance in Mpc, velocity in km/s.
 * 51 Peg: K = 59 m/s, P = 4.2293 d (Mayor & Queloz 1995, as listed in the NASA Exoplanet Archive).
 * Balmer wavelengths are vacuum values in nm (NOTE 31-10-03).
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
  var DARK = '#14161c';

  var C = 299792458, CKM = 299792.458;
  var H0 = 67.4, OM = 0.315, OR = 9.21e-5, OL = 1 - OM - OR;
  var GYR_PER_INVH = 977.7922;       // 1 / (1 km/s/Mpc) in Gyr
  var BALMER = [['Hα', 656.46], ['Hβ', 486.27], ['Hγ', 434.17], ['Hδ', 410.29]];
  var HUBBLE1929 = [
    ['SMC', 0.032, 170], ['LMC', 0.034, 290], ['NGC 6822', 0.214, -130], ['M33', 0.263, -70], ['M32', 0.275, -185],
    ['M31', 0.275, -220], ['NGC 5457', 0.45, 200], ['NGC 4736', 0.5, 290], ['NGC 5194', 0.5, 270], ['NGC 4449', 0.63, 200],
    ['NGC 4214', 0.8, 300], ['NGC 3031', 0.9, -30], ['NGC 3627', 0.9, 650], ['NGC 4826', 0.9, 150], ['NGC 5236', 0.9, 500],
    ['NGC 1068', 1.0, 920], ['NGC 5055', 1.1, 450], ['NGC 7331', 1.1, 500], ['NGC 4258', 1.4, 500], ['NGC 4151', 1.7, 960],
    ['NGC 4382', 2.0, 500], ['NGC 4472', 2.0, 850], ['NGC 4486', 2.0, 800], ['NGC 4649', 2.0, 1090]
  ];

  function lerp(a, b, t) { return a + (b - a) * t; }
  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }
  function sgn(v, d) { return (v >= 0 ? '+' : '') + num(v, d); }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function simpson(fn, a, b, n) {
    var h = (b - a) / n, s = fn(a) + fn(b);
    for (var i = 1; i < n; i++) s += fn(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  }

  // approximate colour of a wavelength in nm
  function wlColor(w) {
    if (w < 380 || w > 780) return '#555a66';
    var r = 0, g = 0, b = 0;
    if (w < 440) { r = (440 - w) / 60; b = 1; }
    else if (w < 490) { g = (w - 440) / 50; b = 1; }
    else if (w < 510) { g = 1; b = (510 - w) / 20; }
    else if (w < 580) { r = (w - 510) / 70; g = 1; }
    else if (w < 645) { r = 1; g = (645 - w) / 65; }
    else { r = 1; }
    var s = w < 420 ? 0.55 + 0.45 * (w - 380) / 40 : w > 700 ? 0.55 + 0.45 * (780 - w) / 80 : 1;
    function ch(v) { return Math.round(255 * Math.pow(v * s, 0.8)); }
    return 'rgb(' + ch(r) + ',' + ch(g) + ',' + ch(b) + ')';
  }

  // special-relativistic line-of-sight relations; beta > 0 means recession
  function zOfBeta(b) { return Math.sqrt((1 + b) / (1 - b)) - 1; }
  function betaOfZ(z) { var q = (1 + z) * (1 + z); return (q - 1) / (q + 1); }
  // gravitational redshift of light leaving radius R = x r_s and received far away
  function zGrav(x) { return 1 / Math.sqrt(1 - 1 / x) - 1; }

  // flat ΛCDM
  function E(z) { var q = 1 + z; return Math.sqrt(OR * q * q * q * q + OM * q * q * q + OL); }
  function dcOverDH(z) { return z <= 0 ? 0 : simpson(function (x) { return 1 / E(x); }, 0, z, 2 * Math.max(20, Math.ceil(40 * z))); }
  function ageH0(a) {                 // H0 t(a), from the Big Bang to scale factor a
    return simpson(function (x) { return x <= 0 ? 0 : 1 / Math.sqrt(OR / (x * x) + OM / x + OL * x * x); }, 0, a, 2000);
  }
  function hubbleTimeGyr(h0) { return GYR_PER_INVH / (h0 === undefined ? H0 : h0); }
  function hubbleDistMpc(h0) { return CKM / (h0 === undefined ? H0 : h0); }
  // least-squares slope of v = K r through the origin, and the rms residual of a given slope
  function fitThroughOrigin(rows) {
    var a = 0, b = 0;
    rows.forEach(function (p) { a += p[1] * p[2]; b += p[1] * p[1]; });
    return a / b;
  }
  function rmsFor(rows, k) {
    var s = 0;
    rows.forEach(function (p) { var d = p[2] - k * p[1]; s += d * d; });
    return Math.sqrt(s / rows.length);
  }

  NV.redshift = { C: C, H0: H0, OM: OM, OR: OR, OL: OL, BALMER: BALMER, HUBBLE1929: HUBBLE1929, zOfBeta: zOfBeta, betaOfZ: betaOfZ,
    zGrav: zGrav, E: E, dcOverDH: dcOverDH, ageH0: ageH0, hubbleTimeGyr: hubbleTimeGyr, hubbleDistMpc: hubbleDistMpc,
    fitThroughOrigin: fitThroughOrigin, rmsFor: rmsFor, wlColor: wlColor };

  /* =====================================================================
     21-20-02 Fig. 1: hydrogen lines of a blueshifted and a redshifted source
     ===================================================================== */

  scenes['redshift-spectrum'] = function () {
    var PX = 60, PW = 500, L0 = 380, L1 = 780, HS = 64, Y1 = 60, Y2 = 180;
    var KEY = [[0, 0], [1.5, 0], [4.5, -0.05], [6, -0.05], [8, 0], [12, 0.15], [14, 0.15]];   // seconds, z
    var END = 14 * FPS, ui = {};
    function sx(w) { return PX + PW * (w - L0) / (L1 - L0); }
    function zAt(f) {
      var t = f / FPS;
      for (var i = 1; i < KEY.length; i++) if (t <= KEY[i][0]) return lerp(KEY[i - 1][1], KEY[i][1], smooth((t - KEY[i - 1][0]) / (KEY[i][0] - KEY[i - 1][0])));
      return KEY[KEY.length - 1][1];
    }
    function build(svg) {
      var defs = svg.querySelector('defs') || el('defs', null, svg);
      var id = 'nvspec' + Math.round(Math.random() * 1e9);
      var lg = el('linearGradient', { id: id, x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
      for (var w = L0; w <= L1; w += 10) {
        var st = el('stop', { offset: ((w - L0) / (L1 - L0)).toFixed(3) }, lg);
        st.setAttribute('stop-color', wlColor(Math.min(w, 779)));
      }
      [[Y1, 'at rest'], [Y2, 'observed']].forEach(function (r) {
        el('rect', { x: PX, y: r[0], width: PW, height: HS, fill: 'url(#' + id + ')' }, svg);
        txt(svg, PX, r[0] - 14, 14, 'start', r[1]);
      });
      var g = el('g', { 'clip-path': clipFor(svg, { x: PX, y: 0, w: PW, h: 400 }) }, svg);
      ui.obs = BALMER.map(function (b) {
        var x = sx(b[1]);
        el('line', { x1: x, x2: x, y1: Y1, y2: Y1 + HS, stroke: DARK, 'stroke-width': 3 }, g);
        txt(svg, x, Y1 + HS + 14, 12, 'middle', b[0], { 'fill-opacity': 0.85 });
        el('line', { x1: x, x2: x, y1: Y1 + HS + 26, y2: Y2, stroke: INK, 'stroke-width': 0.8, 'stroke-dasharray': '2 3', 'stroke-opacity': 0.5 }, g);
        return el('line', { y1: Y2, y2: Y2 + HS, stroke: DARK, 'stroke-width': 3 }, g);
      });
      el('line', { x1: PX, x2: PX + PW, y1: Y2 + HS + 12, y2: Y2 + HS + 12, stroke: INK, 'stroke-width': 1.1 }, svg);
      [400, 500, 600, 700].forEach(function (w) {
        el('line', { x1: sx(w), x2: sx(w), y1: Y2 + HS + 12, y2: Y2 + HS + 18, stroke: INK, 'stroke-width': 1.1 }, svg);
        txt(svg, sx(w), Y2 + HS + 30, 12, 'middle', String(w));
      });
      txt(svg, PX + PW / 2, Y2 + HS + 52, 13, 'middle', 'wavelength (nm)', { 'fill-opacity': 0.85 });
      ui.tag = txt(svg, W / 2, 26, 15, 'middle', '');
      ui.read = txt(svg, W / 2, Y2 + HS + 84, 16, 'middle', '');
      ui.read2 = txt(svg, W / 2, Y2 + HS + 110, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var z = zAt(f);
      ui.obs.forEach(function (ln, i) { var x = sx(BALMER[i][1] * (1 + z)).toFixed(1); ln.setAttribute('x1', x); ln.setAttribute('x2', x); });
      ui.tag.textContent = Math.abs(z) < 5e-4 ? 'no shift' : z < 0 ? 'blueshift: every line moves to shorter wavelength' : 'redshift: every line moves to longer wavelength';
      ui.tag.style.setProperty('fill', Math.abs(z) < 5e-4 ? INK : z < 0 ? ACC : WARM);
      ui.read.textContent = 'z = ' + sgn(z, 3) + '   ·   Hα: 656.46 → ' + num(656.46 * (1 + z), 2) + ' nm';
      ui.read2.textContent = 'as a line-of-sight speed: v = ' + sgn(betaOfZ(z) * CKM, 0) + ' km/s';
    }
    return { frames: END, poster: Math.round(11 * FPS), height: 390, build: build, draw: draw };
  };

  /* =====================================================================
     21-20-02 Fig. 2: a star pulled around by a planet, 51 Pegasi
     ===================================================================== */

  scenes['redshift-orbit'] = function () {
    var K = 59, PD = 4.2293, LAM = 656.46;
    var CX = 150, CY = 190, RS = 26, RP = 112;
    var P = { x: 372, y: 60, w: 200, h: 250 };
    var RUN = 12 * FPS, END = RUN, ui = {};
    function build(svg) {
      el('circle', { cx: CX, cy: CY, r: RP, fill: 'none', stroke: INK, 'stroke-width': 0.9, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, svg);
      el('circle', { cx: CX, cy: CY, r: RS, fill: 'none', stroke: INK, 'stroke-width': 0.9, 'stroke-opacity': 0.6 }, svg);
      el('path', { d: 'M' + (CX - 5) + ' ' + CY + 'h10M' + CX + ' ' + (CY - 5) + 'v10', stroke: INK, 'stroke-width': 1.2 }, svg);
      ui.star = el('circle', { r: 12, fill: WARM2, stroke: INK, 'stroke-width': 1 }, svg);
      ui.vel = el('line', { 'stroke-width': 2.2 }, svg);
      ui.planet = el('circle', { r: 5, fill: INK }, svg);
      el('line', { x1: CX, x2: CX, y1: CY + RP + 18, y2: CY + RP + 52, stroke: INK, 'stroke-width': 1.6, 'marker-end': arrowMarker(svg, INK) }, svg);
      txt(svg, CX + 12, CY + RP + 36, 13, 'start', 'to Earth');
      txt(svg, 24, 30, 13, 'start', 'top view, star orbit enlarged', { 'fill-opacity': 0.85 });
      var ax = axes(svg, P, { x0: 0, x1: 2 * PD, y0: -80, y1: 80, xticks: [0, 2, 4, 6, 8], yticks: [{ v: -59, l: '−59' }, 0, { v: 59, l: '+59' }],
        xlabel: 'time (days)', ylabel: 'radial velocity (m/s)' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 0.9, 'stroke-opacity': 0.5 }, svg);
      var pts = [];
      for (var i = 0; i <= 200; i++) { var t = 2 * PD * i / 200; pts.push([ax.sx(t), ax.sy(-K * Math.cos(2 * Math.PI * t / PD))]); }
      el('path', { d: polyD(pts), fill: 'none', stroke: INK, 'stroke-width': 1.6, 'stroke-opacity': 0.75 }, svg);
      ui.dot = el('circle', { r: 5.5 }, svg);
      txt(svg, P.x + P.w - 6, P.y + 14, 12, 'end', 'receding', halo({ fill: WARM }));
      txt(svg, P.x + P.w - 6, P.y + P.h - 14, 12, 'end', 'approaching', halo({ fill: ACC }));
      ui.read = txt(svg, W / 2, 400, 16, 'middle', '');
      ui.read2 = txt(svg, W / 2, 426, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var t = 2 * PD * f / RUN, ph = 2 * Math.PI * t / PD, v = -K * Math.cos(ph);
      var sxp = CX + RS * Math.cos(ph), syp = CY + RS * Math.sin(ph), col = v < 0 ? ACC : WARM;
      ui.star.setAttribute('cx', sxp.toFixed(1)); ui.star.setAttribute('cy', syp.toFixed(1));
      ui.planet.setAttribute('cx', (CX - RP * Math.cos(ph)).toFixed(1)); ui.planet.setAttribute('cy', (CY - RP * Math.sin(ph)).toFixed(1));
      // component of the star's velocity along the line of sight (screen y, toward Earth is down)
      ui.vel.setAttribute('x1', sxp.toFixed(1)); ui.vel.setAttribute('x2', sxp.toFixed(1));
      ui.vel.setAttribute('y1', syp.toFixed(1)); ui.vel.setAttribute('y2', (syp - 38 * v / K).toFixed(1));
      ui.vel.style.setProperty('stroke', col);
      ui.dot.setAttribute('cx', ui.ax.sx(t).toFixed(1)); ui.dot.setAttribute('cy', ui.ax.sy(v).toFixed(1)); ui.dot.style.setProperty('fill', col);
      var z = v / C;
      ui.read.textContent = 't = ' + num(t, 2) + ' d   ·   v_r = ' + sgn(v, 1) + ' m/s   ·   z = ' + sgn(z * 1e7, 2) + ' × 10⁻⁷';
      ui.read2.textContent = 'shift of Hα (656.46 nm): ' + sgn(LAM * z * 1e3, 3) + ' pm';
    }
    return { frames: END, poster: Math.round(RUN * 0.5), height: 450, build: build, draw: draw };
  };

  /* =====================================================================
     21-20-02 Fig. 3: a rotating disc seen edge-on, systemic velocity plus rotation
     ===================================================================== */

  scenes['redshift-rotation'] = function () {
    var CX = 300, CY = 96, RX = 210, RY = 34, V0 = 200, R1 = 0.12, LAM = 656.46;
    var P = { x: 90, y: 200, w: 420, h: 220 };
    var KEY = [[0, 0], [2, 0], [5, -300], [7.5, -300], [12, 600], [14, 600]];
    var END = 14 * FPS, NR = 6, ui = {};
    function vsysAt(f) {
      var t = f / FPS;
      for (var i = 1; i < KEY.length; i++) if (t <= KEY[i][0]) return lerp(KEY[i - 1][1], KEY[i][1], smooth((t - KEY[i - 1][0]) / (KEY[i][0] - KEY[i - 1][0])));
      return KEY[KEY.length - 1][1];
    }
    function vrot(r) { return V0 * (1 - Math.exp(-Math.abs(r) / R1)); }      // r in units of the disc radius
    function build(svg) {
      ui.dots = [];
      for (var k = 1; k <= NR; k++) {
        var r = k / NR, n = 8 + 7 * k;
        for (var j = 0; j < n; j++) ui.dots.push({ r: r, ph: 2 * Math.PI * j / n + k, w: vrot(r) / r, node: el('circle', { r: 2.6 }, svg) });
      }
      el('circle', { cx: CX, cy: CY, r: 5, fill: WARM2, stroke: INK, 'stroke-width': 0.8 }, svg);
      txt(svg, CX - RX, CY + RY + 24, 13, 'start', 'this side approaches', { 'fill-opacity': 0.85 });
      txt(svg, CX + RX, CY + RY + 24, 13, 'end', 'this side recedes', { 'fill-opacity': 0.85 });
      txt(svg, CX, 26, 13, 'middle', 'model disc, flat rotation 200 km/s, seen nearly edge-on', { 'fill-opacity': 0.85 });
      var ax = axes(svg, P, { x0: -1.1, x1: 1.1, y0: -600, y1: 900, xticks: [{ v: -1, l: '−R' }, 0, { v: 1, l: '+R' }],
        yticks: [{ v: -500, l: '−500' }, 0, 500], xlabel: 'position along the disc', ylabel: 'line-of-sight velocity (km/s)' });
      ui.ax = ax;
      var y0 = ax.sy(0);
      el('line', { x1: P.x, x2: P.x + P.w, y1: y0, y2: y0, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.6 }, svg);
      txt(svg, P.x + P.w - 6, y0 - 10, 12, 'end', 'rest wavelength', halo({ 'fill-opacity': 0.8 }));
      var gr = el('g', { 'clip-path': clipFor(svg, { x: P.x, y: P.y, w: P.w, h: y0 - P.y }) }, svg);
      var gb = el('g', { 'clip-path': clipFor(svg, { x: P.x, y: y0, w: P.w, h: P.y + P.h - y0 }) }, svg);
      ui.red = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2.6 }, gr);
      ui.blue = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.6 }, gb);
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, P.y + P.h + 94, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var vs = vsysAt(f), ax = ui.ax, pts = [];
      ui.dots.forEach(function (d) {
        var a = d.ph + d.w * f * 0.0009, x = d.r * Math.cos(a), y = d.r * Math.sin(a);
        d.node.setAttribute('cx', (CX + RX * x).toFixed(1)); d.node.setAttribute('cy', (CY + RY * y).toFixed(1));
        // line-of-sight velocity of this dot: systemic plus the projected rotation (left side approaches)
        d.node.style.setProperty('fill', vs + vrot(d.r) * x / d.r < 0 ? ACC : WARM);
      });
      for (var i = 0; i <= 200; i++) { var x = -1 + 2 * i / 200; pts.push([ax.sx(x), ax.sy(vs + (x < 0 ? -1 : 1) * vrot(x))]); }
      var d = polyD(pts); ui.red.setAttribute('d', d); ui.blue.setAttribute('d', d);
      var va = vs - vrot(1), vb = vs + vrot(1);
      ui.read.textContent = 'systemic velocity ' + sgn(vs, 0) + ' km/s   ·   edges ' + sgn(va, 0) + ' and ' + sgn(vb, 0) + ' km/s';
      ui.read2.textContent = 'Hα at the two edges: ' + num(LAM * (1 + va / CKM), 2) + ' and ' + num(LAM * (1 + vb / CKM), 2) + ' nm (rest 656.46)';
    }
    return { frames: END, poster: Math.round(6 * FPS), height: 545, build: build, draw: draw };
  };

  /* =====================================================================
     21-20-02 Fig. 4: a wave packet crossing expanding space
     ===================================================================== */

  scenes['redshift-stretch'] = function () {
    var XA = 50, L0 = 500, YW = 150, AE = 0.6, LAMP = 22, LAM_NM = 420;
    var RUN = 10 * FPS, END = RUN + 2 * FPS, NT = 10, ui = {};
    function build(svg) {
      ui.ticks = [];
      for (var i = 0; i <= NT; i++) ui.ticks.push(el('line', { y1: YW + 62, y2: YW + (i % 5 ? 70 : 76), stroke: INK, 'stroke-width': 1.1 }, svg));
      ui.base = el('line', { x1: XA, y1: YW + 62, y2: YW + 62, stroke: INK, 'stroke-width': 1.1 }, svg);
      ui.gA = el('circle', { cx: XA, cy: YW, r: 8, fill: INK }, svg);
      ui.gB = el('circle', { cy: YW, r: 8, fill: INK }, svg);
      txt(svg, XA, YW - 48, 13, 'start', 'source');
      ui.lB = txt(svg, 0, YW - 48, 13, 'end', 'observer');
      ui.wave = el('path', { fill: 'none', 'stroke-width': 2.4 }, svg);
      txt(svg, XA, 30, 13, 'start', 'ticks: fixed comoving coordinates · both galaxies stay on their ticks', { 'fill-opacity': 0.85 });
      ui.read = txt(svg, W / 2, YW + 116, 16, 'middle', '');
      ui.read2 = txt(svg, W / 2, YW + 142, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var s = clamp(f / RUN, 0, 1), a = lerp(AE, 1, s), xB = XA + a * L0;
      ui.ticks.forEach(function (t, i) { var x = (XA + a * L0 * i / NT).toFixed(1); t.setAttribute('x1', x); t.setAttribute('x2', x); });
      ui.base.setAttribute('x2', xB.toFixed(1));
      ui.gB.setAttribute('cx', xB.toFixed(1)); ui.lB.setAttribute('x', (xB + 8).toFixed(1));
      var lam = LAMP * a / AE, sig = 1.1 * lam, xp = XA + a * L0 * lerp(0.13, 0.86, s), pts = [];
      for (var i = -120; i <= 120; i++) {
        var dx = 3.2 * sig * i / 120;
        pts.push([xp + dx, YW - 30 * Math.exp(-dx * dx / (2 * sig * sig)) * Math.cos(2 * Math.PI * dx / lam)]);
      }
      ui.wave.setAttribute('d', polyD(pts)); ui.wave.style.setProperty('stroke', wlColor(LAM_NM * a / AE));
      ui.read.textContent = 'scale factor a = ' + num(a, 2) + '   ·   λ = ' + num(LAM_NM * a / AE, 0) + ' nm';
      ui.read2.textContent = 'λ / λ_emitted = a / a_emitted = ' + num(a / AE, 3) + (s >= 1 ? '  = 1 + z' : '');
    }
    return { frames: END, poster: Math.round(RUN * 0.55), height: 320, build: build, draw: draw };
  };

  /* =====================================================================
     21-20-02 Fig. 5: gravitational redshift against compactness R / r_s
     ===================================================================== */

  scenes['redshift-gravity'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 340 };
    var X0 = 1, X1 = 1e10, Y0 = 1e-10, Y1 = 10;
    var RUN = 10 * FPS, END = RUN + 2 * FPS, ui = {};
    // IAU 2015 Resolution B3 nominal values: GM_sun, GM_earth (m^3 s^-2); radii 6.957e8 m and 6.3781e6 m
    var RS_SUN = 2 * 1.3271244e20 / (C * C), RS_EARTH = 2 * 3.986004e14 / (C * C);
    var OBJ = [
      { name: 'Earth', x: 6.3781e6 / RS_EARTH, lx: 12, ly: 12, an: 'start' },
      { name: 'Sun', x: 6.957e8 / RS_SUN, lx: -10, ly: -12, an: 'end' },
      { name: 'Sirius B', x: 1 / (1 - 1 / Math.pow(1 + 80.42 / CKM, 2)), lx: -10, ly: -12, an: 'end' },
      { name: 'neutron star (1.4 M☉, 12 km)', x: 12e3 / (1.4 * RS_SUN), lx: -12, ly: -8, an: 'end' }
    ];
    function xAt(f) { return Math.pow(10, lerp(9.5, Math.log10(1.15), smooth(clamp(f / RUN, 0, 1)))); }
    function build(svg) {
      var sup = { '0': '1', '2': '10²', '4': '10⁴', '6': '10⁶', '8': '10⁸', '10': '10¹⁰', '-10': '10⁻¹⁰', '-8': '10⁻⁸', '-6': '10⁻⁶', '-4': '10⁻⁴', '-2': '10⁻²' };
      var ax = axes(svg, P, { x0: X1, x1: X0, y0: Y0, y1: Y1, xlog: true, ylog: true,
        xticks: [10, 8, 6, 4, 2, 0].map(function (e) { return { v: Math.pow(10, e), l: sup[String(e)] }; }),
        yticks: [-10, -8, -6, -4, -2, 0].map(function (e) { return { v: Math.pow(10, e), l: sup[String(e)] }; }),
        xlabel: 'radius / Schwarzschild radius, R / r_s', ylabel: 'gravitational redshift z' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg), pts = [], lin = [];
      for (var i = 0; i <= 400; i++) {
        var x = Math.pow(10, 10 - (10 - Math.log10(1.0005)) * i / 400);
        pts.push([ax.sx(x), ax.sy(zGrav(x))]); lin.push([ax.sx(x), ax.sy(0.5 / x)]);
      }
      el('path', { d: polyD(lin), fill: 'none', stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.6 }, g);
      el('path', { d: polyD(pts), fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, g);
      OBJ.forEach(function (o) {
        var px = ax.sx(o.x), py = ax.sy(zGrav(o.x));
        el('circle', { cx: px, cy: py, r: 4.5, fill: PAPER, stroke: INK, 'stroke-width': 1.6 }, svg);
        txt(svg, px + o.lx, py + o.ly, 13, o.an, o.name, halo());
      });
      txt(svg, P.x + 12, P.y + 18, 13, 'start', 'dashed: weak-field value r_s / 2R', halo({ 'fill-opacity': 0.85 }));
      ui.dot = el('circle', { r: 5.5, fill: WARM }, g);
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 15, 'middle', '');
    }
    function draw(f) {
      var x = xAt(f), z = zGrav(x), ax = ui.ax;
      ui.dot.setAttribute('cx', ax.sx(x).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(z).toFixed(1));
      var cz = z * CKM;
      ui.read.textContent = 'R / r_s = ' + (x >= 1e4 ? x.toExponential(2).replace('e+', ' × 10^') : num(x, x < 10 ? 2 : 0)) +
        '   ·   z = ' + (z < 1e-3 ? z.toExponential(2).replace('e-', ' × 10^−') : num(z, 3)) +
        (z > 0.1 ? '' : '   ·   cz = ' + (cz < 1 ? num(cz * 1e3, cz < 0.01 ? 3 : 1) + ' m/s' : num(cz, cz < 100 ? 2 : 0) + ' km/s'));
    }
    return { frames: END, poster: Math.round(RUN * 0.5), height: 480, build: build, draw: draw, objects: OBJ };
  };

  /* =====================================================================
     21-20-03 Fig. 1: Hubble's 1929 table and a straight line through the origin
     ===================================================================== */

  scenes['hubble-1929'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 340 };
    var KFIT = fitThroughOrigin(HUBBLE1929);
    var F1 = 3 * FPS, F2 = 6 * FPS, F3 = 9 * FPS, F4 = 11 * FPS, END = 14 * FPS, ui = {};
    function kAt(f) {
      if (f <= F1) return lerp(150, 800, smooth(f / F1));
      if (f <= F2) return lerp(800, KFIT, smooth((f - F1) / (F2 - F1)));
      return KFIT;
    }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 2.2, y0: -400, y1: 1300, xticks: [0, 0.5, 1, 1.5, 2], yticks: [0, 500, 1000],
        xlabel: 'distance in Hubble’s table (Mpc)', ylabel: 'radial velocity (km/s)' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(0), y2: ax.sy(0), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, g);
      ui.modern = el('line', { x1: ax.sx(0), y1: ax.sy(0), x2: ax.sx(2.2), y2: ax.sy(70 * 2.2), stroke: WARM2, 'stroke-width': 2 }, g);
      ui.modernT = txt(svg, P.x + P.w - 8, ax.sy(70 * 2.2) - 14, 13, 'end', '70 km/s/Mpc with these distances', halo());
      ui.line = el('line', { x1: ax.sx(0), y1: ax.sy(0), x2: ax.sx(2.2), stroke: INK, 'stroke-width': 2 }, g);
      HUBBLE1929.forEach(function (p) {
        el('circle', { cx: ax.sx(p[1]).toFixed(1), cy: ax.sy(p[2]).toFixed(1), r: 4, fill: p[2] < 0 ? ACC : WARM, stroke: PAPER, 'stroke-width': 1 }, g);
      });
      txt(svg, ax.sx(0.275) + 8, ax.sy(-220) + 14, 12, 'start', 'M31', halo({ fill: ACC }));
      txt(svg, ax.sx(2.0) - 10, ax.sy(1090) - 2, 12, 'end', 'Virgo cluster (4)', halo());
      txt(svg, P.x + 12, P.y + 18, 13, 'start', 'red: receding (19) · blue: approaching (5)', halo({ 'fill-opacity': 0.9 }));
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 16, 'middle', '');
      ui.read2 = txt(svg, W / 2, P.y + P.h + 94, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var k = kAt(f), ax = ui.ax;
      ui.line.setAttribute('y2', ax.sy(k * 2.2).toFixed(1));
      var on = f >= F3; show(ui.modern, on); show(ui.modernT, on);
      ui.read.textContent = 'v = K r,   K = ' + num(k, 0) + ' km/s/Mpc' + (f > F2 ? '  (least squares through the origin)' : '');
      ui.read2.textContent = 'rms distance of the 24 points from the line: ' + num(rmsFor(HUBBLE1929, k), 0) + ' km/s';
    }
    return { frames: END, poster: END - 1, height: 490, build: build, draw: draw, kfit: KFIT };
  };

  /* =====================================================================
     21-20-03 Fig. 2: uniform expansion looks the same from every galaxy
     ===================================================================== */

  scenes['hubble-expansion'] = function () {
    var B = { x: 60, y: 40, w: 480, h: 360 };
    var CX = B.x + B.w / 2, CY = B.y + B.h / 2, S = 100, A0 = 0.75, A1 = 1.25;
    var HALF = 7 * FPS, END = 2 * HALF, ui = {};
    var seed = 20261205;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    var gal = [];
    for (var i = 0; i < 7; i++) for (var j = 0; j < 7; j++) {
      gal.push([(i - 3) * 0.62 + (rnd() - 0.5) * 0.44, (j - 3) * 0.62 + (rnd() - 0.5) * 0.44]);
    }
    var HA = 24, HB = 31;               // home galaxies of the two halves (grid centre and a neighbour)
    function build(svg) {
      el('rect', { x: B.x, y: B.y, width: B.w, height: B.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      var g = el('g', { 'clip-path': clipFor(svg, B) }, svg), mk = arrowMarker(svg, INK);
      ui.arr = gal.map(function () { return el('line', { stroke: INK, 'stroke-width': 1.3, 'stroke-opacity': 0.75, 'marker-end': mk }, g); });
      ui.dot = gal.map(function () { return el('circle', { r: 5 }, g); });
      ui.tagA = txt(g, 0, 0, 14, 'middle', 'A', halo()); ui.tagB = txt(g, 0, 0, 14, 'middle', 'B', halo());
      ui.read = txt(svg, W / 2, B.y + B.h + 30, 16, 'middle', '');
      ui.read2 = txt(svg, W / 2, B.y + B.h + 58, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var second = f >= HALF, home = second ? HB : HA, s = (second ? f - HALF : f) / HALF, a = lerp(A0, A1, s);
      var qh = gal[home];
      gal.forEach(function (q, i) {
        var dx = (q[0] - qh[0]) * S * a, dy = (q[1] - qh[1]) * S * a, x = CX + dx, y = CY + dy;
        ui.dot[i].setAttribute('cx', x.toFixed(1)); ui.dot[i].setAttribute('cy', y.toFixed(1));
        ui.dot[i].style.setProperty('fill', i === HA ? WARM : i === HB ? ACC : INK);
        ui.dot[i].setAttribute('r', i === home ? 7 : 5);
        var k = 0.26, d = Math.sqrt(dx * dx + dy * dy);
        show(ui.arr[i], i !== home && d > 1);
        if (i === home || d <= 1) return;
        // start the arrow outside the dot; its length is proportional to the distance from the home galaxy
        ui.arr[i].setAttribute('x1', (x + 7 * dx / d).toFixed(1)); ui.arr[i].setAttribute('y1', (y + 7 * dy / d).toFixed(1));
        ui.arr[i].setAttribute('x2', (x + 7 * dx / d + k * dx).toFixed(1)); ui.arr[i].setAttribute('y2', (y + 7 * dy / d + k * dy).toFixed(1));
      });
      [[ui.tagA, HA], [ui.tagB, HB]].forEach(function (p) {
        var q = gal[p[1]];
        p[0].setAttribute('x', (CX + (q[0] - qh[0]) * S * a).toFixed(1)); p[0].setAttribute('y', (CY + (q[1] - qh[1]) * S * a - 18).toFixed(1));
      });
      ui.read.textContent = 'seen from galaxy ' + (second ? 'B' : 'A') + '   ·   scale factor a = ' + num(a, 2);
      ui.read2.textContent = 'arrow length ∝ distance from the home galaxy: v = H d in every direction';
    }
    return { frames: END, poster: Math.round(HALF * 0.6), height: 480, build: build, draw: draw };
  };

  /* =====================================================================
     21-20-03 Fig. 3: three ways to turn a redshift into a velocity
     ===================================================================== */

  scenes['hubble-vz'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 340 };
    var ZMAX = 6, RUN = 10 * FPS, END = RUN + 2 * FPS, ui = {}, tab = [];
    for (var i = 0; i <= 300; i++) { var z = ZMAX * i / 300; tab.push([z, dcOverDH(z)]); }
    function zAt(f) { return ZMAX * Math.pow(clamp(f / RUN, 0, 1), 1.6); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: ZMAX, y0: 0, y1: 3, xticks: [0, 1, 2, 3, 4, 5, 6], yticks: [0, 1, 2, 3],
        xlabel: 'redshift z', ylabel: 'velocity / c' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(1), y2: ax.sy(1), stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.6 }, g);
      txt(svg, P.x + P.w - 8, ax.sy(1) - 11, 12, 'end', 'speed of light', halo({ 'fill-opacity': 0.8 }));
      el('path', { d: polyD(tab.map(function (p) { return [ax.sx(p[0]), ax.sy(p[0])]; })), fill: 'none', stroke: INK, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, g);
      el('path', { d: polyD(tab.map(function (p) { return [ax.sx(p[0]), ax.sy(betaOfZ(p[0]))]; })), fill: 'none', stroke: ACC, 'stroke-width': 2.2 }, g);
      el('path', { d: polyD(tab.map(function (p) { return [ax.sx(p[0]), ax.sy(p[1])]; })), fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, g);
      txt(svg, ax.sx(2.2), ax.sy(2.75), 13, 'start', 'v = cz', halo());
      txt(svg, ax.sx(4.2), ax.sy(1.62), 13, 'start', 'expansion: v = H₀ D', halo({ fill: WARM }));
      txt(svg, ax.sx(4.2), ax.sy(0.74), 13, 'start', 'special relativity', halo({ fill: ACC }));
      ui.vl = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.5 }, g);
      ui.d = [el('circle', { r: 5, fill: ACC }, g), el('circle', { r: 5, fill: WARM }, g)];
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, P.y + P.h + 94, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var z = zAt(f), ax = ui.ax, x = ax.sx(z).toFixed(1), vr = dcOverDH(z), vs = betaOfZ(z);
      ui.vl.setAttribute('x1', x); ui.vl.setAttribute('x2', x);
      ui.d[0].setAttribute('cx', x); ui.d[0].setAttribute('cy', ax.sy(vs).toFixed(1));
      ui.d[1].setAttribute('cx', x); ui.d[1].setAttribute('cy', ax.sy(vr).toFixed(1));
      ui.read.textContent = 'z = ' + num(z, 2) + '   ·   cz = ' + num(z, 2) + ' c   ·   special relativity ' + num(vs, 3) + ' c   ·   H₀D = ' + num(vr, 3) + ' c';
      ui.read2.textContent = 'proper distance today D = ' + num(vr * hubbleDistMpc() / 1000, 2) + ' Gpc';
    }
    return { frames: END, poster: Math.round(RUN * 0.55), height: 490, build: build, draw: draw };
  };

  /* =====================================================================
     21-20-03 Fig. 4: scale factor against time, Hubble time and age
     ===================================================================== */

  scenes['hubble-age'] = function () {
    var P = { x: 84, y: 40, w: 456, h: 330 };
    var TH = hubbleTimeGyr(), T0 = ageH0(1) * TH;
    var XA = -16, XB = 8, RUN = 10 * FPS, HOLD = 3 * FPS, END = RUN + HOLD, ui = {}, tab = [];
    for (var i = 1; i <= 240; i++) { var a = 1.7 * i / 240; tab.push([ageH0(a) * TH - T0, a]); }
    function aOfT(t) {                 // interpolate the table, t in Gyr relative to today
      if (t <= tab[0][0]) return tab[0][1] * Math.max(0, (t + T0) / (tab[0][0] + T0));
      for (var k = 1; k < tab.length; k++) if (t <= tab[k][0]) return lerp(tab[k - 1][1], tab[k][1], (t - tab[k - 1][0]) / (tab[k][0] - tab[k - 1][0]));
      return tab[tab.length - 1][1];
    }
    function build(svg) {
      var ax = axes(svg, P, { x0: XA, x1: XB, y0: 0, y1: 1.6, xticks: [{ v: -15, l: '−15' }, { v: -10, l: '−10' }, { v: -5, l: '−5' }, 0, 5],
        yticks: [0, 0.5, 1, 1.5], xlabel: 'time relative to today (Gyr)', ylabel: 'scale factor a' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: ax.sx(0), x2: ax.sx(0), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, g);
      // same H0 today: empty universe (straight line) and matter only (Einstein-de Sitter)
      el('line', { x1: ax.sx(-TH), y1: ax.sy(0), x2: ax.sx(XB), y2: ax.sy(1 + XB / TH), stroke: INK, 'stroke-width': 1.3, 'stroke-dasharray': '6 4' }, g);
      var eds = [];
      for (var i = 0; i <= 200; i++) { var t = lerp(-2 * TH / 3, XB, i / 200); eds.push([ax.sx(t), ax.sy(Math.pow(Math.max(0, 1 + 1.5 * t / TH), 2 / 3))]); }
      el('path', { d: polyD(eds), fill: 'none', stroke: ACC, 'stroke-width': 1.8 }, g);
      el('path', { d: polyD([[ax.sx(-T0), ax.sy(0)]].concat(tab.map(function (p) { return [ax.sx(p[0]), ax.sy(p[1])]; }))), fill: 'none', stroke: WARM, 'stroke-width': 2.6 }, g);
      el('circle', { cx: ax.sx(0), cy: ax.sy(1), r: 4.5, fill: PAPER, stroke: INK, 'stroke-width': 1.6 }, g);
      txt(svg, ax.sx(0) + 10, ax.sy(1) + 16, 12, 'start', 'today', halo());
      txt(svg, P.x + 12, P.y + 18, 13, 'start', 'same H₀ = 67.4 km/s/Mpc today; a = 0 at', halo({ 'fill-opacity': 0.9 }));
      txt(svg, P.x + 12, P.y + 40, 13, 'start', 'ΛCDM: −' + num(T0, 2) + ' Gyr', halo({ fill: WARM }));
      txt(svg, P.x + 12, P.y + 60, 13, 'start', 'constant speed (dashed): −1/H₀ = −' + num(TH, 2) + ' Gyr', halo());
      txt(svg, P.x + 12, P.y + 80, 13, 'start', 'matter only: −2/(3H₀) = −' + num(2 * TH / 3, 2) + ' Gyr', halo({ fill: ACC }));
      ui.dot = el('circle', { r: 5.5, fill: WARM }, g);
      ui.read = txt(svg, W / 2, P.y + P.h + 68, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, P.y + P.h + 94, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var s = clamp(f / RUN, 0, 1), t = lerp(-T0 + 0.05, 0, s), a = aOfT(t), ax = ui.ax, z = Math.max(0, 1 / a - 1), h = H0 * E(z);
      ui.dot.setAttribute('cx', ax.sx(t).toFixed(1)); ui.dot.setAttribute('cy', ax.sy(a).toFixed(1));
      ui.read.textContent = 'age ' + num(t + T0, 2) + ' Gyr   ·   a = ' + num(a, 3) + '   ·   z = ' + (z >= 100 ? num(z, 0) : num(z, 2));
      ui.read2.textContent = 'H(t) = ' + (h >= 1000 ? num(h, 0) : num(h, 1)) + ' km/s/Mpc   ·   1/H(t) = ' + num(GYR_PER_INVH / h, 2) + ' Gyr';
    }
    return { frames: END, poster: END - 1, height: 490, build: build, draw: draw, T0: T0, TH: TH };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
