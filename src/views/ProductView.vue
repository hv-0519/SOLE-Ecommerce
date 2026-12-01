<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Check, ShoppingBag, Truck, RotateCcw, Info } from 'lucide-vue-next'
import ProductGallery from '../components/product/ProductGallery.vue'
import SizeSelector from '../components/product/SizeSelector.vue'
import QuantityStepper from '../components/product/QuantityStepper.vue'
import WishlistButton from '../components/product/WishlistButton.vue'
import AccordionItem from '../components/ui/AccordionItem.vue'
import ProductGrid from '../components/product/ProductGrid.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import { productById, relatedTo } from '../data/catalog'
import { formatINR } from '../lib/format'
import { useCartStore, MAX_QTY, FREE_SHIPPING_FROM } from '../stores/cart'
import { useUiStore } from '../stores/ui'

const route = useRoute()
const cart = useCartStore()
const ui = useUiStore()

const product = computed(() => productById[route.params.id])
const related = computed(() => relatedTo(product.value, 4))
const images = computed(() => {
  const p = product.value
  return [
    { src: p.images.main, alt: `${p.name} — all ${p.colorways} colourways on turf`, label: `Full line-up · ${p.colorways} colourways` },
    ...p.images.details.map((src, i) => ({
      src,
      alt: `${p.name} — detail view ${i + 1}`,
      label: `Detail ${i + 1} · ${['left', 'centre', 'right'][i]} of the line-up`,
    })),
  ]
})

const size = ref(null)
const qty = ref(1)
const sizeError = ref('')
const added = ref(false)
let t

function addToBag() {
  if (!size.value) {
    sizeError.value = 'Please choose a size first.'
    return
  }
  cart.add(product.value.id, size.value, qty.value)
  added.value = true
  clearTimeout(t)
  t = setTimeout(() => (added.value = false), 1800)
}
function pickSize(v) {
  size.value = v
  sizeError.value = ''
}
</script>

<template>
  <div>
    <div class="container-x pt-6 lg:pt-10">
      <nav aria-label="Breadcrumb" class="mb-6 text-sm text-muted-ink">
        <RouterLink to="/" class="link-underline">Home</RouterLink>
        <span aria-hidden="true" class="mx-2">/</span>
        <RouterLink :to="{ name: 'shop', query: { cat: product.category } }" class="link-underline">{{ product.categoryLabel }}</RouterLink>
        <span aria-hidden="true" class="mx-2">/</span>
        <span aria-current="page" class="text-primary">{{ product.name }}</span>
      </nav>

      <div class="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div class="min-w-0 lg:col-span-7 xl:col-span-8">
          <ProductGallery :key="product.id" :images="images" />
        </div>

        <div class="min-w-0 lg:col-span-5 xl:col-span-4">
          <div class="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <p class="eyebrow">{{ product.categoryLabel }} · {{ product.colorways }} colourways</p>
            <h1 class="mt-3 text-[clamp(2rem,9vw,3rem)] font-bold">{{ product.name }}</h1>
            <p class="mt-4 text-3xl font-bold tabular-nums">{{ formatINR(product.price) }}</p>
            <p class="mt-1 text-xs text-muted-ink">Price as marked on the source catalog photo · incl. of all taxes (demo)</p>

            <p class="mt-6 leading-relaxed text-secondary">{{ product.description }}</p>
            <p class="mt-3 flex items-start gap-2 text-xs text-muted-ink">
              <Info class="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              Name and description are demo copy. The photo shows every colourway available for this style.
            </p>

            <div class="mt-8">
              <SizeSelector :sizes="product.sizes" :model-value="size" :error="sizeError" @update:model-value="pickSize" />
            </div>

            <div class="mt-6 flex items-end gap-3">
              <div>
                <span class="mb-2 block text-sm font-bold" id="qty-label">Quantity</span>
                <QuantityStepper v-model="qty" :max="MAX_QTY" label="Quantity" />
              </div>
            </div>

            <div class="mt-6 grid grid-cols-[1fr_auto] gap-3">
              <button
                type="button"
                class="btn min-h-14 text-base transition-colors"
                :class="added ? 'bg-success text-on-success' : 'bg-primary text-on-primary hover:bg-accent hover:text-on-accent'"
                @click="addToBag"
              >
                <template v-if="added"><Check class="size-5" aria-hidden="true" /> Added to bag</template>
                <template v-else><ShoppingBag class="size-5" aria-hidden="true" /> <span class="whitespace-nowrap">Add to bag<span class="hidden min-[400px]:inline"> · {{ formatINR(product.price * qty) }}</span></span></template>
              </button>
              <WishlistButton :product="product" variant="outline" class="min-h-14" />
            </div>
            <p class="sr-only" aria-live="polite">{{ added ? `${product.name} added to bag` : '' }}</p>

            <ul class="mt-8 space-y-3 border-y border-line py-6 text-sm">
              <li class="flex items-center gap-3">
                <Truck class="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>Free delivery over {{ formatINR(FREE_SHIPPING_FROM) }} <span class="demo-tag ml-1">Demo</span></span>
              </li>
              <li class="flex items-center gap-3">
                <RotateCcw class="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>7-day size exchanges <span class="demo-tag ml-1">Demo</span></span>
              </li>
            </ul>

            <div class="mt-2">
              <AccordionItem title="Product details" open>
                <ul class="list-disc space-y-1 pl-5">
                  <li>Silhouette: {{ product.categoryLabel }}</li>
                  <li>{{ product.colorways }} colourways, all shown in the main photo</li>
                  <li>Style code: {{ product.id.toUpperCase() }}</li>
                  <li>{{ product.materials }} <em>(demo copy)</em></li>
                </ul>
              </AccordionItem>
              <AccordionItem title="Size & fit (demo)">
                Available in UK 6–10, following the size runs in the supplier catalog. Per-size stock shown here is simulated for the demo. If you're between sizes, we'd suggest going up half a size.
              </AccordionItem>
              <AccordionItem title="Delivery & returns (demo)">
                <p><strong>Demo content — no real deliveries are made.</strong></p>
                <p class="mt-2">Standard delivery in 3–6 working days, free on orders over {{ formatINR(FREE_SHIPPING_FROM) }}; otherwise ₹49. Express delivery in 1–2 working days. Unworn pairs can be exchanged within 7 days.</p>
              </AccordionItem>
              <AccordionItem title="Care">
                Wipe with a soft damp cloth. Air-dry away from direct heat. Use a suede brush on suede-finish panels. <em>(General guidance.)</em>
              </AccordionItem>
            </div>
          </div>
        </div>
      </div>
    </div>

    <section v-if="related.length" class="container-x mt-24" aria-label="Related products">
      <SectionHeading eyebrow="You may also like" :title="`More ${product.categoryLabel}`" :to="{ name: 'shop', query: { cat: product.category } }" />
      <ProductGrid :products="related" />
    </section>
  </div>
</template>
