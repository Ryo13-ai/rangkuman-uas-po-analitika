/* =========================================================================
   Pembahasan UAS — perilaku situs
   ========================================================================= */
(function () {
  "use strict";

  /* ---------------- Tema terang / gelap ---------------- */
  var KEY = "uas-theme";
  try {
    var st = localStorage.getItem(KEY);
    if (st === "dark" || st === "light") document.documentElement.setAttribute("data-theme", st);
  } catch (e) { /* mode privat */ }

  function currentTheme() {
    var a = document.documentElement.getAttribute("data-theme");
    if (a) return a;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function initTheme() {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    function paint() {
      var dark = currentTheme() === "dark";
      btn.innerHTML = dark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
      btn.setAttribute("aria-label", dark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
      btn.setAttribute("title", dark ? "Mode terang" : "Mode gelap");
    }
    paint();
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      paint();
    });
  }

  /* ---------------- Daftar isi otomatis ---------------- */
  function slug(s) {
    return s.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 64);
  }

  function initTOC() {
    var host = document.getElementById("toc");
    var content = document.getElementById("content");
    if (!host || !content) return;

    var heads = content.querySelectorAll("h2, h3");
    if (!heads.length) return;

    var ol = document.createElement("ol"), items = [];
    Array.prototype.forEach.call(heads, function (h) {
      if (h.dataset.notoc !== undefined) return;
      if (!h.id) {
        var base = slug(h.textContent) || "bagian", id = base, n = 2;
        while (document.getElementById(id)) id = base + "-" + n++;
        h.id = id;
      }
      var li = document.createElement("li");
      if (h.tagName === "H3") li.className = "lvl3";
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent.replace(/\s+/g, " ").trim();
      li.appendChild(a); ol.appendChild(li);
      items.push({ h: h, a: a });
    });
    host.appendChild(ol);

    var wrap = host.closest(".toc__wrap");
    if (wrap && window.matchMedia("(max-width: 1024px)").matches) wrap.open = false;

    if (!("IntersectionObserver" in window)) return;
    var vis = new Set();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); });
      var best = null;
      items.forEach(function (it) {
        if (vis.has(it.h) && (!best || it.h.offsetTop < best.h.offsetTop)) best = it;
      });
      if (!best) {
        var y = window.scrollY + 110;
        items.forEach(function (it) { if (it.h.offsetTop <= y) best = it; });
      }
      items.forEach(function (it) { it.a.classList.toggle("is-active", it === best); });
      if (best) {
        var r = best.a.getBoundingClientRect(), hr = host.getBoundingClientRect();
        if (r.top < hr.top || r.bottom > hr.bottom) host.scrollTop += r.top - hr.top - hr.height / 2.5;
      }
    }, { rootMargin: "-80px 0px -62% 0px", threshold: 0 });
    items.forEach(function (it) { io.observe(it.h); });
  }

  /* ---------------- Bar progres & tombol ke atas ---------------- */
  function initScrollUI() {
    var bar = document.getElementById("readbar"), top = document.getElementById("toTop");
    if (!bar && !top) return;
    var tick = false;
    function upd() {
      tick = false;
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      if (bar) bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0).toFixed(2) + "%";
      if (top) top.classList.toggle("show", h.scrollTop > 620);
    }
    window.addEventListener("scroll", function () {
      if (!tick) { tick = true; requestAnimationFrame(upd); }
    }, { passive: true });
    upd();
    if (top) top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------------- Buka / tutup semua pembahasan ---------------- */
  function initToggleAll() {
    var btn = document.getElementById("toggleAll");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var ds = document.querySelectorAll("details.solve");
      var anyClosed = Array.prototype.some.call(ds, function (d) { return !d.open; });
      Array.prototype.forEach.call(ds, function (d) { d.open = anyClosed; });
      btn.textContent = anyClosed ? "Tutup semua pembahasan" : "Buka semua pembahasan";
    });
  }

  /* ---------------- Filter latihan soal ---------------- */
  function initFilter() {
    var bar = document.getElementById("qfilter");
    if (!bar) return;
    var cards = document.querySelectorAll(".qcard[data-topic]");
    var count = document.getElementById("qcount");
    function apply(t) {
      var n = 0;
      Array.prototype.forEach.call(cards, function (c) {
        var ok = t === "all" || (c.dataset.topic || "").split(" ").indexOf(t) > -1;
        c.hidden = !ok; if (ok) n++;
      });
      if (count) count.textContent = n;
    }
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      Array.prototype.forEach.call(bar.querySelectorAll("button"), function (x) {
        x.setAttribute("aria-pressed", String(x === b));
      });
      apply(b.dataset.filter);
    });
    apply("all");
  }

  function boot() { initTheme(); initTOC(); initScrollUI(); initToggleAll(); initFilter(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
