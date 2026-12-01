/**
 * SOLE catalog — built from the photos in D:\Shoes\Shoes Imgs.
 *
 * VERIFIED (read from each source photo during import):
 *   - image        : one photo per style, copied to /public/products/<id>/
 *   - price        : the "Rs." price printed on the photo, in INR
 *   - colorways    : number of colourways laid out in the photo
 *   - category     : silhouette, classified by eye from the photo
 *
 * DEMO (no source data exists — clearly labelled in the UI):
 *   - name, description, materials copy
 *   - size availability (UK 6–10 follows the size runs used in the supplier
 *     PDFs in D:\Shoes, but per-style stock is simulated)
 *   - "best seller" / "trending" rankings
 *
 * No brand is assigned: the photos carry no verified brand information.
 */

export const CATEGORIES = [
  { slug: 'running', label: 'Running', blurb: 'Light, cushioned and built for distance.' },
  { slug: 'court', label: 'Court', blurb: 'Clean low-tops for every day.' },
  { slug: 'chunky', label: 'Chunky', blurb: 'Sculpted soles with presence.' },
  { slug: 'retro', label: 'Retro Runner', blurb: 'Archive running shapes, re-cut.' },
  { slug: 'high-top', label: 'High-Top', blurb: 'Ankle height, all attitude.' },
  { slug: 'casual', label: 'Casual', blurb: 'Soft suedes for off-duty days.' },
  { slug: 'boots', label: 'Boots', blurb: 'Chelsea and lace-up boots.' },
]

// [photo number, price (INR, from photo), category, colourways in photo]
const SOURCE = [
  [14, 350, 'high-top', 5], [15, 300, 'court', 6], [16, 320, 'court', 6], [17, 260, 'casual', 7],
  [18, 300, 'chunky', 5], [19, 320, 'court', 6], [20, 300, 'chunky', 5], [21, 330, 'running', 5],
  [22, 320, 'court', 6], [23, 330, 'running', 5], [24, 280, 'court', 5], [25, 330, 'running', 5],
  [26, 260, 'casual', 7], [27, 300, 'court', 6], [28, 330, 'running', 5], [29, 330, 'running', 6],
  [30, 320, 'retro', 5], [31, 280, 'court', 5], [32, 320, 'chunky', 5], [33, 320, 'running', 6],
  [34, 280, 'court', 5], [35, 300, 'court', 6], [36, 330, 'running', 5], [37, 300, 'court', 6],
  [38, 330, 'high-top', 5], [39, 320, 'retro', 5], [40, 320, 'running', 5], [41, 330, 'running', 5],
  [42, 260, 'boots', 3], [43, 330, 'running', 5], [44, 320, 'running', 5], [45, 330, 'high-top', 5],
  [46, 320, 'court', 6], [47, 400, 'court', 5], [48, 330, 'boots', 3], [49, 320, 'running', 5],
  [50, 320, 'chunky', 5], [51, 250, 'boots', 3], [52, 320, 'running', 5], [53, 320, 'running', 5],
  [54, 320, 'running', 5], [55, 300, 'boots', 3], [56, 300, 'court', 5], [57, 300, 'casual', 5],
  [58, 300, 'chunky', 5], [59, 300, 'running', 5], [60, 300, 'court', 5], [61, 300, 'chunky', 5],
  [62, 300, 'chunky', 5], [63, 300, 'chunky', 5], [64, 300, 'retro', 5], [65, 300, 'chunky', 5],
  [66, 300, 'chunky', 5], [67, 300, 'chunky', 5], [68, 350, 'running', 5], [69, 320, 'running', 5],
  [70, 320, 'running', 5], [71, 300, 'court', 5], [72, 300, 'high-top', 5], [73, 300, 'court', 5],
  [74, 300, 'court', 5], [75, 350, 'running', 5], [76, 350, 'running', 5], [77, 330, 'court', 6],
  [78, 320, 'running', 5], [79, 320, 'running', 5], [80, 320, 'retro', 5], [81, 320, 'court', 5],
  [82, 320, 'running', 5], [83, 320, 'running', 5], [84, 300, 'court', 5], [85, 300, 'running', 5],
  [86, 300, 'running', 5], [87, 320, 'retro', 10], [88, 300, 'court', 5], [89, 300, 'court', 5],
  [90, 320, 'running', 5], [91, 350, 'running', 5], [92, 240, 'court', 6], [93, 300, 'high-top', 8],
  [94, 320, 'running', 5], [95, 280, 'court', 5], [96, 300, 'court', 5], [97, 350, 'running', 5],
  [98, 320, 'running', 5], [99, 330, 'chunky', 5], [100, 330, 'boots', 5], [101, 300, 'casual', 5],
  [102, 280, 'retro', 5], [103, 280, 'court', 5], [104, 300, 'high-top', 5], [105, 240, 'casual', 6],
  [106, 240, 'retro', 6], [107, 300, 'casual', 5], [108, 320, 'running', 5], [109, 320, 'retro', 5],
  [110, 320, 'running', 5], [111, 300, 'running', 5], [112, 300, 'running', 5],
]

