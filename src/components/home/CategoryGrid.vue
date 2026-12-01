<script setup>
import AppImage from '../ui/AppImage.vue'
import SectionHeading from '../ui/SectionHeading.vue'
import { CATEGORIES, EDITORIAL, categoryCount, productById } from '../../data/catalog'

const cats = CATEGORIES.map((c) => ({ ...c, product: productById[EDITORIAL.categoryImages[c.slug]], count: categoryCount(c.slug) }))
</script>

<template>
  <section class="border-y border-line bg-surface py-16 lg:py-24" aria-label="Shop by category">
    <div class="container-x">
      <SectionHeading eyebrow="Shop by category" title="Find your silhouette" to="/shop" link-label="Shop all" />
      <ul class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7 lg:gap-5">
        <li v-for="(c, i) in cats" :key="c.slug" v-reveal="i * 60" :class="i === 0 ? 'col-span-2 sm:col-span-1' : ''">
          <RouterLink :to="{ name: 'shop', query: { cat: c.slug } }" class="group block">
            <div class="relative overflow-hidden bg-muted" :class="i === 0 ? 'aspect-[2/1] sm:aspect-[4/5]' : 'aspect-[4/5]'">
              <AppImage
                :src="c.product.images.details[1]"
                alt=""
                width="900"
                height="1125"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-110"
              />
            </div>
            <div class="mt-3 flex items-baseline justify-between gap-2">
              <h3 class="font-display text-lg font-bold transition-colors group-hover:text-accent">{{ c.label }}</h3>
              <span class="text-sm text-muted-ink">{{ c.count }}</span>
            </div>
            <p class="text-sm text-muted-ink">{{ c.blurb }}</p>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>
