# Anas Cosmetics — website

A small static website for **Anas Cosmetics, Bodla, Agra**. Plain HTML, CSS and JavaScript: no build step, no backend, no external requests.

**Status: preview / not published.** Only confirmed shop details and the two confirmed products are shown.

---

## What is on the site

| Page | File | Content |
|---|---|---|
| Home | `index.html` | Shop intro, the two products, short About, address, hours, WhatsApp |
| Products | `products.html` | Lakmé 9to5 Weightless Mousse Foundation (₹99) and MARS Lipstick (₹250) |
| About | `about.html` | Short About section, shop details |
| Contact | `contact.html` | WhatsApp, phone, address, map link, hours |
| 404 | `404.html` | Page-not-found page |
| Styles | `css/style.css` | All styling |
| Config | `js/config.js` | Shop name, phone, WhatsApp, address, map link, hours |
| Behaviour | `js/main.js` | Config injection, mobile nav, WhatsApp links, scroll reveal |
| Products | `js/products.js` | The two product entries and card rendering |

## Confirmed details used

- **Shop:** Anas Cosmetics
- **Address:** Bodla, Agra, Uttar Pradesh
- **Coordinates / map:** 27.1870113, 77.9632813 — [Google Maps](https://www.google.com/maps/search/?api=1&query=27.1870113,77.9632813)
- **WhatsApp / phone:** +91 75796 29567 — `wa.me/917417065776`
- **Hours:** 9:00 am – 10:00 pm
- **Products:** Lakmé 9to5 Weightless Mousse Foundation ₹99; MARS Lipstick ₹250

No email, social profiles, offers, discounts, reviews, stock claims or delivery/return policies are published, because none were provided. Anything not confirmed is left out, and visitors are pointed to WhatsApp.

## Images

Expected in `website/assets/`:

- `shop.jpg` (home and About hero)
- `lakme-9to5-foundation.jpg`
- `mars-lipstick.jpg`

If any file is missing, the page shows a clear "Photo coming soon" placeholder. Add the real photos with these exact names; no code change is needed.

## Preview locally

From inside this `website/` folder:

```bash
python3 -m http.server 8080
```

Open <http://localhost:8080>. Everything also works when opening `index.html` directly.

## Before publishing

1. Add the three photos to `assets/` (see above).
2. Publish under a real domain, then add a `sitemap.xml` with absolute URLs and a `Sitemap:` line in `robots.txt`. The HTML pages deliberately have no canonical or OG URL until a domain exists.
3. Confirm the map pin opens the correct shop location.
4. Confirm the WhatsApp number opens a chat and the `tel:` link works on a phone.
5. Keep name, address, phone and hours identical to the Google Business Profile.
6. If new products are added, edit `PRODUCTS` in `js/products.js` — only add prices the shop has confirmed.

## Notes / limits

- No backend, database, CMS, payments or analytics.
- No contact form: enquiries go through WhatsApp or a phone call, so nothing is stored.
- The site does not claim delivery, returns, authenticity, shade matching, bridal services or offers.
