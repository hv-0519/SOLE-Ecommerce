<script setup>
import { ref, useId } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

const props = defineProps({ title: { type: String, required: true }, open: { type: Boolean, default: false } })
const isOpen = ref(props.open)
const id = useId()
</script>

<template>
  <div class="border-b border-line">
    <h3 class="font-sans text-base tracking-normal">
      <button
        :id="`${id}-btn`"
        type="button"
        class="flex min-h-14 w-full items-center justify-between gap-4 text-left font-semibold"
        :aria-expanded="isOpen"
        :aria-controls="`${id}-panel`"
        @click="isOpen = !isOpen"
      >
        {{ title }}
        <ChevronDown class="size-5 shrink-0 transition-transform duration-300" :class="isOpen ? 'rotate-180' : ''" aria-hidden="true" />
      </button>
    </h3>
    <div
      :id="`${id}-panel`"
      role="region"
      :aria-labelledby="`${id}-btn`"
      class="grid transition-[grid-template-rows] duration-300 ease-out"
      :class="isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
      :inert="!isOpen"
    >
      <div class="overflow-hidden">
        <div class="pb-5 text-sm leading-relaxed text-secondary"><slot /></div>
      </div>
    </div>
  </div>
</template>
