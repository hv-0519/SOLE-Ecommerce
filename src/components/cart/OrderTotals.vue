<script setup>
import { formatINR } from '../../lib/format'
import { FREE_SHIPPING_FROM, useCartStore } from '../../stores/cart'

const cart = useCartStore()
</script>

<template>
  <div>
    <div v-if="cart.subtotal > 0" class="mb-5">
      <p class="text-sm" aria-live="polite">
        <template v-if="cart.toFreeShipping > 0">
          You're <strong>{{ formatINR(cart.toFreeShipping) }}</strong> away from free delivery.
        </template>
        <template v-else><strong class="text-success">You've unlocked free delivery.</strong></template>
      </p>
      <div class="mt-2 h-1 bg-line" aria-hidden="true">
        <div
          class="h-full bg-accent transition-[width] duration-700 ease-[var(--ease-out-expo)]"
          :style="{ width: `${Math.min(100, (cart.subtotal / FREE_SHIPPING_FROM) * 100)}%` }"
        />
      </div>
    </div>
    <dl class="space-y-2 text-sm">
      <div class="flex justify-between">
        <dt class="text-muted-ink">Subtotal</dt>
        <dd class="font-semibold tabular-nums" aria-live="polite">{{ formatINR(cart.subtotal) }}</dd>
      </div>
      <div class="flex justify-between">
        <dt class="text-muted-ink">Delivery <span class="text-xs">(demo rate)</span></dt>
        <dd class="tabular-nums">{{ cart.shipping ? formatINR(cart.shipping) : 'Free' }}</dd>
      </div>
      <div class="flex justify-between border-t border-line pt-3 text-base">
        <dt class="font-semibold">Total</dt>
        <dd class="font-display text-xl font-bold tabular-nums">{{ formatINR(cart.total) }}</dd>
      </div>
    </dl>
  </div>
</template>
