# Master Pares — website

A complete, responsive one-page website for **Master Pares**, the classic beef pares stall at **SM Southmall Food Court, Level 2, Las Piñas**.

Built as a static site: plain HTML, CSS, and vanilla JavaScript. No framework, no build step, no npm dependencies.

![Master Pares desktop homepage](previews/desktop-home.jpg)

## What's inside

- Hero section with the brand's real logo, Mukbang Pares photography, ordering CTAs, and a live open/closed status.
- Brand story with the page's own tagline, food photography, and three quick value points.
- Full 24-item menu (grouped as **Ka-Pares!**, **Mami & Sisig**, **At Iba Pa**, and **Inumin**) with working category filters.
- Mukbang Pares spotlight card that sticks beside the menu on large screens.
- Photo gallery with keyboard-accessible lightbox (arrow keys, Escape, backdrop click, focus trap via native `<dialog>`).
- Visit section with the address, hours, phone, email, Foodpanda, Facebook, Get Directions, and an embedded Google Map.
- FAQ accordion, closing order CTA, and footer.
- Mobile-first layout, sticky mobile action bar, accessible mobile navigation, and no-JS fallback for navigation and content.
- SEO basics: descriptive title/meta, Open Graph + Twitter cards, and `Restaurant` / `Menu` JSON-LD matching the visible menu.
- Self-hosted fonts (Fraunces, DM Sans, Bebas Neue), preloaded for performance; licenses live in `assets/fonts/licenses/`.
- Food and stall photography optimised to WebP; logo rebuilt as a transparent PNG from the page's profile image; social preview as JPG.

## Preview locally

Open `index.html` in a browser, or serve the folder so that fonts, the map, and relative links behave exactly as they will in production:

```powershell
cd C:\Users\Mina\mp
python -m http.server 4173 --bind 127.0.0.1
```

Then visit <http://127.0.0.1:4173>.

## File map

```text
.
├── index.html                  # Page content, metadata, JSON-LD
├── styles.css                  # Design system, layout, responsive rules
├── script.js                   # Menu filters, gallery lightbox, mobile nav, live status
├── favicon.ico
├── README.md
├── previews/                   # Reference screenshots used in this README
│   ├── desktop-home.jpg
│   ├── desktop-menu.jpg
│   └── mobile-home.jpg
└── assets/
    ├── fonts/                  # WOFF2 files + OFL licence texts
    └── images/                 # Logo, WebP food/stall photos, favicons, OG cover
```

![Master Pares menu section](previews/desktop-menu.jpg)

## Business details used

Checked against public business sources on **December 16, 2026**:

| Detail | Value shown on the site | Source |
| --- | --- | --- |
| Name | Master Pares | Facebook page |
| Tagline | “Serving classic beef pares that we love, everyday!” | Facebook page intro |
| Location | SM Southmall Food Court, Level 2, Alabang–Zapote Road, Almanza Uno, Las Piñas, Metro Manila | Facebook page + Foodpanda listing |
| Hours | Daily, 10:00 AM – 9:00 PM | Foodpanda listing |
| Phone | 0953 810 1350 (`tel:+639538101350`) | Facebook page intro |
| Email | mastermpares@gmail.com | Facebook page intro |
| Facebook | <https://www.facebook.com/mastermpares> | Facebook page |
| Foodpanda | <https://www.foodpanda.ph/restaurant/whxi/master-pares-whxi> | Foodpanda listing |
| GrabFood | Search **“Master Pares – SM Southmall”** in the app | Facebook posts |
| Menu | 24 items and prices as listed below | Foodpanda listing |

### Menu notes

The menu on the page mirrors the live **Foodpanda** listing, including prices:

- **Ka-Pares!** — Mukbang Pares ₱375; Classic Beef Pares ₱190; Chicha Pares ₱225; BM Pares ₱275; Kawali Pares ₱225; Putok Batok Pares ₱375
- **Mami & Sisig** — Beef Mami ₱190; Sisig Rice Meal ₱225; Sisig Ala Carte ₱350
- **At Iba Pa** — Chicharon Bulaklak Ala Carte ₱150; Bone Marrow ₱190; Beef Pares Ala Carte ₱160; Garlic Rice ₱35; Plain Rice ₱30; Chili Garlic ₱20; Boiled Corn ₱25; Boiled Egg ₱25; Fried Egg ₱25
- **Inumin** — Coke Regular ₱75; Coke Zero ₱75; Royal ₱75; Sprite ₱75; Iced Tea ₱70; Pineapple Juice in Can ₱60

The site tells visitors that these prices follow the current Foodpanda menu and that in-store prices and delivery promos may differ. The menu-board photos on the Facebook page show some different prices; Foodpanda was used as the most current, complete source.

