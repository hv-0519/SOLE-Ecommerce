<script setup>
import AppImage from '../ui/AppImage.vue'
import { EDITORIAL, productById } from '../../data/catalog'

const p = productById[EDITORIAL.story]
const pillars = [
  { n: '01', t: 'Every colourway, side by side', d: 'Each style is photographed with all of its colours in one frame, so comparing takes seconds, not tabs.' },
  { n: '02', t: 'One honest price', d: 'The price you see is the price marked in our catalog photos. No inflated “was” prices, no countdowns.' },
  { n: '03', t: 'Shot on turf', d: 'A single green stage for 99 styles. Consistent light and background let the shoes do the talking.' },
]
</script>

<template>
  <section id="story" class="container-x scroll-mt-32 py-20 lg:py-28" aria-labelledby="story-title">
    <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div class="relative lg:col-span-6">
        <div v-reveal:image class="relative aspect-[4/5] overflow-hidden bg-muted">
          <AppImage :src="p.images.details[1]" :alt="`${p.name} colourways fanned out on turf`" width="900" height="1125" class="h-full w-full object-cover" />
        </div>
        <p class="absolute -bottom-5 right-5 bg-accent px-5 py-3 font-display text-lg font-bold text-white sm:right-[-1.25rem]">
          Est. 2026
        </p>
      </div>
      <div class="lg:col-span-6">
        <p v-reveal class="eyebrow">Our story</p>
        <h2 id="story-title" v-reveal="80" class="mt-4 text-4xl font-extrabold sm:text-5xl lg:text-6xl">
          A boutique built around <span class="text-accent">choice</span>.
        </h2>
        <p v-reveal="160" class="mt-6 max-w-xl text-lg text-secondary">
          SOLE started with a simple idea: when a shoe comes in five colours, show all five. No carousels to click through, no guessing — just the whole line-up, laid out on turf.
        </p>
        <ol class="mt-10 divide-y divide-line border-y border-line">
          <li v-for="(x, i) in pillars" :key="x.n" v-reveal="200 + i * 80" class="grid grid-cols-[3rem_1fr] gap-4 py-6">
            <span class="font-display text-sm font-bold text-accent">{{ x.n }}</span>
            <div>
              <h3 class="font-sans text-lg font-bold tracking-normal">{{ x.t }}</h3>
              <p class="mt-1 text-muted-ink">{{ x.d }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
