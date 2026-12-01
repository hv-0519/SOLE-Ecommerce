<script setup>
defineProps({
  title: { type: String, required: true },
  body: String,
  icon: [Object, Function],
})
</script>

<template>
  <div class="flex flex-col items-center px-6 py-20 text-center">
    <div v-if="icon" class="mb-6 grid size-16 place-items-center rounded-full bg-muted">
      <component :is="icon" class="size-7 text-secondary" aria-hidden="true" />
    </div>
    <h2 class="text-2xl font-bold sm:text-3xl">{{ title }}</h2>
    <p v-if="body" class="mt-3 max-w-md text-muted-ink">{{ body }}</p>
    <div class="mt-8 flex flex-wrap justify-center gap-3"><slot /></div>
  </div>
</template>
