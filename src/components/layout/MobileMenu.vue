<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight, Heart, ShoppingBag } from 'lucide-vue-next'
import BaseDrawer from '../ui/BaseDrawer.vue'
import { CATEGORIES, EDITORIAL, categoryCount, productById } from '../../data/catalog'
import { useUiStore } from '../../stores/ui'
import { useCartStore } from '../../stores/cart'
import { useWishlistStore } from '../../stores/wishlist'

const ui = useUiStore()
const cart = useCartStore()
const wishlist = useWishlistStore()
const route = useRoute()
watch(() => route.fullPath, () => (ui.menuOpen = false))
</script>

<template>
  <BaseDrawer :open="ui.menuOpen" side="left" title="Menu" width-class="w-[88vw] max-w-sm" @close="ui.menuOpen = false">
    <nav aria-label="Mobile" class="px-5 py-6">
      <RouterLink to="/shop" class="mb-6 flex items-center justify-between bg-primary px-5 py-4 text-white" data-autofocus>
        <span class="font-display text-xl font-bold">Shop all 99 styles</span>
        <ArrowRight class="size-5" aria-hidden="true" />
      </RouterLink>
      <p class="eyebrow mb-2">Categories</p>
      <ul class="divide-y divide-line border-y border-line">
        <li v-for="(c, i) in CATEGORIES" :key="c.slug" class="animate-rise" :style="{ animationDelay: `${60 + i * 40}ms` }">
          <RouterLink :to="{ name: 'shop', query: { cat: c.slug } }" class="flex min-h-14 items-center gap-4 py-2">
            <img
              :src="productById[EDITORIAL.categoryImages[c.slug]].images.details[1]"
              alt=""
              width="48"
              height="48"
              loading="lazy"
              class="size-12 object-cover"
            />
            <span class="flex-1 font-display text-lg font-semibold">{{ c.label }}</span>
            <span class="text-sm text-muted-ink">{{ categoryCount(c.slug) }}</span>
          </RouterLink>
        </li>
      </ul>
      <ul class="mt-6 space-y-1">
        <li>
          <RouterLink to="/wishlist" class="flex min-h-12 items-center gap-3 font-semibold">
            <Heart class="size-5" aria-hidden="true" /> Wishlist <span class="text-muted-ink">({{ wishlist.count }})</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/cart" class="flex min-h-12 items-center gap-3 font-semibold">
            <ShoppingBag class="size-5" aria-hidden="true" /> Bag <span class="text-muted-ink">({{ cart.count }})</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink :to="{ path: '/', hash: '#story' }" class="flex min-h-12 items-center font-semibold">Our story</RouterLink>
        </li>
      </ul>
    </nav>
  </BaseDrawer>
</template>
