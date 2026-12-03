/* ==========================================================================
   Superior Renovations LLC — site interactions
   Vanilla JS, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- 1. Inline SVG icon set (Lucide-style, 24px grid) ------ */
  var ICONS = {
    phone: '<path d="M15.5 21A13.5 13.5 0 0 1 3 8.5V6a2.5 2.5 0 0 1 2.5-2.5h1.6a1 1 0 0 1 1 .8l.7 3a1 1 0 0 1-.3 1L7.1 9.7a11.4 11.4 0 0 0 6.2 6.2l1.4-1.4a1 1 0 0 1 1-.3l3 .7a1 1 0 0 1 .8 1v1.6A2.5 2.5 0 0 1 17 21z"/>',
    mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6.5 9 6.2 9-6.2"/>',
    badge: '<path d="M12 2.8l2.3 1.6 2.8-.2.9 2.6 2.3 1.6-.9 2.6.9 2.6-2.3 1.6-.9 2.6-2.8-.2L12 21.2l-2.3-1.6-2.8.2-.9-2.6L3.7 15l.9-2.6-.9-2.6L6 8.2l.9-2.6 2.8.2z"/><path d="m8.9 12.1 2.1 2.1 4.1-4.3"/>',
    layers: '<path d="m12 3 8.5 4.6L12 12.2 3.5 7.6z"/><path d="m3.5 12.2 8.5 4.6 8.5-4.6"/><path d="m3.5 16.6 8.5 4.6 8.5-4.6"/>',
    shield: '<path d="M12 3l7.5 3v5.6c0 4.4-3 8.2-7.5 9.4-4.5-1.2-7.5-5-7.5-9.4V6z"/><path d="m9.2 12.2 2 2 3.7-3.9"/>',
    steam: '<path d="M8 3v3.2M12 2.5v4M16 3v3.2"/><path d="M4.5 10.5h15v7.2a2.8 2.8 0 0 1-2.8 2.8H7.3a2.8 2.8 0 0 1-2.8-2.8z"/><path d="M8.9 15.2c.7-.7 1.5-.7 2.2 0s1.5.7 2.2 0 1.5-.7 2.2 0"/>',
    flame: '<path d="M12 21.2c3.4 0 6-2.4 6-5.6 0-4.1-4.2-6-4.2-9.6 0-1.1.3-2 .8-2.9-2.9.8-5 3.3-5 6.2 0 1.4.5 2.3 1.1 3.1-1.6.3-2.7 1.6-2.7 3.2 0 3.2 2.6 5.6 4 5.6z"/><path d="M12 17.8c1.1 0 2-.9 2-2 0-1.2-1-1.9-2-3.4-.9 1.5-2 2.2-2 3.4 0 1.1.9 2 2 2z"/>',
    bath: '<path d="M3 12h18v2.6a4.4 4.4 0 0 1-4.4 4.4H7.4A4.4 4.4 0 0 1 3 14.6z"/><path d="M6.4 12V6.2A2.2 2.2 0 0 1 8.6 4c1.2 0 2 .8 2.2 1.9"/><path d="M6.5 19 5.4 21M17.5 19l1.1 2"/>',
    kitchen: '<rect x="3" y="3.5" width="18" height="17" rx="2"/><path d="M3 10h18"/><path d="M8 6.2h.01M12 6.2h.01"/><path d="M12.6 13.2h4.2v4.2h-4.2z"/>',
    floor: '<path d="M3 4h18v16H3z"/><path d="M3 9.4h18M3 14.6h18M9 4v5.4M15.4 4v5.4M12.2 9.4V14.6M7.4 14.6v5.4M16.6 14.6v5.4"/>',
    check: '<path d="m4.5 12.5 4.6 4.6L19.5 6.7"/>',
    "arrow-right": '<path d="M4.5 12h15"/><path d="m13.6 6.1 5.9 5.9-5.9 5.9"/>',
    "arrow-up": '<path d="M12 19.5v-15"/><path d="m5.6 10.9 6.4-6.4 6.4 6.4"/>',
    pin: '<path d="M12 21.5s7-6 7-11.3A7 7 0 0 0 5 10.2c0 5.3 7 11.3 7 11.3z"/><circle cx="12" cy="10" r="2.6"/>',
    clock: '<circle cx="12" cy="12" r="8.8"/><path d="M12 7.4V12l3.2 2"/>'
  };

  function injectIcons() {
    var nodes = document.querySelectorAll("[data-icon]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var path = ICONS[el.getAttribute("data-icon")];
      if (!path) continue;
      el.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + path + "</svg>";
      el.setAttribute("aria-hidden", "true");
    }
  }

  /* ---------------- 2. Mobile navigation -------------------------------- */
  var nav = document.getElementById("primaryNav");
  var toggle = document.getElementById("navToggle");
  var backdrop = document.getElementById("navBackdrop");
  var mqDesktop = window.matchMedia("(min-width: 1024px)");
  var lastFocused = null;

  function openNav() {
    if (!nav || !toggle) return;
    lastFocused = document.activeElement;
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("nav-open");
    if (backdrop) {
      backdrop.hidden = false;
      /* next frame so the transition runs */
      window.requestAnimationFrame(function () {
        backdrop.classList.add("is-open");
      });
    }
    var first = nav.querySelector("a, button");
    if (first) first.focus({ preventScroll: true });
  }

  function closeNav(restoreFocus) {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
    if (backdrop) {
      backdrop.classList.remove("is-open");
      window.setTimeout(function () {
        if (!nav.classList.contains("is-open")) backdrop.hidden = true;
      }, 320);
    }
    if (restoreFocus && lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus({ preventScroll: true });
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeNav(true);
      else openNav();
    });
  }
  if (backdrop) backdrop.addEventListener("click", function () { closeNav(true); });

  /* close after choosing a link */
  if (nav) {
    nav.addEventListener("click", function (e) {
      var link = e.target.closest ? e.target.closest("a") : null;
      if (link && !mqDesktop.matches) closeNav(false);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (nav && nav.classList.contains("is-open")) closeNav(true);
  });

  /* keep the nav state sane when crossing the desktop breakpoint */
  function onBreakpoint(e) {
    if (e.matches) closeNav(false);
  }
  if (mqDesktop.addEventListener) mqDesktop.addEventListener("change", onBreakpoint);
  else if (mqDesktop.addListener) mqDesktop.addListener(onBreakpoint);

  /* ---------------- 3. Header scroll state + back to top ----------------- */
  var header = document.getElementById("siteHeader");
  var toTop = document.getElementById("toTop");
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (toTop) {
      if (y > 620) {
        toTop.hidden = false;
        toTop.classList.add("is-visible");
      } else {
        toTop.classList.remove("is-visible");
        toTop.hidden = true;
      }
    }
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  /* ---------------- 4. FAQ accordion ------------------------------------ */
  var accBtns = document.querySelectorAll(".acc__btn");
  Array.prototype.forEach.call(accBtns, function (btn) {
    btn.addEventListener("click", function () {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      var isOpen = btn.getAttribute("aria-expanded") === "true";

      /* one panel open at a time */
      Array.prototype.forEach.call(accBtns, function (other) {
        if (other === btn) return;
        var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
        other.setAttribute("aria-expanded", "false");
        if (otherPanel) collapse(otherPanel);
      });

      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      if (!panel) return;
      if (isOpen) collapse(panel);
      else expand(panel);
    });
  });

  function expand(panel) {
    panel.hidden = false;
    panel.style.height = "auto";
    var h = panel.scrollHeight;
    panel.style.height = "0px";
    /* force reflow, then animate to natural height */
    void panel.offsetHeight;
    panel.style.transition = "height 0.34s cubic-bezier(0.22,0.61,0.36,1)";
    panel.style.height = h + "px";
    window.setTimeout(function () {
      panel.style.height = "auto";
    }, 360);
  }

  function collapse(panel) {
    panel.style.height = panel.scrollHeight + "px";
    void panel.offsetHeight;
    panel.style.transition = "height 0.3s cubic-bezier(0.22,0.61,0.36,1)";
    panel.style.height = "0px";
    window.setTimeout(function () {
      panel.hidden = true;
      panel.style.height = "";
    }, 310);
  }

  /* ---------------- 5. Scroll reveal ------------------------------------ */
  var revealTargets = document.querySelectorAll(
    ".section-head, .svc, .work__item, .step, .why__list li, .acc, .intro__body, .intro__aside, .process__band, .area__list li, .quote__inner, .stat-row"
  );
  revealTargets = Array.prototype.slice.call(revealTargets);

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
    });

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var siblings = el.parentElement ? Array.prototype.slice.call(el.parentElement.children) : [];
          var idx = Math.min(siblings.indexOf(el), 6);
          el.style.transitionDelay = Math.max(idx, 0) * 60 + "ms";
          el.classList.add("is-in");
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealTargets.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------------- 6. Small utilities ---------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* active section highlight in the desktop nav */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__list a"));
  var sections = navLinks
    .map(function (a) {
      var id = a.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (a) {
            var on = a.getAttribute("href") === "#" + entry.target.id;
            a.classList.toggle("is-active", on);
            if (on) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (s) {
      spy.observe(s);
    });
  }

  injectIcons();
})();
