<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Heart, Menu, Search, ShoppingBag } from 'lucide-vue-next'
import SiteLogo from './SiteLogo.vue'
import { CATEGORIES } from '../../data/catalog'
import { useCartStore } from '../../stores/cart'
import { useWishlistStore } from '../../stores/wishlist'
import { useUiStore } from '../../stores/ui'

const cart = useCartStore()
const wishlist = useWishlistStore()
const ui = useUiStore()
const route = useRoute()
const scrolled = ref(false)

const onScroll = () => (scrolled.value = window.scrollY > 8)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const isActiveCat = (slug) => route.name === 'shop' && String(route.query.cat || '') === slug
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b bg-bg/95 backdrop-blur-sm transition-[border-color,box-shadow] duration-300"
    :class="scrolled ? 'border-line shadow-[0_1px_0_rgba(0,0,0,0.02)]' : 'border-transparent'"
  >
    <div class="container-x grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-[72px]">
      <div class="flex items-center gap-1">
        <button type="button" class="icon-btn -ml-2.5 lg:hidden" aria-label="Open menu" @click="ui.menuOpen = true">
          <Menu class="size-5" aria-hidden="true" />
        </button>
        <nav class="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <RouterLink to="/shop" class="link-underline text-sm font-semibold" active-class="text-accent">Shop all</RouterLink>
          <RouterLink :to="{ name: 'shop', query: { sort: 'newest' } }" class="link-underline text-sm font-semibold">New in</RouterLink>
          <RouterLink :to="{ path: '/', hash: '#story' }" class="link-underline text-sm font-semibold">Our story</RouterLink>
        </nav>
      </div>

      <SiteLogo class="text-primary" />

      <div class="flex items-center justify-end gap-0.5 sm:gap-1">
        <button type="button" class="icon-btn" aria-label="Search products" @click="ui.searchOpen = true">
          <Search class="size-5" aria-hidden="true" />
        </button>
        <RouterLink to="/wishlist" class="icon-btn hidden sm:inline-flex" :aria-label="`Wishlist, ${wishlist.count} items`">
          <Heart class="size-5" aria-hidden="true" />
          <span
            v-if="wishlist.count"
            class="absolute right-1 top-1 grid min-w-[18px] place-items-center rounded-full bg-primary px-1 text-[0.65rem] font-bold leading-[18px] text-white"
          >{{ wishlist.count }}</span>
        </RouterLink>
        <button type="button" class="icon-btn -mr-2.5" :aria-label="`Open bag, ${cart.count} items`" @click="cart.drawerOpen = true">
          <ShoppingBag class="size-5" aria-hidden="true" />
          <span
            v-if="cart.count"
            :key="cart.count"
            class="absolute right-1 top-1 grid min-w-[18px] animate-pop place-items-center rounded-full bg-accent px-1 text-[0.65rem] font-bold leading-[18px] text-white"
          >{{ cart.count }}</span>
        </button>
      </div>
    </div>

    <!-- Category navigation -->
    <nav class="border-t border-line/70" aria-label="Categories">
      <ul class="container-x no-scrollbar flex h-11 items-center gap-6 overflow-x-auto lg:justify-center lg:gap-10">
        <li v-for="c in CATEGORIES" :key="c.slug" class="shrink-0">
          <RouterLink
            :to="{ name: 'shop', query: { cat: c.slug } }"
            class="link-underline py-2 text-[0.8rem] font-semibold uppercase tracking-[0.14em]"
            :class="isActiveCat(c.slug) ? 'text-accent' : 'text-secondary hover:text-primary'"
            :aria-current="isActiveCat(c.slug) ? 'page' : undefined"
          >{{ c.label }}</RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