// Demo naming vocabulary per silhouette (names are invented, not real models).
const NAMES = {
  running: ['Tempo', 'Stride', 'Pacer', 'Volt', 'Glide', 'Apex', 'Drift', 'Sprint', 'Flux', 'Arc', 'Cadence', 'Rush', 'Vector', 'Pulse', 'Swift', 'Kite', 'Comet', 'Breeze', 'Orbit', 'Dash', 'Zephyr', 'Nova', 'Ridge', 'Echo', 'Halo', 'Rally', 'Spark', 'Torque', 'Ember', 'Quill', 'Lumen', 'Strata', 'Bolt', 'Current', 'Ascent', 'Meridian', 'Pace', 'Runway'],
  court: ['Baseline', 'Rally Low', 'Club', 'Deuce', 'Volley', 'Courtside', 'Ace', 'Match', 'Slice', 'Set Point', 'Lob', 'Serve', 'Grand', 'Love', 'Hardcourt', 'Clay', 'Advantage', 'Tiebreak', 'Smash', 'Drop Shot', 'Line', 'Net', 'Topspin', 'Crosscourt', 'Rebound', 'Overhead', 'Backhand'],
  chunky: ['Block', 'Mass', 'Monolith', 'Boulder', 'Terrace', 'Strata', 'Quarry', 'Bastion', 'Plinth', 'Cairn', 'Ledge', 'Bulwark', 'Granite'],
  retro: ['Archive', 'Heritage', 'Revival', 'Vintage', 'Throwback', 'Classic 77', 'Origin', 'Legacy', 'Archive II'],
  'high-top': ['Skyline', 'Summit', 'Tower', 'Altitude', 'Crest', 'Pinnacle', 'Highline'],
  casual: ['Weekend', 'Stroll', 'Lounge', 'Saunter', 'Ramble', 'Amble'],
  boots: ['Chelsea', 'Chelsea Croc', 'Chelsea Classic', 'Chelsea Lug', 'Trail Lace'],
}

const DESCRIPTIONS = {
  running:
    'A lightweight runner with a breathable upper and a cushioned, flexible sole. Made for daily miles, gym sessions and everything between.',
  court:
    'A clean low-top court silhouette with a durable cupsole and a padded collar. Pairs with denim, chinos or shorts.',
  chunky:
    'A sculpted, layered sole gives this chunky sneaker its stance, while a padded upper keeps it comfortable all day.',
  retro:
    'Archive running lines re-cut for the street: a low profile, contrast overlays and a grippy rubber outsole.',
  'high-top':
    'A high-cut silhouette with ankle support, a padded collar and a bold layered upper that stands out on court or street.',
  casual:
    'A soft, easy-going lace-up for relaxed days. Lightweight construction with a flexible sole.',
  boots:
    'A smart boot with an easy pull-on build, elastic or lace-up fastening and a lugged sole for grip.',
}

const MATERIALS = {
  running: 'Upper: engineered mesh / synthetic overlays · Sole: lightweight foam',
  court: 'Upper: synthetic leather / suede-finish panels · Sole: rubber cupsole',
  chunky: 'Upper: mesh and synthetic overlays · Sole: sculpted foam',
  retro: 'Upper: suede-finish synthetic and mesh · Sole: rubber',
  'high-top': 'Upper: synthetic leather / suede-finish panels · Sole: rubber',
  casual: 'Upper: suede-finish synthetic · Sole: flexible rubber',
  boots: 'Upper: synthetic leather · Sole: lugged rubber',
}

