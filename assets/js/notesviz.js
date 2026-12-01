/*
 * NotesViz: SVG players drawn in the browser from small data or from physics
 * computed on the spot. Same shell as chemviz.js (play/pause, scrub, clock,
 * 20 fps, theme colours from CSS variables), with scenes registered by name so
 * later notes (Chadwick, Millikan, Bohr) can add a scene without a new player.
 *
 * Mars scenes use JPL Keplerian elements (Standish & Williams, ssd.jpl.nasa.gov/planets/approx_pos.html).
 * notesviz-math.js adds the math scenes through NotesViz.util and calls NotesViz.mount() again.
 *
 * Markup: <div class="nv-player" data-nv="scene-name" [data-src="data.json"] aria-label="..."></div>
 * Scenes are functions (node, data) returning { frames, poster, build(svg), draw(frame) }.
 * A scene may also return height (viewBox height, default 800) to use a shorter canvas.
 * data is the parsed data-src JSON, or null when the scene computes everything itself.
 */
(function (root) {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var FPS = 20;
  var W = 600, H = 800;
  var BOX = { x: 72, y: 36, w: 456, h: 456 };
  var PLOT = { x: 84, y: 566, w: 432, h: 150 };
  var DEG = Math.PI / 180;

  /* ---------- small helpers ---------- */

  function el(name, attrs, parent) {
    var node = document.createElementNS(SVG_NS, name);
    if (attrs) for (var k in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
      if (k === 'fill' || k === 'stroke') node.style.setProperty(k, attrs[k]);
      else node.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function txt(parent, x, y, size, anchor, content, extra) {
    var a = { x: x, y: y, 'font-size': (size * 1.12).toFixed(1), 'text-anchor': anchor || 'start',
      'dominant-baseline': 'central', fill: 'var(--nv-ink)' };
    if (extra) for (var k in extra) a[k] = extra[k];
    var n = el('text', a, parent);
    n.style.whiteSpace = 'pre';   // keep the runs of spaces that separate readout fields
    if (content !== undefined) n.textContent = content;
    return n;
  }

  var HALO = { 'paint-order': 'stroke', stroke: 'var(--nv-paper)', 'stroke-width': 4, 'stroke-linejoin': 'round' };
  function halo(extra) { var o = {}; for (var k in HALO) o[k] = HALO[k]; if (extra) for (var j in extra) o[j] = extra[j]; return o; }

  function fmt(v, d) { return v.toFixed(d).replace('-', '−'); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function smooth(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function seg(frame, a, b) { return clamp((frame - a) / (b - a), 0, 1); }

  var uid = 0;
  function nextId(p) { uid += 1; return p + uid; }

  function clipFor(svg, r) {
    var defs = svg.querySelector('defs') || el('defs', null, svg);
    var id = nextId('nvclip');
    var c = el('clipPath', { id: id }, defs);
    el('rect', { x: r.x, y: r.y, width: r.w, height: r.h }, c);
    return 'url(#' + id + ')';
  }

  function arrowMarker(svg, colour) {
    var defs = svg.querySelector('defs') || el('defs', null, svg);
    var id = nextId('nvarr');
    var m = el('marker', { id: id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7,
      orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' }, defs);
    el('path', { d: 'M0 0L10 5L0 10z', fill: colour || 'var(--nv-ink)' }, m);
    return 'url(#' + id + ')';
  }

  function frameRect(parent, r, w) {
    return el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': w || 1.1 }, parent);
  }

  function axes(parent, r, o) {
    var g = el('g', null, parent);
    var sx = o.xlog ? function (x) { return r.x + r.w * (Math.log10(x) - Math.log10(o.x0)) / (Math.log10(o.x1) - Math.log10(o.x0)); }
                    : function (x) { return r.x + r.w * (x - o.x0) / (o.x1 - o.x0); };
    var sy = o.ylog ? function (y) { return r.y + r.h - r.h * (Math.log10(y) - Math.log10(o.y0)) / (Math.log10(o.y1) - Math.log10(o.y0)); }
                    : function (y) { return r.y + r.h - r.h * (y - o.y0) / (o.y1 - o.y0); };
    (o.xticks || []).forEach(function (t) {
      var v = t.v !== undefined ? t.v : t, lab = t.l !== undefined ? t.l : String(t);
      var x = sx(v);
      el('line', { x1: x, x2: x, y1: r.y + r.h, y2: r.y + r.h - 5, stroke: 'var(--nv-ink)', 'stroke-width': 1.1 }, g);
      txt(g, x, r.y + r.h + 14, 12, 'middle', lab);
    });
    (o.yticks || []).forEach(function (t) {
      var v = t.v !== undefined ? t.v : t, lab = t.l !== undefined ? t.l : String(t);
      var y = sy(v);
      el('line', { x1: r.x, x2: r.x + 5, y1: y, y2: y, stroke: 'var(--nv-ink)', 'stroke-width': 1.1 }, g);
      txt(g, r.x - 7, y, 12, 'end', lab);
    });
    frameRect(g, r, 1.1);
    if (o.xlabel) txt(g, r.x + r.w / 2, r.y + r.h + 38, 14, 'middle', o.xlabel);
    if (o.ylabel) txt(g, r.x - 52, r.y + r.h / 2, 14, 'middle', o.ylabel,
      { transform: 'rotate(-90 ' + (r.x - 52) + ' ' + (r.y + r.h / 2) + ')' });
    return { g: g, sx: sx, sy: sy };
  }

  function polyD(pts) {
    var d = '';
    for (var i = 0; i < pts.length; i++) d += (i ? 'L' : 'M') + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1);
    return d;
  }

  function fnD(f, a, b, n, sx, sy, lo, hi) {
    var d = '', pen = false;
    for (var i = 0; i <= n; i++) {
      var x = a + (b - a) * i / n, y = f(x);
      if (!isFinite(y) || (lo !== undefined && (y < lo || y > hi))) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1);
      pen = true;
    }
    return d;
  }

  /* ---------- player shell ---------- */

  var scenes = {};
  var players = [];

  function Player(node, scene) {
    var self = this;
    this.node = node; this.scene = scene; this.frame = 0; this.playing = false;
    node.classList.add('nv-ready');
    var h = scene.height || H;
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + h, role: 'img', 'aria-label': node.getAttribute('aria-label') || '', class: 'nv-svg' });
    node.appendChild(svg);
    this.svg = svg;
    var bar = document.createElement('div'); bar.className = 'nv-controls';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'nv-play'; b.setAttribute('aria-label', 'Play'); b.textContent = '▶';
    var rg = document.createElement('input'); rg.type = 'range'; rg.min = '0'; rg.step = '1'; rg.value = '0'; rg.className = 'nv-scrub';
    rg.setAttribute('aria-label', 'Frame'); rg.id = nextId('nvrange');
    var ck = document.createElement('span'); ck.className = 'nv-clock';
    bar.appendChild(b); bar.appendChild(rg); bar.appendChild(ck); node.appendChild(bar);
    this.button = b; this.range = rg; this.clock = ck;
    b.addEventListener('click', function () { if (self.playing) self.pause(); else self.play(true); });
    rg.addEventListener('input', function () { self.pause(); self.seek(Number(rg.value)); });
    el('rect', { x: 0, y: 0, width: W, height: h, fill: 'var(--nv-paper)' }, svg);
    scene.build(svg);
    this.total = scene.frames;
    rg.max = String(this.total - 1);
    this.seek(scene.poster || 0);
  }

  Player.prototype.seek = function (f) {
    this.frame = clamp(f, 0, this.total - 1);
    this.scene.draw(this.frame);
    this.range.value = String(this.frame);
    this.clock.textContent = (this.frame / FPS).toFixed(1) + ' / ' + (this.total / FPS).toFixed(1) + ' s';
  };

  Player.prototype.play = function (fromUser) {
    if (this.playing) return;
    if (fromUser) this.userStarted = true;
    if (this.frame >= this.total - 1 || (!fromUser && this.frame === this.scene.poster)) this.seek(0);
    this.playing = true; this.button.textContent = '❚❚'; this.button.setAttribute('aria-label', 'Pause');
    var self = this; this.last = performance.now();
    var tick = function (now) {
      if (!self.playing) return;
      var due = Math.floor((now - self.last) * FPS / 1000);
      if (due > 0) {
        self.last += due * 1000 / FPS;
        var n = self.frame + due;
        if (n >= self.total) n = 0;
        self.seek(n);
      }
      self.timer = requestAnimationFrame(tick);
    };
    this.timer = requestAnimationFrame(tick);
  };

  Player.prototype.pause = function () {
    this.playing = false;
    if (this.timer) cancelAnimationFrame(this.timer);
    this.button.textContent = '▶'; this.button.setAttribute('aria-label', 'Play');
  };

  function mount() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var p = e.target.__nv; if (!p || p === 'loading') return;
        if (e.isIntersecting && e.intersectionRatio > 0.5) { if (!reduce && !p.userStopped) p.play(false); }
        else if (p.playing) p.pause();
      });
    }, { threshold: [0, 0.5] }) : null;
    document.querySelectorAll('.nv-player[data-nv]').forEach(function (node) {
      var make = scenes[node.getAttribute('data-nv')];
      if (!make || node.__nv) return;
      node.__nv = 'loading';
      var start = function (data) {
        try {
          var p = new Player(node, make(node, data));
          node.__nv = p; players.push(p);
          p.button.addEventListener('click', function () { p.userStopped = !p.playing; });
          if (io) io.observe(node);
        } catch (err) {
          node.textContent = 'Animation failed to load: ' + err.message;
        }
      };
      var src = node.getAttribute('data-src');
      if (!src) { start(null); return; }
      fetch(src).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(start, function (err) {
        node.textContent = 'Animation data failed to load: ' + err.message;
      });
    });
  }

  /* =====================================================================
     Earth: tilted dipole, field lines and inclination along a meridian
     ===================================================================== */

  scenes['earth-dipole'] = function (node, data) {
    var G = data;
    var tilt = G.tilt2025;
    var cx = BOX.x + BOX.w / 2, cy = BOX.y + BOX.h / 2;
    var R = 72;
    var LINES = [1.25, 1.6, 2.1, 2.8, 3.8];
    var DRAW = 3 * FPS, WALK0 = 3.5 * FPS, WALK1 = 13 * FPS, END = 17 * FPS;
    var ui = {};
    var seoul = G.places.Seoul;
    var gp = G.geomag[G.years.indexOf(2025)];
    var sinLm = Math.sin(seoul.lat * DEG) * Math.sin(gp[0] * DEG) +
      Math.cos(seoul.lat * DEG) * Math.cos(gp[0] * DEG) * Math.cos((seoul.lon - gp[1]) * DEG);
    var seoulLm = Math.asin(sinLm) / DEG;
    var seoulDip = Math.atan(2 * Math.tan(seoulLm * DEG)) / DEG;

    // magnetic frame (xm east-ish in the meridian plane, zm toward geomagnetic north), rotated by tilt
    function toScreen(xm, zm) {
      var a = -tilt * DEG; // magnetic axis leans to the left of the rotation axis on screen
      var x = xm * Math.cos(a) - zm * Math.sin(a);
      var z = xm * Math.sin(a) + zm * Math.cos(a);
      return [cx + x * R, cy - z * R];
    }

    function fieldLine(L, side) {
      var lm = Math.acos(Math.sqrt(1 / L));
      var pts = [];
      for (var i = 0; i <= 120; i++) {
        var lam = -lm + 2 * lm * i / 120;
        var r = L * Math.cos(lam) * Math.cos(lam);
        pts.push(toScreen(side * r * Math.cos(lam), r * Math.sin(lam)));
      }
      return pts;
    }

    function incl(lamDeg) { return Math.atan(2 * Math.tan(lamDeg * DEG)) / DEG; }

    function build(svg) {
      var clip = clipFor(svg, BOX);
      var arr = arrowMarker(svg);
      var box = el('g', { 'clip-path': clip }, svg);
      ui.lines = [];
      LINES.forEach(function (L) {
        [1, -1].forEach(function (s) {
          var pts = fieldLine(L, s);
          var p = el('path', { d: polyD(pts), fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.3, 'stroke-opacity': 0.8 }, box);
          var len = 0; for (var i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
          p.setAttribute('stroke-dasharray', len.toFixed(1) + ' ' + len.toFixed(1));
          var mid = pts[60], nxt = pts[62];
          var a = el('path', { d: 'M' + mid[0] + ' ' + mid[1] + 'L' + nxt[0] + ' ' + nxt[1], stroke: 'var(--nv-ink)', 'stroke-width': 1.3, 'marker-end': arr, fill: 'none' }, box);
          ui.lines.push({ p: p, len: len, a: a });
        });
      });
      el('circle', { cx: cx, cy: cy, r: R, fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 1.6 }, box);
      // rotation axis
      el('line', { x1: cx, y1: cy - R - 150, x2: cx, y2: cy + R + 150, stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-dasharray': '6 5' }, box);
      txt(box, cx + 6, cy + R + 140, 12, 'start', 'rotation axis', halo());
      txt(box, cx - 8, cy - R - 16, 12, 'end', 'geographic N', halo());
      // magnetic axis
      var top = toScreen(0, 1 + 1.9), bot = toScreen(0, -1 - 1.9);
      el('line', { x1: top[0], y1: top[1], x2: bot[0], y2: bot[1], stroke: 'var(--nv-accent)', 'stroke-width': 1.6 }, box);
      var gpS = toScreen(0, 1);
      el('circle', { cx: gpS[0], cy: gpS[1], r: 4.5, fill: 'var(--nv-accent)' }, box);
      txt(box, top[0] + 8, top[1] + 14, 12, 'start', 'geomagnetic axis', halo({ fill: 'var(--nv-accent)' }));
      txt(box, top[0] + 8, top[1] + 30, 12, 'start', fmt(tilt, 1) + '° from rotation axis', halo({ fill: 'var(--nv-accent)' }));
      // bar magnet inside: S at north
      var ms = toScreen(0, 0.42), mn = toScreen(0, -0.42);
      el('line', { x1: ms[0], y1: ms[1], x2: mn[0], y2: mn[1], stroke: 'var(--nv-ink)', 'stroke-width': 9, 'stroke-linecap': 'butt' }, box);
      var mc = toScreen(0, 0);
      el('line', { x1: ms[0], y1: ms[1], x2: mc[0], y2: mc[1], stroke: 'var(--nv-paper)', 'stroke-width': 6 }, box);
      txt(box, ms[0] + 12, ms[1], 11, 'start', 'S', halo());
      txt(box, mn[0] + 12, mn[1], 11, 'start', 'N', halo());
      txt(box, BOX.x + 10, BOX.y + 18, 11, 'start', 'IGRF-14 dipole terms, 2025', halo());
      txt(box, BOX.x + 10, BOX.y + 36, 11, 'start', 'field lines r = L cos²λ', halo());
      // dip needle
      ui.needle = el('g', null, box);
      ui.needleBody = el('line', { stroke: 'var(--nv-ink)', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, ui.needle);
      ui.needleHead = el('circle', { r: 4.5, fill: 'var(--nv-accent)' }, ui.needle);
      ui.needleHor = el('line', { stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, ui.needle);
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 14, 'start', '');
      // plot
      var ax = axes(svg, PLOT, { x0: -90, x1: 90, y0: -90, y1: 90,
        xticks: [-90, -60, -30, 0, 30, 60, 90], yticks: [-90, -45, 0, 45, 90],
        xlabel: 'geomagnetic latitude λ (°)', ylabel: 'inclination I (°)' });
      ui.ax = ax;
      el('line', { x1: ax.sx(-90), x2: ax.sx(90), y1: ax.sy(0), y2: ax.sy(0), stroke: 'var(--nv-ink)', 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, svg);
      ui.curve = el('path', { d: fnD(incl, -89.5, 89.5, 240, ax.sx, ax.sy), fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.6 }, svg);
      ui.dot = el('circle', { r: 4.5, fill: 'var(--nv-accent)' }, svg);
      txt(svg, ax.sx(-86), ax.sy(70), 13, 'start', 'tan I = 2 tan λ  (dipole)');
      ui.seoul = el('g', null, svg);
      el('circle', { cx: ax.sx(seoulLm), cy: ax.sy(seoulDip), r: 4, fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 1.4 }, ui.seoul);
      el('path', { d: 'M' + (ax.sx(seoulLm) - 4.5) + ' ' + (ax.sy(seoul.I) - 4.5) + 'h9v9h-9z', fill: 'var(--nv-ink)' }, ui.seoul);
      el('line', { x1: ax.sx(seoulLm), x2: ax.sx(seoulLm), y1: ax.sy(seoulDip), y2: ax.sy(seoul.I), stroke: 'var(--nv-ink)', 'stroke-width': 1 }, ui.seoul);
      txt(ui.seoul, ax.sx(seoulLm) + 10, ax.sy(seoul.I) - 8, 12, 'start', 'Seoul: full IGRF ' + fmt(seoul.I, 1) + '°', halo());
      txt(ui.seoul, ax.sx(seoulLm) + 10, ax.sy(seoulDip) + 12, 12, 'start', 'dipole only ' + fmt(seoulDip, 1) + '°', halo());
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function draw(f) {
      var t = smooth(seg(f, 0, DRAW));
      ui.lines.forEach(function (l, i) {
        var tt = smooth(seg(f, i * 3, DRAW + i * 3));
        l.p.setAttribute('stroke-dashoffset', (l.len * (1 - tt)).toFixed(1));
        l.a.style.display = tt > 0.55 ? '' : 'none';
      });
      var w = seg(f, WALK0, WALK1);
      var lam = -78 + 156 * smooth(w);
      var show = f >= WALK0 - 10;
      ui.needle.style.display = show ? '' : 'none';
      if (show) {
        var I = incl(lam);
        var p = toScreen(Math.cos(lam * DEG), Math.sin(lam * DEG));
        // local north (toward +lambda) and down (inward) in magnetic frame
        var n = [-Math.sin(lam * DEG), Math.cos(lam * DEG)];
        var dn = [-Math.cos(lam * DEG), -Math.sin(lam * DEG)];
        var Ir = I * DEG;
        var dir = [n[0] * Math.cos(Ir) + dn[0] * Math.sin(Ir), n[1] * Math.cos(Ir) + dn[1] * Math.sin(Ir)];
        var len = 0.34;
        var a = toScreen(Math.cos(lam * DEG) - dir[0] * len, Math.sin(lam * DEG) - dir[1] * len);
        var b = toScreen(Math.cos(lam * DEG) + dir[0] * len, Math.sin(lam * DEG) + dir[1] * len);
        var h1 = toScreen(Math.cos(lam * DEG) - n[0] * 0.42, Math.sin(lam * DEG) - n[1] * 0.42);
        var h2 = toScreen(Math.cos(lam * DEG) + n[0] * 0.42, Math.sin(lam * DEG) + n[1] * 0.42);
        // offset needle outward so it sits just outside the globe
        var out = [(p[0] - cx) / R * 26, (p[1] - cy) / R * 26];
        ui.needleBody.setAttribute('x1', a[0] + out[0]); ui.needleBody.setAttribute('y1', a[1] + out[1]);
        ui.needleBody.setAttribute('x2', b[0] + out[0]); ui.needleBody.setAttribute('y2', b[1] + out[1]);
        ui.needleHead.setAttribute('cx', b[0] + out[0]); ui.needleHead.setAttribute('cy', b[1] + out[1]);
        ui.needleHor.setAttribute('x1', h1[0] + out[0]); ui.needleHor.setAttribute('y1', h1[1] + out[1]);
        ui.needleHor.setAttribute('x2', h2[0] + out[0]); ui.needleHor.setAttribute('y2', h2[1] + out[1]);
        ui.dot.setAttribute('cx', ui.ax.sx(lam)); ui.dot.setAttribute('cy', ui.ax.sy(I));
        ui.dot.style.display = '';
        var Bratio = Math.sqrt(1 + 3 * Math.sin(lam * DEG) * Math.sin(lam * DEG));
        ui.readout.textContent = 'λ = ' + fmt(lam, 0) + '°   I = ' + fmt(I, 1) + '°   |B| / B(equator) = ' + Bratio.toFixed(2);
      } else {
        ui.dot.style.display = 'none';
        ui.readout.textContent = 'Field leaves the southern hemisphere and re-enters in the north';
      }
      ui.seoul.style.display = f >= WALK1 ? '' : 'none';
      ui.caption.textContent = f < WALK0 ? 'The geographic north side holds the magnet’s S pole'
        : f < WALK1 ? 'Dip needle on the magnetic meridian (filled end points along B)'
        : 'Non-dipole terms add ' + fmt(seoul.I - seoulDip, 1) + '° at Seoul';
    }

    return { frames: END, poster: Math.round(9.6 * FPS), build: build, draw: draw };
  };

  /* =====================================================================
     Earth: wandering dip pole vs geomagnetic pole, 1900-2030 (IGRF-14)
     ===================================================================== */

  scenes['earth-poles'] = function (node, data) {
    var G = data;
    var years = G.years;
    var Y0 = years[0], Y1 = years[years.length - 1];
    var RUN = 14 * FPS, END = 17 * FPS;
    var cx = BOX.x + BOX.w / 2, cy = BOX.y + BOX.h / 2 + 24;
    var COLAT = 21, RMAP = 182; // px for colatitude 21 deg (lat 69)
    var ui = {};

    function proj(lat, lon) {
      var rho = (90 - lat) / COLAT * RMAP;
      return [cx + rho * Math.sin(lon * DEG), cy + rho * Math.cos(lon * DEG)];
    }
    function hav(a, b) {
      var p1 = a[0] * DEG, p2 = b[0] * DEG, dl = (b[1] - a[1]) * DEG;
      var c = Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dl);
      return 6371.2 * Math.acos(clamp(c, -1, 1));
    }
    var speeds = [];
    for (var i = 1; i < years.length; i++) speeds.push(hav(G.dipN[i - 1], G.dipN[i]) / (years[i] - years[i - 1]));
    var maxSpeed = Math.max.apply(null, speeds);
    var maxIdx = speeds.indexOf(maxSpeed);

    function interp(track, y) {
      var k = clamp(Math.floor((y - Y0) / 5), 0, years.length - 2);
      var f = (y - years[k]) / 5;
      var a = proj(track[k][0], track[k][1]), b = proj(track[k + 1][0], track[k + 1][1]);
      return { k: k, p: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] };
    }

    function yearAt(f) { return Y0 + (Y1 - Y0) * smooth(seg(f, 10, RUN)); }

    function build(svg) {
      var clip = clipFor(svg, BOX);
      var box = el('g', { 'clip-path': clip }, svg);
      [70, 75, 80, 85].forEach(function (lat) {
        el('circle', { cx: cx, cy: cy, r: (90 - lat) / COLAT * RMAP, fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 0.7, 'stroke-opacity': 0.45 }, box);
        txt(box, cx + 4, cy + (90 - lat) / COLAT * RMAP - 8, 11, 'start', lat + '°N', halo({ 'fill-opacity': 0.8 }));
      });
      for (var lon = -180; lon < 180; lon += 30) {
        var e = proj(90 - COLAT, lon);
        el('line', { x1: cx, y1: cy, x2: e[0], y2: e[1], stroke: 'var(--nv-ink)', 'stroke-width': 0.7, 'stroke-opacity': 0.35 }, box);
        var lp = proj(90 - COLAT - 0.9, lon);
        var lab = lon === 0 ? '0°' : lon === -180 ? '180°' : Math.abs(lon) + '°' + (lon < 0 ? 'W' : 'E');
        txt(box, lp[0], lp[1], 11, 'middle', lab, halo());
      }
      el('circle', { cx: cx, cy: cy, r: 3, fill: 'var(--nv-ink)' }, box);
      txt(box, cx + 7, cy + 10, 11, 'start', 'geographic pole', halo());
      ui.dipPath = el('path', { fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, box);
      ui.dipFut = el('path', { fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 2.2, 'stroke-dasharray': '4 4' }, box);
      ui.gmPath = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.6 }, box);
      ui.dipDots = el('path', { fill: 'var(--nv-accent)' }, box);
      ui.gmDots = el('path', { fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 1.2 }, box);
      ui.dipNow = el('circle', { r: 6, fill: 'var(--nv-accent)', stroke: 'var(--nv-paper)', 'stroke-width': 2 }, box);
      ui.gmNow = el('circle', { r: 6, fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 2 }, box);
      ui.labels = el('g', null, box);
      [1900, 1950, 2000, 2020].forEach(function (y) {
        var k = years.indexOf(y), p = proj(G.dipN[k][0], G.dipN[k][1]);
        var dx = y === 2020 ? 10 : -10, anchor = y === 2020 ? 'start' : 'end';
        var t = txt(ui.labels, p[0] + dx, p[1] - 2, 11, anchor, String(y), halo({ fill: 'var(--nv-accent)' }));
        t.setAttribute('data-year', y);
      });
      // legend
      var lg = el('g', null, box);
      el('circle', { cx: BOX.x + 16, cy: BOX.y + 16, r: 5, fill: 'var(--nv-accent)' }, lg);
      txt(lg, BOX.x + 27, BOX.y + 16, 12, 'start', 'dip pole (I = 90°)', halo());
      el('circle', { cx: BOX.x + 236, cy: BOX.y + 16, r: 5, fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 1.4 }, lg);
      txt(lg, BOX.x + 247, BOX.y + 16, 12, 'start', 'geomagnetic pole (dipole axis)', halo());
      el('line', { x1: BOX.x + 8, x2: BOX.x + 24, y1: BOX.y + 36, y2: BOX.y + 36, stroke: 'var(--nv-accent)', 'stroke-width': 2.2, 'stroke-dasharray': '4 4' }, lg);
      txt(lg, BOX.x + 27, BOX.y + 36, 12, 'start', '2025–2030 forecast', halo());
      txt(lg, BOX.x + 236, BOX.y + 36, 11, 'start', 'IGRF-14 every 5 yr, 69°N to pole', halo());
      ui.year = txt(svg, BOX.x + BOX.w, BOX.y + BOX.h + 22, 16, 'end', '', { 'font-variant-numeric': 'tabular-nums' });
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      // plot: dip pole speed
      var ax = axes(svg, PLOT, { x0: Y0, x1: Y1, y0: 0, y1: 60,
        xticks: [1900, 1930, 1960, 1990, 2020], yticks: [0, 20, 40, 60],
        xlabel: 'year', ylabel: 'dip pole speed (km/yr)' });
      ui.ax = ax;
      ui.bars = [];
      for (var j = 0; j < speeds.length; j++) {
        var x0 = ax.sx(years[j]) + 1, x1 = ax.sx(years[j + 1]) - 1;
        ui.bars.push(el('rect', { x: x0, width: x1 - x0, y: ax.sy(speeds[j]), height: ax.sy(0) - ax.sy(speeds[j]),
          fill: j >= years.length - 2 ? 'none' : 'var(--nv-accent)', 'fill-opacity': 0.75,
          stroke: 'var(--nv-accent)', 'stroke-width': 1, 'stroke-dasharray': j >= years.length - 2 ? '3 2' : '' }, svg));
      }
      ui.cursor = el('line', { y1: PLOT.y, y2: PLOT.y + PLOT.h, stroke: 'var(--nv-ink)', 'stroke-width': 1.2 }, svg);
      ui.moment = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function dots(track, upto) {
      var d = '';
      for (var k = 0; k <= upto; k++) {
        var p = proj(track[k][0], track[k][1]);
        d += 'M' + (p[0] - 2.4).toFixed(1) + ' ' + p[1].toFixed(1) + 'a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0';
      }
      return d;
    }

    function draw(f) {
      var y = yearAt(f);
      var d = interp(G.dipN, y), g = interp(G.geomag, y);
      var past = [], fut = [], gm = [];
      var lastObs = years.length - 2; // index of 2025
      for (var k = 0; k <= d.k; k++) {
        var p = proj(G.dipN[k][0], G.dipN[k][1]);
        if (k <= lastObs) past.push(p);
        if (k >= lastObs) fut.push(p);
        gm.push(proj(G.geomag[k][0], G.geomag[k][1]));
      }
      if (d.k < lastObs) past.push(d.p); else fut.push(d.p);
      gm.push(g.p);
      ui.dipPath.setAttribute('d', polyD(past));
      ui.dipFut.setAttribute('d', fut.length > 1 ? polyD(fut) : '');
      ui.gmPath.setAttribute('d', polyD(gm));
      ui.dipDots.setAttribute('d', dots(G.dipN, Math.min(d.k, lastObs)));
      ui.gmDots.setAttribute('d', dots(G.geomag, d.k));
      ui.dipNow.setAttribute('cx', d.p[0]); ui.dipNow.setAttribute('cy', d.p[1]);
      ui.gmNow.setAttribute('cx', g.p[0]); ui.gmNow.setAttribute('cy', g.p[1]);
      Array.prototype.forEach.call(ui.labels.childNodes, function (n) { n.style.display = y >= Number(n.getAttribute('data-year')) ? '' : 'none'; });
      ui.year.textContent = String(Math.floor(y + 1e-6)) + (y > 2025 ? ' (forecast)' : '');
      var k5 = clamp(Math.round((y - Y0) / 5), 0, years.length - 1);
      var dp = G.dipN[k5];
      ui.readout.textContent = 'dip pole ' + fmt(dp[0], 1) + '°N ' + fmt(Math.abs(dp[1]), 1) + '°' + (dp[1] < 0 ? 'W' : 'E');
      ui.cursor.setAttribute('x1', ui.ax.sx(y)); ui.cursor.setAttribute('x2', ui.ax.sx(y));
      ui.bars.forEach(function (b, j) { b.style.display = years[j] < y ? '' : 'none'; });
      var m = G.moment[k5];
      ui.moment.textContent = 'Dipole moment ' + m.toFixed(2) + ' × 10²² A m²  (' +
        fmt(100 * (m / G.moment[0] - 1), 1) + '% since 1900)   peak speed ' + maxSpeed.toFixed(0) + ' km/yr, ' + years[maxIdx] + '–' + years[maxIdx + 1];
    }

    return { frames: END, poster: END - 1, build: build, draw: draw, speeds: speeds };
  };

  /* =====================================================================
     Earth: reversals recorded as symmetric stripes at a spreading ridge
     ===================================================================== */

  // Normal-polarity intervals (Ma), GTS2012 (Ogg 2012, ch. 5); check against the published table
  var GPTS_NORMAL = [[0, 0.781], [0.988, 1.072], [1.778, 1.945], [2.581, 3.032], [3.116, 3.207],
    [3.330, 3.596], [4.187, 4.300], [4.493, 4.631], [4.799, 4.896], [4.997, 5.235]];
  function isNormal(ma) {
    for (var i = 0; i < GPTS_NORMAL.length; i++) if (ma >= GPTS_NORMAL[i][0] && ma < GPTS_NORMAL[i][1]) return true;
    return false;
  }

  scenes['earth-stripes'] = function () {
    var TMAX = 5.235;
    var RATE = 20; // km per Myr per side (= 2 cm/yr half rate, illustrative)
    var RUN = 15 * FPS, END = 18 * FPS;
    var cx = BOX.x + BOX.w / 2;
    var KM = (BOX.w / 2 - 12) / (TMAX * RATE); // px per km
    var CRUST = { y: BOX.y + 300, h: 56 };
    var ui = {};

    function ageAt(f) { return TMAX * (1 - smooth(seg(f, 10, RUN))); } // current time, Ma before present

    function build(svg) {
      var clip = clipFor(svg, BOX);
      var box = el('g', { 'clip-path': clip }, svg);
      el('rect', { x: BOX.x, y: CRUST.y - 120, width: BOX.w, height: 120, fill: 'var(--nv-accent)', 'fill-opacity': 0.08 }, box);
      txt(box, BOX.x + 12, CRUST.y - 104, 12, 'start', 'ocean', halo());
      ui.stripes = el('g', null, box);
      el('rect', { x: BOX.x, y: CRUST.y, width: BOX.w, height: CRUST.h, fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.2 }, box);
      el('path', { d: 'M' + (cx - 14) + ' ' + (CRUST.y + CRUST.h + 70) + 'Q' + cx + ' ' + (CRUST.y + CRUST.h + 10) + ' ' + cx + ' ' + CRUST.y +
        'Q' + cx + ' ' + (CRUST.y + CRUST.h + 10) + ' ' + (cx + 14) + ' ' + (CRUST.y + CRUST.h + 70), fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }, box);
      txt(box, cx, CRUST.y + CRUST.h + 86, 12, 'middle', 'magma rises and cools at the ridge', halo());
      var arr = arrowMarker(svg);
      el('line', { x1: cx + 30, x2: cx + 110, y1: CRUST.y + CRUST.h + 22, y2: CRUST.y + CRUST.h + 22, stroke: 'var(--nv-ink)', 'stroke-width': 1.2, 'marker-end': arr }, box);
      el('line', { x1: cx - 30, x2: cx - 110, y1: CRUST.y + CRUST.h + 22, y2: CRUST.y + CRUST.h + 22, stroke: 'var(--nv-ink)', 'stroke-width': 1.2, 'marker-end': arr }, box);
      txt(box, cx + 116, CRUST.y + CRUST.h + 22, 11, 'start', RATE / 10 + ' cm/yr (assumed)', halo());
      // km scale
      [-100, -50, 0, 50, 100].forEach(function (km) {
        var x = cx + km * KM;
        el('line', { x1: x, x2: x, y1: CRUST.y - 2, y2: CRUST.y - 8, stroke: 'var(--nv-ink)', 'stroke-width': 1 }, box);
        txt(box, x, CRUST.y - 16, 11, 'middle', (km === 0 ? '0' : Math.abs(km)) + (km === 100 ? ' km' : ''), halo());
      });
      ui.anom = el('path', { fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 1.8 }, box);
      el('line', { x1: BOX.x, x2: BOX.x + BOX.w, y1: CRUST.y - 66, y2: CRUST.y - 66, stroke: 'var(--nv-ink)', 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, box);
      txt(box, BOX.x + BOX.w - 10, CRUST.y - 104, 11, 'end', 'surface anomaly (schematic)', halo({ fill: 'var(--nv-accent)' }));
      // compass / polarity state
      ui.compassText = txt(box, cx, BOX.y + 40, 15, 'middle', '');
      ui.globe = el('g', null, box);
      el('circle', { cx: cx, cy: BOX.y + 110, r: 34, fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.3 }, ui.globe);
      ui.mag = el('g', null, ui.globe);
      el('rect', { x: cx - 5, y: BOX.y + 84, width: 10, height: 52, fill: 'var(--nv-ink)' }, ui.mag);
      el('rect', { x: cx - 3, y: BOX.y + 110, width: 6, height: 24, fill: 'var(--nv-paper)' }, ui.mag);
      txt(box, cx + 44, BOX.y + 84, 11, 'start', 'geographic N', halo());
      // legend
      el('rect', { x: BOX.x + 14, y: BOX.y + 16, width: 14, height: 10, fill: 'var(--nv-ink)' }, box);
      txt(box, BOX.x + 34, BOX.y + 21, 12, 'start', 'normal (as today)', halo());
      el('rect', { x: BOX.x + 14, y: BOX.y + 34, width: 14, height: 10, fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 1 }, box);
      txt(box, BOX.x + 34, BOX.y + 39, 12, 'start', 'reversed', halo());
      ui.age = txt(svg, BOX.x + BOX.w, BOX.y + BOX.h + 22, 16, 'end', '', { 'font-variant-numeric': 'tabular-nums' });
      // timescale bar
      var ax = axes(svg, { x: PLOT.x, y: PLOT.y + 50, w: PLOT.w, h: 50 }, { x0: TMAX, x1: 0, y0: 0, y1: 1,
        xticks: [5, 4, 3, 2, 1, 0], xlabel: 'age (Ma), GTS2012 polarity timescale' });
      ui.ax = ax;
      GPTS_NORMAL.forEach(function (iv) {
        el('rect', { x: ax.sx(iv[1]), width: ax.sx(iv[0]) - ax.sx(iv[1]), y: PLOT.y + 50, height: 50, fill: 'var(--nv-ink)' }, svg);
      });
      [['Brunhes', 0, 0.781], ['Matuyama', 0.781, 2.581], ['Gauss', 2.581, 3.596], ['Gilbert', 3.596, TMAX]].forEach(function (c) {
        txt(svg, ax.sx(0.5 * (c[1] + c[2])), PLOT.y + 36, 12, 'middle', c[0]);
      });
      ui.cursor = el('path', { fill: 'var(--nv-accent)' }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function draw(f) {
      var now = ageAt(f);
      // stripes: crust at distance x formed at age now + x/RATE
      var maxAge = TMAX - now;
      var html = '';
      while (ui.stripes.firstChild) ui.stripes.removeChild(ui.stripes.firstChild);
      // build intervals of polarity between now and TMAX
      var bounds = [now];
      GPTS_NORMAL.forEach(function (iv) { [iv[0], iv[1]].forEach(function (b) { if (b > now && b < TMAX) bounds.push(b); }); });
      bounds.push(TMAX);
      bounds.sort(function (a, b) { return a - b; });
      for (var i = 0; i < bounds.length - 1; i++) {
        var a0 = bounds[i], a1 = bounds[i + 1];
        if (!isNormal(0.5 * (a0 + a1))) continue;
        var w0 = (a0 - now) * RATE * KM, w1 = (a1 - now) * RATE * KM;
        [1, -1].forEach(function (s) {
          var xa = cx + s * w0, xb = cx + s * w1;
          el('rect', { x: Math.min(xa, xb), y: CRUST.y, width: Math.abs(xb - xa), height: CRUST.h, fill: 'var(--nv-ink)' }, ui.stripes);
        });
      }
      // crust not yet formed in the run (older than the start) is blank
      var edge = maxAge * RATE * KM;
      el('rect', { x: BOX.x, y: CRUST.y, width: Math.max(0, cx - edge - BOX.x), height: CRUST.h, fill: 'var(--nv-ink)', 'fill-opacity': 0.12 }, ui.stripes);
      el('rect', { x: cx + edge, y: CRUST.y, width: Math.max(0, BOX.x + BOX.w - cx - edge), height: CRUST.h, fill: 'var(--nv-ink)', 'fill-opacity': 0.12 }, ui.stripes);
      // anomaly: polarity smoothed over ~6 km (schematic)
      var pts = [];
      for (var px = BOX.x; px <= BOX.x + BOX.w; px += 3) {
        var km = Math.abs(px - cx) / KM;
        var sum = 0, wsum = 0;
        for (var dk = -12; dk <= 12; dk += 1.5) {
          var kk = Math.abs(km + dk), wgt = Math.exp(-dk * dk / 18);
          var age = now + kk / RATE;
          var v = age > TMAX ? 0 : (isNormal(age) ? 1 : -1);
          sum += wgt * v; wsum += wgt;
        }
        pts.push([px, CRUST.y - 66 - 26 * sum / wsum]);
      }
      ui.anom.setAttribute('d', polyD(pts));
      var n = isNormal(now);
      ui.mag.setAttribute('transform', n ? '' : 'rotate(180 ' + cx + ' ' + (BOX.y + 110) + ')');
      ui.compassText.textContent = n ? 'normal polarity' : 'reversed polarity';
      ui.age.textContent = now.toFixed(2) + ' Ma';
      var x = ui.ax.sx(now);
      ui.cursor.setAttribute('d', 'M' + x + ' ' + (PLOT.y + 48) + 'l-6 -10h12z M' + (x - 1) + ' ' + (PLOT.y + 50) + 'h2v50h-2z');
      ui.caption.textContent = now > 0.01 ? 'New crust locks in the field of its time, then moves away from the ridge'
        : 'Mirror-image stripes on both sides of the ridge';
    }

    return { frames: END, poster: END - 1, build: build, draw: draw };
  };

  /* =====================================================================
     Physics: Biot-Savart, summing current elements of a straight wire
     ===================================================================== */

  scenes['biot-savart'] = function () {
    var D = 1.0, PX = 0.7; // field point (PX, D)
    var L1 = 2.0, N = 40;
    var S1 = 1.2 * FPS, S2 = 11 * FPS, GROW0 = 12 * FPS, GROW1 = 16 * FPS, END = 18.5 * FPS;
    var SC = 98, ox = BOX.x + BOX.w / 2, oy = BOX.y + 330;
    var ui = {};
    function X(x) { return ox + x * SC; }
    function Y(y) { return oy - y * SC; }
    function dBds(s) { var dx = PX - s; return D / Math.pow(dx * dx + D * D, 1.5); } // mu0 I / 4pi = 1
    function exact(a, b) { // integral of dBds from a to b
      var f = function (s) { return (s - PX) / (D * Math.sqrt((s - PX) * (s - PX) + D * D)); };
      return f(b) - f(a);
    }
    var ds = 2 * L1 / N;
    var mids = [];
    for (var i = 0; i < N; i++) mids.push(-L1 + ds * (i + 0.5));
    var partial = [0];
    mids.forEach(function (s) { partial.push(partial[partial.length - 1] + dBds(s) * ds); });
    var finiteExact = exact(-L1, L1);
    var infinite = 2 / D;

    function build(svg) {
      var clip = clipFor(svg, BOX);
      var box = el('g', { 'clip-path': clip }, svg);
      var arr = arrowMarker(svg), arrA = arrowMarker(svg, 'var(--nv-accent)');
      ui.wireFar = el('line', { y1: Y(0), y2: Y(0), stroke: 'var(--nv-ink)', 'stroke-width': 3, 'stroke-opacity': 0.35 }, box);
      el('line', { x1: X(-L1), x2: X(L1), y1: Y(0), y2: Y(0), stroke: 'var(--nv-ink)', 'stroke-width': 3 }, box);
      el('line', { x1: X(-1.95), x2: X(-1.35), y1: Y(-0.3), y2: Y(-0.3), stroke: 'var(--nv-ink)', 'stroke-width': 1.3, 'marker-end': arr }, box);
      txt(box, X(-1.65), Y(-0.55), 13, 'middle', 'I', halo({ 'font-style': 'italic' }));
      ui.done = el('path', { fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 5, 'stroke-opacity': 0.35 }, box);
      ui.elem = el('line', { stroke: 'var(--nv-accent)', 'stroke-width': 3, 'marker-end': arrA }, box);
      ui.r = el('line', { stroke: 'var(--nv-ink)', 'stroke-width': 1.1, 'stroke-dasharray': '5 4' }, box);
      ui.rlab = txt(box, 0, 0, 13, 'middle', 'r', halo({ 'font-style': 'italic' }));
      ui.dllab = txt(box, 0, 0, 13, 'middle', 'dℓ', halo({ fill: 'var(--nv-accent)' }));
      el('line', { x1: X(PX), x2: X(PX), y1: Y(0), y2: Y(D), stroke: 'var(--nv-ink)', 'stroke-width': 0.8, 'stroke-opacity': 0.5 }, box);
      txt(box, X(PX) + 8, Y(D / 2), 12, 'start', 'd', halo({ 'font-style': 'italic' }));
      // B at P: out of page (dot in circle), radius grows with B
      ui.Bring = el('circle', { cx: X(PX), cy: Y(D), fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 2 }, box);
      el('circle', { cx: X(PX), cy: Y(D), r: 3, fill: 'var(--nv-ink)' }, box);
      txt(box, X(PX) + 10, Y(D) - 12, 13, 'start', 'P', halo({ 'font-style': 'italic' }));
      ui.Blab = txt(box, X(PX) + 10, Y(D) + 14, 12, 'start', '', halo({ fill: 'var(--nv-accent)' }));
      txt(box, BOX.x + 14, BOX.y + 22, 14, 'start', 'dB = (μ₀I / 4π) dℓ × r̂ / r²', halo());
      txt(box, BOX.x + 14, BOX.y + 44, 12, 'start', 'B at P points out of the page (⊙); ring radius ∝ B', halo());
      ui.state = txt(box, BOX.x + 14, BOX.y + BOX.h - 18, 13, 'start', '', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 14, 'start', '');
      var ax = axes(svg, PLOT, { x0: -3.5, x1: 3.5, y0: 0, y1: 1.1,
        xticks: [-3, -2, -1, 0, 1, 2, 3], yticks: [0, 0.5, 1],
        xlabel: 'element position s (units of d)', ylabel: 'dB / ds' });
      ui.ax = ax;
      el('path', { d: fnD(dBds, -3.5, 3.5, 200, ax.sx, ax.sy), fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }, svg);
      ui.bars = el('path', { fill: 'var(--nv-accent)', 'fill-opacity': 0.55, stroke: 'var(--nv-accent)', 'stroke-width': 0.6 }, svg);
      ui.fill = el('path', { fill: 'var(--nv-accent)', 'fill-opacity': 0.25 }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function draw(f) {
      var k = Math.round(N * seg(f, S1, S2));
      var grow = smooth(seg(f, GROW0, GROW1));
      var Lext = L1 + grow * 30;
      var B = k < N ? partial[k] : partial[N] + (exact(-Lext, Lext) - finiteExact);
      ui.Bring.setAttribute('r', (6 + 34 * B / infinite).toFixed(1));
      ui.done.setAttribute('d', k ? 'M' + X(-L1) + ' ' + Y(0) + 'L' + X(-L1 + ds * k) + ' ' + Y(0) : '');
      ui.wireFar.setAttribute('x1', X(-Lext)); ui.wireFar.setAttribute('x2', X(Lext));
      var active = k > 0 && k <= N && f < GROW0;
      [ui.elem, ui.r, ui.rlab, ui.dllab].forEach(function (n) { n.style.display = active ? '' : 'none'; });
      if (active) {
        var s = mids[k - 1];
        ui.elem.setAttribute('x1', X(s - ds / 2 - 0.05)); ui.elem.setAttribute('x2', X(s + ds / 2 + 0.12));
        ui.elem.setAttribute('y1', Y(0)); ui.elem.setAttribute('y2', Y(0));
        ui.r.setAttribute('x1', X(s)); ui.r.setAttribute('y1', Y(0)); ui.r.setAttribute('x2', X(PX)); ui.r.setAttribute('y2', Y(D));
        ui.rlab.setAttribute('x', X(0.5 * (s + PX)) - 10); ui.rlab.setAttribute('y', Y(D / 2) - 6);
        ui.dllab.setAttribute('x', X(s)); ui.dllab.setAttribute('y', Y(-0.28));
      }
      var bars = '';
      for (var i = 0; i < Math.min(k, N); i++) {
        var x0 = ui.ax.sx(mids[i] - ds / 2), x1 = ui.ax.sx(mids[i] + ds / 2), y = ui.ax.sy(dBds(mids[i]));
        bars += 'M' + x0.toFixed(1) + ' ' + ui.ax.sy(0).toFixed(1) + 'V' + y.toFixed(1) + 'H' + x1.toFixed(1) + 'V' + ui.ax.sy(0).toFixed(1) + 'z';
      }
      ui.bars.setAttribute('d', bars);
      if (grow > 0) {
        var a = Math.max(-3.5, -Lext), b = Math.min(3.5, Lext);
        ui.fill.setAttribute('d', fnD(dBds, a, b, 160, ui.ax.sx, ui.ax.sy) + 'L' + ui.ax.sx(b) + ' ' + ui.ax.sy(0) + 'L' + ui.ax.sx(a) + ' ' + ui.ax.sy(0) + 'z');
      } else ui.fill.setAttribute('d', '');
      ui.Blab.textContent = 'B = ' + B.toFixed(3);
      if (f < GROW0) {
        ui.state.textContent = 'element ' + Math.min(k, N) + ' / ' + N + ' of a wire of length 4d';
        ui.readout.textContent = 'sum ' + B.toFixed(4) + '   exact (finite wire) ' + finiteExact.toFixed(4) +
          (k === N ? '   diff ' + fmt(100 * (partial[N] / finiteExact - 1), 2) + '%' : '');
        ui.caption.textContent = 'Units: μ₀I/4π = 1, d = 1. Each element adds dB ∝ dℓ sinθ / r²';
      } else {
        ui.state.textContent = 'wire extended to ±' + Lext.toFixed(1) + ' d';
        ui.readout.textContent = 'B = ' + B.toFixed(4) + '   infinite wire μ₀I/2πd = ' + infinite.toFixed(4) +
          '   (' + (100 * B / infinite).toFixed(1) + '%)';
        ui.caption.textContent = 'Far elements add little: the long-wire limit μ₀I / 2πd';
      }
    }

    return { frames: END, poster: Math.round(7.5 * FPS), build: build, draw: draw,
      check: { sum: partial[N], exact: finiteExact } };
  };

  /* =====================================================================
     Physics: current loop field lines vs point dipole as the view zooms out
     ===================================================================== */

  function ellipKE(m) { // complete elliptic integrals K(m), E(m), parameter m = k^2
    var a = 1, b = Math.sqrt(1 - m), c2sum = m / 2, pow = 0.5;
    for (var i = 0; i < 30; i++) {
      var an = 0.5 * (a + b), bn = Math.sqrt(a * b), cn = 0.5 * (a - b);
      pow *= 2; c2sum += pow * cn * cn;
      a = an; b = bn;
      if (Math.abs(cn) < 1e-15) break;
    }
    var K = Math.PI / (2 * a);
    return [K, K * (1 - c2sum)];
  }

  function loopB(rho, z) { // loop radius 1 in z=0, units mu0 I / 2pi = 1
    var ap = (1 + rho) * (1 + rho) + z * z, am = (1 - rho) * (1 - rho) + z * z;
    var m = 4 * rho / ap;
    var ke = ellipKE(Math.min(m, 1 - 1e-15));
    var sq = Math.sqrt(ap);
    var Bz = (ke[0] + (1 - rho * rho - z * z) / am * ke[1]) / sq;
    var Br = rho > 1e-9 ? z / (rho * sq) * (-ke[0] + (1 + rho * rho + z * z) / am * ke[1]) : 0;
    return [Br, Bz];
  }

  scenes['loop-dipole'] = function () {
    var END = 15 * FPS, Z0 = 1.2 * FPS, Z1 = 12.5 * FPS;
    var V0 = 2.4, V1 = 40; // half-width of view in loop radii
    var cx = BOX.x + BOX.w / 2, cy = BOX.y + BOX.h / 2;
    var FR = [0.2, 0.38, 0.6, 0.85, 1.25];
    var ui = {};
    var cache = {};

    function viewAt(f) { return V0 * Math.pow(V1 / V0, smooth(seg(f, Z0, Z1))); }

    function trace(L, view) {
      // start on the equator outside the loop, follow the direction that rises in z
      var x = L, z = 0, pts = [[x, z]];
      var h0 = view / 260;
      for (var i = 0; i < 4000; i++) {
        var f = function (px, pz) { var b = loopB(Math.abs(px), pz); var n = Math.hypot(b[0], b[1]) || 1; return [-b[0] / n, -b[1] / n]; };
        var h = Math.min(h0, 0.04 + 0.03 * Math.hypot(x, z));
        var k1 = f(x, z), k2 = f(x + h / 2 * k1[0], z + h / 2 * k1[1]);
        var k3 = f(x + h / 2 * k2[0], z + h / 2 * k2[1]), k4 = f(x + h * k3[0], z + h * k3[1]);
        var nx = x + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
        var nz = z + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
        if (nz < 0 && i > 2) { var t = z / (z - nz); pts.push([x + t * (nx - x), 0]); break; }
        x = nx; z = nz; pts.push([x, z]);
        if (Math.abs(z) > 1.6 * view || Math.abs(x) > 1.6 * view) break;
        if (x < 0) { pts.push([0, z]); break; }
      }
      return pts;
    }

    function mirror(pts, sx, sz, scale) {
      return pts.map(function (p) { return [cx + sx * p[0] * scale, cy - sz * p[1] * scale]; });
    }

    function linesFor(view) {
      var key = view.toFixed(4);
      if (cache[key]) return cache[key];
      var scale = (BOX.w / 2) / view;
      var loopD = '', dipD = '';
      FR.forEach(function (fr) {
        var L = fr * view;
        if (L < 1.15) return;
        var up = trace(L, view);
        [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) { loopD += polyD(mirror(up, s[0], s[1], scale)); });
        var dp = [];
        for (var i = 0; i <= 90; i++) { var th = i / 90 * Math.PI / 2; var r = L * Math.sin(th) * Math.sin(th); dp.push([r * Math.sin(th), r * Math.cos(th)]); }
        [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) { dipD += polyD(mirror(dp, s[0], s[1], scale)); });
      });
      var out = { loop: loopD, dip: dipD, scale: scale };
      cache[key] = out;
      return out;
    }

    function axErr(z) { return 1 - Math.pow(z * z / (1 + z * z), 1.5); }

    function build(svg) {
      var clip = clipFor(svg, BOX);
      var box = el('g', { 'clip-path': clip }, svg);
      ui.dip = el('path', { fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, box);
      ui.loop = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.4 }, box);
      el('line', { x1: cx, x2: cx, y1: BOX.y, y2: BOX.y + BOX.h, stroke: 'var(--nv-ink)', 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, box);
      ui.ring = el('ellipse', { cy: cy, fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 2.2 }, box);
      ui.wl = el('circle', { cy: cy, r: 4, fill: 'var(--nv-ink)' }, box);
      ui.wr = el('circle', { cy: cy, r: 4, fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 1.5 }, box);
      var lg = el('g', null, box);
      el('line', { x1: BOX.x + 12, x2: BOX.x + 36, y1: BOX.y + 20, y2: BOX.y + 20, stroke: 'var(--nv-ink)', 'stroke-width': 1.4 }, lg);
      txt(lg, BOX.x + 42, BOX.y + 20, 12, 'start', 'current loop (Biot–Savart, exact)', halo());
      el('line', { x1: BOX.x + 12, x2: BOX.x + 36, y1: BOX.y + 40, y2: BOX.y + 40, stroke: 'var(--nv-accent)', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, lg);
      txt(lg, BOX.x + 42, BOX.y + 40, 12, 'start', 'point dipole m = Iπa² (same lines as the Earth note)', halo());
      ui.scale = txt(box, BOX.x + BOX.w - 12, BOX.y + BOX.h - 18, 13, 'end', '', halo());
      ui.bar = el('line', { y1: BOX.y + BOX.h - 36, y2: BOX.y + BOX.h - 36, stroke: 'var(--nv-ink)', 'stroke-width': 2 }, box);
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 14, 'start', '');
      var ax = axes(svg, PLOT, { x0: 1, x1: 100, xlog: true, y0: 1e-4, y1: 1, ylog: true,
        xticks: [1, 3, 10, 30, 100], yticks: [{ v: 1e-4, l: '0.01%' }, { v: 1e-3, l: '0.1%' }, { v: 1e-2, l: '1%' }, { v: 0.1, l: '10%' }, { v: 1, l: '100%' }],
        xlabel: 'distance on axis z / a', ylabel: 'loop vs dipole' });
      ui.ax = ax;
      el('path', { d: fnD(function (lz) { return axErr(Math.pow(10, lz)); }, 0, 2, 200, function (lz) { return ax.sx(Math.pow(10, lz)); }, ax.sy), fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.6 }, svg);
      txt(svg, ax.sx(1.2), ax.sy(2.2e-4), 12, 'start', '1 − B_loop/B_dipole = 1 − [z²/(a²+z²)]^1.5');
      ui.dot = el('circle', { r: 4.5, fill: 'var(--nv-accent)' }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', 'Far from the loop the two sets of lines coincide');
    }

    function draw(f) {
      var v = viewAt(f);
      var L = linesFor(v);
      ui.loop.setAttribute('d', L.loop); ui.dip.setAttribute('d', L.dip);
      ui.ring.setAttribute('cx', cx); ui.ring.setAttribute('rx', Math.max(L.scale, 1.5)); ui.ring.setAttribute('ry', Math.max(L.scale * 0.18, 0.6));
      ui.wl.setAttribute('cx', cx - L.scale); ui.wr.setAttribute('cx', cx + L.scale);
      ui.wl.setAttribute('r', clamp(L.scale * 0.08, 1.5, 4)); ui.wr.setAttribute('r', clamp(L.scale * 0.08, 1.5, 4));
      var nice = [1, 2, 5, 10, 20, 50].filter(function (n) { return n * L.scale < 120; }).pop() || 1;
      ui.bar.setAttribute('x2', BOX.x + BOX.w - 12); ui.bar.setAttribute('x1', BOX.x + BOX.w - 12 - nice * L.scale);
      ui.scale.textContent = nice + ' a (loop radius)';
      var z = v;
      ui.dot.setAttribute('cx', ui.ax.sx(z)); ui.dot.setAttribute('cy', ui.ax.sy(axErr(z)));
      ui.readout.textContent = 'view ±' + v.toFixed(1) + ' a    on-axis difference at z = ' + v.toFixed(1) + ' a: ' + (100 * axErr(z)).toFixed(2) + '%';
    }

    return { frames: END, poster: Math.round(4 * FPS), build: build, draw: draw };
  };

  /* =====================================================================
     Physics: Ampere's law, line integral around changing loops
     ===================================================================== */

  scenes['ampere'] = function () {
    var WIRES = [{ x: -0.9, y: 0, I: 2 }, { x: 0.9, y: 0.15, I: -1 }];
    var SHAPES = [
      { c: [-0.9, 0], r: function () { return 0.6; }, name: 'circle around wire 1' },
      { c: [-0.9, 0], r: function (p) { return 0.72 * (1 + 0.38 * Math.cos(5 * p)); }, name: 'star around wire 1' },
      { c: [0, 0.05], r: function (p) { var a = 2.05, b = 1.15; return a * b / Math.sqrt(Math.pow(b * Math.cos(p), 2) + Math.pow(a * Math.sin(p), 2)); }, name: 'ellipse around both wires' },
      { c: [0.25, 1.45], r: function (p) { return 0.62 * (1 + 0.2 * Math.sin(3 * p)); }, name: 'loop enclosing no current' }
    ];
    var MORPH = 1.2 * FPS, TRACE = 3.6 * FPS, HOLD = 0.9 * FPS, STEP = MORPH + TRACE + HOLD;
    var END = SHAPES.length * STEP;
    var NP = 720;
    var SC = 76, ox = BOX.x + BOX.w / 2, oy = BOX.y + BOX.h / 2;
    var ui = {};
    function X(x) { return ox + x * SC; } function Y(y) { return oy - y * SC; }
    function B(x, y) { // mu0 = 1, out-of-page current I: B = I/(2 pi r) phi-hat
      var bx = 0, by = 0;
      WIRES.forEach(function (w) { var dx = x - w.x, dy = y - w.y, r2 = dx * dx + dy * dy; bx += -w.I * dy / (2 * Math.PI * r2); by += w.I * dx / (2 * Math.PI * r2); });
      return [bx, by];
    }
    function shapePts(i, j, t) {
      var A = SHAPES[i], Bs = SHAPES[j], pts = [];
      for (var k = 0; k <= NP; k++) {
        var p = 2 * Math.PI * k / NP;
        var r = A.r(p) * (1 - t) + Bs.r(p) * t;
        var c = [A.c[0] * (1 - t) + Bs.c[0] * t, A.c[1] * (1 - t) + Bs.c[1] * t];
        pts.push([c[0] + r * Math.cos(p), c[1] + r * Math.sin(p)]);
      }
      return pts;
    }
    function running(pts) {
      var out = [0];
      for (var k = 1; k < pts.length; k++) {
        var mx = 0.5 * (pts[k][0] + pts[k - 1][0]), my = 0.5 * (pts[k][1] + pts[k - 1][1]);
        var b = B(mx, my);
        out.push(out[k - 1] + b[0] * (pts[k][0] - pts[k - 1][0]) + b[1] * (pts[k][1] - pts[k - 1][1]));
      }
      return out;
    }
    function enclosed(i) {
      var s = SHAPES[i], tot = 0;
      WIRES.forEach(function (w) { var dx = w.x - s.c[0], dy = w.y - s.c[1]; if (Math.hypot(dx, dy) < s.r(Math.atan2(dy, dx))) tot += w.I; });
      return tot;
    }
    var fixed = SHAPES.map(function (s, i) { var p = shapePts(i, i, 0); return { pts: p, run: running(p), enc: enclosed(i) }; });

    function build(svg) {
      var clip = clipFor(svg, BOX);
      var box = el('g', { 'clip-path': clip }, svg);
      // field arrows
      var g = el('g', null, box);
      for (var gx = -2.75; gx <= 2.76; gx += 0.5) for (var gy = -2.75; gy <= 2.76; gy += 0.5) {
        var b = B(gx, gy), m = Math.hypot(b[0], b[1]);
        var near = WIRES.some(function (w) { return Math.hypot(gx - w.x, gy - w.y) < 0.3; });
        if (near || m < 1e-6) continue;
        var len = 0.16 + 0.1 * Math.tanh(m * 4);
        var ux = b[0] / m, uy = b[1] / m;
        var x0 = X(gx - ux * len), y0 = Y(gy - uy * len), x1 = X(gx + ux * len), y1 = Y(gy + uy * len);
        var op = (0.25 + 0.6 * Math.tanh(m * 3)).toFixed(2);
        el('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: 'var(--nv-ink)', 'stroke-width': 1.1, 'stroke-opacity': op }, g);
        var hx = x1 - ux * 6 * 1, hy = y1 + uy * 6;
        el('path', { d: 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + (hx - uy * 3).toFixed(1) + ' ' + (hy - ux * 3).toFixed(1) + 'L' + (hx + uy * 3).toFixed(1) + ' ' + (hy + ux * 3).toFixed(1) + 'z',
          fill: 'var(--nv-ink)', 'fill-opacity': op }, g);
      }
      WIRES.forEach(function (w, i) {
        el('circle', { cx: X(w.x), cy: Y(w.y), r: 11, fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 1.6 }, box);
        if (w.I > 0) el('circle', { cx: X(w.x), cy: Y(w.y), r: 3, fill: 'var(--nv-ink)' }, box);
        else el('path', { d: 'M' + (X(w.x) - 6) + ' ' + (Y(w.y) - 6) + 'l12 12m0 -12l-12 12', stroke: 'var(--nv-ink)', 'stroke-width': 1.6 }, box);
        txt(box, X(w.x), Y(w.y) + 26, 13, 'middle', 'I' + (i + 1) + ' = ' + fmt(w.I, 0), halo());
      });
      ui.loop = el('path', { fill: 'var(--nv-accent)', 'fill-opacity': 0.07, stroke: 'var(--nv-accent)', 'stroke-width': 1.4, 'stroke-opacity': 0.6 }, box);
      ui.traced = el('path', { fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 3.4 }, box);
      ui.tracer = el('circle', { r: 5, fill: 'var(--nv-accent)', stroke: 'var(--nv-paper)', 'stroke-width': 1.5 }, box);
      txt(box, BOX.x + 14, BOX.y + 22, 14, 'start', '∮ B · dℓ = μ₀ I_enc', halo());
      txt(box, BOX.x + 14, BOX.y + 44, 12, 'start', '⊙ out of page   ⊗ into page   μ₀ = 1', halo());
      ui.name = txt(box, BOX.x + 14, BOX.y + BOX.h - 18, 13, 'start', '', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 14, 'start', '');
      var ax = axes(svg, PLOT, { x0: 0, x1: 1, y0: -0.6, y1: 2.4,
        xticks: [{ v: 0, l: '0' }, { v: 0.25, l: '¼' }, { v: 0.5, l: '½' }, { v: 0.75, l: '¾' }, { v: 1, l: '1' }],
        yticks: [0, 1, 2], xlabel: 'fraction of the loop traversed', ylabel: '∫ B·dℓ / μ₀' });
      ui.ax = ax;
      [0, 1, 2].forEach(function (v) { el('line', { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: ax.sy(v), y2: ax.sy(v), stroke: 'var(--nv-ink)', 'stroke-width': 0.5, 'stroke-opacity': 0.3 }, svg); });
      ui.old = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.1, 'stroke-opacity': 0.45 }, svg);
      ui.cur = el('path', { fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 2 }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function runD(run, upto) {
      var d = '';
      for (var k = 0; k <= upto; k += 4) d += (k ? 'L' : 'M') + ui.ax.sx(k / NP).toFixed(1) + ' ' + ui.ax.sy(run[k]).toFixed(1);
      if (upto % 4) d += 'L' + ui.ax.sx(upto / NP).toFixed(1) + ' ' + ui.ax.sy(run[upto]).toFixed(1);
      return d;
    }

    function draw(f) {
      var i = Math.min(SHAPES.length - 1, Math.floor(f / STEP));
      var local = f - i * STEP;
      var pts, k;
      if (local < MORPH && i > 0) {
        pts = shapePts(i - 1, i, smooth(local / MORPH)); k = 0;
      } else {
        pts = fixed[i].pts; k = Math.round(NP * smooth(seg(local, MORPH, MORPH + TRACE)));
      }
      ui.loop.setAttribute('d', polyD(pts.map(function (p) { return [X(p[0]), Y(p[1])]; })) + 'z');
      var tr = pts.slice(0, k + 1).map(function (p) { return [X(p[0]), Y(p[1])]; });
      ui.traced.setAttribute('d', k ? polyD(tr) : '');
      ui.tracer.setAttribute('cx', X(pts[k][0])); ui.tracer.setAttribute('cy', Y(pts[k][1]));
      var old = '';
      for (var j = 0; j < i; j++) old += runD(fixed[j].run, NP);
      ui.old.setAttribute('d', old);
      ui.cur.setAttribute('d', k ? runD(fixed[i].run, k) : '');
      ui.name.textContent = SHAPES[i].name;
      var val = k ? fixed[i].run[k] : 0;
      ui.readout.textContent = '∫ so far ' + fmt(val, 4) + (k === NP ? '   full loop ' + fmt(fixed[i].run[NP], 4) + '   I_enc = ' + fmt(fixed[i].enc, 0) : '');
      ui.caption.textContent = k === NP ? 'Shape changes the path, not the total' : 'The total depends only on the current threading the loop';
    }

    return { frames: END, poster: Math.round(2 * STEP + MORPH + TRACE + 2), build: build, draw: draw,
      check: fixed.map(function (s) { return [s.run[NP], s.enc]; }) };
  };

  /* =====================================================================
     Physics: Maxwell's curl equations on a 1D Yee grid (FDTD)
     ===================================================================== */

  scenes['maxwell-fdtd'] = function () {
    var NX = 900, SLAB0 = 520, SLAB1 = 760, EPS = 4; // n = 2
    var STEPS = 1500, EVERY = 5;
    var X0 = 160, WIDTH = 28;
    var ez = new Float64Array(NX), hy = new Float64Array(NX), eps = new Float64Array(NX);
    for (var i = 0; i < NX; i++) eps[i] = (i >= SLAB0 && i < SLAB1) ? EPS : 1;
    // right-moving pulse for these update equations: hy(i+1/2, -1/2) = ez(i+1/2, 0) at S = 1
    for (i = 0; i < NX; i++) {
      ez[i] = Math.exp(-Math.pow((i - X0) / WIDTH, 2));
      hy[i] = Math.exp(-Math.pow((i + 0.5 + 0.5 - X0) / WIDTH, 2));
    }
    var framesE = [], framesH = [];
    var probe = 380, probeSeries = [];
    var leftOld = 0, rightOld = 0;
    var peakInside = 0, peakTimes = [];
    for (var n = 0; n <= STEPS; n++) {
      if (n % EVERY === 0) { framesE.push(Float32Array.from(ez)); framesH.push(Float32Array.from(hy)); }
      probeSeries.push(ez[probe]);
      // H update (S = 1)
      for (i = 0; i < NX - 1; i++) hy[i] = hy[i] - (ez[i + 1] - ez[i]);
      // E update
      var l1 = ez[1], r1 = ez[NX - 2];
      for (i = 1; i < NX - 1; i++) ez[i] = ez[i] - (hy[i] - hy[i - 1]) / eps[i];
      // Mur first-order ABC, exact for S = 1 in vacuum
      ez[0] = l1; ez[NX - 1] = r1;
      // pulse peak inside slab
      var best = 0, at = -1;
      for (i = SLAB0 + 20; i < SLAB1 - 20; i++) if (ez[i] > best) { best = ez[i]; at = i; }
      if (best > peakInside) peakInside = best;
      if (best > 0.3) peakTimes.push([n, at]);
    }
    // reflected peak at probe: minimum after incident passes
    var refl = 0, inc = 0;
    probeSeries.forEach(function (v, k) { if (k < 600 && v > inc) inc = v; if (k > 300 && v < refl) refl = v; });
    // speed inside slab: linear fit of peak position
    var sp = (function () {
      if (peakTimes.length < 10) return NaN;
      var a = peakTimes[Math.floor(peakTimes.length * 0.2)], b = peakTimes[Math.floor(peakTimes.length * 0.8)];
      return (b[1] - a[1]) / (b[0] - a[0]);
    })();
    var n = Math.sqrt(EPS);
    var theory = { r: (1 - n) / (1 + n), t: 2 / (1 + n), v: 1 / n };

    var FR = framesE.length, END = FR + 2 * FPS;
    var ui = {};
    var TOP = { y: BOX.y + 40, h: 170 }, BOT = { y: BOX.y + 250, h: 170 };
    function sx(i) { return BOX.x + BOX.w * i / (NX - 1); }

    function curve(arr, band, scale) {
      var d = '';
      for (var i = 0; i < NX; i += 2) d += (i ? 'L' : 'M') + sx(i).toFixed(1) + ' ' + (band.y + band.h / 2 - arr[i] * scale).toFixed(1);
      return d;
    }

    function build(svg) {
      var clip = clipFor(svg, BOX);
      var box = el('g', { 'clip-path': clip }, svg);
      el('rect', { x: sx(SLAB0), width: sx(SLAB1) - sx(SLAB0), y: BOX.y, height: BOX.h, fill: 'var(--nv-accent)', 'fill-opacity': 0.09 }, box);
      txt(box, (sx(SLAB0) + sx(SLAB1)) / 2, BOX.y + 22, 12, 'middle', 'glass-like slab, εr = 4 (n = 2)', halo());
      [TOP, BOT].forEach(function (b) { el('line', { x1: BOX.x, x2: BOX.x + BOX.w, y1: b.y + b.h / 2, y2: b.y + b.h / 2, stroke: 'var(--nv-ink)', 'stroke-width': 0.6, 'stroke-opacity': 0.4 }, box); });
      txt(box, BOX.x + 10, TOP.y + 10, 14, 'start', 'E_y(x)', halo());
      txt(box, BOX.x + 10, BOT.y + 10, 14, 'start', 'c B_z(x)', halo());
      ui.e = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 2 }, box);
      ui.h = el('path', { fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 2 }, box);
      el('line', { x1: sx(probe), x2: sx(probe), y1: TOP.y + 20, y2: TOP.y + TOP.h - 10, stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-dasharray': '2 3' }, box);
      txt(box, sx(probe), TOP.y + TOP.h + 2, 11, 'middle', 'probe', halo());
      txt(box, BOX.x + 10, BOX.y + BOX.h - 38, 13, 'start', '∂B/∂t = −∇×E      ∂E/∂t = (1/ε) ∇×B  (c = 1)', halo());
      txt(box, BOX.x + 10, BOX.y + BOX.h - 16, 11, 'start', '1D Yee grid, 900 cells, Courant number 1, Mur absorbing ends', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: 0, x1: STEPS, y0: -0.5, y1: 1.1,
        xticks: [0, 500, 1000, 1500], yticks: [{ v: -1 / 3, l: '−⅓' }, 0, 1],
        xlabel: 'time step', ylabel: 'E at probe' });
      ui.ax = ax;
      el('line', { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: ax.sy(-1 / 3), y2: ax.sy(-1 / 3), stroke: 'var(--nv-accent)', 'stroke-width': 1, 'stroke-dasharray': '4 3' }, svg);
      txt(svg, PLOT.x + PLOT.w - 6, ax.sy(-1 / 3) + 12, 11, 'end', 'theory r = (1−n)/(1+n)', { fill: 'var(--nv-accent)' });
      ui.probe = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.6 }, svg);
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function draw(f) {
      var k = Math.min(f, FR - 1);
      var scale = TOP.h / 2 - 12;
      ui.e.setAttribute('d', curve(framesE[k], TOP, scale));
      ui.h.setAttribute('d', curve(framesH[k], BOT, scale));
      var upto = k * EVERY, d = '';
      for (var s = 0; s <= upto; s += 3) d += (s ? 'L' : 'M') + ui.ax.sx(s).toFixed(1) + ' ' + ui.ax.sy(probeSeries[s]).toFixed(1);
      ui.probe.setAttribute('d', d);
      ui.readout.textContent = 'reflected ' + fmt(refl / inc, 3) + ' (theory −0.333)   inside ' + peakInside.toFixed(3) +
        ' (0.667)   speed ' + sp.toFixed(3) + ' c (0.500)';
      ui.caption.textContent = upto < 360 ? 'E and B move together; neither travels alone'
        : upto < 900 ? 'At the slab: part reflects inverted, part slows to c/n' : 'Changing E makes B and changing B makes E';
    }

    return { frames: END, poster: Math.round(115), build: build, draw: draw,
      check: { r: refl / inc, t: peakInside, v: sp, theory: theory } };
  };

  /* =====================================================================
     Earth Science: Mars retrograde motion
     Circular model (scene mars-circular) and JPL Keplerian elements
     (Standish & Williams, JPL SSD "Approximate Positions of the Planets",
     Table 1, mean ecliptic and equinox of J2000, valid 1800-2050).
     ===================================================================== */

  var KEPLER = {
    E: [[1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0.0],
        [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0.0]],
    M: [[1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891],
        [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]]
  };

  function helio(p, jd) { // heliocentric ecliptic J2000 position (au)
    var T = (jd - 2451545.0) / 36525, e0 = KEPLER[p][0], r = KEPLER[p][1], k = [];
    for (var i = 0; i < 6; i++) k.push(e0[i] + r[i] * T);
    var a = k[0], e = k[1], I = k[2] * DEG, L = k[3], w = k[4], O = k[5];
    var om = (w - O) * DEG, M = ((L - w) % 360 + 540) % 360 - 180;
    var Mr = M * DEG, E = Mr + e * Math.sin(Mr);
    for (var n = 0; n < 12; n++) E += (Mr - (E - e * Math.sin(E))) / (1 - e * Math.cos(E));
    var xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
    var co = Math.cos(om), so = Math.sin(om), cO = Math.cos(O * DEG), sO = Math.sin(O * DEG), cI = Math.cos(I), sI = Math.sin(I);
    return [(co * cO - so * sO * cI) * xp + (-so * cO - co * sO * cI) * yp,
            (co * sO + so * cO * cI) * xp + (-so * sO + co * cO * cI) * yp,
            (so * sI) * xp + (co * sI) * yp];
  }

  function marsGeo(jd) { // geocentric ecliptic longitude/latitude of Mars with one light-time pass
    var rE = helio('E', jd), rM = helio('M', jd);
    var d = [rM[0] - rE[0], rM[1] - rE[1], rM[2] - rE[2]];
    var tau = Math.hypot(d[0], d[1], d[2]) * 0.0057755183; // au -> days
    rM = helio('M', jd - tau);
    d = [rM[0] - rE[0], rM[1] - rE[1], rM[2] - rE[2]];
    var lon = Math.atan2(d[1], d[0]) / DEG;
    return { lon: (lon + 360) % 360, lat: Math.atan2(d[2], Math.hypot(d[0], d[1])) / DEG,
      dist: Math.hypot(d[0], d[1], d[2]), rE: rE, rM: helio('M', jd), sun: (Math.atan2(-rE[1], -rE[0]) / DEG + 360) % 360 };
  }

  function wrap180(a) { return ((a % 360) + 540) % 360 - 180; }

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function jdDate(jd) { // Gregorian calendar date (UT ~ TT here; 1 min difference is below the display)
    var z = Math.floor(jd + 0.5), f = jd + 0.5 - z, A = z;
    var al = Math.floor((z - 1867216.25) / 36524.25); A = z + 1 + al - Math.floor(al / 4);
    var B = A + 1524, C = Math.floor((B - 122.1) / 365.25), D = Math.floor(365.25 * C), E = Math.floor((B - D) / 30.6001);
    var day = B - D - Math.floor(30.6001 * E) + f, mon = E < 14 ? E - 1 : E - 13, yr = mon > 2 ? C - 4716 : C - 4715;
    return { y: yr, m: mon, d: Math.floor(day) };
  }
  function dateStr(jd) { var c = jdDate(jd); return c.y + '-' + (c.m < 10 ? '0' : '') + c.m + '-' + (c.d < 10 ? '0' : '') + c.d; }
  function dayMon(jd) { var c = jdDate(jd); return c.d + ' ' + MONTHS[c.m - 1]; }
  function calJD(y, m, d) { // Gregorian date at 0h -> JD
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  function findRoot(f, a, b) { // bisection on a sign change
    var fa = f(a);
    for (var i = 0; i < 50; i++) {
      var m = 0.5 * (a + b), fm = f(m);
      if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m;
    }
    return 0.5 * (a + b);
  }

  function lonRate(jd) { var h = 0.02; return wrap180(marsGeo(jd + h).lon - marsGeo(jd - h).lon) / (2 * h); }

  function stations(j0, j1) { // stationary points (d lambda / dt = 0) between j0 and j1
    var out = [], step = 1, prev = lonRate(j0);
    for (var t = j0 + step; t <= j1; t += step) {
      var cur = lonRate(t);
      if ((cur < 0) !== (prev < 0)) out.push(findRoot(lonRate, t - step, t));
      prev = cur;
    }
    return out;
  }

  function oppositions(j0, j1) {
    var s = function (t) { var g = marsGeo(t); return Math.sin((g.lon - g.sun) * DEG); };
    var c = function (t) { var g = marsGeo(t); return Math.cos((g.lon - g.sun) * DEG); };
    var out = [], step = 4, prev = s(j0);
    for (var t = j0 + step; t <= j1; t += step) {
      var cur = s(t);
      if ((cur < 0) !== (prev < 0) && c(t) < 0) out.push(findRoot(s, t - step, t));
      prev = cur;
    }
    return out;
  }

  function orbitPath(p, jd, sx, sy) {
    var pts = [], P = p === 'E' ? 365.256 : 686.98;
    for (var i = 0; i <= 180; i++) { var r = helio(p, jd + P * i / 180); pts.push([sx(r[0]), sy(r[1])]); }
    return polyD(pts) + 'z';
  }

  function perihelion(p, jd) {
    var T = (jd - 2451545.0) / 36525, e0 = KEPLER[p][0], r = KEPLER[p][1];
    var a = e0[0] + r[0] * T, e = e0[1] + r[1] * T, w = (e0[4] + r[4] * T) * DEG;
    return { q: [a * (1 - e) * Math.cos(w), a * (1 - e) * Math.sin(w)], Q: [-a * (1 + e) * Math.cos(w), -a * (1 + e) * Math.sin(w)] };
  }

  function sunGlyph(parent, x, y) {
    el('circle', { cx: x, cy: y, r: 7, fill: 'var(--nv-warm2)' }, parent);
    txt(parent, x + 11, y + 11, 11, 'start', 'Sun', halo());
  }

  /* ---------- circular, coplanar model ---------- */

  scenes['mars-circular'] = function () {
    var aM = 1.524, PE = 365.25, PM = 686.98;
    var wE = 2 * Math.PI / PE, wM = 2 * Math.PI / PM;
    var T0 = -200, T1 = 200, RUN0 = 1 * FPS, RUN1 = 17 * FPS, END = 19.5 * FPS;
    var cx = BOX.x + BOX.w / 2, cy = BOX.y + BOX.h / 2, SC = 118;
    var ui = {};
    function pos(t) { // opposition at t = 0 along +x
      return { E: [Math.cos(wE * t), Math.sin(wE * t)], M: [aM * Math.cos(wM * t), aM * Math.sin(wM * t)] };
    }
    function lam(t) { var p = pos(t); return Math.atan2(p.M[1] - p.E[1], p.M[0] - p.E[0]) / DEG; }
    var tt = [], ll = [], prev = lam(T0), acc = prev;
    for (var t = T0; t <= T1 + 1e-9; t += 0.25) { var l = lam(t); acc += wrap180(l - prev); prev = l; tt.push(t); ll.push(acc); }
    var rate = function (t) { return wrap180(lam(t + 0.01) - lam(t - 0.01)) / 0.02; };
    var s1 = findRoot(rate, -60, -10), s2 = findRoot(rate, 10, 60);
    var arc = wrap180(lam(s1) - lam(s2));
    var S = 1 / (1 / PE - 1 / PM);
    function X(x) { return cx + x * SC; }
    function Y(y) { return cy - y * SC; }
    function dayAt(f) { return T0 + (T1 - T0) * seg(f, RUN0, RUN1); }

    function build(svg) {
      var box = el('g', { 'clip-path': clipFor(svg, BOX) }, svg);
      el('circle', { cx: cx, cy: cy, r: SC, fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-opacity': 0.5 }, box);
      el('circle', { cx: cx, cy: cy, r: SC * aM, fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-opacity': 0.5 }, box);
      ui.rays = el('g', null, box);
      sunGlyph(box, cx, cy);
      ui.sight = el('line', { stroke: 'var(--nv-accent)', 'stroke-width': 1.6 }, box);
      ui.e = el('circle', { r: 6, fill: 'var(--nv-accent)' }, box);
      ui.m = el('circle', { r: 6, fill: 'var(--nv-warm)' }, box);
      ui.el = txt(box, 0, 0, 12, 'start', 'Earth', halo({ fill: 'var(--nv-accent)' }));
      ui.ml = txt(box, 0, 0, 12, 'start', 'Mars', halo({ fill: 'var(--nv-warm)' }));
      txt(box, BOX.x + 10, BOX.y + 18, 12, 'start', 'circular, coplanar orbits', halo());
      txt(box, BOX.x + 10, BOX.y + 36, 12, 'start', 'a = 1 and 1.524 au, P = 365.25 and 686.98 d', halo());
      txt(box, BOX.x + 10, BOX.y + BOX.h - 16, 12, 'start', 'lines of sight every 8 days, ±96 d', halo());
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: T0, x1: T1, y0: -40, y1: 90,
        xticks: [-200, -100, 0, 100, 200], yticks: [-30, 0, 30, 60, 90],
        xlabel: 'days from opposition', ylabel: 'λ − λ_opp (°)' });
      ui.ax = ax;
      var lo = ll[tt.indexOf(0)] !== undefined ? ll[tt.indexOf(0)] : 0;
      ui.lo = ll[Math.round((0 - T0) / 0.25)];
      el('rect', { x: ax.sx(s1), y: PLOT.y, width: ax.sx(s2) - ax.sx(s1), height: PLOT.h, fill: 'var(--nv-warm)', 'fill-opacity': 0.12 }, svg);
      ui.full = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-opacity': 0.25 }, svg);
      ui.curve = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1.8 }, svg);
      ui.retro = el('path', { fill: 'none', stroke: 'var(--nv-warm)', 'stroke-width': 2.6 }, svg);
      ui.dot = el('circle', { r: 4.5, fill: 'var(--nv-warm)' }, svg);
      txt(svg, ax.sx(s2) + 6, PLOT.y + 14, 11, 'start', 'retrograde ' + (s2 - s1).toFixed(1) + ' d', { fill: 'var(--nv-warm)' });
      var full = [];
      for (var i = 0; i < tt.length; i += 2) full.push([ax.sx(tt[i]), ax.sy(ll[i] - ui.lo)]);
      ui.full.setAttribute('d', polyD(full));
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function draw(f) {
      var t = dayAt(f), p = pos(t);
      ui.e.setAttribute('cx', X(p.E[0])); ui.e.setAttribute('cy', Y(p.E[1]));
      ui.m.setAttribute('cx', X(p.M[0])); ui.m.setAttribute('cy', Y(p.M[1]));
      ui.el.setAttribute('x', X(p.E[0]) + 9); ui.el.setAttribute('y', Y(p.E[1]) + 13);
      ui.ml.setAttribute('x', X(p.M[0]) + 9); ui.ml.setAttribute('y', Y(p.M[1]) - 11);
      var dx = p.M[0] - p.E[0], dy = p.M[1] - p.E[1], n = Math.hypot(dx, dy);
      var far = 4.2;
      ui.sight.setAttribute('x1', X(p.E[0])); ui.sight.setAttribute('y1', Y(p.E[1]));
      ui.sight.setAttribute('x2', X(p.E[0] + dx / n * far)); ui.sight.setAttribute('y2', Y(p.E[1] + dy / n * far));
      var rays = '';
      for (var d = -96; d <= Math.min(t, 96); d += 8) {
        var q = pos(d), ex = q.M[0] - q.E[0], ey = q.M[1] - q.E[1], m = Math.hypot(ex, ey);
        rays += 'M' + X(q.M[0]).toFixed(1) + ' ' + Y(q.M[1]).toFixed(1) + 'L' + X(q.M[0] + ex / m * 1.3).toFixed(1) + ' ' + Y(q.M[1] + ey / m * 1.3).toFixed(1);
      }
      if (!ui.rayPath) ui.rayPath = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 0.8, 'stroke-opacity': 0.45 }, ui.rays);
      ui.rayPath.setAttribute('d', rays);
      var k = Math.round((t - T0) / 0.25), pts = [], rp = [];
      for (var i = 0; i <= k; i++) {
        var P = [ui.ax.sx(tt[i]), ui.ax.sy(ll[i] - ui.lo)];
        pts.push(P);
        if (tt[i] >= s1 && tt[i] <= s2) rp.push(P);
      }
      ui.curve.setAttribute('d', pts.length > 1 ? polyD(pts) : '');
      ui.retro.setAttribute('d', rp.length > 1 ? polyD(rp) : '');
      ui.dot.setAttribute('cx', ui.ax.sx(t)); ui.dot.setAttribute('cy', ui.ax.sy(ll[k] - ui.lo));
      var r = rate(t);
      ui.readout.textContent = 'day ' + fmt(t, 0) + '   dλ/dt = ' + fmt(r, 3) + ' °/d   ' + (r < 0 ? 'retrograde' : 'prograde');
      ui.caption.textContent = t < s1 ? 'Earth closes in on Mars from behind'
        : t <= s2 ? 'Earth overtakes Mars: the line of sight swings back ' + arc.toFixed(1) + '°'
        : 'Next overtaking after the synodic period ' + S.toFixed(1) + ' d';
    }

    return { frames: END, poster: Math.round(RUN0 + (RUN1 - RUN0) * (s2 + 12 - T0) / (T1 - T0)), build: build, draw: draw,
      check: { s1: s1, s2: s2, arc: arc, S: S } };
  };

  /* ---------- the 2024-25 apparition from JPL elements ---------- */

  scenes['mars-sky'] = function () {
    var J0 = calJD(2024, 10, 1), J1 = calJD(2025, 4, 30);
    var RUN0 = 1 * FPS, RUN1 = 19 * FPS, END = 22 * FPS;
    var cx = BOX.x + BOX.w / 2 + 10, cy = BOX.y + BOX.h / 2 - 6, SC = 120;
    var ui = {};
    var st = stations(J0, J1), op = oppositions(J0, J1)[0];
    var N = Math.round((J1 - J0) * 2), samp = [];
    var prevLon = marsGeo(J0).lon, acc = prevLon;
    for (var i = 0; i <= N; i++) {
      var g = marsGeo(J0 + i * 0.5);
      acc += wrap180(g.lon - prevLon); prevLon = g.lon;
      samp.push({ t: J0 + i * 0.5, lon: acc, lat: g.lat, dist: g.dist, rE: g.rE, rM: g.rM });
    }
    var lmin = Infinity, lmax = -Infinity, bmin = Infinity, bmax = -Infinity;
    samp.forEach(function (s) { lmin = Math.min(lmin, s.lon); lmax = Math.max(lmax, s.lon); bmin = Math.min(bmin, s.lat); bmax = Math.max(bmax, s.lat); });
    var sky = { x: PLOT.x, y: PLOT.y - 24, w: PLOT.w, h: PLOT.h + 24 };
    var L0 = Math.floor(lmin / 5) * 5 - 2, L1 = Math.ceil(lmax / 5) * 5 + 2;
    var B0 = Math.floor(bmin) - 0.5, B1 = Math.ceil(bmax) + 0.5;
    var exag = (sky.h / (B1 - B0)) / (sky.w / (L1 - L0));
    function SX(l) { return sky.x + sky.w * (L1 - l) / (L1 - L0); } // east (larger lambda) to the left
    function SY(b) { return sky.y + sky.h * (B1 - b) / (B1 - B0); }
    function X(x) { return cx + x * SC; }
    function Y(y) { return cy - y * SC; }
    function idx(t) { return clamp(Math.round((t - J0) * 2), 0, N); }
    function jdAt(f) { return J0 + (J1 - J0) * seg(f, RUN0, RUN1); }
    var stS = st.map(function (t) { return samp[idx(t)]; });
    var arc = stS.length === 2 ? stS[0].lon - stS[1].lon : NaN;

    function build(svg) {
      var box = el('g', { 'clip-path': clipFor(svg, BOX) }, svg);
      el('path', { d: orbitPath('E', J0, X, Y), fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-opacity': 0.5 }, box);
      el('path', { d: orbitPath('M', J0, X, Y), fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-opacity': 0.5 }, box);
      var ph = perihelion('M', J0);
      el('line', { x1: X(ph.q[0]), y1: Y(ph.q[1]), x2: X(ph.Q[0]), y2: Y(ph.Q[1]), stroke: 'var(--nv-ink)', 'stroke-width': 0.7, 'stroke-dasharray': '3 4', 'stroke-opacity': 0.6 }, box);
      el('circle', { cx: X(ph.q[0]), cy: Y(ph.q[1]), r: 3, fill: 'var(--nv-ink)' }, box);
      txt(box, X(ph.q[0]) - 8, Y(ph.q[1]) + 14, 11, 'end', 'Mars perihelion', halo());
      // vernal equinox direction
      el('line', { x1: X(1.85), y1: Y(0), x2: X(2.25), y2: Y(0), stroke: 'var(--nv-ink)', 'stroke-width': 1.1, 'marker-end': arrowMarker(svg) }, box);
      txt(box, X(2.25) - 2, Y(0) - 12, 11, 'end', 'λ = 0°', halo());
      ui.rays = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 0.8, 'stroke-opacity': 0.45 }, box);
      ui.trailE = el('path', { fill: 'none', stroke: 'var(--nv-accent)', 'stroke-width': 2.4, 'stroke-opacity': 0.55 }, box);
      ui.trailM = el('path', { fill: 'none', stroke: 'var(--nv-warm)', 'stroke-width': 2.4, 'stroke-opacity': 0.55 }, box);
      sunGlyph(box, cx, cy);
      ui.sight = el('line', { stroke: 'var(--nv-accent)', 'stroke-width': 1.6 }, box);
      ui.e = el('circle', { r: 6, fill: 'var(--nv-accent)' }, box);
      ui.m = el('circle', { r: 6, fill: 'var(--nv-warm)' }, box);
      ui.el = txt(box, 0, 0, 12, 'start', 'Earth', halo({ fill: 'var(--nv-accent)' }));
      ui.ml = txt(box, 0, 0, 12, 'start', 'Mars', halo({ fill: 'var(--nv-warm)' }));
      txt(box, BOX.x + 10, BOX.y + 18, 12, 'start', 'JPL Keplerian elements (J2000 ecliptic)', halo());
      txt(box, BOX.x + 10, BOX.y + 36, 12, 'start', 'view from ecliptic north, lines of sight every 8 days', halo());
      ui.date = txt(box, BOX.x + BOX.w - 10, BOX.y + BOX.h - 16, 15, 'end', '', halo({ 'font-family': 'var(--font-mono, monospace)' }));
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 14, 13, 'start', '');
      // sky chart
      var ax = axes(svg, sky, { x0: 0, x1: 1, y0: 0, y1: 1 });
      for (var l = Math.ceil(L0 / 5) * 5; l <= L1; l += 5) {
        el('line', { x1: SX(l), x2: SX(l), y1: sky.y, y2: sky.y + sky.h, stroke: 'var(--nv-ink)', 'stroke-width': 0.5, 'stroke-opacity': 0.25 }, svg);
        txt(svg, SX(l), sky.y + sky.h + 14, 12, 'middle', l + '°');
      }
      for (var b = Math.ceil(B0); b <= B1; b++) {
        el('line', { x1: sky.x, x2: sky.x + sky.w, y1: SY(b), y2: SY(b), stroke: 'var(--nv-ink)', 'stroke-width': 0.5, 'stroke-opacity': b === 0 ? 0.6 : 0.25 }, svg);
        txt(svg, sky.x - 7, SY(b), 12, 'end', String(b).replace('-', '−') + '°');
      }
      txt(svg, sky.x + sky.w / 2, sky.y + sky.h + 36, 13, 'middle', 'ecliptic longitude λ (east to the left, as seen facing south)');
      txt(svg, sky.x - 44, sky.y + sky.h / 2, 13, 'middle', 'latitude β', { transform: 'rotate(-90 ' + (sky.x - 44) + ' ' + (sky.y + sky.h / 2) + ')' });
      txt(svg, sky.x + sky.w - 6, sky.y + 12, 11, 'end', 'β stretched ×' + exag.toFixed(1), halo());
      ui.skyFull = el('path', { fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-opacity': 0.2 }, svg);
      ui.skyPath = el('path', { fill: 'none', stroke: 'var(--nv-warm)', 'stroke-width': 2 }, svg);
      ui.ticks = el('g', null, svg);
      var full = [], sb = 0, nb = 0;
      samp.forEach(function (s, i) { if (i % 2 === 0) full.push([SX(s.lon), SY(s.lat)]); if (s.t >= st[0] && s.t <= st[1]) { sb += s.lat; nb++; } });
      ui.cb = sb / nb;
      ui.skyFull.setAttribute('d', polyD(full));
      ui.marks = [];
      st.forEach(function (t, i) {
        var s = samp[idx(t)];
        var g = el('g', null, svg);
        el('circle', { cx: SX(s.lon), cy: SY(s.lat), r: 4, fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 1.5 }, g);
        txt(g, SX(s.lon) + (i ? -6 : 8), SY(s.lat) + (i ? -14 : -14), 11, i ? 'end' : 'start', 'stationary ' + dayMon(t), halo());
        ui.marks.push({ g: g, t: t });
      });
      var so = samp[idx(op)];
      var og = el('g', null, svg);
      el('path', { d: 'M' + (SX(so.lon) - 4) + ' ' + (SY(so.lat) - 4) + 'h8v8h-8z', fill: 'var(--nv-ink)' }, og);
      txt(og, SX(so.lon), SY(so.lat) + (so.lat > ui.cb ? -14 : 14), 11, 'middle', 'opposition ' + dayMon(op), halo());
      ui.marks.push({ g: og, t: op });
      ui.dot = el('circle', { r: 5, fill: 'var(--nv-warm)', stroke: 'var(--nv-paper)', 'stroke-width': 1.5 }, svg);
      ui.caption = txt(svg, W / 2, H - 16, 13, 'middle', '');
    }

    function draw(f) {
      var t = jdAt(f), k = idx(t), s = samp[k];
      var E = s.rE, M = s.rM;
      ui.e.setAttribute('cx', X(E[0])); ui.e.setAttribute('cy', Y(E[1]));
      ui.m.setAttribute('cx', X(M[0])); ui.m.setAttribute('cy', Y(M[1]));
      ui.el.setAttribute('x', X(E[0]) + 9); ui.el.setAttribute('y', Y(E[1]) + 13);
      ui.ml.setAttribute('x', X(M[0]) + 9); ui.ml.setAttribute('y', Y(M[1]) - 11);
      var dx = M[0] - E[0], dy = M[1] - E[1], n = Math.hypot(dx, dy);
      ui.sight.setAttribute('x1', X(E[0])); ui.sight.setAttribute('y1', Y(E[1]));
      ui.sight.setAttribute('x2', X(E[0] + dx / n * 4)); ui.sight.setAttribute('y2', Y(E[1] + dy / n * 4));
      var rays = '', te = [], tm = [];
      for (var i = 0; i <= k; i++) {
        var q = samp[i];
        if (i % 16 === 0 && Math.abs(q.t - op) <= 72) {
          var ex = q.rM[0] - q.rE[0], ey = q.rM[1] - q.rE[1], m = Math.hypot(ex, ey);
          rays += 'M' + X(q.rM[0]).toFixed(1) + ' ' + Y(q.rM[1]).toFixed(1) + 'L' + X(q.rM[0] + ex / m * 1.1).toFixed(1) + ' ' + Y(q.rM[1] + ey / m * 1.1).toFixed(1);
        }
        if (i % 4 === 0 || i === k) { te.push([X(q.rE[0]), Y(q.rE[1])]); tm.push([X(q.rM[0]), Y(q.rM[1])]); }
      }
      ui.rays.setAttribute('d', rays);
      ui.trailE.setAttribute('d', te.length > 1 ? polyD(te) : '');
      ui.trailM.setAttribute('d', tm.length > 1 ? polyD(tm) : '');
      var sp = [], ticks = '';
      for (var j = 0; j <= k; j++) {
        if (j % 2 === 0 || j === k) sp.push([SX(samp[j].lon), SY(samp[j].lat)]);
      }
      ui.skyPath.setAttribute('d', sp.length > 1 ? polyD(sp) : '');
      while (ui.ticks.firstChild) ui.ticks.removeChild(ui.ticks.firstChild);
      for (var y = 2024; y <= 2025; y++) for (var mo = 1; mo <= 12; mo++) {
        var tj = calJD(y, mo, 1);
        if (tj < J0 || tj > t) continue;
        var q2 = samp[idx(tj)];
        el('circle', { cx: SX(q2.lon), cy: SY(q2.lat), r: 2.4, fill: 'var(--nv-ink)' }, ui.ticks);
        var ka = samp[clamp(idx(tj) - 4, 0, N)], kb = samp[clamp(idx(tj) + 4, 0, N)];
        var tx = SX(kb.lon) - SX(ka.lon), ty = SY(kb.lat) - SY(ka.lat), tn = Math.hypot(tx, ty) || 1;
        var nx = -ty / tn, ny = tx / tn;
        if (ny * (SY(ui.cb) - SY(q2.lat)) > 0) { nx = -nx; ny = -ny; }
        txt(ui.ticks, SX(q2.lon) + nx * 13, SY(q2.lat) + ny * 13, 10, 'middle', MONTHS[mo - 1], halo({ 'fill-opacity': 0.8 }));
      }
      ui.marks.forEach(function (mk) { mk.g.style.display = t >= mk.t ? '' : 'none'; });
      ui.dot.setAttribute('cx', SX(s.lon)); ui.dot.setAttribute('cy', SY(s.lat));
      var r = lonRate(t);
      ui.date.textContent = dateStr(t);
      ui.readout.textContent = 'λ ' + (((s.lon % 360) + 360) % 360).toFixed(2) + '°  β ' + fmt(s.lat, 2) + '°  Earth–Mars ' + s.dist.toFixed(3) + ' au  ' +
        (r < 0 ? 'retrograde' : 'prograde') + ' ' + fmt(r, 3) + '°/d';
      ui.caption.textContent = t < st[0] ? 'Mars drifts east against the stars'
        : t <= st[1] ? 'Retrograde ' + (st[1] - st[0]).toFixed(1) + ' days, ' + arc.toFixed(1) + '° back; latitude bends the path into a loop'
        : 'Eastward again after ' + dayMon(st[1]);
    }

    return { frames: END, poster: END - 1, build: build, draw: draw,
      check: { st: st.map(dateStr), op: dateStr(op), dur: st[1] - st[0], arc: arc } };
  };

  /* ---------- every opposition 2003-2035 ---------- */

  scenes['mars-oppositions'] = function () {
    var ops = oppositions(calJD(2003, 1, 1), calJD(2036, 1, 1));
    var list = ops.map(function (op, i) {
      var st = stations(op - 60, op + 60), g = marsGeo(op);
      var a = marsGeo(st[0]), b = marsGeo(st[1]);
      var path = [];
      for (var d = -60; d <= 60; d += 1) { var q = marsGeo(op + d); path.push([wrap180(q.lon - g.lon), q.lat - g.lat]); }
      return { op: op, st: st, dur: st[1] - st[0], arc: wrap180(a.lon - b.lon), dist: g.dist, r: Math.hypot(g.rM[0], g.rM[1], g.rM[2]),
        lat: g.lat, rE: g.rE, rM: g.rM, gap: i ? op - ops[i - 1] : NaN, path: path };
    });
    var STEP = Math.round(1.25 * FPS), RUN0 = FPS, END = RUN0 + STEP * list.length + 3 * FPS;
    var cx = BOX.x + BOX.w / 2 + 52, cy = BOX.y + BOX.h / 2 - 34, SC = 92;
    var INS = { x: BOX.x + 10, y: BOX.y + BOX.h - 132, w: 170, h: 122 };
    var ui = {};
    function X(x) { return cx + x * SC; }
    function Y(y) { return cy - y * SC; }
    function cur(f) { return clamp(Math.floor((f - RUN0) / STEP), 0, list.length - 1); }
    var durs = list.map(function (o) { return o.dur; });
    var dmin = Math.min.apply(null, durs), dmax = Math.max.apply(null, durs);
    var gaps = list.slice(1).map(function (o) { return o.gap; });
    var meanGap = (list[list.length - 1].op - list[0].op) / (list.length - 1);

    function build(svg) {
      var box = el('g', { 'clip-path': clipFor(svg, BOX) }, svg);
      el('path', { d: orbitPath('E', list[0].op, X, Y), fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-opacity': 0.5 }, box);
      el('path', { d: orbitPath('M', list[0].op, X, Y), fill: 'none', stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-opacity': 0.5 }, box);
      var ph = perihelion('M', list[0].op);
      el('circle', { cx: X(ph.q[0]), cy: Y(ph.q[1]), r: 3, fill: 'var(--nv-ink)' }, box);
      txt(box, X(ph.q[0]) - 8, Y(ph.q[1]) + 14, 11, 'end', 'perihelion 1.381 au', halo());
      el('circle', { cx: X(ph.Q[0]), cy: Y(ph.Q[1]), r: 3, fill: 'var(--nv-ink)' }, box);
      txt(box, X(ph.Q[0]) + 8, Y(ph.Q[1]) - 12, 11, 'start', 'aphelion 1.666 au', halo());
      sunGlyph(box, cx, cy);
      ui.lines = list.map(function (o) {
        var g = el('g', null, box);
        el('line', { x1: X(o.rE[0]), y1: Y(o.rE[1]), x2: X(o.rM[0]), y2: Y(o.rM[1]), stroke: 'var(--nv-warm)', 'stroke-width': 2 }, g);
        el('circle', { cx: X(o.rM[0]), cy: Y(o.rM[1]), r: 3.2, fill: 'var(--nv-warm)' }, g);
        var u = [o.rM[0] / Math.hypot(o.rM[0], o.rM[1]), o.rM[1] / Math.hypot(o.rM[0], o.rM[1])];
        txt(g, X(o.rM[0] + u[0] * 0.17), Y(o.rM[1] + u[1] * 0.17), 10, 'middle', String(jdDate(o.op).y), halo());
        return g;
      });
      txt(box, BOX.x + 10, BOX.y + 18, 12, 'start', 'Earth–Mars line at each opposition', halo());
      // inset: sky path around this opposition
      el('rect', { x: INS.x, y: INS.y, width: INS.w, height: INS.h, fill: 'var(--nv-paper)', stroke: 'var(--nv-ink)', 'stroke-width': 0.8 }, box);
      txt(box, INS.x + 6, INS.y + 11, 10, 'start', 'sky path ±60 d, centred on opposition');
      var mx = 0, mb = 0;
      list.forEach(function (o) { o.path.forEach(function (q) { mx = Math.max(mx, Math.abs(q[0])); mb = Math.max(mb, Math.abs(q[1])); }); });
      var kx = (INS.w / 2 - 8) / mx, ky = (INS.h / 2 - 18) / mb;
      ui.insX = function (dl) { return INS.x + INS.w / 2 - dl * kx; };
      ui.insY = function (b) { return INS.y + INS.h / 2 + 6 - b * ky; };
      ui.insK = ky / kx;
      el('line', { x1: INS.x, x2: INS.x + INS.w, y1: ui.insY(0), y2: ui.insY(0), stroke: 'var(--nv-ink)', 'stroke-width': 0.5, 'stroke-opacity': 0.4 }, box);
      ui.insPath = el('path', { fill: 'none', stroke: 'var(--nv-warm)', 'stroke-width': 1.6 }, box);
      ui.insRetro = el('path', { fill: 'none', stroke: 'var(--nv-warm)', 'stroke-width': 3.2 }, box);
      txt(box, INS.x + INS.w - 6, INS.y + INS.h - 9, 9, 'end', 'β stretched ×' + ui.insK.toFixed(1), { 'fill-opacity': 0.7 });
      ui.title = txt(box, BOX.x + BOX.w - 10, BOX.y + BOX.h - 16, 15, 'end', '', halo({ 'font-family': 'var(--font-mono, monospace)' }));
      ui.readout = txt(svg, BOX.x, BOX.y + BOX.h + 22, 13, 'start', '');
      var ax = axes(svg, PLOT, { x0: 2002, x1: 2037, y0: 55, y1: 85,
        xticks: [2005, 2010, 2015, 2020, 2025, 2030, 2035], yticks: [55, 60, 65, 70, 75, 80, 85],
        xlabel: 'opposition year', ylabel: 'retrograde (days)' });
      ui.ax = ax;
      el('line', { x1: PLOT.x, x2: PLOT.x + PLOT.w, y1: ax.sy(72.7), y2: ax.sy(72.7), stroke: 'var(--nv-ink)', 'stroke-width': 1, 'stroke-dasharray': '5 4' }, svg);
      txt(svg, PLOT.x + PLOT.w - 6, ax.sy(72.7) - 10, 11, 'end', 'circular model 72.7 d', halo());
      ui.bars = list.map(function (o) {
        var c = jdDate(o.op), yr = c.y + (c.m - 0.5) / 12;
        return el('rect', { x: ax.sx(yr) - 4, width: 8, y: ax.sy(o.dur), height: ax.sy(55) - ax.sy(o.dur), fill: 'var(--nv-warm)', 'fill-opacity': 0.75 }, svg);
      });
      ui.caption = txt(svg, W / 2, H - 22, 13, 'middle', '');
    }

    function draw(f) {
      var k = cur(f), o = list[k], started = f >= RUN0;
      ui.lines.forEach(function (g, i) { g.style.display = started && i <= k ? '' : 'none'; g.style.opacity = i === k ? 1 : 0.35; });
      ui.bars.forEach(function (b, i) { b.style.display = started && i <= k ? '' : 'none'; b.style.fillOpacity = i === k ? 1 : 0.45; });
      var p = o.path.map(function (q) { return [ui.insX(q[0]), ui.insY(q[1])]; });
      ui.insPath.setAttribute('d', started ? polyD(p) : '');
      var rp = [];
      o.path.forEach(function (q, i) { var d = i - 60; if (o.op + d >= o.st[0] && o.op + d <= o.st[1]) rp.push(p[i]); });
      ui.insRetro.setAttribute('d', started && rp.length > 1 ? polyD(rp) : '');
      ui.title.textContent = started ? dateStr(o.op) : '';
      ui.readout.textContent = started ? ('Earth–Mars ' + o.dist.toFixed(3) + ' au  retrograde ' + o.dur.toFixed(1) + ' d, ' + o.arc.toFixed(1) + '°' +
        (k ? '  since previous ' + o.gap.toFixed(0) + ' d' : '')) : '';
      ui.caption.textContent = f >= RUN0 + STEP * list.length
        ? 'Gaps ' + Math.min.apply(null, gaps).toFixed(0) + '–' + Math.max.apply(null, gaps).toFixed(0) + ' d (mean ' + meanGap.toFixed(1) + '); retrograde ' + dmin.toFixed(1) + '–' + dmax.toFixed(1) + ' d'
        : o.r < 1.45 ? 'Near perihelion: closest, yet the shortest retrograde'
        : o.r > 1.6 ? 'Near aphelion: farther, longer retrograde' : 'Opposition ' + (k + 1) + ' of ' + list.length;
    }

    return { frames: END, poster: END - 1, build: build, draw: draw,
      check: { list: list.map(function (o) { return [dateStr(o.op), o.st.map(dateStr).join('..'), o.dur.toFixed(1), o.arc.toFixed(2), o.dist.toFixed(3), o.gap.toFixed(1)]; }), meanGap: meanGap } };
  };

  root.NotesViz = { scenes: scenes, mount: mount, ellipKE: ellipKE, loopB: loopB, helio: helio, marsGeo: marsGeo,
    util: { el: el, txt: txt, halo: halo, fmt: fmt, clamp: clamp, smooth: smooth, seg: seg, clipFor: clipFor,
      arrowMarker: arrowMarker, frameRect: frameRect, axes: axes, polyD: polyD, fnD: fnD, findRoot: findRoot,
      FPS: FPS, W: W, H: H, BOX: BOX, PLOT: PLOT, DEG: DEG } };
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  }
})(typeof window !== 'undefined' ? window : globalThis);
