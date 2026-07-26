/* =========================================================
   Aryna Skakun — CV site interactions
   ========================================================= */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Reveal on scroll (with stagger) ---------------------------------- */
  function initReveals() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) {
          return c.classList.contains("reveal");
        });
        var idx = sibs.indexOf(el);
        el.style.transitionDelay = Math.min(idx, 6) * 80 + "ms";
        el.classList.add("is-visible");
        io.unobserve(el);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---- Animated language proficiency bars ------------------------------- */
  function initLangBars() {
    var fills = document.querySelectorAll(".lang__fill");
    if (!fills.length) return;
    function apply(f) { f.style.width = (f.getAttribute("data-level") || 0) + "%"; }

    if (prefersReduced || !("IntersectionObserver" in window)) {
      fills.forEach(apply);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { apply(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.45 });
    fills.forEach(function (f) { io.observe(f); });
  }

  /* ---- Navigation: scroll state, mobile menu, active link --------------- */
  function initNav() {
    var nav = document.getElementById("nav");
    var toggle = document.getElementById("navToggle");
    var links = document.querySelector(".nav__links");

    if (nav) {
      var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 12); };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      links.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Active-section highlight
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__links a"));
    if ("IntersectionObserver" in window && navLinks.length) {
      var map = new Map();
      navLinks.forEach(function (a) {
        var href = a.getAttribute("href");
        if (href && href.charAt(0) === "#") {
          var sec = document.querySelector(href);
          if (sec) map.set(sec, a);
        }
      });
      if (map.size) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            navLinks.forEach(function (a) { a.classList.remove("is-active"); });
            var a = map.get(e.target);
            if (a) a.classList.add("is-active");
          });
        }, { rootMargin: "-45% 0px -50% 0px" });
        map.forEach(function (a, sec) { io.observe(sec); });
      }
    }
  }

  /* ---- Misc: current year ----------------------------------------------- */
  function initMisc() {
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---- Boot ------------------------------------------------------------- */
  function boot() {
    initReveals();
    initLangBars();
    initNav();
    initMisc();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
