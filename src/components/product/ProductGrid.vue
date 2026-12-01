<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  products: { type: Array, required: true },
  badge: { type: Function, default: null },
  cols: { type: String, default: 'grid-cols-2 lg:grid-cols-4' },
})
</script>

<template>
  <ul class="grid gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-y-14" :class="cols">
    <li v-for="(p, i) in products" :key="p.id" v-reveal="(i % 4) * 70">
      <ProductCard :product="p" :badge="badge ? badge(p, i) : ''" />
    </li>
  </ul>
</template>
