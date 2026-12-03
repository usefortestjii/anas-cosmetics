/* Catalogue cards shared by the home and products pages. */
(function () {
  "use strict";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function waMessage(p) {
    return 'Hi Anas Cosmetics, I would like to ask about "' + p.name + '" (₹' + p.price + ").";
  }

  function media(p) {
    var placeholder = '<div class="media-placeholder"' + (p.image ? " hidden" : "") + "><span><strong>" + esc(p.name) + "</strong> Photo coming soon</span></div>";
    if (!p.image) return placeholder;
    return '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">' + placeholder;
  }

  function card(p) {
    var href = window.Site ? window.Site.waUrl(waMessage(p)) : "#";
    return '<article class="p-card" id="p-' + esc(p.id) + '"><div class="p-card__media">' + media(p) + '</div><div class="p-card__body"><span class="p-card__cat">' + esc(p.category) + '</span><h3 class="p-card__name">' + esc(p.name) + '</h3><p class="p-card__price">₹' + esc(p.price) + '</p><div class="p-card__actions"><a class="btn btn--wa btn--sm" data-wa-link data-wa-text="' + esc(waMessage(p)) + '" href="' + esc(href) + '" target="_blank" rel="noopener">Ask on WhatsApp</a></div></div></article>';
  }

  fetch("data/products.json", { cache: "no-store" })
    .then(function (response) { if (!response.ok) throw new Error("Catalogue unavailable"); return response.json(); })
    .then(function (products) {
      window.SITE_PRODUCTS = products;
      ["featured-grid", "product-grid"].forEach(function (id) {
        var grid = document.getElementById(id);
        if (grid) grid.innerHTML = products.map(card).join("");
      });
      document.dispatchEvent(new Event("site-products-loaded"));
    })
    .catch(function () {
      ["featured-grid", "product-grid"].forEach(function (id) {
        var grid = document.getElementById(id);
        if (grid) grid.innerHTML = '<p class="empty-state">Product list is temporarily unavailable.</p>';
      });
    });
})();
