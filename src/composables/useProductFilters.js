import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CATEGORIES, PRICE_MAX, PRICE_MIN, SIZES, products } from '../data/catalog'

export const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'name-desc', label: 'Name: Z–A' },
]

const list = (v) => (v ? String(v).split(',').filter(Boolean) : [])
const num = (v, d) => {
  const n = Number(v)
  return Number.isFinite(n) && v !== '' && v != null ? n : d
}

/**
 * Shop filter state lives in the URL query (?q=&cat=&size=&min=&max=&sort=)
 * so filtered views are linkable and survive back/forward navigation.
 */
export function useProductFilters() {
  const route = useRoute()
  const router = useRouter()

  const state = computed(() => ({
    q: String(route.query.q || '').trim(),
    categories: list(route.query.cat).filter((c) => CATEGORIES.some((x) => x.slug === c)),
    sizes: list(route.query.size).map(Number).filter((s) => SIZES.includes(s)),
    min: Math.max(PRICE_MIN, num(route.query.min, PRICE_MIN)),
    max: Math.min(PRICE_MAX, num(route.query.max, PRICE_MAX)),
    sort: SORTS.some((s) => s.value === route.query.sort) ? route.query.sort : 'featured',
  }))

  function update(patch) {
    const next = { ...state.value, ...patch }
    const query = {}
    if (next.q) query.q = next.q
    if (next.categories.length) query.cat = next.categories.join(',')
    if (next.sizes.length) query.size = next.sizes.join(',')
    if (next.min > PRICE_MIN) query.min = String(next.min)
    if (next.max < PRICE_MAX) query.max = String(next.max)
    if (next.sort !== 'featured') query.sort = next.sort
    router.replace({ query })
  }

  const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])
  const toggleCategory = (slug) => update({ categories: toggleIn(state.value.categories, slug) })
  const toggleSize = (size) => update({ sizes: toggleIn(state.value.sizes, size) })
  const setPrice = (min, max) => update({ min, max })
  const setSort = (sort) => update({ sort })
  const setQuery = (q) => update({ q })
  const reset = () => router.replace({ query: {} })

  function matches(p, s, ignore) {
    if (s.q) {
      const hay = `${p.name} ${p.categoryLabel} ${p.category} ${p.description}`.toLowerCase()
      if (!s.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false
    }
    if (ignore !== 'category' && s.categories.length && !s.categories.includes(p.category)) return false
    if (s.sizes.length && !s.sizes.some((sz) => p.sizes.find((x) => x.size === sz)?.inStock)) return false
    if (p.price < s.min || p.price > s.max) return false
    return true
  }

  const results = computed(() => {
    const s = state.value
    const out = products.filter((p) => matches(p, s))
    const by = {
      featured: (a, b) => b.score - a.score,
      newest: (a, b) => b.sequence - a.sequence,
      'price-asc': (a, b) => a.price - b.price || a.name.localeCompare(b.name),
      'price-desc': (a, b) => b.price - a.price || a.name.localeCompare(b.name),
      'name-asc': (a, b) => a.name.localeCompare(b.name),
      'name-desc': (a, b) => b.name.localeCompare(a.name),
    }[s.sort]
    return out.sort(by)
  })

  /** Category counts react to every other active filter. */
  const categoryCounts = computed(() => {
    const s = state.value
    const counts = Object.fromEntries(CATEGORIES.map((c) => [c.slug, 0]))
    for (const p of products) if (matches(p, s, 'category')) counts[p.category]++
    return counts
  })

  const activeChips = computed(() => {
    const s = state.value
    const chips = []
    if (s.q) chips.push({ key: 'q', label: `“${s.q}”`, clear: () => update({ q: '' }) })
    for (const c of s.categories)
      chips.push({ key: `c-${c}`, label: CATEGORIES.find((x) => x.slug === c).label, clear: () => toggleCategory(c) })
    for (const z of s.sizes) chips.push({ key: `s-${z}`, label: `UK ${z}`, clear: () => toggleSize(z) })
    if (s.min > PRICE_MIN || s.max < PRICE_MAX)
      chips.push({ key: 'price', label: `₹${s.min}–₹${s.max}`, clear: () => setPrice(PRICE_MIN, PRICE_MAX) })
    return chips
  })

  return {
    state, results, categoryCounts, activeChips,
    toggleCategory, toggleSize, setPrice, setSort, setQuery, reset,
  }
}
