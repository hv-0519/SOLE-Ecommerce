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

## 2. Visual direction

**Minimal Swiss grid × sneaker editorial.** The images are the colour. Every product photo is a full line-up of colourways on green turf, so the interface stays neutral (stone greys, near-black) and gives the photos room. One accent, *Signal Orange*, marks action and emphasis. It is the complement of the turf green, so it reads clearly against the photography.

- Square corners on images, panels and primary buttons (editorial and architectural). Pills only for chips, icon buttons and badges.
- No drop shadows on cards. Depth comes from image scale on hover and overlapping editorial collage (hero, story section).
- Gradients only as functional scrims behind text on photos, never decoratively.
- Oversized display type with tight leading (0.92) for headlines; generous section spacing (64–96px+).

## 3. Colour tokens

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `bg` | `#FAFAF9` | Page background (stone-50) | — |
| `surface` | `#FFFFFF` | Cards, summaries, inputs | — |
| `ink` | `#0C0A09` | Body text | 18.9:1 on bg |
| `primary` | `#1C1917` | Primary buttons, header bars, footer | 16.7:1 on bg |
| `secondary` | `#44403C` | Secondary text | 9.8:1 on bg |
| `muted` | `#F5F5F4` | Image wells, chips | — |
| `muted-ink` | `#57534E` | Captions, meta | 7.3:1 on bg |
| `line` / `line-strong` | `#D6D3D1` / `#A8A29E` | Borders, dividers | decorative |
| **`accent`** | **`#C2410C`** | CTAs, highlights, badges, focus ring | 5.2:1 on white (AA); white text on it 5.2:1 |
| `accent-hover` | `#9A3412` | Accent hover | 7.3:1 |
| `danger` / `success` | `#B91C1C` / `#15803D` | Validation, "Added" state | AA |

Sources: neutrals from run 1 (`#1C1917`, `#44403C`, `#FAFAF9`, `#0C0A09`, `#D6D3D1`). Accent derived from run 2's `#EA580C`, darkened to `#C2410C` so white button text passes WCAG AA. (`#EA580C` with white is only 3.6:1.)

## 4. Typography

| Role | Font | Weights | Notes |
|---|---|---|---|
| Display / headings | **Syne** | 600–800 | `letter-spacing: -0.02em`, `line-height: 1.05` (0.92 for hero), `text-wrap: balance` |
| Body / UI | **Manrope** | 400–700 | Base 16px, line-height 1.6, `tabular-nums` for prices |
| Eyebrows / labels | Manrope 600 | — | 0.72rem, uppercase, 0.22em tracking |

Hero and promo headline sizes are fluid (`clamp()` / `min()`), measured in-browser so the widest word ("colourway.", "silhouette.") fits its column at 375, 768, 1024, 1280 and 1440px.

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

`prefers-reduced-motion: reduce` disables movement globally, shows reveal content immediately, removes the image curtain and stops the announcement marquee. State changes (cart counts, toasts) still happen.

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
| Target size (High) | Interactive targets ≥ 44×44px (icon buttons `size-11`, size buttons `min-h-11/12`) |
| Pre-delivery checklist | No emoji icons (Lucide SVG only), `cursor: pointer` on clickables, 150–300ms hover transitions, visible `:focus-visible` ring in accent, tested at 375/768/1024/1440 |

## 7. Layout

- Container: `max-w-[1440px]`, gutters 20 / 32 / 48px.
- Grids: product grid 2 → 3 → 4 columns; shop is a 260px sticky sidebar + 3-column grid at `lg`.
- Sticky header (logo centred, category row beneath); the announcement bar scrolls away.
- Density dial 4/10: section padding 64px (mobile) to 96–112px (desktop).

## 8. Anti-patterns deliberately avoided

Glassmorphism, decorative gradients, heavy shadows, emoji icons, fake urgency (countdowns, invented "was" prices), unlabelled demo data, invented brand names.
