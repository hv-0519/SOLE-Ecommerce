<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Heart, Menu, Search, ShoppingBag } from 'lucide-vue-next'
import SiteLogo from './SiteLogo.vue'
import ThemeToggle from './ThemeToggle.vue'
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
    <!--
      Mobile-first: [menu][logo] ... [search][theme][bag] in one flex row so all
      controls fit at 320px. From lg the logo is centred in a 3-column grid.
    -->
    <div class="container-x flex h-(--header-bar) items-center gap-1 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-0">
      <div class="flex items-center">
        <button type="button" class="icon-btn -ml-2 lg:hidden" aria-label="Open menu" @click="ui.menuOpen = true">
          <Menu class="size-5" aria-hidden="true" />
        </button>
        <nav class="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <RouterLink to="/shop" class="link-underline inline-flex min-h-11 items-center text-sm font-semibold" active-class="text-accent">Shop all</RouterLink>
          <RouterLink :to="{ name: 'shop', query: { sort: 'newest' } }" class="link-underline inline-flex min-h-11 items-center text-sm font-semibold">New in</RouterLink>
          <RouterLink :to="{ path: '/', hash: '#story' }" class="link-underline inline-flex min-h-11 items-center text-sm font-semibold">Our story</RouterLink>
        </nav>
      </div>

      <SiteLogo class="text-primary" />

      <div class="ml-auto flex items-center justify-end sm:gap-0.5 lg:ml-0">
        <button type="button" class="icon-btn" aria-label="Search products" @click="ui.searchOpen = true">
          <Search class="size-5" aria-hidden="true" />
        </button>
        <ThemeToggle />
        <RouterLink to="/wishlist" class="icon-btn hidden sm:inline-flex" :aria-label="`Wishlist, ${wishlist.count} items`">
          <Heart class="size-5" aria-hidden="true" />
          <span v-if="wishlist.count" class="count-badge absolute -right-0.5 -top-0.5 bg-primary text-on-primary">{{ wishlist.count }}</span>
        </RouterLink>
        <button type="button" class="icon-btn -mr-2" :aria-label="`Open bag, ${cart.count} items`" @click="cart.drawerOpen = true">
          <ShoppingBag class="size-5" aria-hidden="true" />
          <span
            v-if="cart.count"
            :key="cart.count"
            class="count-badge absolute -right-0.5 -top-0.5 animate-pop bg-accent text-on-accent"
          >{{ cart.count }}</span>
        </button>
      </div>
    </div>

    <!-- Category navigation: scrolls sideways below lg; the edge fade signals that -->
    <nav class="border-t border-line/70" aria-label="Categories">
      <ul class="container-x no-scrollbar fade-x-end flex h-(--header-nav) items-center gap-5 overflow-x-auto !pr-10 sm:gap-6 lg:justify-center lg:gap-10 lg:!pr-12 lg:[mask-image:none]">
        <li v-for="c in CATEGORIES" :key="c.slug" class="shrink-0">
          <RouterLink
            :to="{ name: 'shop', query: { cat: c.slug } }"
            class="link-underline inline-flex min-h-10 items-center text-[0.8rem] font-semibold uppercase tracking-[0.12em]"
            :class="isActiveCat(c.slug) ? 'text-accent' : 'text-secondary hover:text-primary'"
            :aria-current="isActiveCat(c.slug) ? 'page' : undefined"
          >{{ c.label }}</RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
