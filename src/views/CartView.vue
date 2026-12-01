<script setup>
import { ArrowRight, ShoppingBag } from 'lucide-vue-next'
import CartLine from '../components/cart/CartLine.vue'
import OrderTotals from '../components/cart/OrderTotals.vue'
import EmptyState from '../components/ui/EmptyState.vue'
import ProductGrid from '../components/product/ProductGrid.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import { bestSellers } from '../data/catalog'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <div class="container-x pt-10 lg:pt-14">
    <h1 class="border-b border-line pb-8 text-4xl font-bold sm:text-5xl lg:text-6xl">
      Your bag <span class="font-sans text-2xl font-medium text-muted-ink">({{ cart.count }})</span>
    </h1>

    <template v-if="!cart.items.length">
      <EmptyState :icon="ShoppingBag" title="Your bag is empty" body="Nothing here yet. Browse 99 styles and add your size.">
        <RouterLink to="/shop" class="btn-primary">Start shopping</RouterLink>
        <RouterLink to="/wishlist" class="btn-outline">View wishlist</RouterLink>
      </EmptyState>
      <section class="mt-10" aria-label="Suggestions">
        <SectionHeading eyebrow="Need inspiration?" title="Best sellers" to="/shop" demo="Demo ranking" />
        <ProductGrid :products="bestSellers.slice(0, 4)" />
      </section>
    </template>

    <div v-else class="grid gap-12 pt-8 lg:grid-cols-12">
      <section class="lg:col-span-8" aria-label="Items in your bag">
        <TransitionGroup tag="ul" name="list" class="relative divide-y divide-line border-b border-line">
          <li v-for="item in cart.items" :key="item.key" class="py-6">
            <CartLine :item="item" size="lg" />
          </li>
        </TransitionGroup>
        <div class="mt-6 flex flex-wrap justify-between gap-4">
          <RouterLink to="/shop" class="link-underline min-h-11 text-sm font-semibold">← Continue shopping</RouterLink>
          <button type="button" class="min-h-11 text-sm font-semibold text-muted-ink hover:text-danger" @click="cart.clear">Empty bag</button>
        </div>
      </section>
      <aside class="lg:col-span-4" aria-label="Order summary">
        <div class="bg-surface p-6 ring-1 ring-line lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:p-8">
          <h2 class="mb-6 text-2xl font-bold">Summary</h2>
          <OrderTotals />
          <RouterLink to="/checkout" class="btn-accent mt-6 w-full">Checkout <ArrowRight class="size-4" aria-hidden="true" /></RouterLink>
          <p class="mt-4 text-center text-xs text-muted-ink">Demo checkout — no payment is taken.</p>
        </div>
      </aside>
    </div>
  </div>
</template>
