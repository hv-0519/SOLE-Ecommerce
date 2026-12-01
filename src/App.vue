<script setup>
import AnnouncementBar from './components/layout/AnnouncementBar.vue'
import SiteHeader from './components/layout/SiteHeader.vue'
import SiteFooter from './components/layout/SiteFooter.vue'
import MobileMenu from './components/layout/MobileMenu.vue'
import SearchOverlay from './components/layout/SearchOverlay.vue'
import CartDrawer from './components/cart/CartDrawer.vue'
import ToastHost from './components/layout/ToastHost.vue'
</script>

<template>
  <a
    href="#main"
    class="sr-only z-[100] bg-primary px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
  >Skip to content</a>
  <AnnouncementBar />
  <SiteHeader />
  <main id="main" tabindex="-1" class="min-h-[60vh] outline-none">
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.name === 'shop' ? 'shop' : route.fullPath.split('#')[0]" />
      </Transition>
    </RouterView>
  </main>
  <SiteFooter />
  <MobileMenu />
  <SearchOverlay />
  <CartDrawer />
  <ToastHost />
</template>
