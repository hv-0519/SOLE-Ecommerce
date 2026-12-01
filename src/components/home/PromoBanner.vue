<script setup>
import { ArrowRight } from 'lucide-vue-next'
import AppImage from '../ui/AppImage.vue'
import { EDITORIAL, productById } from '../../data/catalog'
import { formatINR } from '../../lib/format'

const p = productById[EDITORIAL.promo]
</script>

<template>
  <section class="relative isolate overflow-hidden bg-primary text-white" aria-labelledby="promo-title">
    <div v-reveal:image class="absolute inset-0 -z-10">
      <AppImage :src="p.images.main" :alt="`${p.name} in ${p.colorways} colourways`" class="h-full w-full object-cover" />
    </div>
    <div class="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/50 to-black/10" aria-hidden="true" />
    <div class="container-x flex min-h-[560px] flex-col justify-center py-20 lg:min-h-[680px]">
      <p v-reveal class="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">The colourway edit</p>
      <h2 id="promo-title" v-reveal="100" class="mt-5 max-w-2xl text-[clamp(2.25rem,10vw,4rem)] font-extrabold leading-[0.95] lg:text-8xl">
        Ten colours.<br />One silhouette.
      </h2>
      <p v-reveal="200" class="mt-6 max-w-md text-lg text-white/90">
        The {{ p.name }} comes in {{ p.colorways }} colourways — from chalk grey to racing red. Pick yours from {{ formatINR(p.price) }}.
      </p>
      <div v-reveal="300" class="mt-9 flex flex-wrap gap-3">
        <RouterLink :to="{ name: 'product', params: { id: p.id } }" class="btn-accent">
          Shop the {{ p.name }} <ArrowRight class="size-4" aria-hidden="true" />
        </RouterLink>
        <RouterLink :to="{ name: 'shop', query: { cat: p.category } }" class="btn-ghost-light">All {{ p.categoryLabel }}</RouterLink>
      </div>
    </div>
  </section>
</template>
