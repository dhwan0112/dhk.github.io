/*
 * NotesViz biology scenes: chromosome, chromatid and DNA counts through mitosis
 * and meiosis. Load after notesviz.js; uses its player shell and helpers
 * (NotesViz.util) and mounts the players on this page again once registered.
 *
 * Model cell: 2n = 4 (a long pair A and a short pair B; maternal red, paternal blue).
 * 1c = DNA of one unreplicated chromosome set (n = 2 chromatids here), so DNA (c) = chromatids / n.
 * Counts per cell follow OpenStax Biology 2e sections 10.1, 10.2 and 11.1.
 */
(function (root) {
  'use strict';
  var NV = root.NotesViz;
  if (!NV || !NV.util) return;
  var U = NV.util, scenes = NV.scenes;
  var el = U.el, txt = U.txt, halo = U.halo, clamp = U.clamp, smooth = U.smooth;
  var FPS = U.FPS, W = U.W, H = U.H;
  var DEG = Math.PI / 180;

  var COL = { m: 'var(--nv-warm)', p: 'var(--nv-accent)' };
  var SPEC = { A: { L: 104, cen: 0.36 }, B: { L: 62, cen: 0.5 } };
  var PHASE = { Am: 0.3, Ap: 2.1, Bm: 4.0, Bp: 5.2 };
  // crossing over in prophase I: inner non-sister chromatids swap a tip
  var CROSS = {
    Am1: { t0: 0, t1: 0.22, col: 'p' }, Ap0: { t0: 0, t1: 0.22, col: 'm' },
    Bp1: { t0: 0.72, t1: 1, col: 'm' }, Bm0: { t0: 0.72, t1: 1, col: 'p' }
  };
  var HUMAN = 23 / 2; // human n = 23 against model n = 2

  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerpAng(a, b, t) { var d = ((b - a + 540) % 360) - 180; return a + d * t; }
  function show(n, on) { n.style.display = on ? '' : 'none'; }
  function copy(o) { var r = {}; for (var k in o) r[k] = o[k]; return r; }

  /* ---------- one chromatid as a thick polyline ---------- */

  // g: {x, y, ang (deg, 0 = vertical), k (length scale), w (stroke), wig (interphase wiggle), bow, sgn}
  function pointAt(id, g, t) {
    var s = SPEC[id.charAt(0)], ph = PHASE[id.slice(0, 2)];
    var a = g.ang * DEG, ax = Math.sin(a), ay = Math.cos(a), px = Math.cos(a), py = -Math.sin(a);
    var along = (t - s.cen) * s.L * g.k;
    var d = Math.abs(t - s.cen) / Math.max(s.cen, 1 - s.cen);
    var off = g.sgn * g.bow * d + g.wig * Math.sin(t * Math.PI * 7 + ph) * Math.min(1, d * 3 + 0.4);
    return [g.x + ax * along + px * off, g.y + ay * along + py * off];
  }
  function segD(id, g, t0, t1) {
    var n = Math.max(2, Math.ceil((t1 - t0) * 28)), d = '';
    for (var i = 0; i <= n; i++) {
      var q = pointAt(id, g, t0 + (t1 - t0) * i / n);
      d += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1);
    }
    return d;
  }
  function makeChromatid(parent, id) {
    var o = { id: id, segs: [] };
    for (var i = 0; i < 3; i++) o.segs.push(el('path', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent));
    return o;
  }
  function drawChromatid(o, g, crossed, op) {
    var base = o.id.charAt(1), x = CROSS[o.id], parts;
    if (crossed && x) {
      parts = x.t0 === 0 ? [[0, x.t1, x.col], [x.t1, 1, base]] : [[0, x.t0, base], [x.t0, 1, x.col]];
    } else parts = [[0, 1, base]];
    o.segs.forEach(function (p, i) {
      if (i >= parts.length) { p.setAttribute('d', ''); return; }
      var q = parts[i];
      p.setAttribute('d', segD(o.id, g, q[0], q[1]));
      p.style.stroke = COL[q[2]];
      p.setAttribute('stroke-width', g.w.toFixed(2));
      p.style.strokeOpacity = op === undefined ? 1 : op;
    });
  }
  function cenOf(id, g) { return pointAt(id, g, SPEC[id.charAt(0)].cen); }

  /* ---------- layouts ---------- */

  var IDS = ['Am0', 'Am1', 'Ap0', 'Ap1', 'Bm0', 'Bm1', 'Bp0', 'Bp1'];
  var THREAD = { k: 1.1, w: 3.2, wig: 6, bow: 0, g: 0 };
  var COND = { k: 1, w: 7, wig: 0, bow: 3.5, g: 4.3 };

  // a chromosome (both sisters) centred at x, y. Sister 0 sits at -g along the perpendicular, sister 1 at +g.
  function rep(L, chr, x, y, ang, o) {
    o = o || COND;
    var a = ang * DEG, px = Math.cos(a), py = -Math.sin(a);
    [0, 1].forEach(function (s) {
      var sg = s ? 1 : -1;
      L[chr + s] = { x: x + sg * o.g * px, y: y + sg * o.g * py, ang: ang, k: o.k, w: o.w, wig: o.wig, bow: o.bow, sgn: sg, pole: o.pole ? o.pole[s] : 0 };
    });
  }
  function single(L, id, x, y, ang, o) {
    o = o || COND;
    L[id] = { x: x, y: y, ang: ang, k: o.k, w: o.w, wig: 0, bow: 0, sgn: 1, pole: o.pole || 0 };
  }
  function opts(base, extra) { var r = copy(base); for (var k in extra) r[k] = extra[k]; return r; }
  function cells(list) { return list.map(function (c) { return { x: c[0], y: c[1], rx: c[2], ry: c[3] }; }); }
  function nuclei(list) { return list.map(function (c) { return { x: c[0], y: c[1], rx: c[2], ry: c[3], o: c[4] }; }); }

  var ONE = cells([[300, 242, 180, 175], [300, 242, 180, 175], [300, 242, 180, 175], [300, 242, 180, 175]]);
  var NUC1 = function (o) { return nuclei([[300, 242, 130, 125, o], [300, 242, 130, 125, o], [300, 242, 130, 125, o], [300, 242, 130, 125, o]]); };
  var NOPOLE = [[300, 242], [300, 242], [300, 242], [300, 242]];

  function interphase(L, o) {
    var t = opts(THREAD, o || {});
    rep(L, 'Am', 255, 205, 25, t); rep(L, 'Ap', 352, 272, -40, t);
    rep(L, 'Bm', 338, 182, 70, t); rep(L, 'Bp', 248, 296, -65, t);
  }

  function key(name, short, hold, trans, counts, extra) {
    var k = { name: name, short: short, hold: hold, trans: trans, counts: counts, L: {} };
    for (var e in extra) k[e] = extra[e];
    return k;
  }

  // counts: [chromosomes, chromatids, DNA in c, ploidy label]
  function meiosisKeys() {
    var ks = [];
    var k = key('G1 (interphase)', 'G1', 46, 0, [4, 4, 2, '2n'], { cells: ONE, nuc: NUC1(1), poles: NOPOLE, spindle: 0, counted: 0,
      units: [['Am0', 'Am1'], ['Ap0', 'Ap1'], ['Bm0', 'Bm1'], ['Bp0', 'Bp1']], note: 'Each chromosome is one DNA molecule (drawn as threads)' });
    interphase(k.L); ks.push(k);
    k = key('S phase: DNA replication', 'S', 30, 34, [4, 8, 4, '2n'], { cells: ONE, nuc: NUC1(1), poles: NOPOLE, spindle: 0, counted: 0,
      units: ks[0].units, note: 'Chromatids double; chromosomes do not (still one centromere each)', ramp: true });
    interphase(k.L, { g: 4.5 }); ks.push(k);
    k = key('G2 (interphase)', 'G2', 40, 14, [4, 8, 4, '2n'], { cells: ONE, nuc: NUC1(1), poles: NOPOLE, spindle: 0, counted: 0,
      units: ks[0].units, note: 'Sister chromatids held at the centromere' });
    interphase(k.L, { g: 4.5 }); ks.push(k);

    k = key('Prophase I: synapsis, crossing over', 'P I', 64, 26, [4, 8, 4, '2n'], { cells: ONE, nuc: NUC1(0.45), poles: [[150, 242], [450, 242], [450, 242], [450, 242]], spindle: 0.25, counted: 0,
      units: ks[0].units, note: '2 bivalents (tetrads) = 4 chromosomes, 8 chromatids', crossAt: 22 });
    (function (L) {
      var a = 15, p = [Math.cos(a * DEG), -Math.sin(a * DEG)];
      rep(L, 'Am', 228 - 10 * p[0], 236 - 10 * p[1], a, opts(COND, { pole: [0, 0] }));
      rep(L, 'Ap', 228 + 10 * p[0], 236 + 10 * p[1], a, opts(COND, { pole: [1, 1] }));
      var b = -20, q = [Math.cos(b * DEG), -Math.sin(b * DEG)];
      rep(L, 'Bp', 372 - 10 * q[0], 262 - 10 * q[1], b, opts(COND, { pole: [0, 0] }));
      rep(L, 'Bm', 372 + 10 * q[0], 262 + 10 * q[1], b, opts(COND, { pole: [1, 1] }));
    })(k.L); ks.push(k);

    var MI = [[125, 242], [475, 242], [475, 242], [475, 242]];
    k = key('Metaphase I: pairs on the plate', 'M I', 50, 26, [4, 8, 4, '2n'], { cells: ONE, nuc: NUC1(0), poles: MI, spindle: 1, counted: 0,
      units: ks[0].units, note: 'Homologues face opposite poles; sisters face the same pole' });
    (function (L) {
      rep(L, 'Am', 290, 172, 0, opts(COND, { pole: [0, 0] })); rep(L, 'Ap', 310, 172, 0, opts(COND, { pole: [1, 1] }));
      rep(L, 'Bp', 290, 308, 0, opts(COND, { pole: [0, 0] })); rep(L, 'Bm', 310, 308, 0, opts(COND, { pole: [1, 1] }));
    })(k.L); ks.push(k);

    k = key('Anaphase I: homologues separate', 'A I', 46, 28, [4, 8, 4, '2n'], { cells: ONE, nuc: NUC1(0), poles: MI, spindle: 1, counted: 0,
      units: ks[0].units, note: 'Sisters stay joined, so the count does not change' });
    (function (L) {
      rep(L, 'Am', 198, 176, 0, opts(COND, { pole: [0, 0] })); rep(L, 'Ap', 402, 176, 0, opts(COND, { pole: [1, 1] }));
      rep(L, 'Bp', 198, 306, 0, opts(COND, { pole: [0, 0] })); rep(L, 'Bm', 402, 306, 0, opts(COND, { pole: [1, 1] }));
    })(k.L); ks.push(k);

    var TWO = cells([[155, 242, 135, 172], [155, 242, 135, 172], [445, 242, 135, 172], [445, 242, 135, 172]]);
    var NUC2 = function (o) { return nuclei([[155, 242, 98, 118, o], [155, 242, 98, 118, o], [445, 242, 98, 118, o], [445, 242, 98, 118, o]]); };
    k = key('Telophase I + cytokinesis', 'T I', 54, 34, [2, 4, 2, 'n'], { cells: TWO, nuc: NUC2(0.9), poles: MI, spindle: 0, counted: 0,
      units: [['Am0', 'Am1'], ['Bp0', 'Bp1']], note: 'Haploid (n) cells, but each chromosome still has 2 chromatids' });
    (function (L) {
      rep(L, 'Am', 140, 210, 12, opts(COND, { k: 0.9 })); rep(L, 'Bp', 178, 292, -18, opts(COND, { k: 0.9 }));
      rep(L, 'Ap', 430, 210, 12, opts(COND, { k: 0.9 })); rep(L, 'Bm', 468, 292, -18, opts(COND, { k: 0.9 }));
    })(k.L); ks.push(k);

    var MII = [[155, 78], [155, 406], [445, 78], [445, 406]];
    k = key('Prophase II (no DNA replication)', 'P II', 40, 26, [2, 4, 2, 'n'], { cells: TWO, nuc: NUC2(0.35), poles: MII, spindle: 0.25, counted: 0,
      units: [['Am0', 'Am1'], ['Bp0', 'Bp1']], note: 'No S phase between meiosis I and II' });
    (function (L) {
      rep(L, 'Am', 128, 228, 40, opts(COND, { pole: [1, 0] })); rep(L, 'Bp', 190, 268, -30, opts(COND, { pole: [1, 0] }));
      rep(L, 'Ap', 418, 228, 40, opts(COND, { pole: [3, 2] })); rep(L, 'Bm', 480, 268, -30, opts(COND, { pole: [3, 2] }));
    })(k.L); ks.push(k);

    k = key('Metaphase II', 'M II', 44, 26, [2, 4, 2, 'n'], { cells: TWO, nuc: NUC2(0), poles: MII, spindle: 1, counted: 0,
      units: [['Am0', 'Am1'], ['Bp0', 'Bp1']], note: 'Sisters now face opposite poles, as in mitosis' });
    (function (L) {
      rep(L, 'Am', 110, 242, 90, opts(COND, { pole: [1, 0] })); rep(L, 'Bp', 230, 242, 90, opts(COND, { pole: [1, 0] }));
      rep(L, 'Ap', 400, 242, 90, opts(COND, { pole: [3, 2] })); rep(L, 'Bm', 520, 242, 90, opts(COND, { pole: [3, 2] }));
    })(k.L); ks.push(k);

    k = key('Anaphase II: sisters separate', 'A II', 50, 28, [4, 4, 2, 'n + n'], { cells: TWO, nuc: NUC2(0), poles: MII, spindle: 1, counted: 0,
      units: [['Am0'], ['Am1'], ['Bp0'], ['Bp1']], note: 'Each separated chromatid is now a chromosome' });
    (function (L) {
      single(L, 'Am1', 110, 160, 90, opts(COND, { pole: 0 })); single(L, 'Am0', 110, 324, 90, opts(COND, { pole: 1 }));
      single(L, 'Bp1', 230, 160, 90, opts(COND, { pole: 0 })); single(L, 'Bp0', 230, 324, 90, opts(COND, { pole: 1 }));
      single(L, 'Ap1', 400, 160, 90, opts(COND, { pole: 2 })); single(L, 'Ap0', 400, 324, 90, opts(COND, { pole: 3 }));
      single(L, 'Bm1', 520, 160, 90, opts(COND, { pole: 2 })); single(L, 'Bm0', 520, 324, 90, opts(COND, { pole: 3 }));
    })(k.L); ks.push(k);

    var FOUR = cells([[155, 140, 130, 94], [155, 344, 130, 94], [445, 140, 130, 94], [445, 344, 130, 94]]);
    k = key('Telophase II + cytokinesis', 'T II', 80, 34, [2, 2, 1, 'n'], { cells: FOUR,
      nuc: nuclei([[155, 140, 96, 64, 0.9], [155, 344, 96, 64, 0.9], [445, 140, 96, 64, 0.9], [445, 344, 96, 64, 0.9]]), poles: MII, spindle: 0, counted: 0,
      units: [['Am1'], ['Bp1']], note: 'Four haploid cells; crossing over made each one different' });
    (function (L) {
      var o = opts(COND, { k: 0.8 });
      single(L, 'Am1', 128, 124, 90, o); single(L, 'Bp1', 182, 158, 90, o);
      single(L, 'Am0', 128, 328, 90, o); single(L, 'Bp0', 182, 362, 90, o);
      single(L, 'Ap1', 418, 124, 90, o); single(L, 'Bm1', 472, 158, 90, o);
      single(L, 'Ap0', 418, 328, 90, o); single(L, 'Bm0', 472, 362, 90, o);
    })(k.L); ks.push(k);
    return ks;
  }

  function mitosisKeys() {
    var ks = [], all = [['Am0', 'Am1'], ['Ap0', 'Ap1'], ['Bm0', 'Bm1'], ['Bp0', 'Bp1']];
    var k = key('G1 (interphase)', 'G1', 46, 0, [4, 4, 2, '2n'], { cells: ONE, nuc: NUC1(1), poles: NOPOLE, spindle: 0, counted: 0,
      units: all, note: 'Each chromosome is one DNA molecule (drawn as threads)' });
    interphase(k.L); ks.push(k);
    k = key('S phase: DNA replication', 'S', 30, 34, [4, 8, 4, '2n'], { cells: ONE, nuc: NUC1(1), poles: NOPOLE, spindle: 0, counted: 0,
      units: all, note: 'Chromatids double; chromosomes do not (still one centromere each)', ramp: true });
    interphase(k.L, { g: 4.5 }); ks.push(k);
    k = key('G2 (interphase)', 'G2', 40, 14, [4, 8, 4, '2n'], { cells: ONE, nuc: NUC1(1), poles: NOPOLE, spindle: 0, counted: 0,
      units: all, note: 'Sister chromatids held at the centromere' });
    interphase(k.L, { g: 4.5 }); ks.push(k);

    var PM = [[300, 70], [300, 414], [300, 414], [300, 414]];
    k = key('Prophase', 'P', 46, 26, [4, 8, 4, '2n'], { cells: ONE, nuc: NUC1(0.45), poles: PM, spindle: 0.25, counted: 0,
      units: all, note: 'Chromosomes condense; homologues do not pair' });
    (function (L) {
      rep(L, 'Am', 232, 212, 30, opts(COND, { pole: [1, 0] })); rep(L, 'Ap', 362, 282, -25, opts(COND, { pole: [1, 0] }));
      rep(L, 'Bm', 362, 178, 65, opts(COND, { pole: [1, 0] })); rep(L, 'Bp', 242, 302, -60, opts(COND, { pole: [1, 0] }));
    })(k.L); ks.push(k);

    k = key('Metaphase', 'M', 50, 26, [4, 8, 4, '2n'], { cells: ONE, nuc: NUC1(0), poles: PM, spindle: 1, counted: 0,
      units: all, note: 'Each chromosome alone on the plate; sisters face opposite poles' });
    (function (L) {
      var o = opts(COND, { k: 0.9, pole: [1, 0] });
      rep(L, 'Am', 166, 242, 90, o); rep(L, 'Bm', 266, 242, 90, o);
      rep(L, 'Ap', 340, 242, 90, o); rep(L, 'Bp', 440, 242, 90, o);
    })(k.L); ks.push(k);

    k = key('Anaphase: sisters separate', 'A', 54, 28, [8, 8, 4, '2n + 2n'], { cells: ONE, nuc: NUC1(0), poles: PM, spindle: 1, counted: 0,
      units: [['Am0'], ['Am1'], ['Bm0'], ['Bm1'], ['Ap0'], ['Ap1'], ['Bp0'], ['Bp1']], note: '8 chromosomes in one cell until cytokinesis' });
    (function (L) {
      var o = opts(COND, { k: 0.9 });
      [['Am', 166], ['Bm', 266], ['Ap', 340], ['Bp', 440]].forEach(function (c) {
        single(L, c[0] + '1', c[1], 150, 90, opts(o, { pole: 0 }));
        single(L, c[0] + '0', c[1], 334, 90, opts(o, { pole: 1 }));
      });
    })(k.L); ks.push(k);

    k = key('Telophase + cytokinesis', 'T', 80, 34, [4, 4, 2, '2n'], {
      cells: cells([[300, 140, 182, 94], [300, 344, 182, 94], [300, 344, 182, 94], [300, 344, 182, 94]]),
      nuc: nuclei([[300, 140, 140, 66, 0.9], [300, 344, 140, 66, 0.9], [300, 344, 140, 66, 0.9], [300, 344, 140, 66, 0.9]]),
      poles: PM, spindle: 0, counted: 0,
      units: [['Am1'], ['Bm1'], ['Ap1'], ['Bp1']], note: 'Two cells, each the same as the G1 cell' });
    (function (L) {
      var o = opts(COND, { k: 0.8 });
      single(L, 'Am1', 210, 132, 90, o); single(L, 'Bm1', 300, 160, 90, o); single(L, 'Bp1', 300, 116, 90, o); single(L, 'Ap1', 375, 136, 90, o);
      single(L, 'Am0', 210, 336, 90, o); single(L, 'Bm0', 300, 364, 90, o); single(L, 'Bp0', 300, 320, 90, o); single(L, 'Ap0', 375, 340, 90, o);
    })(k.L); ks.push(k);
    return ks;
  }

  /* ---------- division player ---------- */

  var CLIP_ID = 0;
  // region of cell j in a layout: halfway to every other cell centre that shares its row or column
  function cellRegion(list, j) {
    var c = list[j], r = { x0: 0, x1: W, y0: 0, y1: H };
    list.forEach(function (o) {
      if (o.x === c.x && o.y !== c.y) { if (o.y < c.y) r.y0 = Math.max(r.y0, (o.y + c.y) / 2); else r.y1 = Math.min(r.y1, (o.y + c.y) / 2); }
      if (o.y === c.y && o.x !== c.x) { if (o.x < c.x) r.x0 = Math.max(r.x0, (o.x + c.x) / 2); else r.x1 = Math.min(r.x1, (o.x + c.x) / 2); }
    });
    return r;
  }

  function division(keys, opt) {
    var N = keys.length, t = 0;
    keys.forEach(function (k) { k.t0 = t; k.t1 = t + k.trans; t = k.t1 + k.hold; k.end = t; });
    var END = t;
    var crossFrame = Infinity, chiEnd = -1;
    keys.forEach(function (k, i) {
      if (k.crossAt !== undefined) { crossFrame = k.t1 + k.crossAt; chiEnd = keys[i + 2] ? keys[i + 2].t1 : END; }
    });
    var CELLS = { y: 44 }, PANEL = { y: 456 }, PL = { x: 84, y: 604, w: 432, h: 118 };
    var ui = {};

    function stageAt(f) { for (var i = N - 1; i >= 0; i--) if (f >= keys[i].t0) return i; return 0; }
    function lerpKey(a, b, s) { // geometry between key a and key b
      var g = {};
      IDS.forEach(function (id) {
        var p = a.L[id], q = b.L[id];
        g[id] = { x: lerp(p.x, q.x, s), y: lerp(p.y, q.y, s), ang: lerpAng(p.ang, q.ang, s), k: lerp(p.k, q.k, s), w: lerp(p.w, q.w, s),
          wig: lerp(p.wig, q.wig, s), bow: lerp(p.bow, q.bow, s), sgn: q.sgn, pa: p.pole, pb: q.pole };
      });
      return g;
    }

    function build(svg) {
      ui.title = txt(svg, W / 2, 22, 16, 'middle', '', { 'font-weight': 600 });
      var gc = el('g', null, svg);
      // each cell is clipped to its own side of the cleavage line, so dividing cells pinch apart instead of overlapping
      var defs = svg.querySelector('defs') || el('defs', null, svg);
      ui.cellClip = [0, 1, 2, 3].map(function (j) {
        var id = 'nvbio-cell-' + (++CLIP_ID);
        var cp = el('clipPath', { id: id }, defs);
        return { rect: el('rect', { x: 0, y: 0, width: W, height: H }, cp), url: 'url(#' + id + ')' };
      });
      var gcell = ui.cellClip.map(function (c) { return el('g', { 'clip-path': c.url }, gc); });
      ui.cellFill = [0, 1, 2, 3].map(function (j) { return el('ellipse', { fill: 'var(--nv-ink)', 'fill-opacity': 0.018 }, gcell[j]); });
      ui.cellLine = [0, 1, 2, 3].map(function (j) { return el('ellipse', { fill: 'none', stroke: 'var(--nv-ink)' }, gcell[j]); });
      ui.nuc = [0, 1, 2, 3].map(function (j) { return el('ellipse', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, gcell[j]); });
      ui.fib = IDS.map(function () { return el('line', { stroke: 'var(--nv-ink)', 'stroke-width': 0.9 }, gc); });
      ui.pole = [0, 1, 2, 3].map(function () { return el('circle', { r: 4.5, fill: 'var(--nv-ink)' }, gc); });
      var gch = el('g', null, svg);
      ui.ch = {};
      IDS.forEach(function (id) { ui.ch[id] = makeChromatid(gch, id); });
      ui.cen = IDS.map(function () { return el('circle', { r: 3.4, fill: 'var(--nv-ink)' }, gch); });
      ui.chi = [0, 1].map(function () { return el('circle', { r: 8, fill: 'none', stroke: 'var(--nv-warm2)', 'stroke-width': 2 }, gch); });
      ui.chiLab = txt(gch, 0, 0, 11, 'end', 'chiasma', halo({ fill: 'var(--nv-warm2)' }));
      ui.badges = [];
      for (var i = 0; i < 8; i++) {
        var b = el('g', null, svg);
        el('circle', { r: 8.5, fill: 'var(--nv-ink)' }, b);
        txt(b, 0, 0.5, 10, 'middle', String(i + 1), { fill: 'var(--nv-paper)', 'font-weight': 600 });
        ui.badges.push(b);
      }
      ui.countLab = txt(svg, 22, 448, 11, 'start', '', halo({ 'fill-opacity': 0.8 }));

      // count panel
      var y0 = PANEL.y;
      el('line', { x1: 20, x2: 580, y1: y0, y2: y0, stroke: 'var(--nv-ink)', 'stroke-width': 0.8, 'stroke-opacity': 0.4 }, svg);
      var cols = [212, 318, 420, 524], heads = ['chromosomes', 'chromatids', 'DNA', 'ploidy'];
      heads.forEach(function (h, i) { txt(svg, cols[i], y0 + 16, 12, 'middle', h, { 'fill-opacity': 0.75 }); });
      txt(svg, 24, y0 + 44, 12, 'start', 'model 2n = 4');
      txt(svg, 24, y0 + 74, 12, 'start', 'human 2n = 46', { 'fill-opacity': 0.75 });
      ui.val = cols.map(function (x) { return txt(svg, x, y0 + 44, 24, 'middle', '', { 'font-family': 'var(--font-mono, monospace)', 'font-weight': 600 }); });
      ui.hum = cols.slice(0, 3).map(function (x) { return txt(svg, x, y0 + 74, 15, 'middle', '', { 'font-family': 'var(--font-mono, monospace)', 'fill-opacity': 0.8 }); });
      ui.note = txt(svg, W / 2, y0 + 102, 12.5, 'middle', '', { 'font-style': 'italic' });

      // step chart: chromosomes and chromatids per cell (right axis: DNA in c)
      var sx = function (x) { return PL.x + PL.w * x / N; }, sy = function (v) { return PL.y + PL.h - PL.h * v / 8; };
      ui.sx = sx; ui.sy = sy;
      [0, 2, 4, 6, 8].forEach(function (v) {
        el('line', { x1: PL.x, x2: PL.x + PL.w, y1: sy(v), y2: sy(v), stroke: 'var(--nv-ink)', 'stroke-width': 0.5, 'stroke-opacity': 0.15 }, svg);
        txt(svg, PL.x - 8, sy(v), 11, 'end', String(v));
        txt(svg, PL.x + PL.w + 8, sy(v), 11, 'start', (v / 2) + 'c');
      });
      el('rect', { x: PL.x, y: PL.y, width: PL.w, height: PL.h, fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.1 }, svg);
      keys.forEach(function (k, i) {
        if (i) el('line', { x1: sx(i), x2: sx(i), y1: PL.y + PL.h, y2: PL.y + PL.h - 4, stroke: 'var(--nv-ink)' }, svg);
        txt(svg, sx(i + 0.5), PL.y + PL.h + 13, 10.5, 'middle', k.short);
      });
      txt(svg, PL.x - 44, PL.y + PL.h / 2, 12, 'middle', 'count per cell', { transform: 'rotate(-90 ' + (PL.x - 44) + ' ' + (PL.y + PL.h / 2) + ')' });
      txt(svg, PL.x + PL.w + 46, PL.y + PL.h / 2, 12, 'middle', 'DNA per cell', { transform: 'rotate(90 ' + (PL.x + PL.w + 46) + ' ' + (PL.y + PL.h / 2) + ')' });
      if (opt.divider) {
        el('line', { x1: sx(opt.divider), x2: sx(opt.divider), y1: PL.y, y2: PL.y + PL.h, stroke: 'var(--nv-ink)', 'stroke-width': 0.8, 'stroke-dasharray': '2 3' }, svg);
        txt(svg, sx(opt.divider) - 4, PL.y + 10, 10, 'end', 'meiosis I', { 'fill-opacity': 0.7 });
        txt(svg, sx(opt.divider) + 4, PL.y + 10, 10, 'start', 'meiosis II', { 'fill-opacity': 0.7 });
      }
      function stepD(idx, from) {
        var d = '', prev = null;
        keys.forEach(function (k, i) {
          var v = k.counts[idx];
          var v0 = (k.ramp && idx === 1) ? keys[i - 1].counts[1] : v;
          if (i === 0) d += 'M' + sx(0) + ' ' + sy(v);
          else d += 'L' + sx(i) + ' ' + sy(prev) + 'L' + sx(i) + ' ' + sy(v0);
          d += 'L' + sx(i + 1) + ' ' + sy(v);
          prev = v;
        });
        return d;
      }
      ui.clip = el('clipPath', { id: 'nvbioclip' + Math.random().toString(36).slice(2, 8) }, svg.querySelector('defs') || el('defs', null, svg));
      ui.clipRect = el('rect', { x: PL.x, y: PL.y - 6, width: 0, height: PL.h + 12 }, ui.clip);
      var cid = 'url(#' + ui.clip.id + ')';
      el('path', { d: stepD(1), fill: 'none', stroke: 'var(--nv-warm)', 'stroke-width': 1.4, 'stroke-opacity': 0.25 }, svg);
      el('path', { d: stepD(0), fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 1.4, 'stroke-opacity': 0.25, 'stroke-dasharray': '6 4' }, svg);
      el('path', { d: stepD(1), fill: 'none', stroke: 'var(--nv-warm)', 'stroke-width': 3, 'clip-path': cid }, svg);
      el('path', { d: stepD(0), fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 3, 'stroke-dasharray': '6 4', 'clip-path': cid }, svg);
      ui.cursor = el('line', { y1: PL.y, y2: PL.y + PL.h, stroke: 'var(--nv-ink)', 'stroke-width': 1.2 }, svg);
      var ly = PL.y + PL.h + 34;
      el('line', { x1: 120, x2: 150, y1: ly, y2: ly, stroke: 'var(--nv-accent)', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, svg);
      txt(svg, 156, ly, 12, 'start', 'chromosomes');
      el('line', { x1: 290, x2: 320, y1: ly, y2: ly, stroke: 'var(--nv-warm)', 'stroke-width': 3 }, svg);
      txt(svg, 326, ly, 12, 'start', 'chromatids = DNA (c)');
      txt(svg, W / 2, H - 14, 11, 'middle', '1c = DNA of one unreplicated set (n);  DNA in c = chromatids ÷ n', { 'fill-opacity': 0.7 });
    }

    function draw(f) {
      var i = stageAt(f), k = keys[i], prev = keys[Math.max(0, i - 1)];
      var s = k.trans ? smooth((f - k.t0) / k.trans) : 1, inHold = f >= k.t1;
      var g = lerpKey(prev, k, s);
      var late = inHold || s >= 0.5;   // title and counts switch halfway through a transition
      ui.title.textContent = late ? k.name : prev.name;
      // cells, nuclei, spindle
      [0, 1, 2, 3].forEach(function (j) {
        var a = prev.cells[j], b = k.cells[j];
        var c = { x: lerp(a.x, b.x, s), y: lerp(a.y, b.y, s), rx: lerp(a.rx, b.rx, s), ry: lerp(a.ry, b.ry, s) };
        var reg = cellRegion(k.cells, j);
        ui.cellClip[j].rect.setAttribute('x', reg.x0); ui.cellClip[j].rect.setAttribute('y', reg.y0);
        ui.cellClip[j].rect.setAttribute('width', reg.x1 - reg.x0); ui.cellClip[j].rect.setAttribute('height', reg.y1 - reg.y0);
        [ui.cellFill[j], ui.cellLine[j]].forEach(function (n) { n.setAttribute('cx', c.x); n.setAttribute('cy', c.y); n.setAttribute('rx', c.rx); n.setAttribute('ry', c.ry); });
        var hl = j === k.counted && k.cells.length && f >= k.t1;
        ui.cellLine[j].setAttribute('stroke-width', hl ? 2.6 : 1.3);
        var na = prev.nuc[j], nb = k.nuc[j], n = ui.nuc[j];
        n.setAttribute('cx', lerp(na.x, nb.x, s)); n.setAttribute('cy', lerp(na.y, nb.y, s));
        n.setAttribute('rx', lerp(na.rx, nb.rx, s)); n.setAttribute('ry', lerp(na.ry, nb.ry, s));
        n.style.strokeOpacity = lerp(na.o, nb.o, s) * 0.8;
        var pa = prev.poles[j], pb = k.poles[j];
        var sp = lerp(prev.spindle, k.spindle, s);
        ui.pole[j].setAttribute('cx', lerp(pa[0], pb[0], s)); ui.pole[j].setAttribute('cy', lerp(pa[1], pb[1], s));
        ui.pole[j].style.fillOpacity = sp > 0.05 ? Math.min(1, sp * 2) : 0;
      });
      var multi = k.cells.some(function (c) { return c.x !== k.cells[0].x || c.y !== k.cells[0].y; });
      ui.countLab.textContent = multi && inHold ? 'counting the outlined cell' : '';
      var crossed = f >= crossFrame;
      var sp = lerp(prev.spindle, k.spindle, s);
      IDS.forEach(function (id, j) {
        var c = g[id];
        drawChromatid(ui.ch[id], c, crossed);
        var q = cenOf(id, c);
        ui.cen[j].setAttribute('cx', q[0].toFixed(1)); ui.cen[j].setAttribute('cy', q[1].toFixed(1));
        var pa = prev.poles[c.pa], pb = k.poles[c.pb];
        var px = lerp(pa[0], pb[0], s), py = lerp(pa[1], pb[1], s);
        var fb = ui.fib[j];
        fb.setAttribute('x1', px.toFixed(1)); fb.setAttribute('y1', py.toFixed(1)); fb.setAttribute('x2', q[0].toFixed(1)); fb.setAttribute('y2', q[1].toFixed(1));
        fb.style.strokeOpacity = (sp * 0.45).toFixed(2);
      });
      // chiasmata between the inner chromatids
      var chiOn = crossed && f < chiEnd;
      [['Am1', 'Ap0', 0.22], ['Bp1', 'Bm0', 0.72]].forEach(function (c, j) {
        var a = pointAt(c[0], g[c[0]], c[2]), b = pointAt(c[1], g[c[1]], c[2]);
        var x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
        ui.chi[j].setAttribute('cx', x.toFixed(1)); ui.chi[j].setAttribute('cy', y.toFixed(1));
        show(ui.chi[j], chiOn);
        if (j === 0) { ui.chiLab.setAttribute('x', (x - 12).toFixed(1)); ui.chiLab.setAttribute('y', (y - 10).toFixed(1)); }
      });
      show(ui.chiLab, chiOn && f < keys[stageAt(crossFrame)].end);
      // counting badges on centromeres
      ui.badges.forEach(function (b, j) {
        var u = k.units[j], on = inHold && u && f >= k.t1 + 6 + j * 5;
        show(b, !!on);
        if (!on) return;
        var x = 0, y = 0;
        u.forEach(function (id) { var q = cenOf(id, g[id]); x += q[0]; y += q[1]; });
        b.setAttribute('transform', 'translate(' + (x / u.length).toFixed(1) + ' ' + (y / u.length).toFixed(1) + ')');
      });
      // panel values
      var c = late ? k.counts : prev.counts, cht = c[1], dna = c[2];
      if (k.ramp && !inHold) { cht = null; dna = lerp(prev.counts[2], k.counts[2], s); }
      ui.val[0].textContent = String(c[0]);
      ui.val[1].textContent = cht === null ? '4→8' : String(cht);
      ui.val[2].textContent = (cht === null ? dna.toFixed(1) : String(dna)) + 'c';
      ui.val[3].textContent = c[3];
      ui.val[3].setAttribute('font-size', c[3].length > 2 ? '19' : '26.9');
      ui.hum[0].textContent = String(Math.round(c[0] * HUMAN));
      ui.hum[1].textContent = cht === null ? '46→92' : String(Math.round(cht * HUMAN));
      ui.hum[2].textContent = ui.val[2].textContent;
      ui.note.textContent = inHold || k.ramp ? k.note : '';
      // chart progress
      var x = i + clamp((f - k.t0) / (k.end - k.t0), 0, 1);
      ui.clipRect.setAttribute('width', (ui.sx(x) - PL.x + 2).toFixed(1));
      ui.cursor.setAttribute('x1', ui.sx(x).toFixed(1)); ui.cursor.setAttribute('x2', ui.sx(x).toFixed(1));
    }

    return { frames: END, poster: opt.poster === 'end' ? END - 1 : keys[opt.poster].end - 1, build: build, draw: draw,
      check: keys.map(function (k) { return [k.short, k.counts.join(' ')]; }) };
  }

  scenes['meiosis-counts'] = function () { var k = meiosisKeys(); return division(k, { poster: 'end', divider: 7 }); };
  scenes['mitosis-counts'] = function () { return division(mitosisKeys(), { poster: 'end' }); };

  /* ---------- how to count: four cases ---------- */

  scenes['chromosome-count-rules'] = function () {
    var STEP = 70, T0 = 10, END = T0 + 4 * STEP + 60;
    var tiles = [
      { x: 155, y: 150, title: 'unreplicated', sub: 'G1, or after anaphase', row: [1, 1, 1] },
      { x: 445, y: 150, title: 'replicated', sub: 'G2 to metaphase', row: [1, 2, 2] },
      { x: 155, y: 352, title: 'homologous pair (bivalent)', sub: 'prophase I to metaphase I', row: [2, 4, 4] },
      { x: 445, y: 352, title: 'sisters separated', sub: 'anaphase (mitosis, meiosis II)', row: [2, 2, 2] }
    ];
    var ui = { tiles: [] };
    function build(svg) {
      tiles.forEach(function (tl, i) {
        var g = el('g', null, svg), L = {};
        el('rect', { x: tl.x - 135, y: tl.y - 92, width: 270, height: 184, rx: 6, fill: 'var(--nv-ink)', 'fill-opacity': 0.03, stroke: 'var(--nv-ink)', 'stroke-opacity': 0.35 }, g);
        txt(g, tl.x, tl.y - 76, 13, 'middle', tl.title, { 'font-weight': 600 });
        txt(g, tl.x, tl.y - 58, 11, 'middle', tl.sub, { 'fill-opacity': 0.7 });
        var parts = [], units = [], tips = [];
        if (i === 0) { single(L, 'Am0', tl.x, tl.y + 4, 0); parts = ['Am0']; units = [['Am0']]; }
        if (i === 1) { rep(L, 'Am', tl.x, tl.y + 4, 0); parts = ['Am0', 'Am1']; units = [['Am0', 'Am1']]; }
        if (i === 2) { rep(L, 'Am', tl.x - 10, tl.y + 4, 0); rep(L, 'Ap', tl.x + 10, tl.y + 4, 0); parts = ['Am0', 'Am1', 'Ap0', 'Ap1']; units = [['Am0', 'Am1'], ['Ap0', 'Ap1']]; }
        if (i === 3) { single(L, 'Am1', tl.x - 40, tl.y + 4, -12); single(L, 'Am0', tl.x + 40, tl.y + 4, 12); parts = ['Am1', 'Am0']; units = [['Am1'], ['Am0']]; }
        var chs = parts.map(function (id) { var o = makeChromatid(g, id); drawChromatid(o, L[id], false); return o; });
        parts.forEach(function (id) { var q = cenOf(id, L[id]); el('circle', { cx: q[0], cy: q[1], r: 3.4, fill: 'var(--nv-ink)' }, g); });
        var badges = units.map(function (u, j) {
          var x = 0, y = 0;
          u.forEach(function (id) { var q = cenOf(id, L[id]); x += q[0]; y += q[1]; });
          var b = el('g', { transform: 'translate(' + (x / u.length) + ' ' + (y / u.length) + ')' }, g);
          el('circle', { r: 9.5, fill: 'var(--nv-ink)' }, b);
          txt(b, 0, 0.5, 11, 'middle', String(j + 1), { fill: 'var(--nv-paper)', 'font-weight': 600 });
          return b;
        });
        // chromatid tags at the lower tip, spread sideways
        var nums = parts.map(function (id, j) {
          var q = pointAt(id, L[id], 1), x = parts.length === 2 && i === 3 ? q[0] : tl.x + (j - (parts.length - 1) / 2) * 24;
          var b = el('g', { transform: 'translate(' + x.toFixed(1) + ' ' + (tl.y + 4 + 0.64 * 104 + 18).toFixed(1) + ')' }, g);
          el('rect', { x: -8, y: -8, width: 16, height: 16, rx: 3, fill: 'none', stroke: 'var(--nv-warm2)', 'stroke-width': 1.6 }, b);
          txt(b, 0, 0.5, 10.5, 'middle', String(j + 1), { fill: 'var(--nv-warm2)', 'font-weight': 600 });
          return b;
        });
        ui.tiles.push({ g: g, chs: chs, badges: badges, nums: nums });
      });
      // table
      var y0 = 470, cols = [300, 410, 520];
      txt(svg, 30, y0, 12, 'start', 'case', { 'fill-opacity': 0.75 });
      ['chromosomes', 'chromatids', 'DNA molecules'].forEach(function (h, j) { txt(svg, cols[j], y0, 12, 'middle', h, { 'fill-opacity': 0.75 }); });
      el('line', { x1: 24, x2: 576, y1: y0 + 12, y2: y0 + 12, stroke: 'var(--nv-ink)', 'stroke-width': 0.8, 'stroke-opacity': 0.4 }, svg);
      ui.rows = tiles.map(function (tl, i) {
        var y = y0 + 34 + i * 28, g = el('g', null, svg);
        txt(g, 30, y, 12.5, 'start', tl.title);
        tl.row.forEach(function (v, j) { txt(g, cols[j], y, 18, 'middle', String(v), { 'font-family': 'var(--font-mono, monospace)', 'font-weight': 600, fill: j ? 'var(--nv-warm2)' : 'var(--nv-ink)' }); });
        return g;
      });
      var ry = 640;
      el('line', { x1: 24, x2: 576, y1: ry - 18, y2: ry - 18, stroke: 'var(--nv-ink)', 'stroke-width': 0.8, 'stroke-opacity': 0.4 }, svg);
      ui.rules = [
        ['chromosomes', '= centromeres (black discs)'],
        ['chromatids', '= DNA double helices (orange tags)'],
        ['DNA in c', '= chromatids ÷ n   (1c = one unreplicated set)']
      ].map(function (r, j) {
        var g = el('g', null, svg);
        txt(g, 150, ry + j * 34, 14, 'end', r[0], { 'font-weight': 600 });
        txt(g, 162, ry + j * 34, 14, 'start', r[1]);
        return g;
      });
    }
    function draw(f) {
      ui.tiles.forEach(function (t, i) {
        var a = T0 + i * STEP;
        t.g.style.opacity = f >= a ? Math.min(1, (f - a) / 8) : 0.18;
        t.badges.forEach(function (b, j) { show(b, f >= a + 16 + j * 6); });
        t.nums.forEach(function (b, j) { show(b, f >= a + 32 + j * 5); });
        show(ui.rows[i], f >= a + 52);
      });
      ui.rules.forEach(function (r, j) { r.style.opacity = f >= T0 + 4 * STEP + j * 12 ? 1 : 0; });
    }
    return { frames: END, poster: END - 1, build: build, draw: draw };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', NV.mount); else NV.mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
