# SOLE — Design System

Generated with the **UI/UX Pro Max** skill (`ui-ux-pro-max`), then curated for a premium sneaker boutique. This file records which recommendations were used as-is, which were adapted, and which were rejected, and why.

Tokens live in `src/style.css` (`@theme` block, Tailwind CSS v4).

---

## 1. How it was generated

| # | Command (run from the skill directory) | Result | Decision |
|---|---|---|---|
| 1 | `search.py "premium sneaker footwear e-commerce luxury editorial" --design-system -p "SOLE"` | Pattern *Feature-Rich Showcase*, style *Liquid Glass*, stone palette + gold accent `#A16207`, Cormorant / Montserrat | **Palette neutrals kept.** Style rejected: Liquid Glass is a translucency/blur style, which conflicts with the brief's "avoid random glassmorphism". |
| 2 | `search.py "sneaker boutique fashion editorial minimal e-commerce" --design-system -p "SOLE" --variance 7 --motion 5 --density 4` | Style *Vibrant & Block-based*, green + orange `#EA580C`, Playfair Display / Inter, motion preset *Stagger List* | Style rejected (too playful for "premium"). **Orange accent adopted** (darkened for contrast). **Stagger-on-scroll motion adopted.** |
| 3 | `search.py "editorial minimal fashion" --domain style` | *Minimalism & Swiss Style*: grid-based, white space, single accent, no shadows/gradients, low accessibility risk | **Adopted as the base style.** |
| 4 | `search.py "editorial fashion bold display" --domain typography` | Playfair/Inter, Playfair/Source Serif/JetBrains Mono, **Syne / Manrope ("Fashion Forward")** | **Syne / Manrope adopted.** It is wider and more streetwear-like than the serif options, which suit jewellery and spas better than sneakers. |
| 5 | `search.py "sneaker streetwear fashion" --domain color` | Rose + gold "Wardrobe planner" palette | Rejected (pink/rose clashes with the green turf in every product photo). |
| 6 | `search.py "e-commerce product showcase" --domain landing` | **0 results** | Retried once per the skill's query contract: `"Showcase + Feature-Rich" --domain landing` returned *Feature-Rich Showcase* (Hero → feature grid → benefits → proof → CTA, with CTA repeated after features and at the bottom). Used as the section rhythm of the homepage. |
| 7 | `--domain ux`: `"product image grid e-commerce"`, `"filter drawer mobile"`, `"add to cart feedback"`, `"reduced motion"`, `"form validation inline error"`, `"touch target size"` | See §6 | Applied. |
| 8 | `search.py "composition api pinia router transition" --stack vue` | `<script setup>`, Pinia setup stores, `useRoute`/`useRouter` | Applied throughout. |

---

### 1.1 Revision 2: IBM Plex Sans, dark mode, responsive audit

| Command | Result | Decision |
|---|---|---|
| `search.py "IBM Plex Sans" --domain typography` | *Financial Trust* pairing: IBM Plex Sans for headings and body, 300–700 | IBM Plex Sans is used for **every** role. Hierarchy comes from weight (400/500/600/700) and tracking, not from a second family. There is no 800 weight, so every `font-extrabold` became `font-bold`. |
| `search.py "IBM Plex Sans" --domain google-fonts` | Top hit was *IBM Plex Sans KR* (the Korean variant) | Not used; the Latin family is loaded instead. |
| `search.py "dark mode premium e-commerce neutral" --domain color` | *E-commerce Luxury* light palette (the stone values SOLE already uses) | Confirmed the light tokens. |
| `search.py "luxury e-commerce dark mode" --design-system --tokens css` | Dark tokens on **slate** surfaces (`#0F172A`), but `primary` left at `#1C1917` | **Adapted, not copied.** The rules below were applied instead: slate would shift the brand blue-grey, and a `#1C1917` primary is invisible on a dark background. |
| `references/quick-reference.md` §6 rules `color-dark-mode`, `dark-mode-pairing`, `color-accessible-pairs` | "Lighter tonal variants, not inverted; design both themes together; 4.5:1 / 7:1" | Basis for the dark palette (§3). Every pair was computed and is listed with its ratio. |
| `--domain ux` `"dark mode contrast"` | *Contrast Readability*, *Color Contrast 4.5:1* | Applied and verified automatically (see §9). |
| `--domain ux` `"theme toggle persistence"`, `"flash of unstyled theme"`, `"scrollbar styling"`, retried as `"dark mode"`, `"theme preference"` | **0 results** | **No database match.** The toggle, flash prevention and scrollbars follow general web best practice, not skill data. |
| `--domain ux` `"scroll"` (retry) | *Horizontal Scroll*: "content fits viewport width" (High) | Drove the responsive audit (§7). |

