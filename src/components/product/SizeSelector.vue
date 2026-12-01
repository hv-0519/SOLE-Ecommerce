<script setup>
defineProps({
  sizes: { type: Array, required: true },
  modelValue: { type: Number, default: null },
  error: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <fieldset :aria-describedby="error ? 'size-error' : 'size-hint'">
    <div class="mb-3 flex items-baseline justify-between">
      <legend class="text-sm font-bold">Select UK size</legend>
      <span id="size-hint" class="text-xs text-muted-ink">Demo availability</span>
    </div>
    <div class="grid grid-cols-5 gap-2">
      <label v-for="s in sizes" :key="s.size" class="relative">
        <input
          type="radio"
          name="size"
          class="peer sr-only"
          :value="s.size"
          :checked="modelValue === s.size"
          :disabled="!s.inStock"
          @change="emit('update:modelValue', s.size)"
        />
        <span
          class="grid min-h-12 place-items-center border text-sm font-semibold transition-colors duration-150 peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent peer-disabled:cursor-not-allowed peer-disabled:bg-muted peer-disabled:text-line-strong peer-disabled:line-through"
          :class="error ? 'border-danger' : 'border-line hover:border-primary'"
        >{{ s.size }}</span>
        <span class="sr-only">UK {{ s.size }}{{ s.inStock ? '' : ', sold out' }}</span>
      </label>
    </div>
    <p v-if="error" id="size-error" class="mt-2 text-sm font-semibold text-danger" role="alert">{{ error }}</p>
  </fieldset>
</template>
