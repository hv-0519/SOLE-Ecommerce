# Integrations used to build SOLE

This records what was **actually invoked** for each integration, including what failed.

---

## 1. UI/UX Pro Max skill (`ui-ux-pro-max`)

**Status: available and used.** Skill located at `~/.claude/skills/ui-ux-pro-max`. Its search tool (`scripts/search.py`, Python 3.14) was run directly.

| Call | Purpose | Outcome |
|---|---|---|
| `--design-system` ×2 (second run with `--variance 7 --motion 5 --density 4`) | Product-wide direction | Neutral stone palette, orange accent, stagger motion preset; both suggested styles rejected (see design-system.md §1) |
| `--domain style` | Style alternatives | *Minimalism & Swiss Style* chosen |
| `--domain typography` | Font pairing | *Syne / Manrope* chosen |
| `--domain color` | Palette alternatives | Rejected (rose clashes with turf) |
| `--domain landing` ×2 | Section structure | First query returned **0 results**; retried with the skill's suggested term, which gave *Feature-Rich Showcase* |
| `--domain ux` ×6 | Images, filters, feedback, reduced motion, form validation, target size | Rules applied (design-system.md §6) |
| `--stack vue` | Vue implementation guidance | `<script setup>`, Pinia setup stores, router composables |

Full decision log: [`design-system.md`](./design-system.md).

---

## 2. 21st.dev MCP server (`21st`)

**Status: connected and used, but limited by the free tier.** The account allows **2 paid code retrievals per day**. Searches are free.

### 2.1 Searches run (`mcp__21st__search`, type `component`)

| Query | Notable results (id) |
|---|---|
| `e-commerce product card hover` | Product Card – deltacomponents (28199), Product Card – beratberkayg (5650), Product Hover Showcase – wrapcoders (46898) |
| `cart drawer slide-over shopping bag` | Drawer – ddoemonn (23558), Drawer – wensity (31360), Drawer – shaban (4485) |
| `product image gallery thumbnails zoom` | Thumbnail image viewer – ibrandify (37501), Image Zoom (47312), Zoomable Image (20027) |
| `editorial fashion hero section` | Editorial Hero (19075), Editorial Collage Hero (19074) – felipemenezes098 |
| `e-commerce filter sidebar price range` | Ecommerce Category Page – mohammadshehadeh (29395), Price Range Slider – shadcnspace (26539), Price Range Input Group – cnippet-dev (28324) |
| `navbar mega menu mobile menu e-commerce` | Shop Navigation Menu – bundui (18131), Mega Menu Navbar (31723) |

### 2.2 Code retrievals (`mcp__21st__get_component`)

| id | Component | Result |
|---|---|---|
| 28199 | Product Card (deltacomponents) | ✅ Source retrieved |
| 37501 | Thumbnail image viewer (ibrandify) | ✅ Source retrieved |
| 29395 | Ecommerce Category Page | ❌ `locked: retrieval_limit_reached` (limit 2/day) |
| 23558 | Drawer (ddoemonn) | ❌ `locked: retrieval_limit_reached` |

For the two locked components only the **search metadata** (name and feature description) was available. Their patterns were rebuilt from that description, not from the source code.

### 2.3 How each pattern was used

All 21st components are React/shadcn. None were installed or copied: each was **translated into a native Vue 3 component** and restyled with SOLE's tokens. The source file names the pattern it came from in a header comment.

