# SOLE — Premium Sneaker Boutique (frontend demo)

A Vue 3 storefront for 99 shoe styles, built from the local product photos in `D:\Shoes`. It includes catalog, filters, product pages, cart, wishlist and a **simulated** checkout. There is no backend and no real payments.

## Live demo

Hosted on GitHub Pages and redeployed automatically on every push to `main` (see `.github/workflows/deploy.yml`).

## Run it locally (Windows PowerShell)

```powershell
git clone <this repository's URL>
cd SOLE-Ecommerce
npm install        # first time only
npm run dev
```

Open **http://localhost:5173**

The product images and catalog are committed in `public/products/` and `src/data/catalog.js`, so the site runs anywhere. The original photo folder is only needed to re-run the importer.

Other scripts:

| Command | What it does |
|---|---|
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build (http://localhost:4173) |
| `npm run import:images` | Re-import photos from `D:\Shoes` into `public/products/` (needs Python 3 + Pillow: `pip install pillow`) |

Requirements: Node.js 20.19+ (built with Node 24.11), npm.

## Stack

Vue 3.5 (`<script setup>`) · Vite 8 · Tailwind CSS 4 · Vue Router 5 · Pinia 4 · Lucide icons · IBM Plex Sans. No other runtime dependencies. Animations use CSS and one IntersectionObserver directive.

## Features

- **Home:** sticky header with category nav, search overlay and light/dark toggle, editorial hero, featured collections, new arrivals, shop-by-category, full-width promo, best sellers, trending rail, brand story, newsletter (demo confirmation), footer.
- **Shop** (`/shop`): search, category, UK size and price-range filters, 6 sort orders, removable chips, reactive category counts, empty state, "load more", mobile filter sheet. All filter state is in the URL, so filtered views can be shared and back/forward works.
- **Product** (`/product/:id`): gallery with keyboard thumbnails, hover zoom and lightbox; size and quantity selection with validation; add-to-bag feedback; wishlist; info accordion; demo delivery info; related products.
- **Cart:** drawer and `/cart` page, size-specific lines, quantity +/−, remove, live subtotal, free-delivery progress, persisted in `localStorage`.
- **Wishlist** (`/wishlist`): heart toggles everywhere, move-to-bag with size choice, persisted.
- **Checkout** (`/checkout`): contact, Indian address (state list, PIN, mobile validation), delivery method, blur validation plus a focused error summary, simulated processing, confirmation page `/order/:id`. **No card or UPI details are collected.**
- **Light / dark mode:** toggle in the header (sun/moon). It follows the system theme on a first visit, saves your choice in `localStorage` (`sole.theme`), applies the theme before first paint (no flash), and syncs across tabs. All colours are semantic tokens in `src/style.css`; product photos are never recoloured.
- **Responsive:** mobile-first, audited at 320, 375, 390, 430, 768, 1024, 1440 and 1920px in both themes, with no horizontal overflow. Thin 6px theme-aware scrollbars.
- Accessibility: skip link, visible focus rings, focus-trapped dialogs with Esc, ARIA labels on icon buttons, live regions for cart/toasts, 44px targets, `prefers-reduced-motion` support.

## Product data: what is real and what is demo

Source: `D:\Shoes\Shoes Imgs\` (100 JPGs) plus 2 PDFs. The directory is **only read**; nothing in it is modified.

| Real (from the photos) | Demo (clearly labelled in the UI) |
|---|---|
| Product photo (one style per photo, all colourways in frame) | Product names and descriptions |
| Price, read from the "Rs." label printed on each photo | Size availability per style (UK 6–10 range follows the supplier PDFs) |
| Number of colourways in the photo | "Best sellers" / "Trending" rankings |
| Silhouette category (classified by eye) | Delivery fees, policies, materials copy |

- **99 products imported.** Skipped: `IMG-20261201-WA0013.jpg` (a brand logo, not a product) and both PDFs. `scripts/import-report.json` lists every file and why it was imported or skipped.
- The PDFs are a separate supplier's wholesale brochures (school shoes, sandals, sports shoes with their own article codes). Their products don't match the photos, so they are not part of the catalog.
- **No brands are assigned.** The source has no verified brand data, so there is no brand filter.
- The price label is painted out of the web copies (95 photos patched with nearby turf, 4 cropped where the label overlapped a shoe) because the price is shown in the UI instead. Originals are untouched.
- Each product has 5 WebP files in `public/products/sole-NNN/`: `main` (1400px), `thumb` (640px), `d1`–`d3` (detail crops for the gallery).

## Project structure

```
src/
  data/catalog.js            centralised catalog (real vs demo fields documented inline)
  stores/                    cart.js, wishlist.js, ui.js (Pinia, localStorage persistence)
  composables/               useProductFilters (URL-synced), useFocusTrap, useReveal (v-reveal)
  components/layout|home|shop|product|cart|ui
  views/                     Home, Shop, Product, Cart, Wishlist, Checkout, Order, NotFound
scripts/import_images.py     image importer (read-only on the source folder)
docs/design-system.md        UI/UX Pro Max output and design decisions
docs/integrations.md         what UI/UX Pro Max and the 21st.dev MCP were actually used for
```

## Note on the photos

Many source photos show third-party sportswear logos on the shoes. That's fine for a local demo, but check trademark and authenticity questions before publishing the store or selling these products.
