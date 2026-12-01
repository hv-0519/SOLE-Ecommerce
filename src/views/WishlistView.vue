<script setup>
import { ref } from 'vue'
import { Heart, ShoppingBag, Trash2 } from 'lucide-vue-next'
import EmptyState from '../components/ui/EmptyState.vue'
import AppImage from '../components/ui/AppImage.vue'
import { formatINR } from '../lib/format'
import { useWishlistStore } from '../stores/wishlist'
import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'

const wishlist = useWishlistStore()
const cart = useCartStore()
const ui = useUiStore()
const chosen = ref({})

function moveToBag(p) {
  const size = chosen.value[p.id]
  if (!size) return
  cart.add(p.id, size, 1)
  wishlist.remove(p.id)
}
function remove(p) {
  wishlist.remove(p.id)
  ui.toast(`Removed ${p.name} from your wishlist`)
}
</script>

<template>
  <div class="container-x pt-10 lg:pt-14">
    <h1 class="border-b border-line pb-8 text-4xl font-extrabold sm:text-5xl lg:text-6xl">
      Wishlist <span class="font-sans text-2xl font-medium text-muted-ink">({{ wishlist.count }})</span>
    </h1>

    <EmptyState
      v-if="!wishlist.count"
      :icon="Heart"
      title="Nothing saved yet"
      body="Tap the heart on any style to keep it here. Your wishlist is saved on this device."
    >
      <RouterLink to="/shop" class="btn-primary">Browse styles</RouterLink>
    </EmptyState>

    <TransitionGroup v-else tag="ul" name="list" class="relative grid gap-x-6 gap-y-12 pt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <li v-for="p in wishlist.products" :key="p.id" class="flex flex-col">
        <RouterLink :to="{ name: 'product', params: { id: p.id } }" class="group relative block aspect-square overflow-hidden bg-muted">
          <AppImage :src="p.images.thumb" :alt="p.name" width="640" height="640" class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </RouterLink>
        <div class="flex items-start justify-between gap-3 pt-4">
          <div class="min-w-0">
            <RouterLink :to="{ name: 'product', params: { id: p.id } }" class="link-underline font-semibold">{{ p.name }}</RouterLink>
            <p class="text-sm text-muted-ink">{{ p.categoryLabel }} · {{ p.colorways }} colourways</p>
          </div>
          <p class="font-semibold tabular-nums">{{ formatINR(p.price) }}</p>
        </div>
        <div class="mt-4 flex gap-2">
          <label :for="`ws-${p.id}`" class="sr-only">Size for {{ p.name }}</label>
          <select :id="`ws-${p.id}`" v-model.number="chosen[p.id]" class="field min-h-11 flex-1 py-2 text-sm">
            <option :value="undefined" disabled>Choose size</option>
            <option v-for="s in p.sizes" :key="s.size" :value="s.size" :disabled="!s.inStock">UK {{ s.size }}{{ s.inStock ? '' : ' — sold out' }}</option>
          </select>
          <button type="button" class="icon-btn border border-line hover:border-danger hover:text-danger" :aria-label="`Remove ${p.name} from wishlist`" @click="remove(p)">
            <Trash2 class="size-4" aria-hidden="true" />
          </button>
        </div>
        <button type="button" class="btn-primary mt-2 w-full" :disabled="!chosen[p.id]" @click="moveToBag(p)">
          <ShoppingBag class="size-4" aria-hidden="true" /> {{ chosen[p.id] ? 'Move to bag' : 'Choose a size to add' }}
        </button>
      </li>
    </TransitionGroup>
  </div>
</template>
