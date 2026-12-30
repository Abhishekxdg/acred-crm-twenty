// Keeps the small leftover stylesheet fresh without a reload.
(function () {
  // Follow the stylesheet: when a new one is published, swap it in without a reload
  var v;
  function go() {
    fetch('/skin/version.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      if (j.v === v) return;
      v = j.v;
      var l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = '/skin/skin.css?v=' + v; l.dataset.skin = v;
      l.onload = function () { document.querySelectorAll('link[data-skin]').forEach(function (o) { if (o !== l) o.remove(); }); };
      document.head.appendChild(l);
    }).catch(function () {});
  }
  setInterval(function () { if (!document.hidden) go(); }, 4000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) go(); });
})();

// The product's name and mark, wherever the front end still shows its own
(function () {
  var NAME = 'ACRED OS', ICON = '/skin/brand-icon.png';
  function title() {
    var t = document.title, n = t.replace(/\bTwenty\b/g, NAME);
    if (n !== t) document.title = n;
  }
  function icon() {
    var links = document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]');
    if (!links.length && document.head) { var l = document.createElement('link'); l.rel = 'icon'; document.head.appendChild(l); links = [l]; }
    links.forEach(function (l) { if (l.getAttribute('href') !== ICON) { l.type = 'image/png'; l.href = ICON; } });
  }
  function logos(root) {
    (root.querySelectorAll ? root.querySelectorAll('img[src*="twenty-logo"]') : []).forEach(function (i) { i.src = ICON; });
    (root.querySelectorAll ? root.querySelectorAll('[style*="twenty-logo"]') : []).forEach(function (e) {
      e.style.backgroundImage = 'url(' + ICON + ')';
    });
  }
  function all() { title(); icon(); logos(document); }
  new MutationObserver(all).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'style', 'href'] });
  all();
})();
