<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
import AppImage from '../ui/AppImage.vue'
import SectionHeading from '../ui/SectionHeading.vue'
import { EDITORIAL, categoryCount, productById } from '../../data/catalog'

const tiles = EDITORIAL.collections.map((c) => ({ ...c, product: productById[c.image], count: categoryCount(c.slug) }))
</script>

<template>
  <section class="container-x py-16 lg:py-24" aria-label="Featured collections">
    <SectionHeading eyebrow="Featured collections" title="Edited for the season" />
    <div class="grid gap-4 md:grid-cols-2 md:grid-rows-2 lg:gap-6">
      <RouterLink
        v-for="(t, i) in tiles"
        :key="t.slug"
        v-reveal="i * 100"
        :to="{ name: 'shop', query: { cat: t.slug } }"
        class="group relative block overflow-hidden bg-inverse"
        :class="i === 0 ? 'aspect-[4/5] md:row-span-2 md:aspect-auto' : 'aspect-[4/3] md:aspect-[16/10]'"
      >
        <AppImage
          :src="i === 0 ? t.product.images.details[1] : t.product.images.main"
          :alt="''"
          :width="i === 0 ? 900 : 1400"
          :height="i === 0 ? 1125 : 1050"
          class="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 via-45% to-black/5" aria-hidden="true" />
        <div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white lg:p-8">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">{{ t.count }} styles</p>
            <h3 class="mt-2 text-3xl font-bold lg:text-4xl">{{ t.title }}</h3>
            <p class="mt-1 text-sm text-white/85">{{ t.sub }}</p>
          </div>
          <span class="grid size-12 shrink-0 place-items-center rounded-full bg-white text-stone-900 transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
            <ArrowUpRight class="size-5 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
          </span>
        </div>
      </RouterLink>
    </div>
  </section>
</template>
