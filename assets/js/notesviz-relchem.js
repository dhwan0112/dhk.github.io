/*
 * NotesViz scenes for relativistic effects in chemistry (Chemistry 31-15).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Hydrogen-like ion with a point nucleus, s = sqrt(1 - (Z alpha)^2):
 *   Bohr orbit with p = gamma m v:   v/c = Z alpha,  gamma = 1/s,  r = a0 / (Z gamma)
 *   Dirac 1s:   E = m c^2 s,   P(r) ~ r^(2s) exp(-2 Z r / a0),   <r> = (1 + 2s) a0 / (2Z)
 *   Dirac n = 2:   E(2s1/2) = E(2p1/2) = m c^2 sqrt((1 + s)/2),   E(2p3/2) = m c^2 sqrt(1 - (Z alpha)^2 / 4)
 *
 * Measured data: NIST Atomic Spectra Database (ionization energies, levels);
 * Johnson & Christy 1972 optical constants of Cu, Ag, Au (refractiveindex.info, CC0).
 * Computed data: Hartree-Fock orbital energies and <r> with the spin-free X2C-1e
 * Hamiltonian at a scaled speed of light c = c0 / sqrt(lambda) (PySCF, uncontracted ANO-RCC s/p/d/f),
 * for 25 atoms of groups 1, 2, 11, 12 and 18 from H to Ra.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, seg = U.seg, smooth = U.smooth;
  var axes = U.axes, polyD = U.polyD, fnD = U.fnD, clipFor = U.clipFor;
  var FPS = U.FPS;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', AMB = 'var(--nv-warm2)', PAPER = 'var(--nv-paper)';

  var ALPHA = 7.2973525643e-3;      // fine-structure constant (CODATA 2022)
  var MC2 = 510998.95069;           // electron rest energy, eV
  var RY = 13.605693122990;         // Rydberg energy, eV
  var HARTREE = 27.211386245981;    // eV
  var CM = 8065.543937;             // cm^-1 per eV
  var HC = 1239.841984;             // eV nm

  var SYM = ('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr ' +
    'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu ' +
    'Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr ' +
    'Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og').split(' ');

  function num(v, d) { var s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function setX(n, x) { n.setAttribute('x1', x.toFixed(1)); n.setAttribute('x2', x.toFixed(1)); }
  function put(n, x, y) { n.setAttribute('cx', x.toFixed(1)); n.setAttribute('cy', y.toFixed(1)); }

  /* ---------- hydrogen-like formulas ---------- */

  function sOf(Z) { return Math.sqrt(1 - Z * Z * ALPHA * ALPHA); }
  function beta(Z) { return Z * ALPHA; }
  function gammaOf(Z) { return 1 / sOf(Z); }
  function bohrRatio(Z) { return sOf(Z); }                 // r / r_NR for the Bohr orbit
  function diracRatio(Z) { return (1 + 2 * sOf(Z)) / 3; }   // <r> / <r>_NR for the Dirac 1s state

  function lgamma(x) {   // Lanczos, g = 7
    var c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    x -= 1;
    var a = c[0], t = x + 7.5;
    for (var i = 1; i < 9; i++) a += c[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }
  // radial probability density of 1s in rho = Z r / a0; integrates to 1 over rho
  function p1sNR(rho) { return 4 * rho * rho * Math.exp(-2 * rho); }
  function p1sDirac(rho, Z) {
    var s = sOf(Z);
    if (rho <= 0) return 0;
    return Math.exp((2 * s + 1) * Math.LN2 - lgamma(2 * s + 1) + 2 * s * Math.log(rho) - 2 * rho);
  }
  // binding energies in eV (negative), without the rest energy
  function e1sDirac(Z) { return MC2 * (sOf(Z) - 1); }
  function e2jHalf(Z) { return MC2 * (Math.sqrt((1 + sOf(Z)) / 2) - 1); }
  function e2p32(Z) { return MC2 * (Math.sqrt(1 - Z * Z * ALPHA * ALPHA / 4) - 1); }
  function eNR(Z, n) { return -RY * Z * Z / (n * n); }

  /* ---------- data ---------- */

  // Hartree-Fock (spin-free X2C-1e), orbital energies in hartree and <r> in bohr; d values are the mean of the two spins
  var HF = {
    Cu: { nr: {ens: -0.23962, rns: 3.3249, end: -0.49126, rnd: 0.9915}, rel: {ens: -0.24591, rns: 3.256, end: -0.47994, rnd: 0.9978} },
    Ag: { nr: {ens: -0.22089, rns: 3.6583, end: -0.53806, rnd: 1.3703}, rel: {ens: -0.23809, rns: 3.4582, end: -0.51202, rnd: 1.3861} },
    Au: { nr: {ens: -0.22195, rns: 3.688, end: -0.5209, rnd: 1.5435}, rel: {ens: -0.29232, rns: 3.0631, end: -0.45336, rnd: 1.5844} },
    Zn: { nr: {ens: -0.29252, rns: 2.8978, end: -0.78252, rnd: 0.8749}, rel: {ens: -0.29856, rns: 2.8492, end: -0.76137, rnd: 0.8801} },
    Cd: { nr: {ens: -0.26493, rns: 3.2367, end: -0.76365, rnd: 1.2523}, rel: {ens: -0.28135, rns: 3.0902, end: -0.72077, rnd: 1.2662} },
    Hg: { nr: {ens: -0.26127, rns: 3.3294, end: -0.71469, rnd: 1.433}, rel: {ens: -0.32713, rns: 2.8508, end: -0.60438, rnd: 1.4709} }
  };
  // the same quantities for lambda = (c0/c)^2 from 0 to 1
  var SWEEP = {
    Au: {
      lam: [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
      e6s: [-0.22195, -0.22672, -0.23187, -0.23742, -0.24342, -0.24993, -0.257, -0.2647, -0.27309, -0.28227, -0.29232],
      e5d: [-0.5209, -0.5145, -0.50802, -0.50145, -0.4948, -0.48806, -0.48126, -0.47438, -0.46743, -0.46042, -0.45336],
      r6s: [3.688, 3.6315, 3.5736, 3.5141, 3.4533, 3.3911, 3.3277, 3.2631, 3.1974, 3.1307, 3.0631],
      r5d: [1.5435, 1.5469, 1.5505, 1.5541, 1.5579, 1.5619, 1.566, 1.5703, 1.5748, 1.5795, 1.5844]
    }
  };

  // light to heavy: [symbol, Z, group, valence s orbital, <r> NR, <r> rel (bohr), eps NR, eps rel (hartree),
  //                  eps(1s) NR, eps(1s) rel (hartree), total energy NR, rel (hartree)]
  var TREND = [
    ["H", 1, 1, "1s", 1.500147, 1.500107, -0.499984, -0.49999, -0.49998, -0.49999, -0.499984, -0.49999],
    ["He", 2, 18, "1s", 0.927338, 0.927281, -0.917944, -0.917956, -0.91794, -0.91796, -2.861627, -2.861728],
    ["Li", 3, 1, "2s", 3.873231, 3.872952, -0.196367, -0.19638, -2.47768, -2.47782, -7.432734, -7.433409],
    ["Be", 4, 2, "2s", 2.649571, 2.649144, -0.309272, -0.309318, -4.73267, -4.73322, -14.572989, -14.575505],
    ["Ne", 10, 18, "2s", 0.892139, 0.890597, -1.930439, -1.935633, -32.77257, -32.81196, -128.546579, -128.684248],
    ["Na", 11, 1, "3s", 4.208024, 4.202684, -0.182189, -0.182416, -40.4785, -40.5373, -161.858252, -162.067553],
    ["Mg", 12, 2, "3s", 3.253206, 3.248429, -0.253058, -0.253434, -49.03172, -49.11654, -199.613956, -199.92116],
    ["Ar", 18, 18, "3s", 1.422196, 1.416305, -1.277354, -1.286377, -118.61035, -119.08992, -526.81605, -528.630745],
    ["K", 19, 1, "4s", 5.241146, 5.221699, -0.147649, -0.148198, -133.53295, -134.13603, -599.16464, -601.464985],
    ["Ca", 20, 2, "4s", 4.219479, 4.203291, -0.195541, -0.196306, -149.36363, -150.11292, -676.757991, -679.637602],
    ["Cu", 29, 11, "4s", 3.324925, 3.25599, -0.239619, -0.245912, -328.7932, -332.49348, -1638.963444, -1653.197471],
    ["Zn", 30, 12, "4s", 2.897766, 2.849176, -0.292524, -0.298557, -353.30453, -357.56978, -1777.847284, -1794.321251],
    ["Kr", 36, 18, "4s", 1.629454, 1.601129, -1.153004, -1.187477, -520.16531, -529.3751, -2752.053165, -2788.294212],
    ["Rb", 37, 1, "5s", 5.62745, 5.540982, -0.138098, -0.140277, -551.45664, -561.7957, -2938.351601, -2979.171956],
    ["Sr", 38, 2, "5s", 4.633017, 4.564895, -0.178462, -0.18123, -583.68739, -595.25938, -3131.538374, -3177.377669],
    ["Ag", 47, 11, "5s", 3.658324, 3.458217, -0.220894, -0.238093, -913.83581, -942.4786, -5197.692775, -5312.974009],
    ["Cd", 48, 12, "5s", 3.236664, 3.090244, -0.264927, -0.281348, -955.31486, -986.63958, -5465.127487, -5591.503381],
    ["Xe", 54, 18, "5s", 1.982581, 1.906647, -0.944388, -1.009803, -1224.39767, -1276.26438, -7232.132072, -7443.808664],
    ["Cs", 55, 1, "6s", 6.301514, 6.080763, -0.123883, -0.128455, -1272.76874, -1328.89378, -7553.930813, -7783.412108],
    ["Ba", 56, 2, "6s", 5.256689, 5.085448, -0.157539, -0.163098, -1322.09313, -1382.74548, -7883.541402, -8131.987616],
    ["Au", 79, 11, "6s", 3.688041, 3.063076, -0.22195, -0.29232, -2706.83253, -2984.30494, -17865.389379, -19012.822811],
    ["Hg", 80, 12, "6s", 3.329359, 2.850751, -0.261267, -0.32713, -2778.6802, -3072.46105, -18408.979489, -19624.406769],
    ["Rn", 86, 18, "6s", 2.15765, 1.922776, -0.874996, -1.072011, -3230.3139, -3640.10434, -21866.759856, -23564.359536],
    ["Fr", 87, 1, "7s", 6.623932, 5.927982, -0.118156, -0.132643, -3309.14487, -3741.62603, -22475.848785, -24267.656302],
    ["Ra", 88, 2, "7s", 5.571745, 5.042302, -0.148848, -0.165676, -3388.94112, -3845.18533, -23094.292733, -24984.706529]
  ];

  // first ionization energies, eV (NIST ASD)
  var IE = { Cu: 7.726380, Ag: 7.576234, Au: 9.225554, Zn: 9.394197, Cd: 8.993820, Hg: 10.437504 };
  // 2P3/2 - 2P1/2 of the ground term n p, cm^-1 (NIST ASD)
  var FS13 = [['B', 5, 15.287], ['Al', 13, 112.061], ['Ga', 31, 826.190], ['In', 49, 2212.599], ['Tl', 81, 7792.7]];

  // Johnson & Christy 1972: photon energy (eV), n, k
  var JC_E = [0.64, 0.77, 0.89, 1.02, 1.14, 1.26, 1.39, 1.51, 1.64, 1.76, 1.88, 2.01, 2.13, 2.26, 2.38, 2.50, 2.63, 2.75, 2.88, 3.00,
    3.12, 3.25, 3.37, 3.50, 3.62, 3.74, 3.87, 3.99, 4.12, 4.24, 4.36, 4.49, 4.61, 4.74, 4.86];
  var JC = {
    Cu: [[1.09,13.43],[0.76,11.12],[0.6,9.439],[0.48,8.245],[0.36,7.217],[0.32,6.421],[0.3,5.768],[0.26,5.18],[0.24,4.665],[0.21,4.205],[0.22,3.747],[0.3,3.205],[0.7,2.704],[1.02,2.577],[1.18,2.608],[1.22,2.564],[1.25,2.483],[1.24,2.397],[1.25,2.305],[1.28,2.207],[1.32,2.116],[1.33,2.045],[1.36,1.975],[1.37,1.916],[1.36,1.864],[1.34,1.821],[1.38,1.783],[1.38,1.729],[1.4,1.679],[1.42,1.633],[1.45,1.633],[1.46,1.646],[1.45,1.668],[1.41,1.691],[1.41,1.741]],
    Ag: [[0.24,14.08],[0.15,11.85],[0.13,10.1],[0.09,8.828],[0.04,7.795],[0.04,6.992],[0.04,6.312],[0.04,5.727],[0.03,5.242],[0.04,4.838],[0.05,4.483],[0.06,4.152],[0.05,3.858],[0.06,3.586],[0.05,3.324],[0.05,3.093],[0.05,2.869],[0.04,2.657],[0.04,2.462],[0.05,2.275],[0.05,2.07],[0.05,1.864],[0.07,1.657],[0.1,1.419],[0.14,1.142],[0.17,0.829],[0.81,0.392],[1.13,0.616],[1.34,0.964],[1.39,1.161],[1.41,1.264],[1.41,1.331],[1.38,1.372],[1.35,1.387],[1.33,1.393]],
    Au: [[0.92,13.78],[0.56,11.21],[0.43,9.519],[0.35,8.145],[0.27,7.15],[0.22,6.35],[0.17,5.663],[0.16,5.083],[0.14,4.542],[0.13,4.103],[0.14,3.697],[0.21,3.272],[0.29,2.863],[0.43,2.455],[0.62,2.081],[1.04,1.833],[1.31,1.849],[1.38,1.914],[1.45,1.948],[1.46,1.958],[1.47,1.952],[1.46,1.933],[1.48,1.895],[1.5,1.866],[1.48,1.871],[1.48,1.883],[1.54,1.898],[1.53,1.893],[1.53,1.889],[1.49,1.878],[1.47,1.869],[1.43,1.847],[1.38,1.803],[1.35,1.749],[1.33,1.688]]
  };

  function reflectance(n, k) { return ((n - 1) * (n - 1) + k * k) / ((n + 1) * (n + 1) + k * k); }
  function interp(xs, ys, x) {
    if (x <= xs[0]) return ys[0];
    for (var i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]);
    return ys[ys.length - 1];
  }
  var REFL = {};
  ['Cu', 'Ag', 'Au'].forEach(function (m) {
    REFL[m] = JC_E.map(function (_, i) { return reflectance(JC[m][i][0], JC[m][i][1]); });
  });
  function refl(m, E) { return interp(JC_E, REFL[m], E); }

  // approximate display colour of a wavelength (nm); used only for the band under the plot
  function waveRGB(w) {
    var r = 0, g = 0, b = 0;
    if (w >= 380 && w < 440) { r = (440 - w) / 60; b = 1; }
    else if (w < 490) { g = (w - 440) / 50; b = 1; }
    else if (w < 510) { g = 1; b = (510 - w) / 20; }
    else if (w < 580) { r = (w - 510) / 70; g = 1; }
    else if (w < 645) { r = 1; g = (645 - w) / 65; }
    else if (w <= 750) { r = 1; }
    var f = w < 420 ? 0.3 + 0.7 * (w - 380) / 40 : (w > 700 ? 0.3 + 0.7 * (750 - w) / 50 : 1);
    function ch(v) { return Math.round(255 * Math.pow(clamp(v * f, 0, 1), 0.8)); }
    return 'rgb(' + ch(r) + ',' + ch(g) + ',' + ch(b) + ')';
  }

  /* =====================================================================
     31-15-01 Fig. 1: speed of the 1s electron and the contraction of its orbit
     ===================================================================== */

  scenes['rc-speed'] = function () {
    var RUN = 12 * FPS, END = RUN + 2 * FPS;
    var PA = { x: 84, y: 40, w: 456, h: 180 }, PB = { x: 84, y: 262, w: 456, h: 160 };
    var ZMAX = 120, ui = {};
    function build(svg) {
      var xt = [0, 20, 40, 60, 80, 100, 120];
      var a = axes(svg, PA, { x0: 0, x1: ZMAX, y0: 0, y1: 2.2, xticks: [], yticks: [0, 0.5, 1, 1.5, 2], ylabel: 'v/c,  γ' });
      var b = axes(svg, PB, { x0: 0, x1: ZMAX, y0: 0.4, y1: 1.05, xticks: xt, yticks: [0.4, 0.6, 0.8, 1], xlabel: 'atomic number Z', ylabel: 'r / r(c → ∞)' });
      ui.a = a; ui.b = b;
      el('line', { x1: PA.x, x2: PA.x + PA.w, y1: a.sy(1), y2: a.sy(1), stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, svg);
      el('line', { x1: PB.x, x2: PB.x + PB.w, y1: b.sy(1), y2: b.sy(1), stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, svg);
      el('path', { d: fnD(beta, 1, 118, 117, a.sx, a.sy), fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      el('path', { d: fnD(gammaOf, 1, 118, 117, a.sx, a.sy), fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, svg);
      el('path', { d: fnD(bohrRatio, 1, 118, 117, b.sx, b.sy), fill: 'none', stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
      el('path', { d: fnD(diracRatio, 1, 118, 117, b.sx, b.sy), fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      txt(svg, PA.x + 14, PA.y + 18, 13, 'start', 'γ = 1/√(1 − (Zα)²)', halo({ fill: WARM }));
      txt(svg, PA.x + 14, PA.y + 40, 13, 'start', 'v/c = Zα', halo({ fill: ACC }));
      txt(svg, PB.x + 14, PB.y + PB.h - 40, 13, 'start', 'Dirac 1s: ⟨r⟩ ratio (1 + 2/γ)/3', halo({ fill: ACC }));
      txt(svg, PB.x + 14, PB.y + PB.h - 18, 13, 'start', 'Bohr orbit: 1/γ', halo({ fill: WARM }));
      ui.va = el('line', { y1: PA.y, y2: PA.y + PA.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      ui.vb = el('line', { y1: PB.y, y2: PB.y + PB.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      ui.d1 = el('circle', { r: 5, fill: ACC, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      ui.d2 = el('circle', { r: 5, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      ui.d3 = el('circle', { r: 5, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      ui.d4 = el('circle', { r: 5, fill: ACC, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      ui.sym = txt(svg, 0, PA.y - 14, 14, 'middle', '');
      ui.r1 = txt(svg, PB.x, PB.y + PB.h + 68, 15, 'start', '');
      ui.r2 = txt(svg, PB.x, PB.y + PB.h + 94, 15, 'start', '');
    }
    function draw(f) {
      var Z = 1 + Math.round(117 * clamp(f / RUN, 0, 1)), a = ui.a, b = ui.b, x = a.sx(Z);
      setX(ui.va, x); setX(ui.vb, x);
      put(ui.d1, x, a.sy(beta(Z))); put(ui.d2, x, a.sy(gammaOf(Z)));
      put(ui.d3, x, b.sy(bohrRatio(Z))); put(ui.d4, x, b.sy(diracRatio(Z)));
      ui.sym.setAttribute('x', clamp(x, PA.x + 16, PA.x + PA.w - 16).toFixed(1));
      ui.sym.textContent = SYM[Z - 1];
      ui.r1.textContent = 'Z = ' + Z + ' (' + SYM[Z - 1] + ') · v/c = ' + num(beta(Z), 3) + ' · γ = ' + num(gammaOf(Z), 3);
      ui.r2.textContent = 'r/r(c → ∞):  Bohr ' + num(bohrRatio(Z), 3) + ' · Dirac ⟨r⟩ ' + num(diracRatio(Z), 3);
    }
    return { frames: END, poster: Math.round(RUN * 78 / 117), height: 540, build: build, draw: draw };
  };

  /* =====================================================================
     31-15-01 Fig. 2: radial density of the 1s state, Schrödinger and Dirac
     ===================================================================== */

  scenes['rc-radial'] = function () {
    var RUN = 12 * FPS, END = RUN + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 300 };
    var X1 = 4, ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: X1, y0: 0, y1: 0.8, xticks: [0, 1, 2, 3, 4], yticks: [0, 0.2, 0.4, 0.6, 0.8],
        xlabel: 'Zr / a₀', ylabel: 'radial density P(r)·a₀/Z' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      ui.den = el('path', { fill: ACC, 'fill-opacity': 0.16, stroke: ACC, 'stroke-width': 2.4 }, g);
      el('path', { d: fnD(p1sNR, 0, X1, 200, ax.sx, ax.sy), fill: 'none', stroke: INK, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, g);
      el('line', { x1: ax.sx(1.5), x2: ax.sx(1.5), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 4' }, g);
      ui.mean = el('line', { y1: P.y, y2: P.y + P.h, stroke: ACC, 'stroke-width': 1.4, 'stroke-dasharray': '2 4' }, g);
      txt(svg, ax.sx(1.5) + 6, P.y + 16, 12, 'start', '⟨r⟩ = 1.5 a₀/Z', halo());
      el('line', { x1: P.x + P.w - 210, x2: P.x + P.w - 180, y1: P.y + 60, y2: P.y + 60, stroke: INK, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, svg);
      txt(svg, P.x + P.w - 172, P.y + 60, 13, 'start', 'Schrödinger (c → ∞)', halo());
      el('line', { x1: P.x + P.w - 210, x2: P.x + P.w - 180, y1: P.y + 82, y2: P.y + 82, stroke: ACC, 'stroke-width': 2.4 }, svg);
      txt(svg, P.x + P.w - 172, P.y + 82, 13, 'start', 'Dirac', halo({ fill: ACC }));
      ui.r1 = txt(svg, P.x, P.y + P.h + 68, 15, 'start', '');
      ui.r2 = txt(svg, P.x, P.y + P.h + 94, 15, 'start', '');
    }
    function draw(f) {
      var Z = 1 + Math.round(117 * clamp(f / RUN, 0, 1)), ax = ui.ax, s = sOf(Z);
      var pts = [[ax.sx(0), ax.sy(0)]];
      for (var i = 1; i <= 240; i++) { var r = X1 * i / 240; pts.push([ax.sx(r), ax.sy(p1sDirac(r, Z))]); }
      pts.push([ax.sx(X1), ax.sy(0)]);
      ui.den.setAttribute('d', polyD(pts) + 'Z');
      setX(ui.mean, ax.sx((1 + 2 * s) / 2));
      ui.r1.textContent = 'Z = ' + Z + ' (' + SYM[Z - 1] + ') · Zα = ' + num(beta(Z), 3) + ' · √(1 − (Zα)²) = ' + num(s, 3);
      ui.r2.textContent = 'Dirac: peak at ' + num(s, 3) + ' a₀/Z · ⟨r⟩ = ' + num((1 + 2 * s) / 2, 3) + ' a₀/Z';
    }
    return { frames: END, poster: Math.round(RUN * 78 / 117), height: 450, build: build, draw: draw };
  };

  /* =====================================================================
     31-15-01 Fig. 3: n = 2 levels of a hydrogen-like ion
     ===================================================================== */

  scenes['rc-levels'] = function () {
    var RUN = 12 * FPS, END = RUN + 2 * FPS;
    var P = { x: 84, y: 40, w: 330, h: 320 };
    var LX = 446, LW = 96, Y0 = -0.38, Y1 = -0.22, ui = {};
    function red(f, Z) { return f(Z) / (RY * Z * Z); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: 120, y0: Y0, y1: Y1, xticks: [0, 40, 80, 120],
        yticks: [{ v: -0.35, l: '−0.35' }, { v: -0.30, l: '−0.30' }, { v: -0.25, l: '−0.25' }],
        xlabel: 'atomic number Z', ylabel: 'E / (Z² · 13.6 eV)' });
      ui.ax = ax;
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(-0.25), y2: ax.sy(-0.25), stroke: INK, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, svg);
      el('path', { d: fnD(function (Z) { return red(e2p32, Z); }, 1, 118, 117, ax.sx, ax.sy), fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, svg);
      el('path', { d: fnD(function (Z) { return red(e2jHalf, Z); }, 1, 118, 117, ax.sx, ax.sy), fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      txt(svg, P.x + 12, ax.sy(-0.25) - 14, 13, 'start', 'Schrödinger n = 2', halo());
      txt(svg, P.x + 12, ax.sy(-0.25) + 40, 13, 'start', '2p₃/₂', halo({ fill: WARM }));
      txt(svg, P.x + 12, ax.sy(-0.25) + 92, 13, 'start', '2s₁/₂, 2p₁/₂', halo({ fill: ACC }));
      ui.v = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      ui.d1 = el('circle', { r: 5, fill: ACC, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      ui.d2 = el('circle', { r: 5, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      // level diagram on the right, same vertical scale
      el('line', { x1: LX, x2: LX + LW, y1: ax.sy(-0.25), y2: ax.sy(-0.25), stroke: INK, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, svg);
      ui.l1 = el('line', { x1: LX, x2: LX + LW, stroke: ACC, 'stroke-width': 3 }, svg);
      ui.l2 = el('line', { x1: LX, x2: LX + LW, stroke: WARM, 'stroke-width': 3 }, svg);
      ui.t1 = txt(svg, LX + LW / 2, 0, 12, 'middle', '2s₁/₂, 2p₁/₂', { fill: ACC });
      ui.t2 = txt(svg, LX + LW / 2, 0, 12, 'middle', '2p₃/₂', { fill: WARM });
      txt(svg, LX + LW / 2, P.y - 14, 13, 'middle', 'levels');
      ui.r1 = txt(svg, P.x, P.y + P.h + 68, 15, 'start', '');
      ui.r2 = txt(svg, P.x, P.y + P.h + 94, 15, 'start', '');
    }
    function draw(f) {
      var Z = 1 + Math.round(117 * clamp(f / RUN, 0, 1)), ax = ui.ax, x = ax.sx(Z);
      var a = red(e2jHalf, Z), b = red(e2p32, Z);
      setX(ui.v, x); put(ui.d1, x, ax.sy(a)); put(ui.d2, x, ax.sy(b));
      ui.l1.setAttribute('y1', ax.sy(a).toFixed(1)); ui.l1.setAttribute('y2', ax.sy(a).toFixed(1));
      ui.l2.setAttribute('y1', ax.sy(b).toFixed(1)); ui.l2.setAttribute('y2', ax.sy(b).toFixed(1));
      ui.t1.setAttribute('y', (ax.sy(a) + 16).toFixed(1)); ui.t2.setAttribute('y', (ax.sy(-0.25) - 14).toFixed(1));
      var split = e2p32(Z) - e2jHalf(Z);
      ui.r1.textContent = 'Z = ' + Z + ' (' + SYM[Z - 1] + ') · E(2p₁/₂) = ' + num(e2jHalf(Z) / 1000, 3) + ' keV · E(2p₃/₂) = ' + num(e2p32(Z) / 1000, 3) + ' keV';
      ui.r2.textContent = '2p₃/₂ − 2p₁/₂ = ' + (split < 10 ? num(split, 4) : (split < 1000 ? num(split, 1) : num(split, 0))) + ' eV · Schrödinger: ' + num(eNR(Z, 2) / 1000, 3) + ' keV';
    }
    return { frames: END, poster: Math.round(RUN * 79 / 117), height: 470, build: build, draw: draw };
  };

  /* =====================================================================
     31-15-01 Fig. 4: gold atom as the speed of light goes from infinity to c0
     ===================================================================== */

  scenes['rc-light-speed'] = function () {
    var RUN = 10 * FPS, HOLD = 2 * FPS, END = HOLD + RUN + 2 * FPS;
    var PA = { x: 84, y: 40, w: 456, h: 190 }, PB = { x: 84, y: 262, w: 456, h: 150 };
    var A = SWEEP.Au, ui = {};
    function ev(k, lam) { return HARTREE * interp(A.lam, A[k], lam); }
    function rv(k, lam) { return interp(A.lam, A[k], lam); }
    function build(svg) {
      var xt = [0, 0.2, 0.4, 0.6, 0.8, 1];
      var a = axes(svg, PA, { x0: 0, x1: 1, y0: -15, y1: -5, xticks: [], yticks: [{ v: -14, l: '−14' }, { v: -12, l: '−12' }, { v: -10, l: '−10' }, { v: -8, l: '−8' }, { v: -6, l: '−6' }],
        ylabel: 'orbital energy (eV)' });
      var b = axes(svg, PB, { x0: 0, x1: 1, y0: 1, y1: 4, xticks: xt, yticks: [1, 2, 3, 4], xlabel: 'λ = (c₀/c)²', ylabel: '⟨r⟩ (a₀)' });
      ui.a = a; ui.b = b;
      el('path', { d: fnD(function (l) { return ev('e6s', l); }, 0, 1, 50, a.sx, a.sy), fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      el('path', { d: fnD(function (l) { return ev('e5d', l); }, 0, 1, 50, a.sx, a.sy), fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, svg);
      el('path', { d: fnD(function (l) { return rv('r6s', l); }, 0, 1, 50, b.sx, b.sy), fill: 'none', stroke: ACC, 'stroke-width': 2.4 }, svg);
      el('path', { d: fnD(function (l) { return rv('r5d', l); }, 0, 1, 50, b.sx, b.sy), fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, svg);
      txt(svg, PA.x + 14, a.sy(ev('e6s', 0)) + 18, 13, 'start', '6s', halo({ fill: ACC }));
      txt(svg, PA.x + 14, a.sy(ev('e5d', 0)) - 18, 13, 'start', '5d', halo({ fill: WARM }));
      txt(svg, PB.x + 14, b.sy(rv('r6s', 0)) + 16, 13, 'start', '6s', halo({ fill: ACC }));
      txt(svg, PB.x + 14, b.sy(rv('r5d', 0)) - 14, 13, 'start', '5d', halo({ fill: WARM }));
      txt(svg, PA.x, PA.y - 14, 12, 'start', 'c → ∞');
      txt(svg, PA.x + PA.w, PA.y - 14, 12, 'end', 'c = c₀');
      ui.gap = el('line', { stroke: INK, 'stroke-width': 1.4 }, svg);
      ui.lgap = txt(svg, 0, 0, 13, 'start', '', halo());
      ui.va = el('line', { y1: PA.y, y2: PA.y + PA.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      ui.vb = el('line', { y1: PB.y, y2: PB.y + PB.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      ui.d = [ACC, WARM, ACC, WARM].map(function (c) { return el('circle', { r: 5, fill: c, stroke: PAPER, 'stroke-width': 1.5 }, svg); });
      ui.r1 = txt(svg, PB.x, PB.y + PB.h + 68, 15, 'start', '');
      ui.r2 = txt(svg, PB.x, PB.y + PB.h + 94, 15, 'start', '');
    }
    function draw(f) {
      var lam = seg(f, HOLD, HOLD + RUN), a = ui.a, b = ui.b, x = a.sx(lam);
      var e6 = ev('e6s', lam), e5 = ev('e5d', lam), r6 = rv('r6s', lam), r5 = rv('r5d', lam);
      setX(ui.va, x); setX(ui.vb, x);
      put(ui.d[0], x, a.sy(e6)); put(ui.d[1], x, a.sy(e5)); put(ui.d[2], x, b.sy(r6)); put(ui.d[3], x, b.sy(r5));
      var gx = clamp(x + 10, PA.x + 10, PA.x + PA.w - 10);
      ui.gap.setAttribute('x1', gx.toFixed(1)); ui.gap.setAttribute('x2', gx.toFixed(1));
      ui.gap.setAttribute('y1', (a.sy(e6) + 7).toFixed(1)); ui.gap.setAttribute('y2', (a.sy(e5) - 7).toFixed(1));
      var right = lam > 0.72;
      ui.lgap.setAttribute('text-anchor', right ? 'end' : 'start');
      ui.lgap.setAttribute('x', (right ? gx - 22 : gx + 8).toFixed(1)); ui.lgap.setAttribute('y', ((a.sy(e6) + a.sy(e5)) / 2).toFixed(1));
      ui.lgap.textContent = num(e6 - e5, 2) + ' eV';
      ui.r1.textContent = 'c = ' + (lam < 1e-6 ? '∞' : num(1 / Math.sqrt(lam), 2) + ' c₀') + ' · ε(6s) = ' + num(e6, 2) + ' eV · ε(5d) = ' + num(e5, 2) + ' eV';
      ui.r2.textContent = '⟨r⟩(6s) = ' + num(r6, 3) + ' a₀ · ⟨r⟩(5d) = ' + num(r5, 3) + ' a₀';
    }
    return { frames: END, poster: END - 1, height: 530, build: build, draw: draw };
  };

  /* =====================================================================
     31-15-01 Fig. 5: first ionization energies of groups 11 and 12
     ===================================================================== */

  scenes['rc-ionization'] = function () {
    var HOLD = 3 * FPS, MORPH = 5 * FPS, END = HOLD + MORPH + 4 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 320 };
    var G = [{ els: ['Cu', 'Ag', 'Au'], col: ACC, dx: -0.1 }, { els: ['Zn', 'Cd', 'Hg'], col: WARM, dx: 0.1 }];
    var ui = { calc: [], dots: [] };
    function koop(elm, t) { return -HARTREE * (HF[elm].nr.ens + (HF[elm].rel.ens - HF[elm].nr.ens) * t); }
    function build(svg) {
      var ax = axes(svg, P, { x0: 3.5, x1: 6.5, y0: 5, y1: 11.5, xticks: [{ v: 4, l: 'period 4' }, { v: 5, l: 'period 5' }, { v: 6, l: 'period 6' }],
        yticks: [5, 6, 7, 8, 9, 10, 11], ylabel: 'first ionization energy (eV)' });
      ui.ax = ax;
      G.forEach(function (g, gi) {
        var pts = g.els.map(function (e, i) { return [ax.sx(4 + i + g.dx), ax.sy(IE[e])]; });
        el('path', { d: polyD(pts), fill: 'none', stroke: g.col, 'stroke-width': 2.4 }, svg);
        pts.forEach(function (p, i) {
          el('circle', { cx: p[0], cy: p[1], r: 5.5, fill: g.col, stroke: PAPER, 'stroke-width': 1.5 }, svg);
          txt(svg, p[0], p[1] + (g.dx < 0 ? 18 : -16), 13, 'middle', g.els[i], halo({ fill: g.col }));
        });
        ui.calc.push(el('path', { fill: 'none', stroke: g.col, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, svg));
        ui.dots.push(g.els.map(function () { return el('circle', { r: 5, fill: PAPER, stroke: g.col, 'stroke-width': 2 }, svg); }));
      });
      el('line', { x1: P.x + 14, x2: P.x + 44, y1: P.y + 20, y2: P.y + 20, stroke: INK, 'stroke-width': 2.4 }, svg);
      el('circle', { cx: P.x + 29, cy: P.y + 20, r: 5, fill: INK }, svg);
      txt(svg, P.x + 52, P.y + 20, 13, 'start', 'measured (NIST)', halo());
      el('line', { x1: P.x + 14, x2: P.x + 44, y1: P.y + 42, y2: P.y + 42, stroke: INK, 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, svg);
      el('circle', { cx: P.x + 29, cy: P.y + 42, r: 5, fill: PAPER, stroke: INK, 'stroke-width': 2 }, svg);
      ui.leg = txt(svg, P.x + 52, P.y + 42, 13, 'start', '', halo());
      txt(svg, P.x + P.w - 12, P.y + P.h - 40, 13, 'end', 'group 11: Cu, Ag, Au', halo({ fill: ACC }));
      txt(svg, P.x + P.w - 12, P.y + P.h - 18, 13, 'end', 'group 12: Zn, Cd, Hg', halo({ fill: WARM }));
      ui.r1 = txt(svg, P.x, P.y + P.h + 52, 15, 'start', '');
      ui.r2 = txt(svg, P.x, P.y + P.h + 78, 15, 'start', '');
    }
    function draw(f) {
      var t = smooth(seg(f, HOLD, HOLD + MORPH)), ax = ui.ax;
      G.forEach(function (g, gi) {
        var pts = g.els.map(function (e, i) { return [ax.sx(4 + i + g.dx), ax.sy(koop(e, t))]; });
        ui.calc[gi].setAttribute('d', polyD(pts));
        pts.forEach(function (p, i) { put(ui.dots[gi][i], p[0], p[1]); });
      });
      ui.leg.textContent = 'Hartree–Fock −ε(ns), ' + (t === 0 ? 'c → ∞' : (t === 1 ? 'c = c₀' : 'c = ' + num(1 / Math.sqrt(t), 2) + ' c₀'));
      ui.r1.textContent = '−ε(ns), eV:  Cu ' + num(koop('Cu', t), 2) + ' · Ag ' + num(koop('Ag', t), 2) + ' · Au ' + num(koop('Au', t), 2);
      ui.r2.textContent = '                  Zn ' + num(koop('Zn', t), 2) + ' · Cd ' + num(koop('Cd', t), 2) + ' · Hg ' + num(koop('Hg', t), 2);
    }
    return { frames: END, poster: END - 1, height: 450, build: build, draw: draw };
  };

  /* =====================================================================
     31-15-01 Fig. 6: reflectance of copper, silver and gold
     ===================================================================== */

  scenes['rc-reflectance'] = function () {
    var RUN = 12 * FPS, END = RUN + 2 * FPS;
    var P = { x: 84, y: 40, w: 456, h: 290 };
    var E0 = 1.2, E1 = 4.6, ui = {};
    var M = [['Ag', INK], ['Au', AMB], ['Cu', WARM]];
    function build(svg) {
      var ax = axes(svg, P, { x0: E0, x1: E1, y0: 0, y1: 1.05, xticks: [1.5, 2, 2.5, 3, 3.5, 4, 4.5], yticks: [0, 0.2, 0.4, 0.6, 0.8, 1],
        xlabel: 'photon energy (eV)', ylabel: 'reflectance at normal incidence' });
      ui.ax = ax;
      // visible band, 380 to 750 nm
      for (var w = 380; w < 750; w += 5) {
        var xa = ax.sx(HC / (w + 5)), xb = ax.sx(HC / w);
        el('rect', { x: xa.toFixed(1), y: P.y + P.h - 12, width: (xb - xa + 0.6).toFixed(1), height: 12, fill: waveRGB(w + 2.5) }, svg);
      }
      el('rect', { x: P.x, y: P.y, width: P.w, height: P.h, fill: 'none', stroke: INK, 'stroke-width': 1.1 }, svg);
      [380, 750].forEach(function (w) {
        el('line', { x1: ax.sx(HC / w), x2: ax.sx(HC / w), y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 0.8, 'stroke-dasharray': '2 4' }, svg);
        txt(svg, ax.sx(HC / w), P.y - 12, 12, 'middle', w + ' nm');
      });
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      M.forEach(function (m) {
        var pts = [];
        JC_E.forEach(function (E, i) { pts.push([ax.sx(E), ax.sy(REFL[m[0]][i])]); });
        el('path', { d: polyD(pts), fill: 'none', stroke: m[1], 'stroke-width': 2.4 }, g);
        JC_E.forEach(function (E, i) { if (E >= E0 && E <= E1) el('circle', { cx: ax.sx(E).toFixed(1), cy: ax.sy(REFL[m[0]][i]).toFixed(1), r: 2.2, fill: m[1] }, g); });
      });
      txt(svg, ax.sx(4.25), ax.sy(0.12), 13, 'middle', 'Ag', halo({ fill: INK }));
      txt(svg, ax.sx(4.25), ax.sy(0.44), 13, 'middle', 'Au', halo({ fill: AMB }));
      txt(svg, ax.sx(3.2), ax.sy(0.52), 13, 'middle', 'Cu', halo({ fill: WARM }));
      ui.v = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      ui.d = M.map(function (m) { return el('circle', { r: 5, fill: m[1], stroke: PAPER, 'stroke-width': 1.5 }, svg); });
      ui.sw = el('rect', { x: P.x, y: P.y + P.h + 56, width: 26, height: 26, stroke: INK, 'stroke-width': 1 }, svg);
      ui.r1 = txt(svg, P.x + 38, P.y + P.h + 69, 15, 'start', '');
      ui.r2 = txt(svg, P.x, P.y + P.h + 102, 15, 'start', '');
    }
    function draw(f) {
      var E = 1.4 + (4.4 - 1.4) * clamp(f / RUN, 0, 1), ax = ui.ax, x = ax.sx(E), w = HC / E;
      setX(ui.v, x);
      M.forEach(function (m, i) { put(ui.d[i], x, ax.sy(refl(m[0], E))); });
      ui.sw.style.setProperty('fill', (w >= 380 && w <= 750) ? waveRGB(w) : 'none');
      ui.r1.textContent = 'E = ' + num(E, 2) + ' eV · λ = ' + num(w, 0) + ' nm' + (w < 380 ? ' (ultraviolet)' : (w > 750 ? ' (infrared)' : ''));
      ui.r2.textContent = 'R:  Cu ' + num(refl('Cu', E), 2) + ' · Ag ' + num(refl('Ag', E), 2) + ' · Au ' + num(refl('Au', E), 2);
    }
    return { frames: END, poster: Math.round(RUN * (2.6 - 1.4) / 3), height: 470, build: build, draw: draw };
  };

  /* =====================================================================
     31-15-01 Fig. 7: spin-orbit splitting of the np ground term in group 13
     ===================================================================== */

  function fitPower(rows) {   // least squares of log10(y) on log10(Z)
    var n = rows.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    rows.forEach(function (r) { var x = Math.log10(r[1]), y = Math.log10(r[2]); sx += x; sy += y; sxx += x * x; sxy += x * y; });
    var b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n;
    return { a: a, b: b };
  }

  scenes['rc-spin-orbit'] = function () {
    var STEP = 2.6 * FPS, END = Math.round(FS13.length * STEP + 2 * FPS);
    var P = { x: 84, y: 40, w: 300, h: 320 };
    var LX = 436, LW = 80, LY0 = P.y + P.h - 30, LH = 250;   // level diagram, 0 to 1 eV
    var fit = fitPower(FS13), KT = 0.025693 * CM, ui = { dots: [], labs: [] };
    function ly(e) { return LY0 - LH * e; }
    function build(svg) {
      var ax = axes(svg, P, { x0: 3, x1: 120, y0: 5, y1: 30000, xlog: true, ylog: true,
        xticks: [5, 10, 20, 50, 100], yticks: [{ v: 10, l: '10' }, { v: 100, l: '10²' }, { v: 1000, l: '10³' }, { v: 10000, l: '10⁴' }],
        xlabel: 'atomic number Z', ylabel: '²P₃/₂ − ²P₁/₂ (cm⁻¹)' });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('line', { x1: ax.sx(3), x2: ax.sx(120), y1: ax.sy(Math.pow(10, fit.a + fit.b * Math.log10(3))), y2: ax.sy(Math.pow(10, fit.a + fit.b * Math.log10(120))),
        stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '6 4' }, g);
      el('line', { x1: P.x, x2: P.x + P.w, y1: ax.sy(KT), y2: ax.sy(KT), stroke: WARM, 'stroke-width': 1.2, 'stroke-dasharray': '2 4' }, g);
      txt(svg, P.x + P.w - 8, ax.sy(KT) - 12, 12, 'end', 'kT at 298 K', halo({ fill: WARM }));
      txt(svg, P.x + 12, P.y + 18, 13, 'start', 'fit: slope ' + num(fit.b, 2), halo());
      FS13.forEach(function (r) {
        ui.dots.push(el('circle', { cx: ax.sx(r[1]).toFixed(1), cy: ax.sy(r[2]).toFixed(1), r: 5.5, fill: ACC, stroke: PAPER, 'stroke-width': 1.5 }, svg));
        ui.labs.push(txt(svg, ax.sx(r[1]) + 10, ax.sy(r[2]) + 12, 13, 'start', r[0], halo({ fill: ACC })));
      });
      // level diagram
      el('line', { x1: LX - 14, x2: LX - 14, y1: ly(0), y2: ly(1.02), stroke: INK, 'stroke-width': 1.1 }, svg);
      [0, 0.5, 1].forEach(function (e) {
        el('line', { x1: LX - 14, x2: LX - 9, y1: ly(e), y2: ly(e), stroke: INK, 'stroke-width': 1.1 }, svg);
        txt(svg, LX - 20, ly(e), 12, 'end', e === 0 ? '0' : String(e));
      });
      txt(svg, LX + LW / 2, P.y - 14, 13, 'middle', 'levels (eV)');
      el('line', { x1: LX, x2: LX + LW, y1: ly(0), y2: ly(0), stroke: ACC, 'stroke-width': 3 }, svg);
      txt(svg, LX + LW / 2, ly(0) + 16, 12, 'middle', 'np₁/₂', { fill: ACC });
      el('line', { x1: LX, x2: LX + LW, y1: ly(0.025693), y2: ly(0.025693), stroke: WARM, 'stroke-width': 1.2, 'stroke-dasharray': '2 4' }, svg);
      ui.up = el('line', { x1: LX, x2: LX + LW, stroke: WARM, 'stroke-width': 3 }, svg);
      ui.lup = txt(svg, LX + LW / 2, 0, 12, 'middle', 'np₃/₂', { fill: WARM });
      ui.ring = el('circle', { r: 10, fill: 'none', stroke: INK, 'stroke-width': 1.4 }, svg);
      ui.r1 = txt(svg, P.x, P.y + P.h + 68, 15, 'start', '');
      ui.r2 = txt(svg, P.x, P.y + P.h + 94, 15, 'start', '');
    }
    function draw(f) {
      var i = Math.min(FS13.length - 1, Math.floor(f / STEP)), u = smooth(seg(f, i * STEP, i * STEP + 0.5 * STEP));
      var prev = i ? FS13[i - 1][2] / CM : 0, cur = FS13[i][2] / CM, e = prev + (cur - prev) * u, ax = ui.ax;
      ui.dots.forEach(function (d, j) { d.setAttribute('opacity', j <= i ? 1 : 0.25); ui.labs[j].setAttribute('opacity', j <= i ? 1 : 0.25); });
      put(ui.ring, ax.sx(FS13[i][1]), ax.sy(FS13[i][2]));
      ui.up.setAttribute('y1', ly(e).toFixed(1)); ui.up.setAttribute('y2', ly(e).toFixed(1));
      ui.lup.setAttribute('y', (Math.min(ly(e), ly(0.025693)) - 14).toFixed(1));
      var r = FS13[i];
      ui.r1.textContent = r[0] + ' (Z = ' + r[1] + ') · ²P₃/₂ − ²P₁/₂ = ' + num(r[2], r[2] < 100 ? 1 : 0) + ' cm⁻¹ = ' + num(r[2] / CM, r[2] < 100 ? 4 : 3) + ' eV';
      ui.r2.textContent = 'ratio to kT at 298 K: ' + num(r[2] / KT, r[2] / KT < 10 ? 2 : 1);
    }
    return { frames: END, poster: END - 1, height: 470, build: build, draw: draw };
  };

  /* =====================================================================
     31-15-01 Fig. 8 and 9: from light to heavy atoms (Hartree-Fock, c -> infinity against c = c0)
     ===================================================================== */

  var GROUPS = { 1: { col: ACC, open: false, name: 'group 1' }, 2: { col: ACC, open: true, name: 'group 2' },
    11: { col: WARM, open: false, name: 'group 11' }, 12: { col: WARM, open: true, name: 'group 12' }, 18: { col: INK, open: false, name: 'group 18', sq: true } };
  function pctTicks(list) { return list.map(function (v) { return { v: v, l: String(v) }; }); }
  function marker(parent, g, x, y) {
    var a = { fill: g.open ? PAPER : g.col, stroke: g.open ? g.col : PAPER, 'stroke-width': g.open ? 2 : 1.2 };
    if (g.sq) { a.x = (x - 4.5).toFixed(1); a.y = (y - 4.5).toFixed(1); a.width = 9; a.height = 9; return el('rect', a, parent); }
    a.cx = x.toFixed(1); a.cy = y.toFixed(1); a.r = 5; return el('circle', a, parent);
  }
  function trendScene(o) {
    var STEP = 0.56 * FPS, END = Math.round(TREND.length * STEP + 2 * FPS);
    var P = { x: 84, y: 40, w: 456, h: 320 }, ui = {};
    function build(svg) {
      var ax = axes(svg, P, { x0: 0.85, x1: 110, y0: o.y0, y1: o.y1, xlog: true, ylog: true,
        xticks: [1, 2, 5, 10, 20, 50, 100], yticks: pctTicks(o.yticks), xlabel: 'atomic number Z', ylabel: o.ylabel });
      ui.ax = ax;
      var g = el('g', { 'clip-path': clipFor(svg, P) }, svg);
      el('path', { d: fnD(function (u) { return o.ref(Math.pow(10, u)); }, 0, 2, 120, function (u) { return ax.sx(Math.pow(10, u)); }, ax.sy),
        fill: 'none', stroke: INK, 'stroke-width': 1.3, 'stroke-dasharray': '6 4' }, g);
      o.series.forEach(function (s) {
        Object.keys(GROUPS).forEach(function (k) {
          if (s.groups && s.groups.indexOf(+k) < 0) return;
          var pts = TREND.filter(function (r) { return r[2] === +k; }).map(function (r) { return [ax.sx(r[1]), ax.sy(Math.max(s.val(r), o.y0))]; });
          if (s.join) el('path', { d: polyD(pts), fill: 'none', stroke: s.col || GROUPS[k].col, 'stroke-width': 1, 'stroke-opacity': 0.55 }, g);
        });
      });
      o.series.forEach(function (s) {
        TREND.forEach(function (r) {
          var gr = s.col ? { col: s.col, open: true } : GROUPS[r[2]];
          marker(g, gr, ax.sx(r[1]), ax.sy(Math.max(s.val(r), o.y0)));
        });
      });
      o.legend(svg, P);
      ui.v = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg);
      ui.ring = el('circle', { r: 10, fill: 'none', stroke: INK, 'stroke-width': 1.4 }, svg);
      ui.sym = txt(svg, 0, P.y - 14, 14, 'middle', '');
      ui.r1 = txt(svg, P.x, P.y + P.h + 68, 15, 'start', '');
      ui.r2 = txt(svg, P.x, P.y + P.h + 94, 15, 'start', '');
    }
    function draw(f) {
      var i = Math.min(TREND.length - 1, Math.floor(f / STEP)), r = TREND[i], ax = ui.ax, x = ax.sx(r[1]);
      setX(ui.v, x); put(ui.ring, x, ax.sy(Math.max(o.series[0].val(r), o.y0)));
      ui.sym.setAttribute('x', x.toFixed(1)); ui.sym.textContent = r[0];
      var t = o.readout(r); ui.r1.textContent = t[0]; ui.r2.textContent = t[1];
    }
    return { frames: END, poster: Math.round(20.5 * STEP), height: 470, build: build, draw: draw };
  }
  function legendRow(svg, x, y, g, label) { marker(svg, g, x, y); txt(svg, x + 12, y, 12.5, 'start', label, halo()); }
  function pct(v) { var a = Math.abs(v); return num(v, a < 0.01 ? 4 : (a < 0.1 ? 3 : (a < 10 ? 2 : 1))); }

  function contraction(r) { return (1 - r[5] / r[4]) * 100; }
  function coreShift(r) { return (r[9] / r[8] - 1) * 100; }
  function totalShift(r) { return (r[11] / r[10] - 1) * 100; }
  function h1sContraction(Z) { return (1 - diracRatio(Z)) * 100; }
  function h1sShift(Z) { return (2 * (1 - sOf(Z)) / (Z * Z * ALPHA * ALPHA) - 1) * 100; }

  scenes['rc-trend-valence'] = function () {
    return trendScene({ y0: 0.001, y1: 40, yticks: [0.001, 0.01, 0.1, 1, 10], ylabel: 'contraction of valence s ⟨r⟩ (%)',
      ref: h1sContraction, series: [{ val: contraction, join: true }],
      legend: function (svg, P) {
        var x = P.x + 18, y = P.y + 18;
        [1, 2, 11, 12, 18].forEach(function (k, i) { legendRow(svg, x, y + 20 * i, GROUPS[k], GROUPS[k].name); });
        el('line', { x1: x - 8, x2: x + 8, y1: y + 100, y2: y + 100, stroke: INK, 'stroke-width': 1.3, 'stroke-dasharray': '6 4' }, svg);
        txt(svg, x + 12, y + 100, 12.5, 'start', 'hydrogen-like 1s (Dirac)', halo());
      },
      readout: function (r) {
        return [r[0] + ' (Z = ' + r[1] + ') ' + r[3] + ' · ⟨r⟩ = ' + num(r[4], 3) + ' → ' + num(r[5], 3) + ' a₀ (−' + pct(contraction(r)) + ' %)',
          'ε(' + r[3] + ') = ' + num(r[6] * HARTREE, 3) + ' → ' + num(r[7] * HARTREE, 3) + ' eV'];
      } });
  };

  scenes['rc-trend-core'] = function () {
    return trendScene({ y0: 0.0005, y1: 40, yticks: [0.001, 0.01, 0.1, 1, 10], ylabel: 'relativistic lowering (%)',
      ref: h1sShift, series: [{ val: coreShift, join: false, col: ACC }, { val: totalShift, join: false, col: WARM }],
      legend: function (svg, P) {
        var x = P.x + 18, y = P.y + 18;
        legendRow(svg, x, y, { col: ACC, open: true }, '1s orbital energy');
        legendRow(svg, x, y + 20, { col: WARM, open: true }, 'total energy of the atom');
        el('line', { x1: x - 8, x2: x + 8, y1: y + 40, y2: y + 40, stroke: INK, 'stroke-width': 1.3, 'stroke-dasharray': '6 4' }, svg);
        txt(svg, x + 12, y + 40, 12.5, 'start', 'hydrogen-like 1s (Dirac)', halo());
      },
      readout: function (r) {
        return [r[0] + ' (Z = ' + r[1] + ') · ε(1s) = ' + num(r[8] * HARTREE / 1000, 4) + ' → ' + num(r[9] * HARTREE / 1000, 4) + ' keV (' + pct(coreShift(r)) + ' %)',
          'total energy = ' + num(r[10], 3) + ' → ' + num(r[11], 3) + ' Eₕ (' + pct(totalShift(r)) + ' %)'];
      } });
  };

  NV.relchem = { ALPHA: ALPHA, MC2: MC2, RY: RY, HARTREE: HARTREE, sOf: sOf, beta: beta, gammaOf: gammaOf, bohrRatio: bohrRatio, diracRatio: diracRatio,
    lgamma: lgamma, p1sNR: p1sNR, p1sDirac: p1sDirac, e1sDirac: e1sDirac, e2jHalf: e2jHalf, e2p32: e2p32, eNR: eNR,
    SWEEP: SWEEP, HF: HF, TREND: TREND, IE: IE, FS13: FS13, JC_E: JC_E, JC: JC, refl: refl, fitPower: fitPower };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
