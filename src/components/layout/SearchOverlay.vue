<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Search, X } from 'lucide-vue-next'
import { CATEGORIES, products } from '../../data/catalog'
import { formatINR } from '../../lib/format'
import { useUiStore } from '../../stores/ui'
import { useFocusTrap } from '../../composables/useFocusTrap'

const ui = useUiStore()
const router = useRouter()
const panel = ref(null)
const q = ref('')
const open = computed(() => ui.searchOpen)
const close = () => (ui.searchOpen = false)
useFocusTrap(panel, open, close)

watch(open, (v) => v && (q.value = ''))

const results = computed(() => {
  const term = q.value.trim().toLowerCase()
  if (!term) return []
  const words = term.split(/\s+/)
  return products
    .filter((p) => words.every((w) => `${p.name} ${p.categoryLabel} ${p.category}`.toLowerCase().includes(w)))
    .slice(0, 6)
})

function submit() {
  const term = q.value.trim()
  close()
  router.push({ name: 'shop', query: term ? { q: term } : {} })
}
function go(p) {
  close()
  router.push({ name: 'product', params: { id: p.id } })
}
</script>

<template>
  <Teleport to="body">
    <Transition name="scrim">
      <div v-if="open" class="fixed inset-0 z-[60] bg-primary/50" aria-hidden="true" @click="close" />
    </Transition>
    <Transition name="drop">
      <div v-if="open" ref="panel" role="dialog" aria-modal="true" aria-label="Search" class="fixed inset-x-0 top-0 z-[70] bg-bg">
        <div class="container-x py-6 lg:py-10">
          <form role="search" class="flex items-center gap-3 border-b-2 border-primary pb-3" @submit.prevent="submit">
            <Search class="size-6 shrink-0" aria-hidden="true" />
            <label for="site-search" class="sr-only">Search products</label>
            <input
              id="site-search"
              v-model="q"
              data-autofocus
              type="search"
              autocomplete="off"
              placeholder="Search runners, court, boots…"
              class="min-w-0 flex-1 bg-transparent font-display text-2xl font-semibold outline-none placeholder:text-line-strong sm:text-4xl"
            />
            <button type="button" class="icon-btn" aria-label="Close search" @click="close">
              <X class="size-6" aria-hidden="true" />
            </button>
          </form>

          <div class="mt-6" aria-live="polite">
            <template v-if="q.trim()">
              <p class="eyebrow mb-4">{{ results.length ? 'Top matches' : 'No matches — try a category' }}</p>
              <ul v-if="results.length" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <li v-for="p in results" :key="p.id">
                  <button type="button" class="flex w-full items-center gap-4 p-2 text-left transition-colors hover:bg-muted" @click="go(p)">
                    <img :src="p.images.details[1]" alt="" width="64" height="64" class="size-16 object-cover" />
                    <span class="min-w-0 flex-1">
                      <span class="block truncate font-semibold">{{ p.name }}</span>
                      <span class="text-sm text-muted-ink">{{ p.categoryLabel }} · {{ formatINR(p.price) }}</span>
                    </span>
                  </button>
                </li>
              </ul>
              <button v-if="results.length" type="button" class="btn-primary mt-6" @click="submit">
                See all results <ArrowRight class="size-4" aria-hidden="true" />
              </button>
            </template>
            <div v-else>
              <p class="eyebrow mb-4">Popular categories</p>
              <div class="flex flex-wrap gap-2">
                <RouterLink
                  v-for="c in CATEGORIES"
                  :key="c.slug"
                  :to="{ name: 'shop', query: { cat: c.slug } }"
                  class="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-semibold transition-colors hover:border-primary hover:bg-primary hover:text-white"
                  @click="close"
                >{{ c.label }}</RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
