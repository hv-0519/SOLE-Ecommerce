<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  width: { type: [Number, String], default: 1400 },
  height: { type: [Number, String], default: 1050 },
  eager: { type: Boolean, default: false },
  sizes: { type: String, default: undefined },
})

// Fall back to a neutral placeholder if a file is missing or corrupt.
const current = ref(props.src)
const loaded = ref(false)
watch(
  () => props.src,
  (v) => {
    current.value = v
    loaded.value = false
  },
)
function onError() {
  const fallback = `${import.meta.env.BASE_URL}placeholder.svg`
  if (current.value !== fallback) current.value = fallback
}
</script>

<template>
  <img
    :src="current"
    :alt="alt"
    :width="width"
    :height="height"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    :sizes="sizes"
    decoding="async"
    class="transition-opacity duration-500"
    :class="loaded ? 'opacity-100' : 'opacity-0'"
    @load="loaded = true"
    @error="onError"
  />
</template>
