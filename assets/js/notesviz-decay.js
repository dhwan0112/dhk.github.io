/*
 * NotesViz radioactive decay scenes (Physics 47-20: radioactive decay).
 * Load after notesviz.js; uses its player shell and helpers (NotesViz.util)
 * and mounts the players on this page again once registered.
 *
 * Data: IAEA Nuclear Data Section, LiveChart of Nuclides (ground states, levels and
 * decay radiations from ENSDF; file extracted 2023-10-18; masses and Q values AME2020).
 * Models:
 *   decay law            N(t) = N0 exp(-lambda t),  T_half = ln 2 / lambda
 *   two-member chain     A_B / A_A0 = lambda_B / (lambda_B - lambda_A) (exp(-lambda_A t) - exp(-lambda_B t))
 *   alpha decay (Gamow)  T_half = ln 2 / (f P),  f = v / 2R,  P = exp(-2G),
 *                        R = 1.2 fm (A_d^(1/3) + 4^(1/3)),  b = 2 Z_d e^2 / Q
 *   allowed beta shape   dN/dT ~ p E (Q - T)^2   (no Fermi function)
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, halo = U.halo, clamp = U.clamp, smooth = U.smooth, seg = U.seg;
  var arrowMarker = U.arrowMarker, axes = U.axes, polyD = U.polyD, clipFor = U.clipFor;
  var FPS = U.FPS, W = U.W, BOX = U.BOX, PLOT = U.PLOT;

  var INK = 'var(--nv-ink)', ACC = 'var(--nv-accent)', WARM = 'var(--nv-warm)', AMB = 'var(--nv-warm2)', PAPER = 'var(--nv-paper)';
  var LN2 = Math.LN2;

  function px(v) { return (+v).toFixed(1); }
  function num(v, d) { return (+v).toFixed(d).replace('-', '−'); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rng(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // text with raised runs: '^{238}U' draws the mass number as a superscript
  function sup(n) { return '^{' + n + '}'; }
  function nuc(a, sym) { return sup(a) + sym; }
  function setT(node, s) {
    s = String(s);
    if (s.indexOf('^{') < 0) { node.textContent = s; return; }
    while (node.firstChild) node.removeChild(node.firstChild);
    var fs = parseFloat(node.getAttribute('font-size')), parts = s.split(/\^\{([^}]*)\}/), up = false;
    parts.forEach(function (part, i) {
      if (!part) return;
      var t = el('tspan', null, node);
      t.textContent = part;
      if (i % 2) { t.setAttribute('font-size', (fs * 0.7).toFixed(1)); if (!up) t.setAttribute('dy', (-fs * 0.34).toFixed(1)); up = true; }
      else if (up) { t.setAttribute('dy', (fs * 0.34).toFixed(1)); up = false; }
    });
  }
  function txt(parent, x, y, size, anchor, content, extra) {
    var n = U.txt(parent, x, y, size, anchor, undefined, extra);
    if (content !== undefined) setT(n, content);
    return n;
  }
  function richAll(g) { Array.prototype.forEach.call(g.querySelectorAll('text'), function (n) { if (n.textContent.indexOf('^{') >= 0) setT(n, n.textContent); }); }
  function show(n, on) { n.style.visibility = on ? 'visible' : 'hidden'; }

  /* ---------- physics ---------- */

  var E2 = 1.439964, HC = 197.32698, AMU = 931.4941, MALPHA = 3727.3794;   // MeV fm, MeV fm, MeV, MeV
  var ME = 510.99895;                                                        // keV
  var YEAR = 365.25 * 86400;

  // Gamow estimate of an alpha half-life (seconds) for a daughter (Zd, Ad) and decay energy Q (MeV)
  function gamow(Zd, Ad, Q) {
    var md = Ad * AMU, mu = MALPHA * md / (MALPHA + md);
    var R = 1.2 * (Math.pow(Ad, 1 / 3) + Math.pow(4, 1 / 3));
    var b = 2 * Zd * E2 / Q, x = R / b;
    var G = Math.sqrt(2 * mu * Q) / HC * b * (Math.acos(Math.sqrt(x)) - Math.sqrt(x * (1 - x)));
    var v = Math.sqrt(2 * Q / mu) * 2.99792458e23;   // fm/s
    var f = v / (2 * R);
    return { T: LN2 / (f * Math.exp(-2 * G)), G2: 2 * G, R: R, b: b, f: f, VR: 2 * Zd * E2 / R };
  }
  // shape of an allowed beta spectrum, T and Q in keV
  function betaShape(T, Q) {
    if (T <= 0 || T >= Q) return 0;
    return Math.sqrt(T * (T + 2 * ME)) * (T + ME) * (Q - T) * (Q - T);
  }
  // activities of parent and daughter relative to the parent's initial activity
  function chain2(la, lb, t) {
    return { a: Math.exp(-la * t), b: lb / (lb - la) * (Math.exp(-la * t) - Math.exp(-lb * t)) };
  }
  function tMax(la, lb) { return Math.log(lb / la) / (lb - la); }

  function fmtT(s) {
    if (s < 1e-6) return num(s * 1e9, s * 1e9 < 10 ? 1 : 0) + ' ns';
    if (s < 1e-3) return num(s * 1e6, s * 1e6 < 10 ? 1 : 0) + ' μs';
    if (s < 1) return num(s * 1e3, s * 1e3 < 10 ? 1 : 0) + ' ms';
    if (s < 120) return num(s, s < 10 ? 1 : 0) + ' s';
    if (s < 7200) return num(s / 60, s / 60 < 10 ? 1 : 0) + ' min';
    if (s < 2 * 86400) return num(s / 3600, s / 3600 < 10 ? 1 : 0) + ' h';
    if (s < 2 * YEAR) return num(s / 86400, s / 86400 < 10 ? 1 : 0) + ' d';
    var y = s / YEAR;
    if (y < 1e4) return num(y, y < 10 ? 1 : 0) + ' y';
    var e = Math.floor(Math.log10(y));
    return num(y / Math.pow(10, e), 1) + ' × 10' + sup(e) + ' y';
  }

  // even-even alpha emitters, Z = 84 to 98: [Z, A, Q (MeV), partial alpha half-life (s)]
  var EE = [[84,186,8.5012,2.8e-05],[84,188,8.0823,0.00027],[84,190,7.6933,0.00245],[84,192,7.3196,0.03236],[84,194,6.9871,0.4215],[84,196,6.6582,5.918],[84,208,5.2157,91460000.0],[84,210,5.4075,11960000.0],[84,212,8.9542,2.943e-07],[84,214,7.8335,0.0001635],[84,216,6.9063,0.145],[84,218,6.1148,185.9],[86,194,7.8624,0.00078],[86,196,7.6167,0.004404],[86,210,6.159,9000.0],[86,212,6.3851,1434.0],[86,214,9.2085,2.59e-07],[86,216,8.1978,4.5e-05],[86,218,7.2625,0.03375],[86,220,6.4047,55.6],[86,222,5.5904,330400.0],[88,202,7.8803,0.016],[88,204,7.6366,0.057],[88,206,7.4153,0.24],[88,208,7.2731,1.368],[88,210,7.1508,3.854],[88,214,7.2726,2.439],[88,216,9.5258,1.82e-07],[88,218,8.5403,2.591e-05],[88,220,7.5939,0.018],[88,222,6.6779,38.0],[88,224,5.7889,313800.0],[88,226,4.8707,50490000000.0],[90,208,8.202,0.0017],[90,210,8.069,0.016],[90,212,7.958,0.0317],[90,214,7.8272,0.087],[90,216,8.0724,0.026],[90,218,9.8491,1.22e-07],[90,220,8.9732,9.7e-06],[90,222,8.1326,0.00224],[90,224,7.2986,1.04],[90,226,6.4525,1834.0],[90,228,5.5202,60320000.0],[90,230,4.77,2379000000000.0],[90,232,4.0816,4.418e+17],[92,216,8.5306,0.0045],[92,218,8.7748,0.00065],[92,222,9.4812,4.7e-06],[92,224,8.6282,0.000396],[92,226,7.7008,0.268],[92,228,6.7995,574.7],[92,230,5.9925,1748000.0],[92,232,5.4136,2174000000.0],[92,234,4.8575,7747000000000.0],[92,236,4.573,739100000000000.0],[92,238,4.2699,1.41e+17],[94,228,7.9402,1.1],[94,230,7.1785,102.0],[94,236,5.8671,90190000.0],[94,238,5.5933,2768000000.0],[94,240,5.2558,207000000000.0],[94,242,4.9842,11770000000000.0],[94,244,4.6656,2569000000000000.0],[96,240,6.3978,2345000.0],[96,242,6.2156,14070000.0],[96,244,5.9016,571500000.0],[96,246,5.4751,148500000000.0],[96,248,5.1618,11990000000000.0],[98,240,7.711,58.78],[98,244,7.329,1164.0],[98,246,6.8616,128500.0],[98,248,6.3612,28820000.0],[98,250,6.1285,413100000.0],[98,252,6.2169,86210000.0]];

  // ground states by Z (0 to 118): "first N:one letter per N"
  //   s stable, b beta minus, e electron capture or beta plus, a alpha, f spontaneous fission,
  //   p proton emission, n neutron emission, u half-life or decay mode not measured, . no entry
  var CHART = '1:b..u.u|0:ssbunuu|1:ssnbnbun|1:upssbbubu|2:aeasbbbnbnn|2:pepssbbbbnbubnn|2:peeessbbbbbbb.b|3:ppeessbbbbbbbbn|3:ppeeesssbbbbbbun|4:uuppeesbbbbbbbbnbuu|5:ppeeesssbbbbbbbbbbnb|6:uppeeesbbbbbbbbbbbbnb|6:ppeeeesssbbbbbbbbbbnunu|8:peeeeesbbbbbbbbbbbbbubb|8:eeeeeesssbbbbbbbbbbbbbb|10:peeeeesbbbbbbbbbbbbbbu|10:peeeeesssbsbbbbbbbbbb.u|12:ppeeeesbsbbbbbbbbbbubuuu|12:peeeeesesbsbbbbbbbbbbuub|12:p.ppeeeesbsbbbbbbbbbbbbbuu|14:peeeeesesssbsbbbbbbbbbbbb|17:upeeeeesbbbbbbbbbbbbbu.u|16:peeeeeeesssssbbbbbbbbbbbbbu|19:peeeeeeeesbbbbbbbbbbbbbbbb|18:eeeeeeeeeesssbbbbbbbbbbbbubbb|19:eueeeeeeeeesbbbbbbbbbbbbbbb.bu|19:peeeeeeeesesssbbbbbbbbbbbbbbbbbu|21:u.eeeeeeeeesbbbbbbbbbbbbbbbbbbu|20:peeeeeeeeesesssbsbbbbbbbbbbbbbbbbuu|24:ppeeeeeeeesesbbbbbbbbbbbbbbbbbu|24:peeeeeeeeesesssbbbbbbbbbbbbbbbbb|28:peeeeeeeeesbsbbbbbbbbbbbbbbbb|27:peeeeeeeeeesesssbsbbbbbbbbbbbbuu|30:peeeeeeeeeeesbbbbbbbbbbbbbuuuu|29:eueeeeeeeeesesssbsbbbbbbbbbbbuubb|32:uupeeeeeeeeesbsbbbbbbbbbbbbbbbuu..u|31:eeeeeeeeeeesesesssbsbbbbbbbbbbbbbbbu|35:ppeeeeeeeeeeesbbbbbbbbbbbbbbbbbbuuu|35:eeeeeeeeeeesesssbbbbbbbbbbbbbbbbbbbu|37:peeeeeeeeeeeesbbbbbbbbbbbbbbbbbbbbuu|37:ueeeeeeeeeeeesssbsbubbbbbbbbbbbbbbbbuu|40:eeeeeeeeeeeesbbbbbbbbbbbbbbbbbbbbbbuu|39:eeeeeeeeeeesesssssbbbbbbbbbbbbbbbbbbbbu|42:peeeeeeeeeeeebbbbbbbbbbbbbbbbbbbbbbbbu|41:peueeeeeeeesesssssbsbbbbbbbbbbbbbbbbbbbbu|44:peeeeeeeeeeeeesbbbbbbbbbbbbbbbbbbbbbbbbu|44:uueeeeeeeeeesesssbsbsbbbbbbbbbbbbbbbbbbbuu|45:upeeeeeeeeeeeeesbsbbbbbbbbbbbbbbbbbbbbbbb|46:eeeeeeeeeeeesesesssbsbbbbbbbbbbbbbbbbbbbb|47:ueeeeeeeeeeeeeeeesbbbbbbbbbbbbbbbbbbbbbbbb|49:eeeeeeeeeeeeesesssssssbsbsbbbbbbbbbbbbbbbu|52:peeeeeeeeeeeeeeeeesbsbbbbbbbbbbbbbbbbbbb|52:aaaaeeeeeeeeeeeesesesssbbbbbbbbbbbbbbbubuu|55:apeeeeeeeeeeeeeeeeesbbbbbbbbbbbbbbububbu|54:aaaaeeeeeeeeeeeeeesesssssbbbbbbbbbbbbbbbbuu|57:ppeeeeeeeeeeeeeeeeeeesbbbbbbbbbbbbbbbbbbb|58:eeeeeeeeeeeeeeeeseeesssssbbbbbbbbbbbbbbbb|60:p..eeeeeeeeeeeeeeeeeeesbbbbbbbbbbbbbbbbbu|63:eueeeeeeeeeeeeeseeesbubbbbbbbbbbbbbbbb|62:p..eeeeeeeeeeeeeeeeesbbbbbbbbbbbbbbbbbbbu|65:eueeeeeeeeeeeeeeessassbsbbbbbbbbbbbbbbu|67:eeeeeeeeeeeeeeeeeeebbbbbbbbbbbbbbbbbuu|67:eueeeeeeeeeeeeeseaaassbsbsbbbbbbbbbbbbuu|67:ppu.eeeeeeeeeeeeeeeeeaesbbbbbbbbbbbbbbbu|70:ueueeeeeeeeeeeaeaeaesssssbsbbbbbbbbbbuu|70:p..eeeeeeeueeeeeeeeeeeeesbbbbbbbbbbbbbuu|73:eueeeeeeeeeeeeeaesesesssssbbbbbbbbbbuu|73:ppeueeeeeeeeeeeeeeeeeeeeesbbbbbbbbbbbuu|75:ueueeeeeeaaeeeeeeeesesesssbsbbbbbbubuu|75:pppeeeeeeaaeeeeeeeeeeeeeesbbbbbbbbbbbb|79:eueeeaaeeeeeeeeeeeesesssssbsbbbbbbbbb|78:pppeauaaaeeeeeeeeeeeeeeeeesbbbbbbbbbbuuu|79:u.ueeaaeeeeeeeeeeeeeeeeaesssssbbubbbuuuu|82:ppaaeaueeeeeeeeeeeeeeeeeeesbbbbbbbubbbuu|83:eaaaaeeeeeeeeeeeeeeeeeeaesasbsbbbbuuuubbb|84:uppaeaeeeeeeeeeeeeeeeeeeeesbbbbbbbubbbbbb|85:aaaaaaaeeeeeeeeeeeeeeeeeeassssbsbbbbbubbubu|87:upaaaaeeeeeeeeeeeeeeeeeeeeesbsbbbbbbbbbubu|87:aaaaaaaaaaaeeeeeeeeeeeeeeaesesssbsbbbbbbubuu|91:ppaaauueeeeeeeeeeeeeeeeeeeesbbbbbbbbbbubb|90:aaaaaaaaaaeeeeeeeeeeeeeeeesesssssbsbbbbbubuuuub|95:paaaeaeeeeaeeeeueeeeeeeeeeesbsbbbbbbbbbbbu|96:aaaaaaaaeeeeeeeueeeeeeeeeeaesssbbbbbbbbbbub|101:apaaaaaaeeeeeeeeeeeeeeeeeababbbbbbbbbbbbu|102:aaaaaaaaaaaeaeeeeeeeeeaaaaaaaaaaabbbububbb|106:aaaaaaaaaaaeeeeeeeeeeaaaaaaaabbbbbbbbbb|107:aaaaaeaaeaaaeaeaeaeaaaaaaaaababbbbbbbuu|110:aaaaaaaaaaaaaaaeaaaaaaaaabbbbbbbbbbbb|113:aaaaaaaaaaaaaaaaaaaaaaaababbbbbbbb|116:aaaaaaaaaaaaaaaaaaaeabbbbbbbbbub|117:aaaaaaaaaaaaaaaaaaaaaaaababbbbbb|120:aaaaaaaaaaaaaaaaaeeeabbbbbbbb|122:aaaaaa.aaaaaaaaeaeaaaaababbubuuuuuuuuu.uuu|126:aa.aaaaaaeaeeeeeeeabbbbbbb|134:aaaeeeeeaeaaabababbb|128:a.....ae.eeeeeeeeeababbbbu|137:eaueueeaeaaaaaaabfb|136:ea.e.eueaeeeeeaubbb.u|138:uafeaeaeaeaeaaaaabfbf|141:aaaaeeeueeeeaaabbb|141:ffafaaaaeaeaeaafaff|143:aaaaeaeeeeeeeeaff|146:uafaaaaeaafaf.f|149:eaaaaaaaaff.f.f|149:ffffafafafa.f.f|150:aaaaaaaaf..fff.f|152:faaafaffff.a.a|153:aaauauaa..aaa.a...f|155:uaaaaaaau.a.a.ff|157:a.a.a...aaafa...a|157:a.aaa.a...a.fffa|161:a.a...aaafa...a|165:a...afafaa|165:a...aaaaa...a|170:faaaaae|172:aaaa|174:aaaau|176:aa|176:a';

  // main path of the uranium-238 series: [symbol, Z, A (label), half-life (s), mode of its decay]
  var U238 = [
    ['U', 92, 238, 1.40996e17, 'α'], ['Th', 90, 234, 2082240, 'β⁻'], ['Pa', 91, '234m', 69.54, 'β⁻'],
    ['U', 92, 234, 7.74723e12, 'α'], ['Th', 90, 230, 2.37939e12, 'α'], ['Ra', 88, 226, 5.04911e10, 'α'],
    ['Rn', 86, 222, 330350.4, 'α'], ['Po', 84, 218, 185.82, 'α'], ['Pb', 82, 214, 1623.6, 'β⁻'],
    ['Bi', 83, 214, 1182.6, 'β⁻'], ['Po', 84, 214, 1.6346e-4, 'α'], ['Pb', 82, 210, 7.00564e8, 'β⁻'],
    ['Bi', 83, 210, 433036.8, 'β⁻'], ['Po', 84, 210, 11955686.4, 'α'], ['Pb', 82, 206, Infinity, '']
  ];

  NV.decay = { gamow: gamow, betaShape: betaShape, chain2: chain2, tMax: tMax, fmtT: fmtT, EE: EE, CHART: CHART, U238: U238 };

  function wavy(x0, y0, x1, y1, n, amp) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, pts = [];
    var m = Math.max(2, Math.round(L / 2));
    for (var i = 0; i <= m; i++) {
      var s = L * i / m, o = amp * Math.sin(2 * Math.PI * n * i / m) * Math.min(1, Math.min(i, m - i) / 4);
      pts.push([x0 + ux * s - uy * o, y0 + uy * s + ux * o]);
    }
    return polyD(pts);
  }

  /* =====================================================================
     47-20-01 Fig. 1: where each decay mode moves a nuclide on the N-Z plane
     ===================================================================== */

  scenes['decay-modes'] = function () {
    var S = Math.round(4.5 * FPS);
    var MODES = [
      { k: 'α', dN: -2, dZ: -2, col: AMB, P: nuc(238, 'U'), D: nuc(234, 'Th'),
        l1: nuc(238, 'U') + ' → ' + nuc(234, 'Th') + ' + ' + nuc(4, 'He') + '      Q = 4.270 MeV', l2: 'ΔZ = −2    ΔN = −2    ΔA = −4' },
      { k: 'β⁻', dN: -1, dZ: 1, col: ACC, P: nuc(14, 'C'), D: nuc(14, 'N'),
        l1: nuc(14, 'C') + ' → ' + nuc(14, 'N') + ' + e⁻ + ν̄      Q = 0.156 MeV', l2: 'ΔZ = +1    ΔN = −1    ΔA = 0' },
      { k: 'β⁺, EC', dN: 1, dZ: -1, col: WARM, P: nuc(22, 'Na'), D: nuc(22, 'Ne'),
        l1: nuc(22, 'Na') + ' → ' + nuc(22, 'Ne') + ' + e⁺ + ν      Q(EC) = 2.843 MeV', l2: 'ΔZ = −1    ΔN = +1    ΔA = 0' },
      { k: 'γ', dN: 0, dZ: 0, col: INK, P: nuc(60, 'Ni') + '*', D: nuc(60, 'Ni'),
        l1: nuc(60, 'Ni') + '* → ' + nuc(60, 'Ni') + ' + γ      1.333 MeV', l2: 'ΔZ = 0    ΔN = 0    ΔA = 0' }
    ];
    var GX = 76, GY = 62, C = 50, CX = 468, CY = 187, RN = 36, ui = {};
    function cellX(dN) { return GX + C * (dN + 2) + C / 2; }
    function cellY(dZ) { return GY + C * (2 - dZ) + C / 2; }

    function build(svg) {
      var g = el('g', null, svg), i;
      for (i = 0; i <= 5; i++) {
        el('line', { x1: GX + C * i, x2: GX + C * i, y1: GY, y2: GY + 5 * C, stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.35 }, g);
        el('line', { x1: GX, x2: GX + 5 * C, y1: GY + C * i, y2: GY + C * i, stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.35 }, g);
      }
      ['N−2', 'N−1', 'N', 'N+1', 'N+2'].forEach(function (s, k) { txt(g, GX + C * k + C / 2, GY + 5 * C + 16, 12, 'middle', s); });
      ['Z+2', 'Z+1', 'Z', 'Z−1', 'Z−2'].forEach(function (s, k) { txt(g, GX - 8, GY + C * k + C / 2, 12, 'end', s); });
      txt(g, GX + 2.5 * C, GY + 5 * C + 40, 13, 'middle', 'neutron number');
      txt(g, GX - 50, GY + 2.5 * C, 13, 'middle', 'proton number', { transform: 'rotate(-90 ' + (GX - 50) + ' ' + (GY + 2.5 * C) + ')' });
      // faint map of all four displacements
      MODES.forEach(function (m) {
        if (!m.dN && !m.dZ) return;
        el('rect', { x: cellX(m.dN) - C / 2 + 3, y: cellY(m.dZ) - C / 2 + 3, width: C - 6, height: C - 6, fill: m.col, 'fill-opacity': 0.1 }, g);
      });
      el('rect', { x: cellX(0) - C / 2 + 2, y: cellY(0) - C / 2 + 2, width: C - 4, height: C - 4, fill: 'none', stroke: INK, 'stroke-width': 1.6 }, g);
      ui.hi = el('rect', { width: C - 6, height: C - 6, 'fill-opacity': 0.32 }, g);
      ui.arr = []; ui.mk = [];
      MODES.forEach(function (m) {
        var mk = arrowMarker(svg, m.col);
        ui.arr.push(el('line', { x1: cellX(0), y1: cellY(0), stroke: m.col, 'stroke-width': 2.4, 'marker-end': mk }, g));
      });
      ui.ring = el('circle', { cx: cellX(0), cy: cellY(0), fill: 'none', stroke: INK, 'stroke-width': 1.6 }, g);
      ui.pl = txt(g, cellX(0), cellY(0), 13, 'middle', '', halo());
      ui.dl = txt(g, 0, 0, 13, 'middle', '', halo());
      ui.title = txt(svg, GX + 2.5 * C, 34, 16, 'middle', '');
      // nucleus picture
      ui.nuc = el('circle', { cx: CX, cy: CY, r: RN, fill: INK, 'fill-opacity': 0.1, stroke: INK, 'stroke-width': 1.5 }, svg);
      ui.glow = el('circle', { cx: CX, cy: CY, r: RN + 7, fill: 'none', stroke: WARM, 'stroke-width': 2, 'stroke-dasharray': '3 4' }, svg);
      ui.nl = txt(svg, CX, CY, 14, 'middle', '');
      ui.alpha = el('g', null, svg);
      [[-4, -4, WARM], [4, 4, WARM], [4, -4, PAPER], [-4, 4, PAPER]].forEach(function (c) {
        el('circle', { cx: c[0], cy: c[1], r: 4.6, fill: c[2], stroke: INK, 'stroke-width': 1 }, ui.alpha);
      });
      ui.e = el('circle', { r: 4, fill: ACC }, svg);
      ui.nu = el('circle', { r: 3.2, fill: PAPER, stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '2 2' }, svg);
      ui.gam = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.6 }, svg);
      ui.l1p = txt(svg, 0, 0, 13, 'start', '');
      ui.l2p = txt(svg, 0, 0, 13, 'start', '');
      ui.eq = txt(svg, W / 2, 392, 15, 'middle', '');
      ui.dz = txt(svg, W / 2, 422, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }

    function draw(f) {
      var k = Math.min(MODES.length - 1, Math.floor(f / S)), m = MODES[k], u = (f - k * S) / S;
      var go = smooth(seg(u, 0.22, 0.5)), fly = seg(u, 0.22, 0.8);
      ui.title.textContent = m.k + ' decay';
      ui.title.style.fill = m.col;
      ui.hi.setAttribute('x', px(cellX(m.dN) - C / 2 + 3)); ui.hi.setAttribute('y', px(cellY(m.dZ) - C / 2 + 3));
      ui.hi.style.fill = m.col; ui.hi.style.opacity = (m.dN || m.dZ) ? go : 0;
      ui.arr.forEach(function (a, i) {
        var on = i === k && (m.dN || m.dZ) && go > 0.02;
        show(a, on);
        if (!on) return;
        var tx = cellX(m.dN), ty = cellY(m.dZ), L = Math.sqrt(Math.pow(tx - cellX(0), 2) + Math.pow(ty - cellY(0), 2)), s = go * (L - 22) / L;
        a.setAttribute('x2', px(lerp(cellX(0), tx, s))); a.setAttribute('y2', px(lerp(cellY(0), ty, s)));
      });
      show(ui.ring, !m.dN && !m.dZ && u > 0.22 && u < 0.7);
      ui.ring.setAttribute('r', px(8 + 26 * seg(u, 0.22, 0.7))); ui.ring.style.opacity = 1 - seg(u, 0.22, 0.7);
      setT(ui.pl, (m.dN || m.dZ || u < 0.3) ? m.P : m.D);
      setT(ui.dl, m.D); ui.dl.setAttribute('x', px(cellX(m.dN))); ui.dl.setAttribute('y', px(cellY(m.dZ)));
      ui.dl.style.opacity = (m.dN || m.dZ) ? smooth(seg(u, 0.42, 0.6)) : 0;
      // picture
      setT(ui.nl, u < 0.22 ? m.P : m.D);
      show(ui.glow, k === 3 && u < 0.22);
      var d = RN + 4 + 96 * fly, on = u >= 0.22;
      show(ui.alpha, on && k === 0); show(ui.e, on && (k === 1 || k === 2)); show(ui.nu, on && (k === 1 || k === 2)); show(ui.gam, on && k === 3);
      show(ui.l1p, on && fly > 0.25); show(ui.l2p, on && fly > 0.25 && (k === 1 || k === 2));
      var a1 = -0.5, a2 = 0.45, x1 = CX + d * Math.cos(a1), y1 = CY + d * Math.sin(a1), x2 = CX + d * 1.08 * Math.cos(a2), y2 = CY + d * 1.08 * Math.sin(a2);
      if (k === 0) {
        ui.alpha.setAttribute('transform', 'translate(' + px(CX + d * 0.8 * Math.cos(-0.2)) + ' ' + px(CY + d * 0.8 * Math.sin(-0.2)) + ')');
        setT(ui.l1p, 'α (' + nuc(4, 'He') + ' nucleus)'); ui.l1p.setAttribute('x', px(Math.min(CX + d * 0.8 * Math.cos(-0.2) - 34, W - 122))); ui.l1p.setAttribute('y', px(CY + d * 0.8 * Math.sin(-0.2) - 24));
      } else if (k === 1 || k === 2) {
        ui.e.setAttribute('cx', px(x1)); ui.e.setAttribute('cy', px(y1)); ui.e.style.fill = k === 1 ? ACC : WARM;
        ui.nu.setAttribute('cx', px(x2)); ui.nu.setAttribute('cy', px(y2));
        setT(ui.l1p, k === 1 ? 'e⁻' : 'e⁺'); ui.l1p.setAttribute('x', px(x1 - 4)); ui.l1p.setAttribute('y', px(y1 - 16));
        ui.l2p.textContent = k === 1 ? 'ν̄' : 'ν'; ui.l2p.setAttribute('x', px(x2 - 4)); ui.l2p.setAttribute('y', px(y2 + 17));
      } else {
        var gx0 = CX + (RN + 4 + 96 * Math.max(0, fly - 0.35)) * Math.cos(-0.3), gy0 = CY + (RN + 4 + 96 * Math.max(0, fly - 0.35)) * Math.sin(-0.3);
        var gx1 = CX + d * Math.cos(-0.3), gy1 = CY + d * Math.sin(-0.3);
        ui.gam.setAttribute('d', wavy(gx0, gy0, gx1, gy1, Math.max(1, Math.round((d - RN) / 14 * Math.min(1, fly / 0.35))), 5));
        setT(ui.l1p, 'γ'); ui.l1p.setAttribute('x', px(gx1 - 4)); ui.l1p.setAttribute('y', px(gy1 - 16));
      }
      setT(ui.eq, m.l1); ui.dz.textContent = m.l2;
    }
    return { frames: MODES.length * S, poster: Math.round(0.7 * S), height: 450, build: build, draw: draw };
  };

  /* =====================================================================
     47-20-01 Fig. 2: chart of the nuclides by decay mode of the ground state
     ===================================================================== */

  scenes['decay-chart'] = function () {
    var P = { x: 70, y: 40, w: 504, h: 336 }, NMAX = 180, ZMAX = 120, c = P.w / NMAX;
    var ORDER = ['s', 'b', 'e', 'a', 'o'];
    var META = { s: ['stable', INK, 1], b: ['β⁻', ACC, 0.85], e: ['EC, β⁺', WARM, 0.8], a: ['α', AMB, 0.95], o: ['SF, p, n, or not measured', INK, 0.3] };
    var STEP = 2 * FPS, END = ORDER.length * STEP + 4 * FPS, ui = { g: {}, n: {} };

    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: NMAX, y0: 0, y1: ZMAX, xticks: [0, 20, 40, 60, 80, 100, 120, 140, 160, 180], yticks: [0, 20, 40, 60, 80, 100, 120],
        xlabel: 'neutron number N', ylabel: 'proton number Z' });
      var d = { s: '', b: '', e: '', a: '', o: '' }, cnt = { s: 0, b: 0, e: 0, a: 0, o: 0 };
      CHART.split('|').forEach(function (row, z) {
        var i = row.indexOf(':'), n0 = +row.slice(0, i), s = row.slice(i + 1);
        for (var k = 0; k < s.length; k++) {
          var ch = s.charAt(k);
          if (ch === '.') continue;
          var key = d[ch] !== undefined ? ch : 'o';
          cnt[key]++;
          d[key] += 'M' + (ax.sx(n0 + k) - c / 2).toFixed(1) + ' ' + (ax.sy(z) - c / 2).toFixed(1) + 'h' + c.toFixed(1) + 'v' + c.toFixed(1) + 'h-' + c.toFixed(1) + 'z';
        }
      });
      el('line', { x1: ax.sx(0), y1: ax.sy(0), x2: ax.sx(120), y2: ax.sy(120), stroke: INK, 'stroke-width': 0.9, 'stroke-dasharray': '4 4' }, svg);
      txt(svg, ax.sx(96), ax.sy(109), 12, 'end', 'N = Z', halo());
      ['o', 'a', 'e', 'b', 's'].forEach(function (k) {
        ui.g[k] = el('path', { d: d[k], fill: META[k][1], 'fill-opacity': META[k][2] }, svg);
      });
      ORDER.forEach(function (k, i) {
        var y = P.y + 20 + 21 * i, gl = el('g', null, svg);
        el('rect', { x: P.x + 14, y: y - 6, width: 12, height: 12, fill: META[k][1], 'fill-opacity': META[k][2] }, gl);
        txt(gl, P.x + 34, y, 12, 'start', META[k][0] + '  ' + cnt[k]);
        ui.n[k] = gl;
      });
      ui.pb = el('g', null, svg);
      el('circle', { cx: ax.sx(126), cy: ax.sy(82), r: 6, fill: 'none', stroke: INK, 'stroke-width': 1.3 }, ui.pb);
      txt(ui.pb, ax.sx(126) + 10, ax.sy(82) + 14, 12, 'start', nuc(208, 'Pb') + '  N/Z = 1.54', halo());
      ui.cnt = cnt;
      ui.read = txt(svg, W / 2, P.y + P.h + 72, 15, 'middle', '');
    }
    function draw(f) {
      var shown = 0;
      ORDER.forEach(function (k, i) {
        var o = smooth(seg(f, i * STEP, i * STEP + 12));
        ui.g[k].style.opacity = o; ui.n[k].style.opacity = o;
        if (f >= i * STEP) shown += ui.cnt[k];
      });
      ui.pb.style.opacity = smooth(seg(f, ORDER.length * STEP, ORDER.length * STEP + 12));
      ui.read.textContent = 'ground states shown: ' + shown + ' of ' + (ui.cnt.s + ui.cnt.b + ui.cnt.e + ui.cnt.a + ui.cnt.o);
    }
    return { frames: END, poster: END - 1, height: 470, build: build, draw: draw };
  };

  /* =====================================================================
     47-20-01 Fig. 3: Coulomb barrier and the Gamow estimate of alpha half-lives
     ===================================================================== */

  scenes['decay-alpha-barrier'] = function () {
    var ZD = 82, AD = 208, Q0 = 4.6, Q1 = 9.4, SWEEP = 16 * FPS, END = SWEEP;
    var P1 = { x: 84, y: 36, w: 452, h: 220 }, P2 = { x: 84, y: 334, w: 452, h: 210 }, ui = {};
    var g0 = gamow(ZD, AD, 6), R = g0.R;
    function QAt(f) { return Q0 + (Q1 - Q0) * 0.5 * (1 - Math.cos(2 * Math.PI * f / SWEEP)); }
    function V(r) { return 2 * ZD * E2 / r; }
    var LAB = { 210: [10, -10, 'start'], 212: [8, -8, 'start'], 214: [8, -8, 'start'], 218: [8, -8, 'start'], 208: [-8, -10, 'end'] };

    function build(svg) {
      var a1 = axes(svg, P1, { x0: 0, x1: 70, y0: -10, y1: 32, xticks: [0, 10, 20, 30, 40, 50, 60, 70], yticks: [-10, 0, 10, 20, 30],
        xlabel: 'distance between centres r (fm)', ylabel: 'energy (MeV)' });
      ui.a1 = a1;
      var clip1 = clipFor(svg, P1);
      el('line', { x1: P1.x, x2: P1.x + P1.w, y1: a1.sy(0), y2: a1.sy(0), stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.5 }, svg);
      ui.fill = el('path', { fill: AMB, 'fill-opacity': 0.3, 'clip-path': clip1 }, svg);
      var pts = [[a1.sx(0), a1.sy(-8)], [a1.sx(R), a1.sy(-8)], [a1.sx(R), a1.sy(V(R))]];
      for (var i = 0; i <= 240; i++) { var r = R + (70 - R) * i / 240; pts.push([a1.sx(r), a1.sy(V(r))]); }
      el('path', { d: polyD(pts), fill: 'none', stroke: INK, 'stroke-width': 2, 'clip-path': clip1 }, svg);
      txt(svg, a1.sx(R) + 8, a1.sy(V(R)) + 4, 12, 'start', 'R = ' + num(R, 1) + ' fm,  V(R) = ' + num(V(R), 1) + ' MeV', halo());
      txt(svg, a1.sx(20), a1.sy(V(20)) - 16, 12, 'start', 'V = 2 Z e² / r   (Z = 82)', halo());
      ui.bline = el('line', { y1: P1.y, stroke: AMB, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, svg);
      ui.qline = el('line', { x1: a1.sx(0), stroke: AMB, 'stroke-width': 2 }, svg);
      ui.bdot = el('circle', { r: 4, fill: AMB }, svg);
      ui.ql = txt(svg, P1.x + P1.w - 8, 0, 12, 'end', '', halo({ fill: AMB }));
      ui.bl = txt(svg, 0, P1.y - 10, 12, 'middle', '');

      var a2 = axes(svg, P2, { x0: 4, x1: 10, y0: -8, y1: 20, xticks: [4, 5, 6, 7, 8, 9, 10],
        yticks: [{ v: -6, l: '1 μs' }, { v: 0, l: '1 s' }, { v: Math.log10(86400), l: '1 d' }, { v: Math.log10(YEAR), l: '1 y' }, { v: Math.log10(YEAR) + 6, l: '10^{6} y' }, { v: Math.log10(YEAR) + 9, l: '10^{9} y' }],
        xlabel: 'decay energy Q (MeV)', ylabel: 'half-life' });
      richAll(a2.g);
      ui.a2 = a2;
      var clip2 = clipFor(svg, P2), cp = [];
      for (i = 0; i <= 200; i++) { var q = 4 + 6 * i / 200; cp.push([a2.sx(q), a2.sy(Math.log10(gamow(ZD, AD, q).T))]); }
      el('path', { d: polyD(cp), fill: 'none', stroke: AMB, 'stroke-width': 2, 'clip-path': clip2 }, svg);
      EE.forEach(function (e) {
        if (e[0] !== 84) return;
        var x = a2.sx(e[2]), y = a2.sy(Math.log10(e[3]));
        el('circle', { cx: x, cy: y, r: 3.6, fill: PAPER, stroke: INK, 'stroke-width': 1.5 }, svg);
        var L = LAB[e[1]];
        if (L) txt(svg, x + L[0], y + L[1], 11, L[2], nuc(e[1], 'Po'), halo());
      });
      el('circle', { cx: P2.x + P2.w - 150, cy: P2.y + 16, r: 3.6, fill: PAPER, stroke: INK, 'stroke-width': 1.5 }, svg);
      txt(svg, P2.x + P2.w - 140, P2.y + 16, 12, 'start', 'measured, Po isotopes');
      el('line', { x1: P2.x + P2.w - 158, x2: P2.x + P2.w - 142, y1: P2.y + 34, y2: P2.y + 34, stroke: AMB, 'stroke-width': 2 }, svg);
      txt(svg, P2.x + P2.w - 140, P2.y + 34, 12, 'start', 'Gamow estimate');
      ui.cur = el('line', { y1: P2.y, y2: P2.y + P2.h, stroke: INK, 'stroke-width': 1 }, svg);
      ui.dot = el('circle', { r: 5, fill: AMB, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      ui.read = txt(svg, W / 2, P2.y + P2.h + 70, 15, 'middle', '');
    }
    function draw(f) {
      var Q = QAt(f), g = gamow(ZD, AD, Q), a1 = ui.a1, a2 = ui.a2, i;
      var yq = a1.sy(Q);
      ui.qline.setAttribute('y1', px(yq)); ui.qline.setAttribute('y2', px(yq)); ui.qline.setAttribute('x2', px(a1.sx(70)));
      ui.bdot.setAttribute('cx', px(a1.sx(g.b))); ui.bdot.setAttribute('cy', px(yq));
      var pts = [[a1.sx(R), yq], [a1.sx(R), a1.sy(V(R))]];
      for (i = 0; i <= 80; i++) { var r = R + (g.b - R) * i / 80; pts.push([a1.sx(r), a1.sy(V(r))]); }
      ui.fill.setAttribute('d', polyD(pts) + 'Z');
      ui.ql.textContent = 'Q = ' + num(Q, 2) + ' MeV'; ui.ql.setAttribute('y', px(yq - 11));
      ui.bline.setAttribute('x1', px(a1.sx(g.b))); ui.bline.setAttribute('x2', px(a1.sx(g.b))); ui.bline.setAttribute('y2', px(yq));
      ui.bl.textContent = 'b = ' + num(g.b, 1) + ' fm'; ui.bl.setAttribute('x', px(clamp(a1.sx(g.b), P1.x + 40, P1.x + P1.w - 40)));
      var x = a2.sx(Q), ly = Math.log10(g.T);
      ui.cur.setAttribute('x1', px(x)); ui.cur.setAttribute('x2', px(x));
      ui.dot.setAttribute('cx', px(x)); ui.dot.setAttribute('cy', px(a2.sy(clamp(ly, -8, 20))));
      setT(ui.read, 'Q = ' + num(Q, 2) + ' MeV    2G = ' + num(g.G2, 1) + '    T½ ≈ ' + fmtT(g.T));
    }
    return { frames: END, poster: Math.round(SWEEP * Math.acos(1 - 2 * (5.4075 - Q0) / (Q1 - Q0)) / (2 * Math.PI)), height: 640, build: build, draw: draw };
  };

  /* =====================================================================
     47-20-01 Fig. 4: beta decay of the free neutron, energy shared by electron and antineutrino
     ===================================================================== */

  scenes['decay-beta-spectrum'] = function () {
    var Q = 782.347, NEV = 1500, BW = 25, NB = 32, ROWS = 7, END = 17 * FPS;
    var P = { x: 84, y: 300, w: 452, h: 200 }, BX = 150, BWID = 370, ui = {};
    var cdf = [], M = 2000, i, acc = 0, mean = 0;
    for (i = 0; i <= M; i++) { var w = betaShape(Q * i / M, Q); acc += w; mean += w * Q * i / M; cdf.push(acc); }
    mean /= acc;
    var r = rng(47), ev = [];
    for (i = 0; i < NEV; i++) {
      var u = r() * acc, lo = 0, hi = M;
      while (hi - lo > 1) { var md = (lo + hi) >> 1; if (cdf[md] < u) lo = md; else hi = md; }
      ev.push(Q * hi / M);
    }
    function nAt(f) { return Math.min(NEV, f <= 60 ? Math.floor(f / 6) : 10 + Math.floor((f - 60) * 5.4)); }
    var expBin = [];
    for (i = 0; i < NB; i++) {
      var s = 0;
      for (var j = 0; j < 50; j++) s += betaShape(BW * (i + (j + 0.5) / 50), Q);
      expBin.push(s / 50 * BW / (acc * Q / M));
    }

    function build(svg) {
      txt(svg, BX, 34, 12, 'start', 'electron', { fill: ACC });
      txt(svg, BX + BWID, 34, 12, 'end', 'antineutrino', { 'fill-opacity': 0.75 });
      txt(svg, BX + BWID / 2, 34, 12, 'middle', 'Q = 782.3 keV in every decay');
      ui.rows = [];
      for (var k = 0; k < ROWS; k++) {
        var y = 56 + 26 * k, g = el('g', null, svg);
        var o = { g: g, e: el('rect', { x: BX, y: y, height: 16, fill: ACC }, g), n: el('rect', { y: y, height: 16, fill: INK, 'fill-opacity': 0.22 }, g),
          t: txt(g, BX - 10, y + 8, 12, 'end', '') };
        el('rect', { x: BX, y: y, width: BWID, height: 16, fill: 'none', stroke: INK, 'stroke-width': 0.9 }, g);
        ui.rows.push(o);
      }
      txt(svg, BX - 10, 56 + 26 * ROWS + 2, 11, 'end', 'T (keV)', { 'fill-opacity': 0.75 });
      var ax = axes(svg, P, { x0: 0, x1: 800, y0: 0, y1: 0.08, xticks: [0, 200, 400, 600, 800], yticks: [0, 0.02, 0.04, 0.06, 0.08],
        xlabel: 'kinetic energy of the electron T (keV)', ylabel: 'fraction per 25 keV' });
      ui.ax = ax;
      var clip = clipFor(svg, P);
      ui.bars = [];
      for (var b = 0; b < NB; b++) ui.bars.push(el('rect', { x: ax.sx(b * BW) + 0.5, width: ax.sx(BW) - ax.sx(0) - 1, fill: ACC, 'fill-opacity': 0.45, 'clip-path': clip }, svg));
      var pts = [];
      for (var m = 0; m <= 300; m++) { var T = Q * m / 300; pts.push([ax.sx(T), ax.sy(betaShape(T, Q) * BW / (acc * Q / M))]); }
      el('path', { d: polyD(pts), fill: 'none', stroke: INK, 'stroke-width': 2 }, svg);
      el('line', { x1: ax.sx(Q), x2: ax.sx(Q), y1: P.y, y2: P.y + P.h, stroke: WARM, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, svg);
      txt(svg, ax.sx(Q) - 8, P.y + 14, 12, 'end', 'two bodies only: one line at Q', halo({ fill: WARM }));
      txt(svg, ax.sx(500), ax.sy(0.058), 12, 'start', 'curve: p E (Q − T)²', halo());
      ui.read = txt(svg, W / 2, P.y + P.h + 70, 15, 'middle', '');
    }
    function draw(f) {
      var n = nAt(f), k, b, h = [], sum = 0;
      for (b = 0; b < NB; b++) h.push(0);
      for (k = 0; k < n; k++) { h[Math.min(NB - 1, Math.floor(ev[k] / BW))]++; sum += ev[k]; }
      for (k = 0; k < ROWS; k++) {
        var idx = n - 1 - k, o = ui.rows[k];
        show(o.g, idx >= 0);
        if (idx < 0) continue;
        var we = BWID * ev[idx] / Q;
        o.e.setAttribute('width', px(we)); o.n.setAttribute('x', px(BX + we)); o.n.setAttribute('width', px(BWID - we));
        o.t.textContent = num(ev[idx], 0);
        o.g.style.opacity = k === 0 ? 1 : 0.85 - 0.09 * k;
      }
      var ax = ui.ax;
      for (b = 0; b < NB; b++) {
        var v = n ? h[b] / n : 0, y = ax.sy(v);
        ui.bars[b].setAttribute('y', px(y)); ui.bars[b].setAttribute('height', px(Math.max(0, P.y + P.h - y)));
      }
      ui.read.textContent = 'decays: ' + n + '    mean T = ' + (n ? num(sum / n, 0) : '–') + ' keV    (spectrum: ' + num(mean, 0) + ' keV)';
    }
    return { frames: END, poster: END - 1, height: 590, build: build, draw: draw, _mean: mean, _exp: expBin };
  };

  /* =====================================================================
     47-20-01 Fig. 5: cobalt-60, a beta decay followed by two gamma rays
     ===================================================================== */

  scenes['decay-gamma-cascade'] = function () {
    var QB = 2822.81, L2 = 2505.753, L1 = 1332.514, END = 9 * FPS, ui = {};
    function yE(E) { return 372 - E * 0.108; }
    var XC0 = 50, XC1 = 190, XN0 = 250, XN1 = 480, XG1 = 330, XG2 = 400;
    var TB0 = 24, TB1 = 44, TG1 = 64, TG2 = 104;

    function build(svg) {
      var mk = arrowMarker(svg, INK), mkA = arrowMarker(svg, ACC);
      function level(x0, x1, E, lab, jp) {
        el('line', { x1: x0, x2: x1, y1: yE(E), y2: yE(E), stroke: INK, 'stroke-width': 1.8 }, svg);
        txt(svg, x1 + 8, yE(E), 12, 'start', lab);
        txt(svg, x0 - 6, yE(E), 12, 'end', jp);
      }
      level(XC0, XC1, QB, '', '5⁺');
      txt(svg, (XC0 + XC1) / 2, yE(QB) - 16, 14, 'middle', nuc(60, 'Co') + '   5.271 y');
      level(XN0, XN1, L2, '2505.8 keV', '');
      level(XN0, XN1, L1, '1332.5 keV', '');
      level(XN0, XN1, 0, '0', '');
      txt(svg, XN0 + 14, yE(L2) - 11, 12, 'start', '4⁺'); txt(svg, XN0 + 14, yE(L1) - 11, 12, 'start', '2⁺'); txt(svg, XN0 + 14, yE(0) - 11, 12, 'start', '0⁺');
      txt(svg, (XN0 + XN1) / 2, yE(0) + 22, 14, 'middle', nuc(60, 'Ni') + '   stable');
      el('line', { x1: XC1, y1: yE(QB), x2: XN0 - 4, y2: yE(L2) - 3, stroke: ACC, 'stroke-width': 1.8, 'marker-end': mkA }, svg);
      txt(svg, XC1 - 4, yE(QB) + 30, 12, 'end', 'β⁻  99.88 %', { fill: ACC });
      txt(svg, XC1 - 4, yE(QB) + 48, 12, 'end', 'T ≤ 317.1 keV', { fill: ACC });
      el('line', { x1: XG1, x2: XG1, y1: yE(L2), y2: yE(L1) - 4, stroke: INK, 'stroke-width': 1.8, 'marker-end': mk }, svg);
      el('line', { x1: XG2, x2: XG2, y1: yE(L1), y2: yE(0) - 4, stroke: INK, 'stroke-width': 1.8, 'marker-end': mk }, svg);
      txt(svg, XG1 + 8, (yE(L2) + yE(L1)) / 2, 12, 'start', 'γ 1173.2 keV', halo());
      txt(svg, XG2 + 8, (yE(L1) + yE(0)) / 2, 12, 'start', 'γ 1332.5 keV', halo());
      ui.dot = el('circle', { r: 6.5, fill: WARM, stroke: PAPER, 'stroke-width': 1.5 }, svg);
      ui.e = el('circle', { r: 4, fill: ACC }, svg);
      ui.nu = el('circle', { r: 3.2, fill: PAPER, stroke: INK, 'stroke-width': 1.1, 'stroke-dasharray': '2 2' }, svg);
      ui.g1 = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.6 }, svg);
      ui.g2 = el('path', { fill: 'none', stroke: INK, 'stroke-width': 1.6 }, svg);
      ui.read = txt(svg, W / 2, 426, 15, 'middle', '');
    }
    function photon(node, f, t0, x, y) {
      var u = seg(f, t0, t0 + 34);
      show(node, f >= t0 && u < 1);
      if (f < t0 || u >= 1) return;
      var x1 = x + 190 * u, x0 = Math.max(x, x1 - 46);
      node.setAttribute('d', wavy(x0, y - 30 * u, x1, y - 30 * u - 6, Math.max(1, Math.round((x1 - x0) / 12)), 4.5));
    }
    function draw(f) {
      var x, y, u;
      if (f < TB0) { x = (XC0 + XC1) / 2; y = yE(QB); }
      else if (f < TB1) { u = smooth(seg(f, TB0, TB1)); x = lerp((XC0 + XC1) / 2, XG1, u); y = lerp(yE(QB), yE(L2), u); }
      else if (f < TG1) { x = XG1; y = yE(L2); }
      else if (f < TG1 + 16) { u = smooth(seg(f, TG1, TG1 + 16)); x = lerp(XG1, XG2, u); y = lerp(yE(L2), yE(L1), u); }
      else if (f < TG2) { x = XG2; y = yE(L1); }
      else { u = smooth(seg(f, TG2, TG2 + 16)); x = XG2; y = lerp(yE(L1), yE(0), u); }
      ui.dot.setAttribute('cx', px(x)); ui.dot.setAttribute('cy', px(y));
      var ub = seg(f, TB0 + 6, TB0 + 46), on = f >= TB0 + 6 && ub < 1;
      show(ui.e, on); show(ui.nu, on);
      ui.e.setAttribute('cx', px(XC1 + 20 + 150 * ub)); ui.e.setAttribute('cy', px(yE(QB) - 6 - 40 * ub));
      ui.nu.setAttribute('cx', px(XC1 + 20 + 170 * ub)); ui.nu.setAttribute('cy', px(yE(QB) - 2 - 12 * ub));
      photon(ui.g1, f, TG1 + 4, XG1 + 90, (yE(L2) + yE(L1)) / 2 - 16);
      photon(ui.g2, f, TG2 + 4, XG2 + 90, (yE(L1) + yE(0)) / 2 - 16);
      var s = f < TB0 ? nuc(60, 'Co') + ', ground state' : f < TG1 ? 'β⁻ decay to the 2505.8 keV level of ' + nuc(60, 'Ni') :
        f < TG2 ? 'γ 1173.2 keV:  4⁺ → 2⁺' : 'γ 1332.5 keV:  2⁺ → 0⁺';
      setT(ui.read, s);
    }
    return { frames: END, poster: TG1 + 10, height: 456, build: build, draw: draw };
  };

  /* =====================================================================
     47-20-01 Fig. 6: 400 nuclei decaying at random against N0 2^(-t/T)
     ===================================================================== */

  scenes['decay-stochastic'] = function () {
    var NX = 20, N0 = NX * NX, PER = 3 * FPS, HL = 6, END = HL * PER, ui = {};
    var r = rng(2026), life = [], order, i;
    for (i = 0; i < N0; i++) life.push(-Math.log(1 - r()) / LN2);
    order = life.slice().sort(function (a, b) { return a - b; });
    function left(t) { var lo = 0, hi = N0; while (lo < hi) { var m = (lo + hi) >> 1; if (order[m] <= t) lo = m + 1; else hi = m; } return N0 - lo; }

    function build(svg) {
      var c = BOX.w / NX, g = el('g', null, svg);
      U.frameRect(g, BOX, 1.1);
      ui.c = [];
      for (i = 0; i < N0; i++) {
        ui.c.push(el('circle', { cx: px(BOX.x + c * (i % NX + 0.5)), cy: px(BOX.y + c * (Math.floor(i / NX) + 0.5)), r: 7.6, 'stroke-width': 1.1 }, g));
      }
      el('circle', { cx: BOX.x + 8, cy: BOX.y + BOX.h + 20, r: 6, fill: ACC }, svg);
      txt(svg, BOX.x + 20, BOX.y + BOX.h + 20, 12, 'start', 'not yet decayed');
      el('circle', { cx: BOX.x + 168, cy: BOX.y + BOX.h + 20, r: 6, fill: WARM }, svg);
      txt(svg, BOX.x + 180, BOX.y + BOX.h + 20, 12, 'start', 'decaying now');
      el('circle', { cx: BOX.x + 308, cy: BOX.y + BOX.h + 20, r: 6, fill: PAPER, stroke: INK, 'stroke-width': 1.1, 'stroke-opacity': 0.4 }, svg);
      txt(svg, BOX.x + 320, BOX.y + BOX.h + 20, 12, 'start', 'daughter');
      var ax = axes(svg, PLOT, { x0: 0, x1: HL, y0: 0, y1: N0, xticks: [0, 1, 2, 3, 4, 5, 6], yticks: [0, 100, 200, 300, 400],
        xlabel: 'time t / T½', ylabel: 'nuclei left' });
      ui.ax = ax;
      for (var k = 1; k <= 3; k++) {
        var x = ax.sx(k), y = ax.sy(N0 / Math.pow(2, k));
        el('path', { d: 'M' + px(PLOT.x) + ' ' + px(y) + 'H' + px(x) + 'V' + px(PLOT.y + PLOT.h), fill: 'none', stroke: INK, 'stroke-width': 0.8, 'stroke-dasharray': '3 3' }, svg);
        txt(svg, x + 5, y - 9, 11, 'start', 'N₀/' + Math.pow(2, k), halo());
      }
      var pts = [];
      for (i = 0; i <= 240; i++) { var t = HL * i / 240; pts.push([ax.sx(t), ax.sy(N0 * Math.pow(2, -t))]); }
      el('path', { d: polyD(pts), fill: 'none', stroke: INK, 'stroke-width': 1.6 }, svg);
      ui.sim = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
      ui.read = txt(svg, W / 2, PLOT.y + PLOT.h + 66, 15, 'middle', '');
    }
    function draw(f) {
      var t = f / PER, dt = 5 / PER;
      for (i = 0; i < N0; i++) {
        var c = ui.c[i], st = life[i] > t ? 0 : life[i] > t - dt ? 1 : 2;
        if (c.__s === st) continue;
        c.__s = st;
        c.style.fill = st === 0 ? ACC : st === 1 ? WARM : PAPER;
        c.style.stroke = st === 2 ? INK : 'none';
        c.setAttribute('stroke-opacity', st === 2 ? 0.3 : 1);
      }
      var ax = ui.ax, pts = [[ax.sx(0), ax.sy(N0)]], n = N0;
      for (i = 0; i < N0 && order[i] <= t; i++) { pts.push([ax.sx(order[i]), ax.sy(n)]); n--; pts.push([ax.sx(order[i]), ax.sy(n)]); }
      pts.push([ax.sx(t), ax.sy(n)]);
      ui.sim.setAttribute('d', polyD(pts));
      ui.read.textContent = 't = ' + num(t, 2) + ' T½    left ' + n + ' of ' + N0 + '    N₀ · 2^(−t/T½) = ' + num(N0 * Math.pow(2, -t), 1);
    }
    return { frames: END, poster: Math.round(1.5 * PER), build: build, draw: draw, _left: left };
  };

  /* =====================================================================
     47-20-01 Fig. 7: the same decay law with 20, 200 and 20 000 nuclei
     ===================================================================== */

  scenes['decay-sample-size'] = function () {
    var SETS = [{ n: 20, col: WARM, seed: 11 }, { n: 200, col: AMB, seed: 5 }, { n: 20000, col: ACC, seed: 3 }];
    var TM = 7, PER = 2.4 * FPS, END = Math.round(TM * PER), P = { x: 84, y: 36, w: 452, h: 330 }, YMIN = 0.004, ui = {};
    SETS.forEach(function (s) {
      var r = rng(s.seed), a = [];
      for (var i = 0; i < s.n; i++) a.push(-Math.log(1 - r()) / LN2);
      a.sort(function (x, y) { return x - y; });
      s.t = a;
    });
    function leftOf(s, t) { var a = s.t, lo = 0, hi = a.length; while (lo < hi) { var m = (lo + hi) >> 1; if (a[m] <= t) lo = m + 1; else hi = m; } return s.n - lo; }

    function build(svg) {
      var ax = axes(svg, P, { x0: 0, x1: TM, y0: YMIN, y1: 1, ylog: true, xticks: [0, 1, 2, 3, 4, 5, 6, 7],
        yticks: [{ v: 1, l: '1' }, { v: 0.5, l: '1/2' }, { v: 0.25, l: '1/4' }, { v: 0.125, l: '1/8' }, { v: 0.0625, l: '1/16' }, { v: 0.03125, l: '1/32' }, { v: 0.015625, l: '1/64' }, { v: 0.0078125, l: '1/128' }],
        xlabel: 'time t / T½', ylabel: 'fraction left N / N₀ (log scale)' });
      ui.ax = ax;
      var clip = clipFor(svg, P);
      SETS.slice(0, 2).forEach(function (s) {
        var up = [], dn = [];
        for (var i = 0; i <= 140; i++) {
          var t = TM * i / 140, p = Math.pow(2, -t), sd = Math.sqrt(p * (1 - p) / s.n);
          up.push([ax.sx(t), ax.sy(p + sd)]); dn.push([ax.sx(t), ax.sy(Math.max(YMIN / 4, p - sd))]);
        }
        el('path', { d: polyD(up.concat(dn.reverse())) + 'Z', fill: s.col, 'fill-opacity': 0.13, 'clip-path': clip }, svg);
      });
      el('line', { x1: ax.sx(0), y1: ax.sy(1), x2: ax.sx(TM), y2: ax.sy(Math.pow(2, -TM)), stroke: INK, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, svg);
      SETS.forEach(function (s, i) {
        s.path = el('path', { fill: 'none', stroke: s.col, 'stroke-width': i === 2 ? 2.2 : 1.8, 'stroke-linejoin': 'round', 'clip-path': clip }, svg);
        var y = P.y + 20 + 20 * i;
        el('line', { x1: P.x + P.w - 150, x2: P.x + P.w - 128, y1: y, y2: y, stroke: s.col, 'stroke-width': 2.4 }, svg);
        txt(svg, P.x + P.w - 120, y, 12, 'start', 'N₀ = ' + (s.n === 20000 ? '20 000' : s.n));
      });
      el('line', { x1: P.x + P.w - 150, x2: P.x + P.w - 128, y1: P.y + 80, y2: P.y + 80, stroke: INK, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, svg);
      txt(svg, P.x + P.w - 120, P.y + 80, 12, 'start', '2^(−t/T½)');
      ui.cur = el('line', { y1: P.y, y2: P.y + P.h, stroke: INK, 'stroke-width': 0.9, 'stroke-opacity': 0.6 }, svg);
      ui.r1 = txt(svg, W / 2, P.y + P.h + 68, 15, 'middle', '');
      ui.r2 = txt(svg, W / 2, P.y + P.h + 94, 14, 'middle', '', { 'fill-opacity': 0.85 });
    }
    function draw(f) {
      var t = f / PER, ax = ui.ax, vals = [];
      SETS.forEach(function (s) {
        var pts = [[ax.sx(0), ax.sy(1)]], a = s.t, n = s.n, i, stepN = s.n > 2000 ? 100 : 1;
        for (i = 0; i < a.length && a[i] <= t; i += stepN) {
          if (stepN === 1) { pts.push([ax.sx(a[i]), ax.sy(Math.max(YMIN / 4, n / s.n))]); n--; pts.push([ax.sx(a[i]), ax.sy(Math.max(YMIN / 4, n / s.n))]); }
          else { n = s.n - i; pts.push([ax.sx(a[i]), ax.sy(n / s.n)]); }
        }
        n = leftOf(s, t);
        pts.push([ax.sx(t), ax.sy(Math.max(YMIN / 4, n / s.n))]);
        s.path.setAttribute('d', polyD(pts));
        vals.push(n);
      });
      ui.cur.setAttribute('x1', px(ax.sx(t))); ui.cur.setAttribute('x2', px(ax.sx(t)));
      var p = Math.pow(2, -t);
      ui.r1.textContent = 't = ' + num(t, 2) + ' T½    2^(−t/T½) = ' + num(p, 4);
      ui.r2.textContent = 'N/N₀:   ' + vals[0] + '/20 = ' + num(vals[0] / 20, 3) + '    ' + vals[1] + '/200 = ' + num(vals[1] / 200, 3) + '    ' + vals[2] + '/20 000 = ' + num(vals[2] / 20000, 4);
    }
    return { frames: END, poster: Math.round(3 * PER), height: 480, build: build, draw: draw, _sets: SETS, _left: leftOf };
  };

  /* =====================================================================
     47-20-01 Fig. 8: the uranium-238 series on the N-Z plane
     ===================================================================== */

  scenes['decay-chain-u238'] = function () {
    var N0 = 123, N1 = 147, Z0 = 79, Z1 = 93, C = 19, GX = 96, GY = 40;
    var HOP = Math.round(1.3 * FPS), LEAD = FPS, END = LEAD + (U238.length - 1) * HOP + 2 * FPS;
    var P2 = { x: 96, y: 392, w: 456, h: 150 }, ui = {};
    function nOf(m) { return parseInt(m[2], 10) - m[1]; }
    function cx(n) { return GX + C * (n - N0) + C / 2; }
    function cy(z) { return GY + C * (Z1 - z) + C / 2; }
    function lab(m) { return nuc(m[2], m[0]); }
    var SIDE = [['At', 85, 218, [7, 9], 'β⁻', 'α'], ['Tl', 81, 210, [9, 11], 'α', 'β⁻']];

    function build(svg) {
      var g = el('g', null, svg), i, n, z;
      for (n = N0; n <= N1 + 1; n++) el('line', { x1: GX + C * (n - N0), x2: GX + C * (n - N0), y1: GY, y2: GY + C * (Z1 - Z0 + 1), stroke: INK, 'stroke-width': 0.5, 'stroke-opacity': 0.22 }, g);
      for (z = Z0; z <= Z1 + 1; z++) el('line', { x1: GX, x2: GX + C * (N1 - N0 + 1), y1: GY + C * (z - Z0), y2: GY + C * (z - Z0), stroke: INK, 'stroke-width': 0.5, 'stroke-opacity': 0.22 }, g);
      for (n = 124; n <= N1; n += 2) txt(g, cx(n), GY + C * (Z1 - Z0 + 1) + 13, 11, 'middle', String(n));
      for (z = 80; z <= Z1; z += 2) txt(g, GX - 8, cy(z), 11, 'end', String(z));
      txt(g, GX + C * (N1 - N0 + 1) / 2, GY + C * (Z1 - Z0 + 1) + 34, 13, 'middle', 'neutron number N');
      txt(g, GX - 44, GY + C * (Z1 - Z0 + 1) / 2, 13, 'middle', 'proton number Z', { transform: 'rotate(-90 ' + (GX - 44) + ' ' + (GY + C * (Z1 - Z0 + 1) / 2) + ')' });
      var mkA = arrowMarker(svg, AMB), mkB = arrowMarker(svg, ACC);
      function arrow(a, b, mode, faint) {
        var x0 = cx(a[0]), y0 = cy(a[1]), x1 = cx(b[0]), y1 = cy(b[1]), L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
        var s0 = 8 / L, s1 = 1 - 10 / L;
        return el('line', { x1: px(lerp(x0, x1, s0)), y1: px(lerp(y0, y1, s0)), x2: px(lerp(x0, x1, s1)), y2: px(lerp(y0, y1, s1)),
          stroke: mode === 'α' ? AMB : ACC, 'stroke-width': faint ? 1 : 1.7, 'stroke-opacity': faint ? 0.55 : 1, 'stroke-dasharray': faint ? '3 2' : 'none',
          'marker-end': mode === 'α' ? mkA : mkB }, g);
      }
      SIDE.forEach(function (s) {
        var from = U238[s[3][0]], to = U238[s[3][1]], me = [s[2] - s[1], s[1]];
        arrow([nOf(from), from[1]], me, s[4], true); arrow(me, [nOf(to), to[1]], s[5], true);
        el('rect', { x: cx(me[0]) - C / 2 + 1.5, y: cy(me[1]) - C / 2 + 1.5, width: C - 3, height: C - 3, fill: PAPER, stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.5 }, g);
        txt(g, cx(me[0]), cy(me[1]), 9.5, 'middle', s[0], { 'fill-opacity': 0.7 });
      });
      ui.arr = [];
      for (i = 0; i < U238.length - 1; i++) ui.arr.push(arrow([nOf(U238[i]), U238[i][1]], [nOf(U238[i + 1]), U238[i + 1][1]], U238[i][4], false));
      ui.cells = [];
      var seen = {};
      U238.forEach(function (m, k) {
        var key = nOf(m) + ',' + m[1];
        var r = el('rect', { x: cx(nOf(m)) - C / 2 + 1.5, y: cy(m[1]) - C / 2 + 1.5, width: C - 3, height: C - 3, fill: PAPER, stroke: INK, 'stroke-width': k === U238.length - 1 ? 2 : 1.1 }, g);
        if (!seen[key]) txt(g, cx(nOf(m)), cy(m[1]), 9.5, 'middle', m[0]);
        seen[key] = 1;
        ui.cells.push(r);
      });
      txt(g, cx(146) - 14, cy(92) - 1, 11, 'end', lab(U238[0]), halo());
      txt(g, cx(124), cy(82) + 19, 11, 'middle', 'stable', halo());
      el('line', { x1: GX + 14, x2: GX + 36, y1: GY + 22, y2: GY + 22, stroke: AMB, 'stroke-width': 1.7, 'marker-end': mkA }, g);
      txt(g, GX + 44, GY + 22, 12, 'start', 'α');
      el('line', { x1: GX + 74, x2: GX + 96, y1: GY + 22, y2: GY + 22, stroke: ACC, 'stroke-width': 1.7, 'marker-end': mkB }, g);
      txt(g, GX + 104, GY + 22, 12, 'start', 'β⁻');
      el('line', { x1: GX + 14, x2: GX + 36, y1: GY + 42, y2: GY + 42, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 2', 'stroke-opacity': 0.6 }, g);
      txt(g, GX + 44, GY + 42, 12, 'start', 'branch below 0.03 %');
      ui.mark = el('circle', { r: 12, fill: 'none', stroke: WARM, 'stroke-width': 2.4 }, svg);
      // half-life bars
      var ax = axes(svg, P2, { x0: 0, x1: U238.length, y0: -5, y1: 18, xticks: [],
        yticks: [{ v: -3, l: '1 ms' }, { v: 0, l: '1 s' }, { v: Math.log10(86400), l: '1 d' }, { v: Math.log10(YEAR), l: '1 y' }, { v: Math.log10(YEAR) + 6, l: '10^{6} y' }, { v: Math.log10(YEAR) + 9, l: '10^{9} y' }],
        ylabel: 'half-life' });
      richAll(ax.g);
      ui.bars = [];
      U238.forEach(function (m, k) {
        var x = ax.sx(k + 0.5), bw = P2.w / U238.length - 6;
        if (isFinite(m[3])) {
          var y = ax.sy(Math.log10(m[3]));
          ui.bars.push(el('rect', { x: px(x - bw / 2), y: px(y), width: px(bw), height: px(P2.y + P2.h - y), fill: m[4] === 'α' ? AMB : ACC }, svg));
        } else {
          ui.bars.push(el('rect', { x: px(x - bw / 2), y: P2.y + 4, width: px(bw), height: P2.h - 4, fill: INK, 'fill-opacity': 0.5 }, svg));
        }
        txt(svg, x + 3, P2.y + P2.h + 10, 10.5, 'end', lab(m), { transform: 'rotate(-55 ' + px(x + 3) + ' ' + (P2.y + P2.h + 10) + ')' });
      });
      ui.read = txt(svg, W / 2, P2.y + P2.h + 84, 15, 'middle', '');
    }
    function draw(f) {
      var k = clamp(Math.floor((f - LEAD) / HOP), 0, U238.length - 2), u = f < LEAD ? 0 : smooth(seg(f, LEAD + k * HOP, LEAD + k * HOP + HOP * 0.5));
      var a = U238[k], b = U238[k + 1];
      ui.mark.setAttribute('cx', px(lerp(cx(nOf(a)), cx(nOf(b)), u))); ui.mark.setAttribute('cy', px(lerp(cy(a[1]), cy(b[1]), u)));
      var cur = u > 0.5 ? k + 1 : k, done = f < LEAD ? -1 : (u >= 1 ? k : k - 1);
      ui.arr.forEach(function (n, i) { n.style.opacity = i <= done || (i === k && f >= LEAD) ? 1 : 0.22; });
      ui.bars.forEach(function (n, i) { n.style.opacity = i === cur ? 1 : 0.35; });
      var m = U238[cur];
      setT(ui.read, cur === U238.length - 1 ? lab(m) + '    stable    (8 α and 6 β⁻ from ' + lab(U238[0]) + ')' :
        lab(m) + ' → ' + lab(U238[cur + 1]) + ' + ' + (m[4] === 'α' ? 'α' : 'e⁻ + ν̄') + '    T½ = ' + fmtT(m[3]));
    }
    return { frames: END, poster: LEAD + 5 * HOP + Math.round(HOP * 0.8), height: 650, build: build, draw: draw };
  };

  /* =====================================================================
     47-20-01 Fig. 9: parent and daughter activities for three half-life ratios
     ===================================================================== */

  scenes['decay-equilibrium'] = function () {
    var CASES = [
      { p: nuc(90, 'Sr'), d: nuc(90, 'Y'), tp: 28.91 * 365.25, td: 64.05 / 24, tmax: 30, ticks: [0, 5, 10, 15, 20, 25, 30], name: 'secular equilibrium', hp: '28.91 y', hd: '64.05 h' },
      { p: nuc(140, 'Ba'), d: nuc(140, 'La'), tp: 12.751, td: 1.67858, tmax: 60, ticks: [0, 10, 20, 30, 40, 50, 60], name: 'transient equilibrium', hp: '12.751 d', hd: '1.6786 d' },
      { p: nuc(210, 'Bi'), d: nuc(210, 'Po'), tp: 5.012, td: 138.376, tmax: 60, ticks: [0, 10, 20, 30, 40, 50, 60], name: 'no equilibrium', hp: '5.012 d', hd: '138.376 d' }
    ];
    var RUN = 12 * FPS, END = RUN + 3 * FPS, YMIN = 0.01, YMAX = 2, ui = {};

    function build(svg) {
      CASES.forEach(function (c, i) {
        var P = { x: 84, y: 44 + 196 * i, w: 452, h: 132 };
        c.la = LN2 / c.tp; c.lb = LN2 / c.td; c.tm = tMax(c.la, c.lb); c.P = P;
        var ax = axes(svg, P, { x0: 0, x1: c.tmax, y0: YMIN, y1: YMAX, ylog: true, xticks: c.ticks,
          yticks: [{ v: 0.01, l: '0.01' }, { v: 0.1, l: '0.1' }, { v: 1, l: '1' }],
          xlabel: i === 2 ? 'time (days)' : '', ylabel: i === 1 ? 'activity / initial activity of the parent' : '' });
        c.ax = ax; c.clip = clipFor(svg, P);
        txt(svg, P.x, P.y - 13, 12.5, 'start', c.p + ' (' + c.hp + ') → ' + c.d + ' (' + c.hd + ')');
        txt(svg, P.x + P.w, P.y - 13, 12.5, 'end', c.name, { 'fill-opacity': 0.8 });
        c.pa = el('path', { fill: 'none', stroke: INK, 'stroke-width': 2, 'clip-path': c.clip }, svg);
        c.pb = el('path', { fill: 'none', stroke: ACC, 'stroke-width': 2.2, 'clip-path': c.clip }, svg);
        c.tmk = el('g', null, svg);
        if (c.tm < c.tmax) {
          var v = chain2(c.la, c.lb, c.tm);
          el('circle', { cx: ax.sx(c.tm), cy: ax.sy(v.b), r: 4.5, fill: PAPER, stroke: WARM, 'stroke-width': 2 }, c.tmk);
          txt(c.tmk, ax.sx(c.tm) + 6, ax.sy(v.b) - 14, 11.5, 'start', 'maximum at ' + num(c.tm, 2) + ' d', halo({ fill: WARM }));
        }
        c.read = txt(svg, P.x + P.w - 8, i === 2 ? P.y + 16 : P.y + P.h - 14, 12.5, 'end', '', halo());
      });
      var c0 = CASES[0].P;
      el('line', { x1: c0.x + 30, x2: c0.x + 52, y1: c0.y + c0.h - 34, y2: c0.y + c0.h - 34, stroke: INK, 'stroke-width': 2 }, svg);
      txt(svg, c0.x + 60, c0.y + c0.h - 34, 12, 'start', 'parent', halo());
      el('line', { x1: c0.x + 30, x2: c0.x + 52, y1: c0.y + c0.h - 16, y2: c0.y + c0.h - 16, stroke: ACC, 'stroke-width': 2.2 }, svg);
      txt(svg, c0.x + 60, c0.y + c0.h - 16, 12, 'start', 'daughter', halo());
    }
    function draw(f) {
      var u = Math.min(1, f / RUN);
      CASES.forEach(function (c) {
        var t1 = c.tmax * u, pa = [], pb = [], n = 160, i;
        for (i = 0; i <= n; i++) {
          var t = t1 * i / n, v = chain2(c.la, c.lb, t);
          pa.push([c.ax.sx(t), c.ax.sy(Math.max(v.a, YMIN / 10))]);
          pb.push([c.ax.sx(t), c.ax.sy(Math.max(v.b, YMIN / 10))]);
        }
        c.pa.setAttribute('d', polyD(pa)); c.pb.setAttribute('d', polyD(pb));
        show(c.tmk, t1 >= c.tm);
        var e = chain2(c.la, c.lb, t1);
        c.read.textContent = 't = ' + num(t1, 1) + ' d    daughter / parent = ' + (t1 > 0 ? (e.b / e.a >= 100 ? num(e.b / e.a, 0) : num(e.b / e.a, 3)) : '0');
      });
    }
    return { frames: END, poster: END - 1, height: 650, build: build, draw: draw, _cases: CASES };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
