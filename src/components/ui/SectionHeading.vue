<script setup>
import { ArrowUpRight } from 'lucide-vue-next'

defineProps({
  eyebrow: String,
  title: { type: String, required: true },
  to: [String, Object],
  linkLabel: { type: String, default: 'View all' },
  demo: { type: String, default: '' },
})
</script>

<template>
  <div class="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-10">
    <div v-reveal>
      <p v-if="eyebrow" class="eyebrow mb-3">{{ eyebrow }}</p>
      <h2 class="text-3xl font-bold sm:text-4xl lg:text-5xl">{{ title }}</h2>
      <p v-if="demo" class="mt-3"><span class="demo-tag">{{ demo }}</span></p>
    </div>
    <RouterLink
      v-if="to"
      :to="to"
      class="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary"
    >
      <span class="link-underline">{{ linkLabel }}</span>
      <ArrowUpRight class="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </RouterLink>
  </div>
</template>
