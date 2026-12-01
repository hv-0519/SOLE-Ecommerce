<script setup>
import { Check } from 'lucide-vue-next'
import PriceRange from './PriceRange.vue'
import { CATEGORIES, PRICE_MAX, PRICE_MIN, SIZES } from '../../data/catalog'

defineProps({ filters: { type: Object, required: true } })
</script>

<template>
  <div class="space-y-9">
    <fieldset>
      <legend class="mb-3 text-xs font-bold uppercase tracking-[0.18em]">Category</legend>
      <ul class="space-y-0.5">
        <li v-for="c in CATEGORIES" :key="c.slug">
          <label class="group flex min-h-11 items-center gap-3 text-sm">
            <input
              type="checkbox"
              class="peer sr-only"
              :checked="filters.state.value.categories.includes(c.slug)"
              @change="filters.toggleCategory(c.slug)"
            />
            <span
              class="grid size-5 place-items-center border border-line-strong transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
              aria-hidden="true"
            >
              <Check class="size-3.5 text-on-primary" />
            </span>
            <span class="flex-1 font-medium group-hover:text-accent">{{ c.label }}</span>
            <span class="tabular-nums text-muted-ink">{{ filters.categoryCounts.value[c.slug] }}</span>
          </label>
        </li>
      </ul>
    </fieldset>

    <fieldset>
      <legend class="mb-1 text-xs font-bold uppercase tracking-[0.18em]">Size (UK)</legend>
      <p class="mb-3 text-xs text-muted-ink">In-stock sizes · demo availability</p>
      <div class="grid grid-cols-5 gap-2">
        <label v-for="s in SIZES" :key="s" class="relative">
          <input
            type="checkbox"
            class="peer sr-only"
            :checked="filters.state.value.sizes.includes(s)"
            @change="filters.toggleSize(s)"
          />
          <span
            class="grid min-h-11 place-items-center border border-line text-sm font-semibold transition-colors hover:border-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
          >{{ s }}</span>
          <span class="sr-only">UK {{ s }}</span>
        </label>
      </div>
    </fieldset>

    <fieldset>
      <legend class="mb-4 text-xs font-bold uppercase tracking-[0.18em]">Price</legend>
      <PriceRange
        :min="PRICE_MIN"
        :max="PRICE_MAX"
        :from="filters.state.value.min"
        :to="filters.state.value.max"
        @change="(a, b) => filters.setPrice(a, b)"
      />
    </fieldset>

    <div class="border-t border-line pt-6 text-xs leading-relaxed text-muted-ink">
      <p class="font-semibold text-secondary">Why no brand filter?</p>
      <p class="mt-1">The source catalog has no verified brand information, so SOLE doesn't invent any.</p>
    </div>
  </div>
</template>