**No permanent public GrabFood store URL was available to verify**, so the site consistently asks customers to search *“Master Pares – SM Southmall”* on GrabFood rather than linking to a guessed URL.

The Facebook page marks the business as “Always open,” which is not a reliable schedule. The site uses the **Foodpanda hours of 10:00 AM–9:00 PM daily** and notes that mall hours may vary. The live status chip in the Visit section uses those same hours in `Asia/Manila` time.

## Making changes

### Menu items or prices

Update both:

1. The visible list in `index.html` under the comment `<!-- Editable menu list: keep names, descriptions, and prices in sync with Foodpanda. -->`
2. The matching `Restaurant` → `hasMenu` JSON-LD in the page head (also near the top of `index.html`).

Filters use `data-filter` / `data-category` values (`pares`, `mami-sisig`, `sides`, `drinks`). To add a new category, add a matching filter button and menu group. The item count under the filters updates automatically from the DOM.

### Hours

Change the hours in all four places:

- The Visit section text
- The footer
- The FAQ answer
- `OPEN_MINUTES` / `CLOSE_MINUTES` in `script.js`

### Images

Replace files in `assets/images/` using the same file names. For large hero or gallery photos, export WebP around 1200–1440 px wide. Update alt text in `index.html` if the photo changes. Gallery lightbox captions come from each gallery button's `data-caption` attribute.

### Logo / social share image

- `assets/images/master-pares-logo.png` is the transparent logo used in the header and footer.
- `assets/images/favicon.png`, `assets/images/apple-touch-icon.png`, and `/favicon.ico` are generated from the same mascot.
- `assets/images/og-cover.jpg` is the 1200×630 social preview.

## Deploying

Upload everything in this folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, cPanel, etc.). No environment variables, server code, or build command are needed. Relative paths mean it also works from a subfolder.

After choosing a domain:

1. Replace the relative Open Graph / Twitter `og:image` and JSON-LD image URLs with absolute URLs, e.g. `https://your-domain.com/assets/images/og-cover.jpg`.
2. Optionally add a canonical `<link>` and an `og:url` in `index.html`.
3. If you get a direct GrabFood store link, replace the GrabFood search instructions with that link.

The Google Map and the external ordering links need an internet connection; everything else is local.

### Hosting on insomnia247.nl (403 on assets)

Apache on insomnia247 runs as a separate `<user>-www` account, so it needs read + directory-traverse permission on every folder in the site. If the root page (and `styles.css` / `script.js`) loads but files under `/assets/` or `/previews/` return **403 Forbidden**, the folders were uploaded without enough permission for the Apache user.

Via SSH on the shell account (substitute your username if it is not `wanderer`):

```bash
cd ~/public_html/wanderer.insomnia247.nl
chmod -R u+rwX,g+rX,o+rX .
```

Or, equivalently:

```bash
find . -type d -exec chmod 755 {} \;
find . -type f -exec chmod 644 {} \;
```

If you use SFTP/FTP or a control-panel file manager instead of SSH, set **folders to 755** and **files to 644** (specifically `assets`, `assets/images`, `assets/fonts`, and `previews`).

Verify from any machine:

```bash
curl -I https://wanderer.insomnia247.nl/assets/images/master-pares-logo.png
```

It should return `200` with `Content-Type: image/png`, not `403`. Then hard-refresh the page. If permissions are already 755/644 but the 403 persists, check for a deny rule in an `.htaccess` file and inspect the Apache logs under `~/http_logs/`.

Background: the host documents its separate web-user permission model on the [Insomnia 24/7 wiki](https://wiki.insomnia247.nl/index.php?title=Shells_websites).

## Quality checks run

- **HTML validation:** `html-validate` reports 0 errors.
- **Accessibility:** axe-core reports **0 violations** on desktop and mobile, including with the mobile navigation open and with a lightbox open.
- **Responsive overflow:** checked at 1440, 1280, 1024, 900, 768, 600, 430, 390, 360, and 320 px; no horizontal overflow.
- **JavaScript:** no console errors; filters, lightbox, mobile nav, active section highlighting, and status chip tested.
- **No-JS:** primary navigation, all menu content, gallery fallback, FAQ details, and anchors remain usable.
- **Reduced motion:** marquee animation, reveal transitions, floating accents, and the rotating badge are disabled.
- **Images:** all lazy images load after scrolling; no broken local assets.

Browser checks were run in Chromium; Safari and Firefox were not manually verified. External services (Google Maps, Foodpanda, Facebook, GrabFood) may be blocked or rate-limited in some networks.

## Credits

- Photography, logo, and business information: **Master Pares** public Facebook page and public Foodpanda listing.
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces), [DM Sans](https://fonts.google.com/specimen/DM+Sans), and [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue), self-hosted under the SIL Open Font License. Licence texts are in `assets/fonts/licenses/`.
"# masterpares" 
"# masterpares" 
