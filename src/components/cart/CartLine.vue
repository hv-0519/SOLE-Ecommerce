<script setup>
import { Trash2 } from 'lucide-vue-next'
import QuantityStepper from '../product/QuantityStepper.vue'
import { formatINR } from '../../lib/format'
import { useCartStore, MAX_QTY } from '../../stores/cart'

defineProps({ item: { type: Object, required: true }, size: { type: String, default: 'sm' } })
const cart = useCartStore()
</script>

<template>
  <div class="flex gap-4">
    <RouterLink :to="{ name: 'product', params: { id: item.product.id } }" class="shrink-0 bg-muted">
      <img
        :src="item.product.images.details[1]"
        :alt="item.product.name"
        width="120"
        height="150"
        loading="lazy"
        :class="size === 'lg' ? 'h-36 w-28 sm:h-44 sm:w-36' : 'h-28 w-[5.5rem]'"
        class="object-cover"
      />
    </RouterLink>
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <RouterLink :to="{ name: 'product', params: { id: item.product.id } }" class="link-underline font-semibold">
            {{ item.product.name }}
          </RouterLink>
          <p class="mt-0.5 text-sm text-muted-ink">{{ item.product.categoryLabel }} · UK {{ item.size }}</p>
          <p class="mt-0.5 text-sm text-muted-ink">{{ formatINR(item.product.price) }} each</p>
        </div>
        <p class="shrink-0 font-semibold tabular-nums">{{ formatINR(item.lineTotal) }}</p>
      </div>
      <div class="mt-auto flex items-center justify-between pt-3">
        <QuantityStepper
          :model-value="item.qty"
          :min="1"
          :max="MAX_QTY"
          :label="`Quantity of ${item.product.name}, UK ${item.size}`"
          @update:model-value="(v) => cart.setQty(item.id, item.size, v)"
        />
        <button
          type="button"
          class="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-muted-ink transition-colors hover:text-danger"
          :aria-label="`Remove ${item.product.name}, UK ${item.size}`"
          @click="cart.remove(item.id, item.size)"
        >
          <Trash2 class="size-4" aria-hidden="true" /> <span class="hidden sm:inline">Remove</span>
        </button>
      </div>
    </div>
  </div>
</template>
