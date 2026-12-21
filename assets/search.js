(function () {
  var form = document.querySelector("form.search");
  if (!form) return;
  var input = form.querySelector("input");
  var list = form.querySelector(".results");
  var root = form.getAttribute("data-root");
  var index = null, loading = false, pending = null;
  form.hidden = false;

  function load(cb) {
    if (index) return cb();
    pending = cb;
    if (loading) return;
    loading = true;
    fetch(form.getAttribute("data-index"))
      .then(function (r) { return r.json(); })
      .then(function (data) {
        index = data.map(function (e) { e.k = (e.n + " " + e.p).toLowerCase(); e.l = e.n.toLowerCase(); return e; });
        pending();
      })
      .catch(function () { loading = false; });
  }

  function run() {
    var q = input.value.trim().toLowerCase();
    list.innerHTML = "";
    if (!q) { list.hidden = true; return; }
    var words = q.split(/\s+/);
    var hits = [];
    for (var i = 0; i < index.length; i++) {
      var e = index[i], ok = true, score = 0;
      for (var j = 0; j < words.length; j++) {
        var at = e.l.indexOf(words[j]);
        if (at < 0 && e.k.indexOf(words[j]) < 0) { ok = false; break; }
        score += at === 0 ? 0 : at > 0 ? 1 : 3;
      }
      if (ok) hits.push([score, e]);
    }
    hits.sort(function (a, b) { return a[0] - b[0]; });
    hits.slice(0, 14).forEach(function (h) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = root + h[1].u;
      a.textContent = h[1].n;
      var s = document.createElement("span");
      s.textContent = h[1].p;
      a.appendChild(s);
      li.appendChild(a);
      list.appendChild(li);
    });
    if (!hits.length) {
      var li = document.createElement("li");
      li.className = "none";
      li.textContent = "Nothing found.";
      list.appendChild(li);
    }
    list.hidden = false;
  }

  input.addEventListener("focus", function () { load(function () {}); });
  input.addEventListener("input", function () { load(run); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { input.value = ""; list.hidden = true; }
    if (e.key === "ArrowDown") { var a = list.querySelector("a"); if (a) { a.focus(); e.preventDefault(); } }
  });
  list.addEventListener("keydown", function (e) {
    var a = document.activeElement;
    if (e.key === "ArrowDown" && a.parentNode.nextSibling) { a.parentNode.nextSibling.firstChild.focus(); e.preventDefault(); }
    if (e.key === "ArrowUp") {
      if (a.parentNode.previousSibling) a.parentNode.previousSibling.firstChild.focus(); else input.focus();
      e.preventDefault();
    }
    if (e.key === "Escape") { list.hidden = true; input.focus(); }
  });
  document.addEventListener("click", function (e) { if (!form.contains(e.target)) list.hidden = true; });

  // On-this-page list: open on wide screens, closed on phones.
  var toc = document.querySelector("nav.toc details");
  if (toc && window.matchMedia && !window.matchMedia("(min-width: 62em)").matches) toc.removeAttribute("open");
})();

// A link to something inside the closed "Differences from tabletop" section opens it first.
(function () {
  function openFor() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    for (var d = el && el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
    if (el) el.scrollIntoView();
  }
  window.addEventListener("hashchange", openFor);
  if (location.hash) openFor();
})();
