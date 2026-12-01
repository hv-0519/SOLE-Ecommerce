<script setup>
/**
 * Product card. Structure adapted from the 21st.dev "Product Card" by
 * deltacomponents (id 28199): muted image well, overlaid wishlist badge,
 * title / subtitle / price footer, image lift on hover and a tap-to-hold
 * state for touch. Translated to Vue and extended with a second-image hover
 * swap and an in-card quick-add size picker.
 */
import { computed, onBeforeUnmount, ref, useId } from 'vue'
import { Plus, Check, X } from 'lucide-vue-next'
import AppImage from '../ui/AppImage.vue'
import WishlistButton from './WishlistButton.vue'
import { formatINR } from '../../lib/format'
import { useCartStore } from '../../stores/cart'
import { useUiStore } from '../../stores/ui'

const props = defineProps({
  product: { type: Object, required: true },
  eager: { type: Boolean, default: false },
  badge: { type: String, default: '' },
})

const cart = useCartStore()
const ui = useUiStore()
const pickerOpen = ref(false)
const justAdded = ref(null)
const pickerId = useId()
const well = ref(null)
const pressed = ref(false)
let timer

const to = computed(() => ({ name: 'product', params: { id: props.product.id } }))

function quickAdd(size) {
  cart.add(props.product.id, size, 1, { open: false })
  justAdded.value = size
  ui.toast(`Added ${props.product.name} · UK ${size} to your bag`, { action: { label: 'View bag', open: 'cart' } })
  clearTimeout(timer)
  timer = setTimeout(() => {
    justAdded.value = null
    pickerOpen.value = false
  }, 1400)
}

// Touch: a tap on the well holds the hover state until the next tap elsewhere.
function onPointerDown(e) {
  if (e.pointerType !== 'touch') return
  pressed.value = true
  const release = (ev) => {
    if (!well.value?.contains(ev.target)) {
      pressed.value = false
      document.removeEventListener('pointerdown', release)
    }
  }
  document.addEventListener('pointerdown', release)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <article class="group/card relative">
    <div
      ref="well"
      class="group/well relative aspect-square overflow-hidden bg-muted"
      :data-pressed="pressed || undefined"
      @pointerdown="onPointerDown"
    >
      <RouterLink :to="to" class="absolute inset-0 block" :aria-label="product.name" tabindex="-1">
        <AppImage
          :src="product.images.thumb"
          :alt="`${product.name} — ${product.colorways} colourways shown on turf`"
          :eager="eager"
          width="640"
          height="640"
          class="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover/well:scale-[1.04] group-data-[pressed]/well:scale-[1.04]"
        />
        <AppImage
          :src="product.images.details[1]"
          alt=""
          width="640"
          height="640"
          class="absolute inset-0 h-full w-full object-cover !opacity-0 transition-opacity duration-500 group-hover/well:!opacity-100 group-data-[pressed]/well:!opacity-100"
          aria-hidden="true"
        />
      </RouterLink>

      <span
        v-if="badge"
        class="pointer-events-none absolute left-3 top-3 bg-primary px-2.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-on-primary"
      >{{ badge }}</span>

      <div class="absolute right-3 top-3">
        <WishlistButton :product="product" />
      </div>

      <!-- Quick add -->
      <div class="absolute bottom-2 right-2 md:inset-x-3 md:bottom-3" :class="pickerOpen ? 'left-2' : ''">
        <!-- Touch/small screens: compact round "+" · md+: full-width bar revealed on hover/focus -->
        <button
          v-if="!pickerOpen"
          type="button"
          class="flex size-11 items-center justify-center gap-2 rounded-full bg-surface/95 text-sm font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-on-primary focus-visible:translate-y-0 focus-visible:opacity-100 md:h-auto md:min-h-11 md:w-full md:translate-y-2 md:rounded-none md:opacity-0 md:group-hover/well:translate-y-0 md:group-hover/well:opacity-100"
          :aria-label="`Quick add ${product.name}`"
          :aria-expanded="pickerOpen"
          :aria-controls="pickerId"
          @click="pickerOpen = true"
        >
          <Plus class="size-5 md:size-4" aria-hidden="true" /><span class="hidden md:inline">Quick add</span>
        </button>
        <div
          v-else
          :id="pickerId"
          class="bg-surface p-3 animate-fade"
          role="group"
          :aria-label="`Choose a size for ${product.name}`"
        >
          <div class="mb-2 flex items-center justify-between">
            <span class="text-xs font-semibold uppercase tracking-wider text-muted-ink">Select UK size</span>
            <button type="button" class="-m-2 grid size-9 place-items-center" aria-label="Close size picker" @click="pickerOpen = false">
              <X class="size-4" aria-hidden="true" />
            </button>
          </div>
          <div class="grid grid-cols-5 gap-1.5">
            <button
              v-for="s in product.sizes"
              :key="s.size"
              type="button"
              :disabled="!s.inStock"
              :aria-label="s.inStock ? `Add UK ${s.size} to bag` : `UK ${s.size} sold out`"
              class="relative grid min-h-10 place-items-center border text-sm font-semibold transition-colors duration-150"
              :class="
                justAdded === s.size
                  ? 'border-success bg-success text-on-success'
                  : s.inStock
                    ? 'border-line hover:border-primary hover:bg-primary hover:text-on-primary'
                    : 'border-line text-line-strong line-through'
              "
              @click="quickAdd(s.size)"
            >
              <Check v-if="justAdded === s.size" class="size-4" aria-hidden="true" />
              <span v-else>{{ s.size }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!--
      Narrow 2-up cards (< 640px): name, meta and price stack so the full name
      shows (up to 2 lines) instead of truncating to a few characters.
      From sm: classic name-left / price-right row.
    -->
    <div class="flex flex-col gap-0.5 pt-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3 sm:pt-4">
      <div class="min-w-0">
        <h3 class="line-clamp-2 text-[0.95rem] font-semibold leading-snug tracking-normal sm:truncate">
          <RouterLink :to="to" class="link-underline">{{ product.name }}</RouterLink>
        </h3>
        <p class="mt-0.5 truncate text-sm text-muted-ink">{{ product.categoryLabel }}<span class="hidden sm:inline"> · {{ product.colorways }} colourways</span></p>
      </div>
      <p class="mt-1 shrink-0 font-semibold tabular-nums sm:mt-0">{{ formatINR(product.price) }}</p>
    </div>
  </article>
</template>