| SOLE file | 21st source | What was adapted | Changed for SOLE |
|---|---|---|---|
| `src/components/product/ProductCard.vue` | Product Card **28199** (source) | Compound structure: muted image well, overlaid wishlist badge that stops propagation, title / subtitle / price footer, hover lift, touch "press-to-hold" state (pointerdown pins the hover until the next outside tap), real link on the title instead of a clickable div | Square editorial well, image scale plus cross-fade to a detail crop instead of translate-lift, in-card quick-add size picker, INR pricing, no rounded corners |
| `src/components/product/ProductGallery.vue` | Thumbnail image viewer **37501** (source) | `role="tablist"` thumbnails with Arrow/Home/End keys and roving `tabindex`, `01 / 04` counter, prev/next on the stage, polite live caption | Vertical thumbnail rail on desktop, hover-follow zoom, full-screen lightbox with focus trap, no vignette/credit chrome |
| `src/views/ShopView.vue`, `src/components/shop/FilterPanel.vue`, `src/composables/useProductFilters.js` | Ecommerce Category Page **29395** (description only) | Sticky filter sidebar, category counts that react to the other filters, removable filter chips, sorting, empty state, filter sheet on small screens | State stored in the URL query (deep-linkable), size filter, "Load more" pagination |
| `src/components/shop/PriceRange.vue` | Price Range Slider **26539** + Price Range Input Group **28324** (description only) | Dual-thumb range with live values | Two native `<input type="range">` for keyboard and screen-reader support |
| `src/components/ui/BaseDrawer.vue` (cart drawer, mobile menu, filter sheet) | Drawer **23558** (description only) | Side panel over a scrim with scroll lock and focus trap | Built on `useFocusTrap` (Esc, Tab cycling, focus restore); no drag-to-dismiss |
| `src/components/home/HeroEditorial.vue` | Editorial Hero **19075** / Editorial Collage Hero **19074** (description only) | Tagline + oversized headline + CTAs beside an overlapping image collage | Fluid type, real product photos, price chip on the hero image |

Not used: `get_inspiration`, themes and templates. No 21st packages or `npx shadcn add` installs were made, so there is no React in the project.

---

## 3. Revision 2: IBM Plex Sans, dark mode, responsive audit

### UI/UX Pro Max
Queries and decisions are logged in [`design-system.md` §1.1](./design-system.md). In short:
- **Typography:** IBM Plex Sans (*Financial Trust* pairing).
- **Dark palette:** derived from the skill's `color-dark-mode`, `dark-mode-pairing` and `color-accessible-pairs` rules. The skill's generated dark tokens were reviewed and **not** copied: slate surfaces would shift the brand, and their `primary` was unreadable on dark.
- **Responsive audit:** driven by the *Horizontal Scroll* rule.
- **No database match** for theme toggling, flash prevention or scrollbar styling (5 queries, including retries). Those parts follow general best practice and are labelled that way.

### 21st.dev MCP

| Call | Result |
|---|---|
| `search` "theme toggle sun moon dark mode switch" | Sun Moon Dark Mode Theme Toggle – dhxwhy (36079), Theme Toggle – serayudigital (43774), Theme Toggle – luv-jeri (37503), **Sliding Icon Theme Switch – bundui (25201)**, **Animated Theme Toggle – johuniq (10448)**, Theme Toggle – campsite (554) |
| `search` "thin custom scrollbar minimal" | Tile Scrollbar (27042), Scroll Area – shadcn (803), Scroll Area (4423) |
| `get_component` 10448 (Animated Theme Toggle) | ❌ **Failed twice: `ECONNRESET`** (the 21st.dev server closed the connection). Not retried further. |

How the results were used:

| SOLE file | 21st pattern | Adapted | Not taken |
|---|---|---|---|
| `src/components/layout/ThemeToggle.vue` | Animated Theme Toggle **10448** + Sliding Icon Theme Switch **25201** (descriptions only; no code was retrieved) | One icon showing the current mode; it rotates and scales out while the other rotates in. Persistence and reduced-motion handling as described for 36079. | framer-motion, next-themes, the animated "sky" scene, the light/dark/system 3-way cycle |
| Scrollbars (`src/style.css`) | Scroll Area 803 / 4423 | — | **Rejected.** They replace native scrolling with a JavaScript scroll container. SOLE keeps native scrolling and styles it with CSS, which is better for performance, accessibility and keyboard/touch behaviour. |
