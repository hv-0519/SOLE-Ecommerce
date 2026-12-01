<script setup>
import SiteLogo from './SiteLogo.vue'
import { CATEGORIES } from '../../data/catalog'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="mt-24 bg-inverse text-white/80 [&_a]:text-white/80 [&_a:hover]:text-white">
    <div class="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-20">
      <div>
        <SiteLogo class="!text-white [&_rect]:fill-white [&_span]:text-white" />
        <p class="mt-5 max-w-sm text-sm leading-relaxed">
          A sneaker boutique concept. Every one of our 99 styles is photographed side by side on turf, so you see every colourway at once.
        </p>
      </div>
      <nav aria-label="Shop">
        <h2 class="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-white">Shop</h2>
        <ul class="space-y-1 text-sm">
          <li><RouterLink to="/shop" class="inline-flex min-h-9 items-center">All styles</RouterLink></li>
          <li v-for="c in CATEGORIES" :key="c.slug">
            <RouterLink :to="{ name: 'shop', query: { cat: c.slug } }" class="inline-flex min-h-9 items-center">{{ c.label }}</RouterLink>
          </li>
        </ul>
      </nav>
      <nav aria-label="Your account">
        <h2 class="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-white">Your SOLE</h2>
        <ul class="space-y-1 text-sm">
          <li><RouterLink to="/cart" class="inline-flex min-h-9 items-center">Bag</RouterLink></li>
          <li><RouterLink to="/wishlist" class="inline-flex min-h-9 items-center">Wishlist</RouterLink></li>
          <li><RouterLink to="/checkout" class="inline-flex min-h-9 items-center">Checkout (demo)</RouterLink></li>
          <li><RouterLink :to="{ path: '/', hash: '#story' }" class="inline-flex min-h-9 items-center">Our story</RouterLink></li>
        </ul>
      </nav>
      <div>
        <h2 class="mb-4 font-sans text-xs font-bold uppercase tracking-[0.2em] text-white">Help (demo)</h2>
        <ul class="space-y-2 text-sm">
          <li>Delivery: 3–6 working days</li>
          <li>Free delivery over ₹999</li>
          <li>7-day exchanges</li>
          <li>Sizes: UK 6–10</li>
        </ul>
      </div>
    </div>
    <div class="border-t border-white/15">
      <div class="container-x flex flex-col gap-3 py-6 text-xs leading-relaxed text-white/65 md:flex-row md:items-center md:justify-between">
        <p>© {{ year }} SOLE. Frontend demonstration — no real orders, payments or deliveries.</p>
        <p class="max-w-2xl md:text-right">
          Prices and product photos come from the local catalog. Product names, descriptions, size availability, rankings and service policies are demo content.
        </p>
      </div>
    </div>
  </footer>
</template>
