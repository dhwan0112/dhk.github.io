/*
 * Notes link map: one column per subject (order of _data/notes.yml), notes
 * sorted by code inside each column. Only notes that take part in a link are
 * drawn. Solid arrows = prerequisites, dashed = related.
 */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var host = document.getElementById('notes-graph');
  var raw = document.getElementById('notes-graph-data');
  if (!host || !raw) return;
  var data;
  try { data = JSON.parse(raw.textContent); } catch (e) { return; }

  function list(v) { return Array.isArray(v) ? v : []; }
  var bySlug = {};
  data.notes.forEach(function (n) { n.pre = list(n.pre); n.rel = list(n.rel); bySlug[n.slug] = n; });
  var edges = [], seen = {};
  function pair(a, b) { return a < b ? a + '|' + b : b + '|' + a; }
  data.notes.forEach(function (n) {
    n.pre.forEach(function (s) { if (bySlug[s]) { edges.push({ from: s, to: n.slug, kind: 'pre' }); seen[pair(s, n.slug)] = true; } });
  });
  // a related link that repeats a prerequisite link is drawn once, as the prerequisite
  data.notes.forEach(function (n) {
    n.rel.forEach(function (s) {
      if (bySlug[s] && !seen[pair(s, n.slug)]) { edges.push({ from: n.slug, to: s, kind: 'rel' }); seen[pair(s, n.slug)] = true; }
    });
  });
  var used = {};
  edges.forEach(function (e) { used[e.from] = used[e.to] = true; });
  var cols = data.subjects.map(function (s) {
    return { key: s.key, ko: s.ko, notes: data.notes.filter(function (n) { return n.subject === s.key && used[n.slug]; })
      .sort(function (a, b) { return a.note < b.note ? -1 : 1; }) };
  }).filter(function (c) { return c.notes.length; });
  if (!cols.length) return;

  var BW = 200, BH = 54, GX = 70, GY = 26, TOP = 40, PAD = 16;
  var rows = Math.max.apply(null, cols.map(function (c) { return c.notes.length; }));
  var W = PAD * 2 + cols.length * BW + (cols.length - 1) * GX + 60; // room for same-column bows
  var H = TOP + rows * BH + (rows - 1) * GY + PAD;
  var pos = {};
  cols.forEach(function (c, i) {
    var x = PAD + i * (BW + GX);
    var colH = c.notes.length * BH + (c.notes.length - 1) * GY;
    var y0 = TOP + (rows * BH + (rows - 1) * GY - colH) / 2;
    c.x = x;
    c.notes.forEach(function (n, j) { pos[n.slug] = { x: x, y: y0 + j * (BH + GY) }; });
  });

  function el(name, attrs, parent) {
    var node = document.createElementNS(NS, name);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }
  var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'notes-graph-svg', role: 'img', 'aria-label': 'Map of links between notes' });
  svg.style.minWidth = Math.min(W, 640) + 'px';
  svg.style.maxWidth = Math.round(W * 1.3) + 'px';
  svg.style.margin = '0 auto';
  var defs = el('defs', {}, svg);
  var marker = el('marker', { id: 'ng-arrow', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: 'auto', markerUnits: 'userSpaceOnUse' }, defs);
  el('path', { d: 'M0 0L10 5L0 10z', class: 'ng-arrowhead' }, marker);

  cols.forEach(function (c) {
    var t = el('text', { x: c.x + BW / 2, y: 18, 'text-anchor': 'middle', class: 'ng-col' }, svg);
    t.textContent = c.key + ' · ' + c.ko;
  });

  var edgeLayer = el('g', {}, svg);
  edges.forEach(function (e) {
    var a = pos[e.from], b = pos[e.to];
    var x1, y1, x2, y2, d;
    if (Math.abs(a.x - b.x) < 1) { // same column: bow out to the right
      x1 = a.x + BW; y1 = a.y + BH / 2; x2 = b.x + BW; y2 = b.y + BH / 2;
      var bow = 26 + Math.abs(y2 - y1) * 0.12;
      d = 'M' + x1 + ' ' + y1 + 'C' + (x1 + bow) + ' ' + y1 + ' ' + (x2 + bow) + ' ' + y2 + ' ' + (x2 + 3) + ' ' + y2;
    } else {
      var right = b.x > a.x;
      x1 = right ? a.x + BW : a.x; y1 = a.y + BH / 2;
      x2 = right ? b.x - 3 : b.x + BW + 3; y2 = b.y + BH / 2;
      var mx = (x1 + x2) / 2;
      d = 'M' + x1 + ' ' + y1 + 'C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2;
    }
    el('path', { d: d, class: 'ng-edge ng-' + e.kind, 'marker-end': e.kind === 'pre' ? 'url(#ng-arrow)' : '' }, edgeLayer);
  });

  data.notes.forEach(function (n) {
    var p = pos[n.slug]; if (!p) return;
    var a = el('a', { href: n.url, class: 'ng-node' }, svg);
    el('rect', { x: p.x, y: p.y, width: BW, height: BH, rx: 4 }, a);
    var code = el('text', { x: p.x + 10, y: p.y + 18, class: 'ng-code' }, a);
    code.textContent = n.note;
    var title = el('text', { x: p.x + 10, y: p.y + 38, class: 'ng-title' }, a);
    var t = n.title.split(':')[0];
    title.textContent = t.length > 17 ? t.slice(0, 16) + '…' : t;
    var tip = el('title', {}, a);
    tip.textContent = n.note + ' ' + n.title;
  });

  host.appendChild(svg);
})();
