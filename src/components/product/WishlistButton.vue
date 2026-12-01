<script setup>
import { ref } from 'vue'
import { Heart } from 'lucide-vue-next'
import { useWishlistStore } from '../../stores/wishlist'
import { useUiStore } from '../../stores/ui'

const props = defineProps({
  product: { type: Object, required: true },
  variant: { type: String, default: 'overlay' }, // overlay | outline
})
const wishlist = useWishlistStore()
const ui = useUiStore()
const popping = ref(false)

function toggle(e) {
  e.preventDefault()
  e.stopPropagation()
  const saved = wishlist.toggle(props.product.id)
  popping.value = false
  requestAnimationFrame(() => (popping.value = saved))
  ui.toast(saved ? `Saved ${props.product.name} to your wishlist` : `Removed ${props.product.name} from your wishlist`, {
    action: saved ? { label: 'View', to: '/wishlist' } : null,
  })
}
</script>

<template>
  <button
    type="button"
    :aria-pressed="wishlist.has(product.id)"
    :aria-label="wishlist.has(product.id) ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`"
    :class="
      variant === 'overlay'
        ? 'grid size-11 place-items-center rounded-full bg-surface/95 text-primary transition-colors duration-200 hover:bg-surface hover:text-accent'
        : 'inline-flex min-h-12 items-center justify-center gap-2 border border-line px-5 text-sm font-semibold transition-colors duration-200 hover:border-primary'
    "
    @click="toggle"
  >
    <Heart
      class="size-5"
      :class="[wishlist.has(product.id) ? 'fill-accent text-accent' : '', popping ? 'animate-pop' : '']"
      aria-hidden="true"
      @animationend="popping = false"
    />
    <span v-if="variant !== 'overlay'">{{ wishlist.has(product.id) ? 'Saved' : 'Save' }}</span>
  </button>
</template>
