/* =========================================================
   Shared site behaviour: config injection, nav, WhatsApp links,
   scroll reveal, toast. Loaded on every page after config.js.
   ========================================================= */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var WA_PLACEHOLDER = "910000000000";

  function isTodo(value) {
    return !value ||
      /TODO/i.test(String(value)) ||
      /example\.(com|org|net)/i.test(String(value)) ||
      /^9?1?0{9,12}$/.test(String(value).replace(/\D/g, ""));
  }

  function waNumber() {
    return String(cfg.whatsapp || "").replace(/\D/g, "");
  }

  function waConfigured() {
    var n = waNumber();
    return n.length >= 10 && n !== WA_PLACEHOLDER && !/^0+$/.test(n);
  }

  function waUrl(text) {
    if (!waConfigured()) return "#";
    var msg = text || "Hi " + (cfg.shopName || "") + ", I found your website and would like to know more about your products.";
    return "https://wa.me/" + waNumber() + "?text=" + encodeURIComponent(msg);
  }

  window.Site = {
    config: cfg,
    waUrl: waUrl,
    waConfigured: waConfigured,
    isTodo: isTodo
  };

  /* ---------- Toast ---------- */
  var toastEl = null;
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 4200);
  }
  window.Site.toast = toast;

  /* ---------- Fill config values ---------- */
  function fillConfig() {
    var $ = function (sel, root) { return (root || document).querySelectorAll(sel); };

    $("[data-site='shopName']").forEach(function (el) { el.textContent = cfg.shopName || el.textContent; });
    $("[data-site='tagline']").forEach(function (el) { el.textContent = cfg.tagline || el.textContent; });
    $("[data-site='phone']").forEach(function (el) { el.textContent = cfg.phone || el.textContent; });
    $("[data-site='address']").forEach(function (el) { el.textContent = cfg.address || el.textContent; });
    $("[data-site='email']").forEach(function (el) { el.textContent = cfg.email || ""; });
    $("[data-site='city']").forEach(function (el) { el.textContent = cfg.city || el.textContent; });

    var tel = String(cfg.phoneHref || cfg.phone || "").replace(/[^\d+]/g, "");
    $("[data-tel-link]").forEach(function (el) {
      el.setAttribute("href", "tel:" + tel);
      el.setAttribute("aria-label", "Call " + (cfg.shopName || "the shop") + " at " + (cfg.phone || ""));
    });

    if (cfg.email && !isTodo(cfg.email)) {
      $("[data-email-link]").forEach(function (el) {
        el.setAttribute("href", "mailto:" + cfg.email);
        el.hidden = false;
      });
      $("[data-email-row]").forEach(function (el) { el.hidden = false; });
    } else {
      $("[data-email-link]").forEach(function (el) { el.hidden = true; });
      $("[data-email-row]").forEach(function (el) { el.hidden = true; });
    }

    $("[data-wa-link]").forEach(function (el) {
      var text = el.getAttribute("data-wa-text") || "";
      el.setAttribute("href", waUrl(text));
      el.setAttribute("rel", "noopener");
      el.setAttribute("target", "_blank");
    });

    $("[data-hours]").forEach(function (box) {
      if (!Array.isArray(cfg.hours)) return;
      var rows = cfg.hours.map(function (row) {
        return "<tr><th scope=\"row\">" + row[0] + "</th><td>" + row[1] + "</td></tr>";
      }).join("");
      box.innerHTML = '<table class="hours-table"><caption class="visually-hidden">Opening hours</caption><tbody>' + rows + "</tbody></table>";
    });

    $("[data-maps-link]").forEach(function (el) {
      if (cfg.mapsUrl) el.setAttribute("href", cfg.mapsUrl);
    });

    $("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

    // Social links: hide when no URL is configured
    var anySocial = Boolean(cfg.instagram || cfg.facebook);
    [["instagram", "data-instagram"], ["facebook", "data-facebook"]].forEach(function (pair) {
      var url = cfg[pair[0]];
      document.querySelectorAll("[" + pair[1] + "]").forEach(function (el) {
        if (url) { el.setAttribute("href", url); el.hidden = false; } else { el.hidden = true; }
      });
    });
    $("[data-social-row]").forEach(function (el) { el.hidden = !anySocial; });

  }

  /* ---------- WhatsApp click handling ---------- */
  function bindWaClicks() {
    document.addEventListener("click", function (event) {
      var link = event.target.closest("a[data-wa-link]");
      if (!link) return;
      if (!waConfigured()) {
        event.preventDefault();
        toast("WhatsApp number is not configured yet. Add it in js/config.js.");
        return;
      }
      if (!link.getAttribute("href") || link.getAttribute("href") === "#") {
        event.preventDefault();
        window.open(waUrl(link.getAttribute("data-wa-text") || ""), "_blank", "noopener");
      }
    });
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (open) {
        var header = document.querySelector(".site-header");
        var bottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
        nav.style.top = bottom + "px";
        nav.style.maxHeight = "calc(100dvh - " + bottom + "px)";
        var first = nav.querySelector("a");
        if (first) first.focus({ preventScroll: true });
      }
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) close();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) close();
    });
  }

  /* ---------- Sticky header shadow ---------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    fillConfig();
    bindWaClicks();
    initNav();
    initHeader();
    initReveal();
  });
})();
