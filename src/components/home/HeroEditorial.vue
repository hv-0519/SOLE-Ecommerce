<script setup>
/**
 * Editorial hero. Layout informed by the 21st.dev "Editorial Hero" /
 * "Editorial Collage Hero" patterns (felipemenezes098, ids 19075/19074):
 * tagline + oversized headline + CTAs against a layered image collage.
 */
import { ArrowRight } from 'lucide-vue-next'
import AppImage from '../ui/AppImage.vue'
import { EDITORIAL, PRICE_MAX, PRICE_MIN, productById, products, CATEGORIES } from '../../data/catalog'
import { formatINR } from '../../lib/format'

const hero = productById[EDITORIAL.hero]
const [second, third] = EDITORIAL.heroSecondary.map((id) => productById[id])
</script>

<template>
  <section class="relative overflow-hidden" aria-labelledby="hero-title">
    <div class="container-x grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-16">
      <!-- Copy -->
      <div class="flex min-w-0 flex-col justify-center lg:col-span-6">
        <p class="eyebrow animate-rise">Collection 01 · Shot on turf</p>
        <h1 id="hero-title" class="mt-5 text-[clamp(2.5rem,15.5vw,5.5rem)] font-bold leading-[0.95] lg:text-[min(7.5vw,7rem)]">
          <span class="block animate-rise [animation-delay:80ms]">Every</span>
          <span class="block animate-rise [animation-delay:160ms]">colourway.</span>
          <span class="block animate-rise text-accent [animation-delay:240ms]">One look.</span>
        </h1>
        <p class="mt-7 max-w-md animate-rise text-lg text-secondary [animation-delay:340ms]">
          Runners, court classics, high-tops and boots — each style laid out in every colour it comes in, so you can choose at a glance.
        </p>
        <div class="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:420ms]">
          <RouterLink to="/shop" class="btn-primary">
            Shop all styles <ArrowRight class="size-4" aria-hidden="true" />
          </RouterLink>
          <RouterLink :to="{ name: 'shop', query: { sort: 'newest' } }" class="btn-outline">New in</RouterLink>
        </div>
        <dl class="mt-12 grid max-w-md animate-rise grid-cols-3 gap-4 border-t border-line pt-6 [animation-delay:520ms]">
          <div>
            <dt class="text-xs font-semibold uppercase tracking-wide text-muted-ink sm:tracking-wider">Styles</dt>
            <dd class="mt-1 text-2xl font-bold">{{ products.length }}</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold uppercase tracking-wide text-muted-ink sm:tracking-wider">Silhouettes</dt>
            <dd class="mt-1 text-2xl font-bold">{{ CATEGORIES.length }}</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold uppercase tracking-wide text-muted-ink sm:tracking-wider">From</dt>
            <dd class="mt-1 text-2xl font-bold">{{ formatINR(PRICE_MIN) }}</dd>
          </div>
        </dl>
      </div>

      <!-- Collage -->
      <div class="relative lg:col-span-6">
        <RouterLink
          :to="{ name: 'product', params: { id: hero.id } }"
          class="group relative block aspect-[4/3] overflow-hidden bg-muted"
          :aria-label="`${hero.name}, ${formatINR(hero.price)}`"
        >
          <div v-reveal:image class="absolute inset-0">
            <AppImage
              :src="hero.images.main"
              :alt="`${hero.name} in ${hero.colorways} colourways, arranged on turf`"
              eager
              class="h-full w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
            />
          </div>
          <span class="absolute bottom-4 left-4 flex items-center gap-3 bg-surface px-4 py-3 text-sm shadow-sm">
            <span class="font-semibold">{{ hero.name }}</span>
            <span class="h-4 w-px bg-line" aria-hidden="true" />
            <span class="tabular-nums">{{ formatINR(hero.price) }}</span>
            <ArrowRight class="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </RouterLink>

        <div class="mt-4 grid grid-cols-2 gap-4 lg:absolute lg:-bottom-12 lg:-left-16 lg:mt-0 lg:w-[46%] lg:grid-cols-1">
          <RouterLink
            v-for="(p, i) in [second, third]"
            :key="p.id"
            :to="{ name: 'product', params: { id: p.id } }"
            class="group relative block aspect-[4/3] overflow-hidden border-bg bg-muted lg:border-[6px]"
            :class="i === 1 ? 'lg:hidden' : ''"
            :aria-label="`${p.name}, ${formatINR(p.price)}`"
          >
            <div v-reveal:image="200" class="absolute inset-0">
              <AppImage :src="p.images.thumb" :alt="`${p.name} colourways`" width="640" height="480" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </RouterLink>
        </div>
        <p class="mt-4 hidden text-right text-xs text-muted-ink lg:block">
          Prices {{ formatINR(PRICE_MIN) }}–{{ formatINR(PRICE_MAX) }} · as marked in the source catalog photos
        </p>
      </div>
    </div>
  </section>
</template>