export const SIZES = [6, 7, 8, 9, 10]

// Small deterministic PRNG so demo data is stable between reloads.
function seeded(n) {
  let x = (n * 2654435761) % 4294967296
  return () => {
    x = (x * 1664525 + 1013904223) % 4294967296
    return x / 4294967296
  }
}

const used = {}
function nameFor(category) {
  const list = NAMES[category]
  used[category] = (used[category] || 0) + 1
  const i = used[category] - 1
  const base = list[i % list.length]
  return i >= list.length ? `${base} ${Math.floor(i / list.length) + 1}` : base
}

const SUFFIX = {
  running: 'Runner', court: 'Court', chunky: 'Chunky', retro: 'Runner',
  'high-top': 'High', casual: 'Lace-Up', boots: 'Boot',
}

export const products = SOURCE.map(([num, price, category, colorways]) => {
  const id = `sole-${String(num).padStart(3, '0')}`
  const rand = seeded(num)
  // Demo size availability: most sizes in stock, occasionally one sold out.
  const sizes = SIZES.map((s) => ({ size: s, inStock: rand() > 0.12 }))
  if (!sizes.some((s) => s.inStock)) sizes[2].inStock = true
  const base = `${import.meta.env.BASE_URL}products/${id}`
  const label = CATEGORIES.find((c) => c.slug === category).label
  const title = nameFor(category)
  return {
    id,
    sourceFile: `Shoes Imgs/IMG-20261201-WA${String(num).padStart(4, '0')}.jpg`,
    sequence: num,
    name: `${title} ${SUFFIX[category]}`.replace(/ Runner Runner$/, ' Runner'),
    category,
    categoryLabel: label,
    price,
    colorways,
    images: {
      main: `${base}/main.webp`,
      thumb: `${base}/thumb.webp`,
      details: [`${base}/d1.webp`, `${base}/d2.webp`, `${base}/d3.webp`],
    },
    description: DESCRIPTIONS[category],
    materials: MATERIALS[category],
    sizes,
    demo: { name: true, description: true, sizes: true, ranking: true },
    // Demo ranking score used for "Best sellers" / "Trending" rails.
    score: Math.round(rand() * 1000),
  }
})

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))

export const PRICE_MIN = Math.min(...products.map((p) => p.price))
export const PRICE_MAX = Math.max(...products.map((p) => p.price))

/** Latest additions = highest photo sequence numbers (factual ordering). */
export const newArrivals = [...products].sort((a, b) => b.sequence - a.sequence).slice(0, 8)
/** Demo rankings (no sales data exists). */
export const bestSellers = [...products].sort((a, b) => b.score - a.score).slice(0, 8)
export const trending = [...products]
  .filter((p) => p.category === 'running' || p.category === 'chunky')
  .sort((a, b) => (b.score % 97) - (a.score % 97))
  .slice(0, 10)

export function categoryCount(slug) {
  return products.filter((p) => p.category === slug).length
}

export function relatedTo(product, n = 4) {
  const same = products.filter((p) => p.category === product.category && p.id !== product.id)
  // Nearest price first, so related items feel comparable.
  return same.sort((a, b) => Math.abs(a.price - product.price) - Math.abs(b.price - product.price) || a.sequence - b.sequence).slice(0, n)
}

/** Hand-picked hero/editorial imagery (best compositions in the photo set). */
export const EDITORIAL = {
  hero: 'sole-014',
  heroSecondary: ['sole-045', 'sole-100'],
  promo: 'sole-087',
  story: 'sole-093',
  collections: [
    { slug: 'running', title: 'Turf Runners', sub: 'Lightweight runners in bold colourways', image: 'sole-075' },
    { slug: 'court', title: 'Court Classics', sub: 'Clean low-tops, everyday staples', image: 'sole-019' },
    { slug: 'high-top', title: 'Above the Ankle', sub: 'High-tops with presence', image: 'sole-038' },
  ],
  categoryImages: {
    running: 'sole-110', court: 'sole-046', chunky: 'sole-062', retro: 'sole-106',
    'high-top': 'sole-104', casual: 'sole-105', boots: 'sole-048',
  },
}
