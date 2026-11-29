/*
 * Notes search: loads /notes/search.json on first use and matches every word
 * of the query (case-insensitive) against code, title, subject, tags,
 * description and body text. Title and code hits rank first.
 * ?q=word in the page URL fills the box on load.
 */
(function () {
  'use strict';
  var input = document.getElementById('notes-search-input');
  if (!input) return;
  var box = input.closest('.notes-search');
  var status = box.querySelector('.notes-search-status');
  var list = box.querySelector('.notes-search-results');
  var records = null, loading = null;
  var LIMIT = 20;

  function norm(s) {
    return String(s || '').normalize('NFC').toLowerCase();
  }

  function load() {
    if (records) return Promise.resolve(records);
    if (loading) return loading;
    loading = fetch(input.getAttribute('data-index'))
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        records = data.map(function (n) {
          n._head = norm(n.note + ' ' + n.title);
          n._meta = norm(n.subject + ' ' + n.ko + ' ' + n.tags);
          n._desc = norm(n.description);
          n._body = norm(n.body);
          return n;
        });
        return records;
      });
    return loading;
  }

  function score(n, words) {
    var total = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i], s = 0;
      if (n._head.indexOf(w) >= 0) s += 8;
      if (n._meta.indexOf(w) >= 0) s += 4;
      if (n._desc.indexOf(w) >= 0) s += 2;
      if (n._body.indexOf(w) >= 0) s += 1;
      if (!s) return 0; // every word must appear somewhere
      total += s;
    }
    return total;
  }

  function snippet(n, words) {
    var text = n.description || '';
    var low = norm(text);
    for (var i = 0; i < words.length; i++) if (low.indexOf(words[i]) >= 0 || n._head.indexOf(words[i]) >= 0) return text;
    var body = (n.body || '').replace(/\\[()[\]]/g, ''), lb = norm(body);
    for (var j = 0; j < words.length; j++) {
      var at = lb.indexOf(words[j]);
      if (at >= 0) {
        var a = Math.max(0, at - 50), b = Math.min(body.length, at + 90);
        return (a > 0 ? '…' : '') + body.slice(a, b).trim() + (b < body.length ? '…' : '');
      }
    }
    return text;
  }

  function render(q) {
    var words = norm(q).split(/\s+/).filter(Boolean);
    while (list.firstChild) list.removeChild(list.firstChild);
    if (!words.length) { list.hidden = true; status.textContent = ''; return; }
    var hits = records.map(function (n) { return { n: n, s: score(n, words) }; })
      .filter(function (h) { return h.s > 0; })
      .sort(function (a, b) { return b.s - a.s || (a.n.note < b.n.note ? -1 : 1); });
    status.textContent = hits.length ? '노트 ' + hits.length + '편' : '맞는 노트가 없습니다. 다른 낱말이나 노트 코드로 찾아 보세요.';
    hits.slice(0, LIMIT).forEach(function (h) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = h.n.url;
      a.className = 'teaching-note-link';
      var code = document.createElement('span');
      code.className = 'teaching-code';
      code.textContent = h.n.note;
      var title = document.createElement('span');
      title.className = 'teaching-note-title';
      title.textContent = h.n.title;
      var subj = document.createElement('span');
      subj.className = 'notes-search-subject';
      subj.textContent = h.n.ko || h.n.subject;
      a.appendChild(code); a.appendChild(title); a.appendChild(subj);
      var p = document.createElement('p');
      p.className = 'teaching-note-desc';
      p.textContent = snippet(h.n, words);
      li.appendChild(a); li.appendChild(p);
      list.appendChild(li);
    });
    list.hidden = !hits.length;
  }

  var timer = null;
  function update() {
    var q = input.value;
    load().then(function () { render(q); }, function (err) {
      status.textContent = '검색 색인을 불러오지 못했습니다 (' + err.message + ').';
    });
  }

  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(update, 120); });
  input.addEventListener('focus', function () { load().catch(function () {}); }, { once: true });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { input.value = ''; update(); }
  });

  var q = new URLSearchParams(location.search).get('q');
  if (q) { input.value = q; update(); }
})();
