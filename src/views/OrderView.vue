<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { PackageCheck } from 'lucide-vue-next'
import { formatINR, loadJSON } from '../lib/format'

const route = useRoute()
const order = computed(() => {
  const o = loadJSON('sole.lastOrder', null)
  return o && o.id === route.params.orderId ? o : null
})
const placed = computed(() =>
  order.value ? new Date(order.value.placedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '',
)
</script>

<template>
  <div class="container-x max-w-3xl pt-14 lg:pt-20">
    <div v-if="order" class="text-center">
      <div class="mx-auto grid size-20 animate-rise place-items-center rounded-full bg-accent-soft">
        <PackageCheck class="size-9 text-accent" aria-hidden="true" />
      </div>
      <p class="eyebrow mt-8 animate-rise [animation-delay:80ms]">Demo order confirmed</p>
      <h1 class="mt-3 animate-rise text-4xl font-extrabold sm:text-5xl [animation-delay:140ms]">Thank you, {{ order.name.split(' ')[0] }}.</h1>
      <p class="mx-auto mt-4 max-w-lg animate-rise text-secondary [animation-delay:200ms]">
        This was a simulated order: nothing was charged and nothing will ship. In a live store a confirmation would go to {{ order.email }}.
      </p>

      <div class="mt-12 bg-surface p-6 text-left ring-1 ring-line sm:p-8">
        <dl class="grid grid-cols-2 gap-6 border-b border-line pb-6 text-sm sm:grid-cols-3">
          <div><dt class="text-muted-ink">Order number</dt><dd class="mt-1 font-mono font-semibold">{{ order.id }}</dd></div>
          <div><dt class="text-muted-ink">Placed</dt><dd class="mt-1 font-semibold">{{ placed }}</dd></div>
          <div><dt class="text-muted-ink">Delivery to</dt><dd class="mt-1 font-semibold">{{ order.city }}, {{ order.state }}</dd></div>
        </dl>
        <ul class="divide-y divide-line">
          <li v-for="i in order.items" :key="`${i.id}-${i.size}`" class="flex items-center gap-4 py-4">
            <img :src="i.image" :alt="i.name" width="56" height="70" class="h-[70px] w-14 bg-muted object-cover" />
            <div class="flex-1">
              <p class="font-semibold">{{ i.name }}</p>
              <p class="text-sm text-muted-ink">UK {{ i.size }} · Qty {{ i.qty }}</p>
            </div>
            <p class="font-semibold tabular-nums">{{ formatINR(i.price * i.qty) }}</p>
          </li>
        </ul>
        <dl class="space-y-2 border-t border-line pt-5 text-sm">
          <div class="flex justify-between"><dt class="text-muted-ink">Subtotal</dt><dd class="tabular-nums">{{ formatINR(order.subtotal) }}</dd></div>
          <div class="flex justify-between"><dt class="text-muted-ink">Delivery ({{ order.delivery }})</dt><dd class="tabular-nums">{{ order.shipping ? formatINR(order.shipping) : 'Free' }}</dd></div>
          <div class="flex justify-between pt-2 text-base font-semibold"><dt>Total</dt><dd class="font-display text-xl font-bold tabular-nums">{{ formatINR(order.total) }}</dd></div>
        </dl>
      </div>
      <RouterLink to="/shop" class="btn-primary mt-10">Continue shopping</RouterLink>
    </div>

    <div v-else class="py-16 text-center">
      <h1 class="text-4xl font-extrabold">Order not found</h1>
      <p class="mt-3 text-muted-ink">Demo orders are only kept for the most recent checkout on this device.</p>
      <RouterLink to="/shop" class="btn-primary mt-8">Go to the shop</RouterLink>
    </div>
  </div>
</template>
