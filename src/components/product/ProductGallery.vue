<script setup>
/**
 * Product gallery. Adapted from 21st.dev "Thumbnail image viewer" by
 * ibrandify (id 37501): tablist of thumbnails with Arrow/Home/End keys,
 * 01/04 counter, prev/next on the stage and a polite live caption.
 * Extended with pointer-follow zoom (desktop) and a full-screen lightbox.
 */
import { computed, ref, useId } from 'vue'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-vue-next'
import { useFocusTrap } from '../../composables/useFocusTrap'

const props = defineProps({
  images: { type: Array, required: true }, // [{ src, alt, label }]
})
const id = useId()
const placeholder = `${import.meta.env.BASE_URL}placeholder.svg`
const active = ref(0)
const tabs = ref(null)
const current = computed(() => props.images[active.value])
const pad = (n) => String(n).padStart(2, '0')

function choose(n, focus = false) {
  active.value = (n + props.images.length) % props.images.length
  if (focus) tabs.value?.querySelectorAll('button')[active.value]?.focus()
}
function onKey(e) {
  const map = { ArrowRight: active.value + 1, ArrowLeft: active.value - 1, Home: 0, End: props.images.length - 1 }
  if (!(e.key in map)) return
  e.preventDefault()
  choose(map[e.key], true)
}

// Hover zoom (fine pointers only)
const zoom = ref(false)
const origin = ref('50% 50%')
function onMove(e) {
  if (e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  origin.value = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`
  zoom.value = true
}

// Lightbox
const lightbox = ref(false)
const lb = ref(null)
useFocusTrap(lb, lightbox, () => (lightbox.value = false))
function lbKey(e) {
  if (e.key === 'ArrowRight') choose(active.value + 1)
  if (e.key === 'ArrowLeft') choose(active.value - 1)
}
</script>

<template>
  <div class="min-w-0 lg:grid lg:grid-cols-[88px_1fr] lg:gap-4">
    <!-- Stage -->
    <div class="min-w-0 lg:order-2">
      <div
        :id="`${id}-panel`"
        role="tabpanel"
        :aria-labelledby="`${id}-tab-${active}`"
        class="group relative aspect-square overflow-hidden bg-muted sm:aspect-[4/3]"
      >
        <button
          type="button"
          class="absolute inset-0 block h-full w-full cursor-zoom-in"
          :aria-label="`Enlarge image: ${current.alt}`"
          @pointermove="onMove"
          @pointerleave="zoom = false"
          @click="lightbox = true"
        >
          <Transition name="scrim" mode="out-in">
            <img
              :key="current.src"
              :src="current.src"
              :alt="current.alt"
              width="1400"
              height="1050"
              draggable="false"
              class="h-full w-full select-none object-cover transition-transform duration-300 ease-out"
              :style="{ transformOrigin: origin, transform: zoom ? 'scale(1.9)' : 'scale(1)' }"
              @error="($event.target.src = placeholder)"
            />
          </Transition>
        </button>
        <span class="pointer-events-none absolute left-4 top-4 bg-surface/95 px-2.5 py-1 font-mono text-xs font-semibold tabular-nums">
          {{ pad(active + 1) }} <span class="font-normal text-muted-ink">/ {{ pad(images.length) }}</span>
        </span>
        <span class="pointer-events-none absolute right-4 top-4 hidden items-center gap-1.5 bg-surface/95 px-2.5 py-1 text-xs font-semibold md:flex">
          <ZoomIn class="size-3.5" aria-hidden="true" /> Hover to zoom · click to enlarge
        </span>
        <div class="absolute bottom-4 right-4 flex gap-2">
          <button type="button" class="grid size-11 place-items-center rounded-full bg-surface/95 transition-colors hover:bg-primary hover:text-on-primary" aria-label="Previous image" @click="choose(active - 1)">
            <ChevronLeft class="size-5" aria-hidden="true" />
          </button>
          <button type="button" class="grid size-11 place-items-center rounded-full bg-surface/95 transition-colors hover:bg-primary hover:text-on-primary" aria-label="Next image" @click="choose(active + 1)">
            <ChevronRight class="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <p class="mt-3 text-sm text-muted-ink" aria-live="polite">{{ current.label }}</p>
    </div>

    <!-- Thumbnails -->
    <div
      ref="tabs"
      role="tablist"
      aria-label="Product images"
      aria-orientation="vertical"
      class="no-scrollbar mt-4 flex gap-3 overflow-x-auto lg:order-1 lg:mt-0 lg:flex-col"
      @keydown="onKey"
    >
      <button
        v-for="(im, i) in images"
        :id="`${id}-tab-${i}`"
        :key="im.src"
        type="button"
        role="tab"
        :aria-selected="active === i"
        :aria-controls="`${id}-panel`"
        :aria-label="im.label"
        :tabindex="active === i ? 0 : -1"
        class="relative aspect-square w-20 shrink-0 overflow-hidden bg-muted transition-opacity duration-200 lg:w-full"
        :class="active === i ? 'opacity-100 outline-2 outline-offset-2 outline-primary' : 'opacity-60 hover:opacity-100'"
        style="outline-style: solid"
        @click="choose(i)"
      >
        <img :src="im.src" alt="" width="88" height="88" loading="lazy" class="h-full w-full object-cover" />
      </button>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition name="scrim">
        <div
          v-if="lightbox"
          ref="lb"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product image"
          class="fixed inset-0 z-[90] flex flex-col bg-black/92 text-white"
          @keydown="lbKey"
        >
          <div class="flex items-center justify-between px-4 py-3 sm:px-6">
            <span class="font-mono text-sm tabular-nums">{{ pad(active + 1) }} / {{ pad(images.length) }}</span>
            <button type="button" class="grid size-11 place-items-center rounded-full hover:bg-white/10" aria-label="Close enlarged image" data-autofocus @click="lightbox = false">
              <X class="size-6" aria-hidden="true" />
            </button>
          </div>
          <div class="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16">
            <img :src="current.src" :alt="current.alt" class="max-h-full max-w-full object-contain" />
            <button type="button" class="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:left-4" aria-label="Previous image" @click="choose(active - 1)">
              <ChevronLeft class="size-6" aria-hidden="true" />
            </button>
            <button type="button" class="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:right-4" aria-label="Next image" @click="choose(active + 1)">
              <ChevronRight class="size-6" aria-hidden="true" />
            </button>
          </div>
          <p class="px-6 pb-5 text-center text-sm text-white/80">{{ current.label }} · use ← → keys</p>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
