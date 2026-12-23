/*
 * NotesViz charge-transfer scenes (Chemistry 36-20-02).
 * Load after notesviz.js and notesviz-cft.js (uses NotesViz.util and NotesViz.ligand).
 *
 * Two-state model of a symmetric mixed-valence pair, coordinate x from 0 (electron on the left) to 1:
 *   Ea = lambda x^2,  Eb = lambda (x - 1)^2,  coupling H
 *   E+- = (Ea + Eb)/2 +- sqrt((Ea - Eb)^2 + 4 H^2)/2
 * For 2H < lambda the lower surface has two minima at x = (1 -+ sqrt(1 - 4H^2/lambda^2))/2,
 * the vertical gap there is lambda and the barrier is (lambda - 2H)^2/(4 lambda).
 * For 2H >= lambda there is one minimum at x = 1/2 and the gap is 2H.
 *
 * Tetraoxo anions: RKS and TD-DFT B3LYP/def2-TZVP, PySCF
 * (files/blog/charge-transfer-transitions/oxo_lmct.py).
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util || !NV.ligand) return;
  var U = NV.util, scenes = NV.scenes, LG = NV.ligand;
  var el = U.el, txt = LG.txt, st = LG.st, halo = U.halo, clamp = U.clamp, seg = U.seg, smooth = U.smooth;
  var axes = U.axes, FPS = U.FPS, W = U.W, num = LG.num, show = LG.show, lerp = LG.lerp, orbRow = LG.orbRow;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', AMB = 'var(--nv-warm2)', PAPER = 'var(--nv-paper)';
  var EV_CM = 8065.543937;

  /* ---------- models and data ---------- */

  function twoState(x, lam, h) {
    var a = lam * x * x, b = lam * (x - 1) * (x - 1), r = Math.sqrt((a - b) * (a - b) + 4 * h * h);
    return { a: a, b: b, lo: (a + b - r) / 2, hi: (a + b + r) / 2, gap: r };
  }
  function minimum(lam, h) { return 2 * h >= lam ? 0.5 : (1 - Math.sqrt(1 - 4 * h * h / (lam * lam))) / 2; }
  function barrier(lam, h) { return 2 * h >= lam ? 0 : (lam - 2 * h) * (lam - 2 * h) / (4 * lam); }
  // width at half height of a class II band, cm^-1, for kT in cm^-1
  function hushWidth(numax, kT) { return Math.sqrt(16 * Math.LN2 * kT * numax); }

  // first dipole-allowed singlet excitation (1T2) and frontier orbitals, B3LYP/def2-TZVP
  var OXO = [
    { label: 'VO₄³⁻', metal: 'V(V)', colour: 'colourless', calc: 38272, obs: 36900, dShare: 0.857 },
    { label: 'CrO₄²⁻', metal: 'Cr(VI)', colour: 'yellow', calc: 30508, obs: 26800, dShare: 0.691 },
    { label: 'MnO₄⁻', metal: 'Mn(VII)', colour: 'purple', calc: 22647, obs: 19050, dShare: 0.532 }
  ];
  // permanganate valence orbital sets: energy in eV, Mulliken share of Mn 3d
  var MNO4 = [
    { lab: 't₂', n: 3, e: -6.937, d: 0.443, occ: true },
    { lab: 'e', n: 2, e: -6.691, d: 0.512, occ: true },
    { lab: 'a₁', n: 1, e: -5.009, d: 0.0, occ: true },
    { lab: 't₂', n: 3, e: -4.328, d: 0.021, occ: true },
    { lab: 't₁', n: 3, e: -2.898, d: 0.0, occ: true, homo: true },
    { lab: 'e*', n: 2, e: 1.006, d: 0.532, occ: false, lumo: true },
    { lab: 't₂*', n: 3, e: 2.789, d: 0.478, occ: false }
  ];
  NV.ct = { twoState: twoState, minimum: minimum, barrier: barrier, hushWidth: hushWidth, OXO: OXO, MNO4: MNO4 };

  function arrow(svg, colour, w) { return el('line', { stroke: colour, 'stroke-width': w || 2, 'marker-end': U.arrowMarker(svg, colour) }, svg); }
  function setLine(l, x1, y1, x2, y2) { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); }

  /* =====================================================================
     36-20-02 Fig. 1: where the electron starts and where it ends
     ===================================================================== */

  scenes['ct-types'] = function () {
    var STEP = Math.round(3.6 * FPS), END = 4 * STEP + 2 * FPS;
    var XM = 200, XL = 430, YT = 290, YE = 190, YF = 370, YP = 90, ui = {};
    function build(svg) {
      txt(svg, XM, 36, 13, 'middle', 'mostly metal d', { 'fill-opacity': 0.8 });
      txt(svg, XL, 36, 13, 'middle', 'mostly ligand', { 'fill-opacity': 0.8 });
      ui.eg = orbRow(svg, XM, YE, 2, { colour: ACC }); txt(svg, XM - 50, YE, 13, 'end', 'e_g*', { fill: ACC });
      ui.t = orbRow(svg, XM, YT, 3, { colour: AMB }); txt(svg, XM - 62, YT, 13, 'end', 't₂g', { fill: AMB });
      ui.t.occ([2, 2, 1]);
      ui.lf = orbRow(svg, XL, YF, 3, { colour: WARM }); ui.lf.occ([2, 2, 2]);
      txt(svg, XL + 62, YF, 12, 'start', 'filled σ, π', { fill: WARM });
      ui.lp = orbRow(svg, XL, YP, 3, { colour: WARM });
      txt(svg, XL + 62, YP, 12, 'start', 'empty π*', { fill: WARM });
      ui.dd = el('g', null, svg); ui.lm = el('g', null, svg); ui.ml = el('g', null, svg);
      setLine(arrow(ui.dd, INK, 1.6), XM - 20, YT - 12, XM - 20, YE + 14);
      txt(ui.dd, XM - 28, (YT + YE) / 2, 13, 'end', 'd-d', halo());
      setLine(arrow(ui.lm, WARM, 2.4), XL - 60, YF - 8, XM + 56, YT + 14);
      txt(ui.lm, (XL + XM) / 2 - 22, (YF + YT) / 2 + 26, 14, 'end', 'LMCT', halo({ fill: WARM }));
      setLine(arrow(ui.ml, ACC, 2.4), XM + 56, YT - 12, XL - 60, YP + 10);
      txt(ui.ml, (XL + XM) / 2 - 12, (YP + YT) / 2 - 16, 14, 'end', 'MLCT', halo({ fill: ACC }));
      ui.read = txt(svg, W / 2, 424, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 450, 14, 'middle', '', { 'fill-opacity': 0.9 });
      ui.read3 = txt(svg, W / 2, 474, 13, 'middle', '', { 'fill-opacity': 0.8 });
    }
    function draw(f) {
      var k = clamp(Math.floor(f / STEP), 0, 3);
      show(ui.dd, k === 0 || k === 3); show(ui.lm, k === 1 || k === 3); show(ui.ml, k === 2 || k === 3);
      st(ui.read, ['d-d: the electron stays on the metal', 'LMCT: from a filled ligand orbital to a metal d orbital', 'MLCT: from a metal d orbital to an empty ligand π* orbital', 'the charge-transfer bands are 10² to 10³ times stronger than d-d bands'][k]);
      st(ui.read2, ['g → g, Laporte-forbidden  ·  ε up to about 200', 'Mⁿ⁺–L  →  M⁽ⁿ⁻¹⁾⁺–L•⁺  ·  the metal is reduced', 'Mⁿ⁺–L  →  M⁽ⁿ⁺¹⁾⁺–L•⁻  ·  the metal is oxidised', 'g ↔ u, Laporte-allowed and spin-allowed'][k]);
      st(ui.read3, ['[Ti(H₂O)₆]³⁺ 493 nm', 'needs an oxidising metal and a reducing ligand: MnO₄⁻, [IrBr₆]²⁻', 'needs a reducing metal and a ligand with low π*: [Ru(bpy)₃]²⁺ 452 nm', ''][k]);
    }
    return { frames: END, poster: END - 1, height: 496, build: build, draw: draw };
  };

  /* =====================================================================
     36-20-02 Fig. 3: O -> M band of VO4(3-), CrO4(2-), MnO4(-)
     ===================================================================== */

  scenes['ct-oxo'] = function () {
    var STEP = Math.round(3 * FPS), END = OXO.length * STEP + 3 * FPS;
    var P = { x: 60, y: 96, w: 490, h: 230 }, N0 = 12000, N1 = 46000, SY = 50, SH = 26, ui = { rows: [] };
    function build(svg) {
      var ax = axes(svg, P, { x0: N0, x1: N1, y0: 0, y1: 1, xticks: [15000, 20000, 25000, 30000, 35000, 40000, 45000].map(function (v) { return { v: v, l: String(v / 1000) }; }), yticks: [],
        xlabel: 'wavenumber of the O → M band, t₁ → e* (10³ cm⁻¹)' });
      ui.ax = ax;
      var n = 100, v0 = 13000, v1 = 26000;
      for (var i = 0; i < n; i++) {
        var nu = v0 + (v1 - v0) * (i + 0.5) / n;
        el('rect', { x: ax.sx(v0 + (v1 - v0) * i / n).toFixed(1), y: SY, width: ((ax.sx(v1) - ax.sx(v0)) / n + 0.6).toFixed(1), height: SH, fill: LG.wlColor(1e7 / nu) }, svg);
      }
      el('rect', { x: ax.sx(v0), y: SY, width: ax.sx(v1) - ax.sx(v0), height: SH, fill: 'none', stroke: INK, 'stroke-width': 1 }, svg);
      txt(svg, ax.sx(v1) + 10, SY + SH / 2, 12, 'start', 'ultraviolet', { 'fill-opacity': 0.75 });
      txt(svg, (ax.sx(v0) + ax.sx(v1)) / 2, SY - 14, 12, 'middle', 'visible', { 'fill-opacity': 0.75 });
      el('line', { x1: ax.sx(v1), x2: ax.sx(v1), y1: SY, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, svg);
      OXO.forEach(function (o, i) {
        var g = el('g', null, svg), y = P.y + 40 + i * 72;
        txt(g, P.x + 10, y - 22, 14, 'start', o.label + '   ' + o.metal, halo());
        el('line', { x1: ax.sx(o.calc), x2: ax.sx(o.calc), y1: y - 12, y2: y + 12, stroke: ACC, 'stroke-width': 5 }, g);
        txt(g, ax.sx(o.calc) + (o.calc > 36000 ? -8 : 8), y + (o.calc > 36000 ? -18 : 22), 12, o.calc > 36000 ? 'end' : 'start', 'computed ' + Math.round(o.calc / 100) * 100, halo({ fill: ACC }));
        el('circle', { cx: ax.sx(o.obs), cy: y, r: 6, fill: PAPER, stroke: WARM, 'stroke-width': 2.2 }, g);
        txt(g, o.obs < 22000 ? P.x + 6 : ax.sx(o.obs) - 10, y + 22, 12, o.obs < 22000 ? 'start' : 'end', 'measured ' + o.obs, halo({ fill: WARM }));
        el('line', { x1: P.x, x2: P.x + P.w, y1: y, y2: y, stroke: INK, 'stroke-width': 1, 'stroke-opacity': 0.15 }, g);
        ui.rows.push(g);
      });
      ui.read = txt(svg, W / 2, 396, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 422, 14, 'middle', '', { 'fill-opacity': 0.9 });
    }
    function draw(f) {
      var n = clamp(Math.floor(f / STEP) + 1, 1, OXO.length), done = f >= OXO.length * STEP, o = OXO[n - 1];
      ui.rows.forEach(function (g, i) { show(g, i < n); });
      st(ui.read, done ? 'the higher the oxidation state, the lower the O → M band' : o.label + ': ' + o.metal + ', ' + o.colour);
      st(ui.read2, done ? 'only the permanganate band lies well inside the visible range' : 'O 2p (t₁) → metal 3d (e):  TD-DFT ' + num(o.calc / EV_CM, 2) + ' eV');
    }
    return { frames: END, poster: END - 1, height: 444, build: build, draw: draw };
  };

  /* =====================================================================
     36-20-02 Fig. 2: computed orbitals of permanganate
     ===================================================================== */

  scenes['ct-mno4'] = function () {
    var STEP = Math.round(1.4 * FPS), NS = MNO4.length, T1 = NS * STEP, END = T1 + 6 * FPS;
    var X = 70, ui = { rows: [] };
    function build(svg) {
      txt(svg, W / 2, 30, 14, 'middle', 'MnO₄⁻, B3LYP/def2-TZVP', { 'fill-opacity': 0.85 });
      txt(svg, X + 60, 56, 11, 'middle', 'eV from the highest filled level', { 'fill-opacity': 0.75 });
      txt(svg, X + 300, 56, 11, 'middle', 'Mn 3d  |  O', { 'fill-opacity': 0.75 });
      var ref = MNO4.filter(function (s) { return s.homo; })[0].e;
      MNO4.forEach(function (s, i) {
        var g = el('g', null, svg), y = 392 - i * 46 - (s.occ ? 0 : 16), col = s.occ ? WARM : ACC;
        var row = orbRow(g, X + 110, y, s.n, { w: 20, gap: 6, colour: col });
        row.occ(s.occ ? [2, 2, 2].slice(0, s.n) : [0, 0, 0].slice(0, s.n));
        txt(g, X + 60, y, 13, 'end', s.lab, { fill: col });
        txt(g, X + 20, y, 11, 'end', LG.sgn(s.e - ref, 2), { 'fill-opacity': 0.8 });
        var bx = X + 200, bw = 200;
        el('rect', { x: bx, y: y - 7, width: (bw * s.d).toFixed(1), height: 14, fill: ACC }, g);
        el('rect', { x: (bx + bw * s.d).toFixed(1), y: y - 7, width: (bw * (1 - s.d)).toFixed(1), height: 14, fill: WARM, 'fill-opacity': 0.5 }, g);
        el('rect', { x: bx, y: y - 7, width: bw, height: 14, fill: 'none', stroke: INK, 'stroke-width': 0.8 }, g);
        txt(g, bx + bw + 8, y, 12, 'start', Math.round(100 * s.d) + ' % Mn 3d');
        ui.rows.push({ g: g, s: s, y: y });
      });
      ui.arr = el('g', null, svg);
      var yh = ui.rows.filter(function (r) { return r.s.homo; })[0].y, yl = ui.rows.filter(function (r) { return r.s.lumo; })[0].y;
      setLine(arrow(ui.arr, INK, 2), X + 150, yh - 12, X + 150, yl + 12);
      txt(ui.arr, X + 158, (yh + yl) / 2, 13, 'start', 't₁ → e*', halo());
      ui.read = txt(svg, W / 2, 448, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 474, 14, 'middle', '', { 'fill-opacity': 0.9 });
    }
    function draw(f) {
      var n = clamp(Math.floor(f / STEP) + 1, 1, NS), done = f >= T1;
      ui.rows.forEach(function (r, i) { show(r.g, i < n); });
      show(ui.arr, done);
      var s = MNO4[n - 1];
      st(ui.read, done ? 'first allowed band: t₁ → e* (88 %), computed 22 650 cm⁻¹'
        : s.lab + ':  ' + (s.occ ? 'filled' : 'empty') + ', ' + Math.round(100 * s.d) + ' % Mn 3d');
      st(ui.read2, done ? 'measured maximum 19 050 cm⁻¹  ·  O 2p → orbital half on Mn' : '');
    }
    return { frames: END, poster: END - 1, height: 496, build: build, draw: draw };
  };

  /* =====================================================================
     36-20-02 Fig. 4: MLCT of [Ru(bpy)3]2+ against its redox potentials
     ===================================================================== */

  var RU = { eox: 1.29, ered: -1.33, abs: 452, em: 620 };
  NV.ct.RU = RU;

  scenes['ct-mlct'] = function () {
    var T1 = 3 * FPS, T2 = 6 * FPS, T3 = 9 * FPS, END = 13 * FPS;
    var XA = 150, XB = 420, Y0 = 330, SC = 80, ui = {};
    function yOf(e) { return Y0 - e * SC; }
    function build(svg) {
      txt(svg, XA, 34, 13, 'middle', 'electrochemistry (V vs SCE)', { 'fill-opacity': 0.8 });
      txt(svg, XB, 34, 13, 'middle', 'light (eV above the ground state)', { 'fill-opacity': 0.8 });
      // left: orbital picture placed by potentials, metal level at 0
      var yM = Y0, yL = yOf(RU.eox - RU.ered);
      ui.m = orbRow(svg, XA, yM, 3, { colour: AMB }); ui.m.occ([2, 2, 2]);
      txt(svg, XA - 62, yM, 13, 'end', 'Ru t₂g', { fill: AMB });
      txt(svg, XA + 62, yM, 12, 'start', 'oxidised at +1.29 V', { 'fill-opacity': 0.85 });
      ui.l = orbRow(svg, XA, yL, 1, { colour: WARM });
      txt(svg, XA - 30, yL, 13, 'end', 'bpy π*', { fill: WARM });
      txt(svg, XA + 30, yL, 12, 'start', 'reduced at −1.33 V', { 'fill-opacity': 0.85 });
      ui.gap = el('g', null, svg);
      el('line', { x1: XA - 8, x2: XA - 8, y1: yM - 14, y2: yL + 6, stroke: INK, 'stroke-width': 1.4 }, ui.gap);
      txt(ui.gap, XA - 16, (yM + yL) / 2, 14, 'end', '2.62 V', halo());
      // right: state energies
      var eA = 1239.84 / RU.abs, eE = 1239.84 / RU.em;
      el('line', { x1: XB - 70, x2: XB + 70, y1: Y0, y2: Y0, stroke: INK, 'stroke-width': 2.2 }, svg);
      txt(svg, XB + 76, Y0, 12, 'start', 'ground', { 'fill-opacity': 0.85 });
      ui.s1 = el('g', null, svg);
      el('line', { x1: XB - 70, x2: XB, y1: yOf(eA), y2: yOf(eA), stroke: ACC, 'stroke-width': 2.2 }, ui.s1);
      setLine(arrow(ui.s1, ACC, 2), XB - 40, Y0 - 3, XB - 40, yOf(eA) + 5);
      txt(ui.s1, XB - 76, yOf(eA), 12, 'end', '¹MLCT', { fill: ACC });
      txt(ui.s1, XB - 48, (Y0 + yOf(eA)) / 2, 12, 'end', '452 nm', halo({ fill: ACC }));
      txt(ui.s1, XB - 48, (Y0 + yOf(eA)) / 2 + 16, 12, 'end', num(eA, 2) + ' eV', halo({ fill: ACC }));
      ui.s3 = el('g', null, svg);
      el('line', { x1: XB, x2: XB + 70, y1: yOf(eE), y2: yOf(eE), stroke: WARM, 'stroke-width': 2.2 }, ui.s3);
      setLine(arrow(ui.s3, WARM, 2), XB + 40, yOf(eE) + 3, XB + 40, Y0 - 5);
      txt(ui.s3, XB + 76, yOf(eE), 12, 'start', '³MLCT', { fill: WARM });
      txt(ui.s3, XB + 48, (Y0 + yOf(eE)) / 2, 12, 'start', '620 nm', halo({ fill: WARM }));
      txt(ui.s3, XB + 48, (Y0 + yOf(eE)) / 2 + 16, 12, 'start', num(eE, 2) + ' eV', halo({ fill: WARM }));
      el('line', { x1: XA + 156, x2: XB - 120, y1: yL, y2: yL, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.5 }, ui.gap);
      ui.read = txt(svg, W / 2, 398, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 424, 14, 'middle', '', { 'fill-opacity': 0.9 });
    }
    function draw(f) {
      show(ui.gap, f >= T1); show(ui.s1, f >= T2); show(ui.s3, f >= T3);
      st(ui.read, f < T1 ? '[Ru(bpy)₃]²⁺: easy to oxidise at Ru, easy to reduce at bpy'
        : f < T2 ? 'taking an electron from Ru and putting one on bpy costs 1.29 − (−1.33) = 2.62 V'
        : f < T3 ? 'light does both at once inside one ion: the MLCT band is at 2.74 eV'
        : 'the long-lived emitting state is the triplet, 2.00 eV above the ground state');
      st(ui.read2, f < T2 ? '' : f < T3 ? 'absorption 0.12 eV above the redox gap' : 'excited state: [Ruᴵᴵᴵ(bpy•⁻)(bpy)₂]²⁺');
    }
    return { frames: END, poster: END - 1, height: 446, build: build, draw: draw };
  };

  /* =====================================================================
     36-20-02 Fig. 5: two-state surfaces of a mixed-valence pair
     ===================================================================== */

  scenes['ct-ivct'] = function () {
    var RUN = 10 * FPS, HOLD = 3 * FPS, END = RUN + HOLD;
    var P = { x: 70, y: 50, w: 460, h: 300 }, ui = {};
    function hOf(f) { return lerp(0.0, 0.7, smooth(clamp(f / RUN, 0, 1))); }
    function build(svg) {
      var ax = axes(svg, P, { x0: -0.35, x1: 1.35, y0: -0.8, y1: 1.6, xticks: [{ v: 0, l: 'electron on A' }, { v: 0.5, l: 'shared' }, { v: 1, l: 'electron on B' }], yticks: [{ v: 0, l: '0' }, { v: 1, l: 'λ' }],
        xlabel: 'nuclear coordinate (bond lengths and solvent)', ylabel: 'energy' });
      ui.ax = ax;
      var clip = U.clipFor(svg, P);
      ui.da = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.5, 'clip-path': clip }, svg);
      ui.db = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.5, 'clip-path': clip }, svg);
      ui.lo = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.4, 'clip-path': clip }, svg);
      ui.hi = el('path', { fill: 'none', stroke: WARM, 'stroke-width': 2.4, 'clip-path': clip }, svg);
      ui.arr = arrow(svg, INK, 2);
      ui.tag = txt(svg, 0, 0, 13, 'start', '', halo());
      ui.read = txt(svg, W / 2, 418, 15, 'middle', '');
      ui.read2 = txt(svg, W / 2, 444, 14, 'middle', '', { 'fill-opacity': 0.9 });
    }
    function draw(f) {
      var h = hOf(f), ax = ui.ax, d = ['', '', '', ''];
      for (var i = 0; i <= 170; i++) {
        var x = -0.35 + 1.7 * i / 170, s = twoState(x, 1, h), c = i ? 'L' : 'M', px = ax.sx(x).toFixed(1);
        d[0] += c + px + ' ' + ax.sy(s.a).toFixed(1); d[1] += c + px + ' ' + ax.sy(s.b).toFixed(1);
        d[2] += c + px + ' ' + ax.sy(s.lo).toFixed(1); d[3] += c + px + ' ' + ax.sy(s.hi).toFixed(1);
      }
      ui.da.setAttribute('d', d[0]); ui.db.setAttribute('d', d[1]); ui.lo.setAttribute('d', d[2]); ui.hi.setAttribute('d', d[3]);
      var xm = minimum(1, h), m = twoState(xm, 1, h);
      setLine(ui.arr, ax.sx(xm), ax.sy(m.lo) - 3, ax.sx(xm), ax.sy(m.hi) + 5);
      ui.tag.setAttribute('x', ax.sx(xm) + 8); ui.tag.setAttribute('y', (ax.sy(m.lo) + ax.sy(m.hi)) / 2);
      st(ui.tag, 'hν = ' + num(m.gap, 2) + ' λ');
      var cls = h < 0.02 ? 'class I: no coupling, no band' : 2 * h < 1 ? 'class II: two wells, the electron sits on one metal' : 'class III: one well, the electron is shared equally';
      st(ui.read, 'H = ' + num(h, 2) + ' λ  ·  ' + cls);
      st(ui.read2, 2 * h < 1 ? 'band energy = λ  ·  thermal barrier = ' + num(barrier(1, h), 3) + ' λ' : 'band energy = 2H  ·  no barrier');
    }
    return { frames: END, poster: Math.round(RUN * 0.45), height: 466, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
