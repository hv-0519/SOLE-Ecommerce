<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight, ShoppingBag } from 'lucide-vue-next'
import BaseDrawer from '../ui/BaseDrawer.vue'
import CartLine from './CartLine.vue'
import OrderTotals from './OrderTotals.vue'
import { useCartStore } from '../../stores/cart'

const cart = useCartStore()
const route = useRoute()
watch(() => route.fullPath, () => (cart.drawerOpen = false))
</script>

<template>
  <BaseDrawer :open="cart.drawerOpen" title="Your bag" @close="cart.drawerOpen = false">
    <template #title>Your bag <span class="font-sans text-base font-medium text-muted-ink">({{ cart.count }})</span></template>

    <div v-if="!cart.items.length" class="flex flex-col items-center px-6 py-16 text-center">
      <div class="mb-5 grid size-16 place-items-center rounded-full bg-muted">
        <ShoppingBag class="size-7 text-secondary" aria-hidden="true" />
      </div>
      <p class="font-display text-2xl font-bold">Your bag is empty</p>
      <p class="mt-2 text-muted-ink">Find something you love. 99 styles are waiting.</p>
      <RouterLink to="/shop" class="btn-primary mt-8" data-autofocus>Start shopping</RouterLink>
    </div>

    <TransitionGroup v-else tag="ul" name="list" class="relative divide-y divide-line px-5 sm:px-6">
      <li v-for="item in cart.items" :key="item.key" class="py-5">
        <CartLine :item="item" />
      </li>
    </TransitionGroup>

    <template v-if="cart.items.length" #footer>
      <OrderTotals />
      <div class="mt-5 grid gap-2">
        <RouterLink to="/checkout" class="btn-accent w-full">Checkout <ArrowRight class="size-4" aria-hidden="true" /></RouterLink>
        <RouterLink to="/cart" class="btn-outline w-full">View bag</RouterLink>
      </div>
    </template>
  </BaseDrawer>
</template>