## 2. Visual direction

**Minimal Swiss grid × sneaker editorial.** The images are the colour. Every product photo is a full line-up of colourways on green turf, so the interface stays neutral (stone greys, near-black) and gives the photos room. One accent, *Signal Orange*, marks action and emphasis. It is the complement of the turf green, so it reads clearly against the photography.

- Square corners on images, panels and primary buttons (editorial and architectural). Pills only for chips, icon buttons and badges.
- No drop shadows on cards. Depth comes from image scale on hover and overlapping editorial collage (hero, story section).
- Gradients only as functional scrims behind text on photos, never decoratively.
- Oversized display type with tight leading (0.92) for headlines; generous section spacing (64–96px+).

## 3. Colour tokens (light + dark)

All colours are **semantic tokens** in `src/style.css`: light values in `@theme`, dark values in `.dark`. Components use only these tokens (`bg-surface`, `text-on-primary`…), never raw palette colours, so a single class on `<html>` themes the whole site. Ratios below were computed against WCAG 2.x.

| Token | Light | Dark | Use | Contrast (light · dark) |
|---|---|---|---|---|
| `bg` | `#FAFAF9` | `#0C0A09` | Page | — |
| `surface` | `#FFFFFF` | `#1C1917` | Cards, drawers, inputs, chips on photos | — |
| `ink` | `#0C0A09` | `#FAFAF9` | Body text | 18.9 · 18.9 on bg |
| `primary` / `on-primary` | `#1C1917` / `#FFF` | `#F5F5F4` / `#0C0A09` | Primary buttons, selected states | 16.7 · 18.1 |
| `secondary` | `#44403C` | `#D6D3D1` | Secondary text | 9.8 · 13.3 on bg |
| `muted` | `#F5F5F4` | `#292524` | Image wells, chips | — |
| `muted-ink` | `#57534E` | `#A8A29E` | Captions, meta | 7.3 · 7.8 on bg (6.0 on `muted`) |
| `line` / `line-strong` | `#D6D3D1` / `#A8A29E` | `#3A3532` / `#57534E` | Dividers | decorative |
| `field` | `#8A837D` | `#78716C` | Form-field borders | 3.7 · 3.65 (WCAG 1.4.11 ≥ 3:1). **New**: the old `#D6D3D1` input border was 1.5:1. |
| **`accent`** / `on-accent` | **`#C2410C`** / `#FFF` | **`#F97316`** / `#0C0A09` | CTAs, highlights, focus ring | 5.2 · 7.1 (as text on dark bg: 7.1) |
| `accent-hover` | `#9A3412` | `#FB923C` | Accent hover | 7.3 · 8.7 |
| `accent-soft` | `#FFF1E8` | `#431407` | Order-confirmation icon disc | — |
| `inverse` | `#1C1917` | `#1C1917` | Footer, newsletter, toasts: dark in **both** themes, white text 17.5:1 | 17.5 |
| `danger` / `danger-soft` | `#B91C1C` / `#FEF2F2` | `#F87171` / `#2A1215` | Validation, error summary | AA · 7.1 |
| `success` / `on-success` | `#15803D` / `#FFF` | `#4ADE80` / `#052E16` | "Added" state, free-delivery note | 5.0 · 8.6 |

Dark mode keeps SOLE's stone and orange family, using **lighter tonal variants rather than inverted colours** (`color-dark-mode`). The accent moves from `#C2410C` to `#F97316` with dark text on it, rather than keeping white text, which on `#EA580C`-like oranges is only 3.6:1.

Product photography is **never filtered or recoloured** in either theme (an automated test checks `filter: none` and `mix-blend-mode: normal` on product images). Scrims behind text on photos use `black/…` so they stay dark in both themes.

