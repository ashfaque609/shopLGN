# SHOP. LETS GAME NOW — Storefront Redesign

Redesigned gaming hardware & esports storefront for **Shop LetsGameNow** built with a streamlined single-row navigation, consistent `#00B4D8` cyan / `#EF233C` crimson brand DNA, and zero build dependencies for instant static hosting (GitHub Pages / Netlify).

## Pages
- **Home** (`index.html`) — Uncluttered 72px header, full-bleed RTX 5090 hero, 6+5 authentic hardware categories, filterable catalog preview, interactive Rig Tier preview, bundles, esports story, verified reviews, and populated FAQs.
- **Catalog** (`catalog.html`) — Full 24-item storefront catalog with sticky faceted filters (Availability, 11 real categories, price presets, multi-brand checkboxes), search, Grid/List view, and URL query deep links (`?category=`, `?brand=`).
- **Bundles & Deals** (`bundles.html`) — Streamlined bundle configurator featuring the PS5 + GTA VI + Free CellBell Chair combo and hardware packs with compact variant pills, exact included items, and live spec sheets.
- **Rig Finder** (`rig-finder.html`) — Flagship MSI RTX 5090 spotlight at the top paired with an interactive Rig Tier customizer, component checkboxes, and live performance meters.

## Local Preview
```bash
python3 -m http.server 8765
```
Then open `http://localhost:8765/`.
