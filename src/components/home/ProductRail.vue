<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import ProductCard from '../product/ProductCard.vue'

defineProps({ products: { type: Array, required: true }, label: { type: String, required: true } })

const track = ref(null)
const atStart = ref(true)
const atEnd = ref(false)

function update() {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft < 8
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
}
function scroll(dir) {
  const el = track.value
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' })
}
onMounted(() => {
  update()
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => window.removeEventListener('resize', update))
</script>

<template>
  <div class="relative">
    <div class="mb-6 flex justify-end gap-2">
      <button type="button" class="icon-btn border border-line disabled:opacity-30" :disabled="atStart" :aria-label="`Scroll ${label} back`" @click="scroll(-1)">
        <ChevronLeft class="size-5" aria-hidden="true" />
      </button>
      <button type="button" class="icon-btn border border-line disabled:opacity-30" :disabled="atEnd" :aria-label="`Scroll ${label} forward`" @click="scroll(1)">
        <ChevronRight class="size-5" aria-hidden="true" />
      </button>
    </div>
    <ul
      ref="track"
      class="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-12 lg:scroll-px-12 lg:gap-6 lg:px-12"
      :aria-label="label"
      @scroll.passive="update"
    >
      <li v-for="p in products" :key="p.id" class="w-[70%] shrink-0 snap-start sm:w-[42%] lg:w-[23%]">
        <ProductCard :product="p" />
      </li>
    </ul>
  </div>
</template>
