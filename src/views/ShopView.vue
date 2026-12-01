<script setup>
/**
 * Category / listing page. Structure follows the 21st.dev "Ecommerce Category
 * Page" pattern (mohammadshehadeh ecommerce-04, id 29395): sticky filter
 * sidebar with counts that react to the other filters, removable filter
 * chips, sorting, an empty state and a filter sheet on small screens.
 */
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { SearchX, SlidersHorizontal, X } from 'lucide-vue-next'
import FilterPanel from '../components/shop/FilterPanel.vue'
import ProductCard from '../components/product/ProductCard.vue'
import BaseDrawer from '../components/ui/BaseDrawer.vue'
import EmptyState from '../components/ui/EmptyState.vue'
import { CATEGORIES, products } from '../data/catalog'
import { SORTS, useProductFilters } from '../composables/useProductFilters'

const filters = useProductFilters()
const { state, results, activeChips } = filters
const route = useRoute()
const drawer = ref(false)
const PAGE = 24
const shown = ref(PAGE)
const searchText = ref(state.value.q)

watch(() => route.query, () => (shown.value = PAGE))
watch(() => state.value.q, (v) => (searchText.value = v))

const visible = computed(() => results.value.slice(0, shown.value))

const heading = computed(() => {
  const cats = state.value.categories
  if (cats.length === 1) return CATEGORIES.find((c) => c.slug === cats[0]).label
  if (state.value.q) return `Results for “${state.value.q}”`
  if (state.value.sort === 'newest' && !cats.length) return 'New in'
  return 'All styles'
})
const blurb = computed(() => {
  const cats = state.value.categories
  return cats.length === 1 ? CATEGORIES.find((c) => c.slug === cats[0]).blurb : 'Every style, every colourway — photographed side by side.'
})

let t
function onSearchInput() {
  clearTimeout(t)
  t = setTimeout(() => filters.setQuery(searchText.value.trim()), 250)
}
</script>

<template>
  <div class="container-x pb-10 pt-10 lg:pt-14">
    <!-- Heading -->
    <div class="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
      <div>
        <nav aria-label="Breadcrumb" class="mb-4 text-sm text-muted-ink">
          <RouterLink to="/" class="link-underline">Home</RouterLink>
          <span aria-hidden="true" class="mx-2">/</span>
          <span aria-current="page">Shop</span>
        </nav>
        <h1 class="text-4xl font-bold sm:text-5xl lg:text-6xl">{{ heading }}</h1>
        <p class="mt-3 max-w-xl text-muted-ink">{{ blurb }}</p>
      </div>
      <div class="w-full sm:w-80">
        <label for="shop-search" class="sr-only">Search the shop</label>
        <input
          id="shop-search"
          v-model="searchText"
          type="search"
          placeholder="Search styles…"
          class="field"
          @input="onSearchInput"
          @keydown.enter.prevent="filters.setQuery(searchText.trim())"
        />
      </div>
    </div>

    <!-- Toolbar -->
    <!-- Two equal halves on mobile so neither control can push past the edge -->
    <div class="bleed-x sticky top-(--header-h) z-30 grid grid-cols-2 items-center gap-3 border-b border-line bg-bg/95 py-3 backdrop-blur-sm sm:flex sm:justify-between sm:gap-4 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:py-5 lg:backdrop-blur-none">
      <button type="button" class="btn-outline min-h-11 px-3 sm:px-4 lg:hidden" @click="drawer = true">
        <SlidersHorizontal class="size-4" aria-hidden="true" /> Filters
        <span v-if="activeChips.length" class="count-badge bg-accent text-on-accent">{{ activeChips.length }}</span>
      </button>
      <p class="hidden text-sm text-muted-ink lg:block" aria-live="polite">
        Showing <strong class="text-primary">{{ results.length }}</strong> of {{ products.length }} styles
      </p>
      <div class="flex min-w-0 items-center gap-3">
        <label for="sort" class="hidden shrink-0 text-sm text-muted-ink sm:block">Sort by</label>
        <select
          id="sort"
          :value="state.sort"
          class="field min-h-11 py-2 pr-9 text-sm font-semibold sm:w-auto"
          @change="filters.setSort($event.target.value)"
        >
          <option v-for="s in SORTS" :key="s.value" :value="s.value">{{ s.label }}</option>
        </select>
      </div>
    </div>

    <div class="grid gap-10 lg:grid-cols-[260px_1fr] xl:gap-14">
      <!-- Sidebar (desktop) -->
      <aside class="hidden lg:block" aria-label="Filters">
        <div class="sticky top-[calc(var(--header-h)+1.5rem)] max-h-[calc(100dvh-var(--header-h)-3rem)] overflow-y-auto pb-6 pr-2">
          <FilterPanel :filters="filters" />
        </div>
      </aside>

      <section aria-label="Products">
        <!-- Active filter chips -->
        <div v-if="activeChips.length" class="mb-6 flex flex-wrap items-center gap-2 pt-4 lg:pt-0">
          <button
            v-for="c in activeChips"
            :key="c.key"
            type="button"
            class="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-muted pl-3.5 pr-2.5 text-sm font-semibold transition-colors hover:bg-primary hover:text-on-primary"
            :aria-label="`Remove filter ${c.label}`"
            @click="c.clear"
          >
            {{ c.label }} <X class="size-3.5" aria-hidden="true" />
          </button>
          <button type="button" class="ml-1 min-h-9 text-sm font-semibold underline underline-offset-4 hover:text-accent" @click="filters.reset">
            Clear all
          </button>
        </div>
        <p class="mb-4 pt-4 text-sm text-muted-ink lg:hidden" aria-live="polite">{{ results.length }} styles</p>

        <EmptyState
          v-if="!results.length"
          :icon="SearchX"
          title="No styles match"
          body="Try removing a filter or widening the price range. Every style is still here."
        >
          <button type="button" class="btn-primary" @click="filters.reset">Clear all filters</button>
        </EmptyState>

        <template v-else>
          <ul class="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 xl:grid-cols-3 lg:gap-y-14">
            <li v-for="(p, i) in visible" :key="p.id" v-reveal="(i % 3) * 60">
              <ProductCard :product="p" :eager="i < 3" />
            </li>
          </ul>
          <div v-if="shown < results.length" class="mt-14 flex flex-col items-center gap-3">
            <p class="text-sm text-muted-ink">Showing {{ visible.length }} of {{ results.length }}</p>
            <div class="h-0.5 w-48 bg-line" aria-hidden="true">
              <div class="h-full bg-primary" :style="{ width: `${(visible.length / results.length) * 100}%` }" />
            </div>
            <button type="button" class="btn-outline mt-2" @click="shown += PAGE">Load more styles</button>
          </div>
        </template>
      </section>
    </div>

    <!-- Mobile filter sheet -->
    <BaseDrawer :open="drawer" side="left" title="Filters" width-class="w-[90vw] max-w-sm" @close="drawer = false">
      <div class="px-5 py-6"><FilterPanel :filters="filters" /></div>
      <template #footer>
        <div class="grid grid-cols-2 gap-3">
          <button type="button" class="btn-outline px-3" @click="filters.reset">Clear all</button>
          <button type="button" class="btn-primary px-3" @click="drawer = false">Show {{ results.length }}</button>
        </div>
      </template>
    </BaseDrawer>
  </div>
</template>