**Theme mechanics**
- An inline, blocking script in `index.html` sets `html.dark` before the first paint, using the saved choice (`localStorage['sole.theme']`) or, on a first visit, `prefers-color-scheme`. There is **no flash of the wrong theme**: a test with the app bundle blocked still paints the dark background.
- `src/composables/useTheme.js` handles the toggle, persistence, following the system setting live until the visitor makes a choice, syncing across open tabs, and updating the `theme-color` meta tag.
- The toggle (`ThemeToggle.vue`) sits in the header at every width, with a sun/moon icon swap. A 300ms colour cross-fade plays on switch and is skipped under `prefers-reduced-motion`.

Sources: light neutrals from run 1. Accent derived from run 2's `#EA580C`, darkened to `#C2410C` for AA with white text.

## 4. Typography: IBM Plex Sans

One family for every role, loaded from Google Fonts (400/500/600/700, `display=swap`). IBM Plex Mono 500/600 is used only for small counters such as `01 / 04` and order numbers.

| Role | Weight | Size / tracking | Notes |
|---|---|---|---|
| Hero headline | 700 | fluid `clamp(2.5rem, 15.5vw, 5.5rem)` → `min(7.5vw, 7rem)` at lg; leading 0.95 | Sized from the measured width of "colourway." (4.9em) to fill ~85% of its column at every width from 320 to 1920px |
| Page / section headings | 700 | `-0.025em`, leading 1.05, `text-wrap: balance` | Product titles are fluid `clamp(2rem, 9vw, 3rem)` |
| Body / UI | 400–600 | 16px base, line-height 1.6 | `tabular-nums` for all prices and quantities |
| Eyebrows / labels | 600 | **12px** (was 11.5px), uppercase, 0.18em | |
| Badges, demo tags, counts | 600–700 | **12px minimum** (was 10.4–11.2px) | Shared `.count-badge` component class |

