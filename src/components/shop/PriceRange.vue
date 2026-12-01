<script setup>
/**
 * Dual-thumb price range. Pattern from 21st.dev "Price Range Slider"
 * (shadcnspace slider-06) + "Price Range Input Group" (cnippet-dev v-group-17),
 * implemented with two native range inputs so it stays keyboard-accessible.
 */
import { computed, ref, watch } from 'vue'
import { formatINR } from '../../lib/format'

const props = defineProps({
  min: { type: Number, required: true },
  max: { type: Number, required: true },
  from: { type: Number, required: true },
  to: { type: Number, required: true },
  step: { type: Number, default: 10 },
})
const emit = defineEmits(['change'])

const lo = ref(props.from)
const hi = ref(props.to)
watch(() => [props.from, props.to], ([a, b]) => ((lo.value = a), (hi.value = b)))

const pct = (v) => ((v - props.min) / (props.max - props.min)) * 100
const fill = computed(() => ({ left: `${pct(lo.value)}%`, right: `${100 - pct(hi.value)}%` }))

function onLo(e) {
  lo.value = Math.min(Number(e.target.value), hi.value - props.step)
  e.target.value = lo.value
}
function onHi(e) {
  hi.value = Math.max(Number(e.target.value), lo.value + props.step)
  e.target.value = hi.value
}
const commit = () => emit('change', lo.value, hi.value)
</script>

<template>
  <div>
    <div class="relative h-6">
      <div class="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-line" aria-hidden="true" />
      <div class="absolute top-1/2 h-0.5 -translate-y-1/2 bg-primary" :style="fill" aria-hidden="true" />
      <input
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="lo"
        aria-label="Minimum price"
        :aria-valuetext="formatINR(lo)"
        class="range-thumb absolute inset-0 h-6 w-full"
        @input="onLo"
        @change="commit"
      />
      <input
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="hi"
        aria-label="Maximum price"
        :aria-valuetext="formatINR(hi)"
        class="range-thumb absolute inset-0 h-6 w-full"
        @input="onHi"
        @change="commit"
      />
    </div>
    <div class="mt-3 flex items-center justify-between text-sm font-semibold tabular-nums">
      <span>{{ formatINR(lo) }}</span>
      <span class="text-muted-ink">to</span>
      <span>{{ formatINR(hi) }}</span>
    </div>
  </div>
</template>
