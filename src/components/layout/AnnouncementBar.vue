<script setup>
const messages = [
  'Free delivery on orders over ₹999 (demo)',
  '99 styles, every one photographed on turf',
  'Easy 7-day exchanges (demo policy)',
  'This is a frontend demo — no real orders or payments',
]
</script>

<template>
  <div class="relative overflow-hidden bg-primary text-white" role="region" aria-label="Announcements">
    <!-- Static list for assistive tech; the marquee copy is decorative -->
    <ul class="sr-only">
      <li v-for="m in messages" :key="m">{{ m }}</li>
    </ul>
    <div class="flex h-9 items-center" aria-hidden="true">
      <div class="marquee-track flex shrink-0 whitespace-nowrap">
        <template v-for="n in 2" :key="n">
          <span v-for="m in messages" :key="m + n" class="flex items-center px-8 text-[0.72rem] font-semibold uppercase tracking-[0.2em]">
            {{ m }}<span class="ml-16 inline-block size-1 rounded-full bg-accent" />
          </span>
        </template>
      </div>
    </div>
  </div>
</template>