Removed: the Syne and Manrope imports, the `--font-display` token and every `font-display` class, and `font-extrabold` (800 doesn't exist in Plex).

## 5. Motion (Motion dial 5/10 → "Standard")

| Element | Motion | Timing |
|---|---|---|
| Hero headline | Staggered rise (`animate-rise`, 80ms steps) | 900ms, ease-out-expo |
| Sections / grids | Scroll reveal via `v-reveal` (IntersectionObserver), staggered per column | 800ms |
| Large images | Curtain lift (`v-reveal:image`, `::after` overlay) | 1.1s ease-in-out-quart |
| Product card | Image scale 1.04 + cross-fade to detail crop; quick-add slides up | 500–900ms |
| Drawers | Slide in 450ms / out 280ms (exit faster than enter) | ease-out-expo / ease-in |
| Wishlist heart, bag count | `pop` scale | 450ms |
| Route change | Fade + 8px rise, out-in | 250ms |

`prefers-reduced-motion: reduce` disables movement globally, shows reveal content immediately and removes the image curtain. State changes (cart counts, toasts) still happen.

The animated announcement **marquee was removed** (component, keyframes, CSS and reduced-motion rule) and not replaced. The demo notice it carried already appears in the footer, product page and checkout. Its hidden screen-reader copy was also the cause of a 25–27px horizontal overflow on the product page (see §7).

GSAP was suggested by the motion preset. It was **not** installed: the same stagger-on-scroll effect is done with CSS and one tiny IntersectionObserver directive, keeping the bundle free of animation libraries.

## 6. UX rules applied (from `--domain ux`)

| Rule (skill) | Implementation |
|---|---|
| Image optimisation (High) | All photos converted to WebP (1400px main, 640px card thumb, 900px detail crops); `loading="lazy"` + `decoding="async"`; width/height set to reserve space |
| Chip collection reflow (High) | Active filter chips wrap; each is a removable button plus "Clear all" |
| Mobile keyboards (Medium) | `inputmode="email" / "tel" / "numeric"` on checkout and newsletter fields |
| Reduced motion (High) | See §5 |
| Focusable error summary (High) | Checkout: on failed submit focus moves to a `role="alert"` summary whose items link to each field. Inline errors are kept. |
| Inline validation (Medium) | Fields validate on blur, not only on submit |
| Target size (High) | Interactive targets ≥ 40–44px (icon buttons `size-10` below sm, `size-11` above; size buttons `min-h-11/12`); audited ≥ 24px everywhere (WCAG 2.2 AA) |
| Pre-delivery checklist | No emoji icons (Lucide SVG only), `cursor: pointer` on clickables, 150–300ms hover transitions, visible `:focus-visible` ring in accent, audited at 320/375/390/430/768/1024/1440/1920 in both themes |

## 7. Layout & responsive system

**Layout tokens** (single source of truth, `src/style.css`):

| Token | Value | Replaces |
|---|---|---|
| `--gutter` | 16px (<360) · 20px · 32px (sm) · 48px (lg) | `px-5 sm:px-8 lg:px-12` copies, and the hard-coded `-mx-5 sm:-mx-8 lg:-mx-12` bleeds that had to match them |
| `--header-bar`, `--header-nav`, `--header-h` | 64/72px + 44px + 2px borders | magic sticky offsets `top-[108px]` / `top-[132px]` in four views |
| `.bleed-x` | `margin-inline: -gutter; padding-inline: gutter` | full-bleed rows (sticky shop toolbar, trending rail) |

- Header: **mobile-first** `[menu][logo] … [search][theme][bag]` in one row, so every control fits at 320px; from `lg` the logo is centred in a 3-column grid. Icon buttons are 40px below `sm` and 44px above.
- Category row scrolls sideways below `lg`, with an edge fade (`.fade-x-end`) signalling there is more.
- Product cards: below `sm` the name (up to 2 lines), category and price **stack**, so names are no longer cut to about six characters; from `sm` it's the name-left / price-right row.
- Grids: product grid 2 → 3 → 4 columns; shop is a 260px sticky sidebar + 3-column grid at `lg`.
- `body { overflow-wrap: break-word }` is a safety net for unexpected long strings, such as a long search term in a heading.
- Density dial 4/10: section padding 64px (mobile) to 96–112px (desktop).

### Responsive audit (revision 2)

Automated with Microsoft Edge on every page (home, shop, filtered shop, product, cart and wishlist pre-filled, checkout, 404) and every drawer (menu, filters, bag), at **320, 375, 390, 430, 768, 1024, 1440 and 1920px**, in **both themes**. It checks page overflow and the element causing it, clipped text, text under 12px, tap targets under 24px, sticky elements under the header, drawers overflowing, and WCAG text contrast against the real composited background.

| Issue found (before) | Root cause | Fix |
|---|---|---|
| Page overflow 25–27px on the product page (320px **and** 1024px) | The marquee's screen-reader `<ul>` rendered one long unwrapped line that still counted toward the scroll width | Marquee removed |
| Page overflow 6–34px on the shop page at 320px | Toolbar was a non-wrapping flex row; the sort `<select>` sized to its longest option | Two-column grid on mobile; `min-w-0` select |
| Product title clipped at 320px | Fixed `text-4xl` display type | Fluid `clamp()` size |
| Hero "colourway." touching the edge | Size not derived from the font's real width | Measured em-width → fluid size |
| Product names cut to ~6 characters on 2-up mobile cards | Name and price shared one row | Stacked layout below `sm` |
| Text at 10.4–11.5px (badges, eyebrows, tags) | Hard-coded rem sizes | 12px minimum |
| Desktop nav links 20px tall | Text-only links | `min-h-11` |
| Fragile sticky offsets | Magic numbers per view | `--header-h` token |
| Input borders 1.5:1 | Divider colour reused for inputs | `field` token (≥3.6:1) |

**Result after the fixes: 0 findings** across 2 themes × 8 widths × 8 pages plus all drawers, on the production build.

## 8. Scrollbars

6px, rounded, transparent track, theme-aware thumb (`--scrollbar`: stone at 22% / 40% on hover in light, 20% / 40% in dark), applied to the page and every scroll container (drawers, filter sidebar, search). Measured at **6px** in Edge in both themes. Firefox gets `scrollbar-width: thin` (its narrowest option) with the same colours. Those properties are scoped to Firefox because Chromium 121+ ignores `::-webkit-scrollbar` once the standard properties are set. Horizontal product rails keep their scrollbar hidden; arrows and swipe are their affordance. Native scrolling is untouched (no JavaScript scroll library).

## 9. Anti-patterns deliberately avoided

Glassmorphism, decorative gradients, heavy shadows, emoji icons, fake urgency (countdowns, invented "was" prices), unlabelled demo data, invented brand names.
