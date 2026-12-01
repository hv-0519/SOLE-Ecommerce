<script setup>
import { Minus, Plus } from 'lucide-vue-next'

const props = defineProps({
  modelValue: { type: Number, required: true },
  min: { type: Number, default: 1 },
  max: { type: Number, default: 10 },
  label: { type: String, default: 'Quantity' },
})
const emit = defineEmits(['update:modelValue'])
const set = (v) => emit('update:modelValue', Math.min(props.max, Math.max(props.min, v)))
</script>

<template>
  <div class="inline-flex h-11 items-center border border-line" role="group" :aria-label="label">
    <button
      type="button"
      class="grid h-full w-11 place-items-center transition-colors hover:bg-muted disabled:text-line-strong"
      :disabled="modelValue <= min"
      aria-label="Decrease quantity"
      @click="set(modelValue - 1)"
    >
      <Minus class="size-4" aria-hidden="true" />
    </button>
    <output class="w-9 text-center font-semibold tabular-nums" aria-live="polite">{{ modelValue }}</output>
    <button
      type="button"
      class="grid h-full w-11 place-items-center transition-colors hover:bg-muted disabled:text-line-strong"
      :disabled="modelValue >= max"
      aria-label="Increase quantity"
      @click="set(modelValue + 1)"
    >
      <Plus class="size-4" aria-hidden="true" />
    </button>
  </div>
</template>
