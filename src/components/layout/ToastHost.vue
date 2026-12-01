<script setup>
import { useRouter } from 'vue-router'
import { CheckCircle2, X } from 'lucide-vue-next'
import { useUiStore } from '../../stores/ui'
import { useCartStore } from '../../stores/cart'

const ui = useUiStore()
const cart = useCartStore()
const router = useRouter()

function run(t) {
  if (t.action?.to) router.push(t.action.to)
  if (t.action?.open === 'cart') cart.drawerOpen = true
  ui.dismiss(t.id)
}
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 bottom-4 z-[80] flex flex-col items-center gap-2 px-4 sm:bottom-6" role="status" aria-live="polite">
    <TransitionGroup name="toast">
      <div
        v-for="t in ui.toasts"
        :key="t.id"
        class="pointer-events-auto flex w-full max-w-md items-center gap-3 bg-inverse py-3 pl-4 pr-2 text-sm text-white shadow-lg"
      >
        <CheckCircle2 class="size-5 shrink-0 text-accent" aria-hidden="true" />
        <span class="flex-1">{{ t.message }}</span>
        <button v-if="t.action" type="button" class="min-h-10 px-3 font-semibold underline underline-offset-4 hover:text-accent" @click="run(t)">
          {{ t.action.label }}
        </button>
        <button type="button" class="grid size-10 place-items-center text-white/70 hover:text-white" aria-label="Dismiss" @click="ui.dismiss(t.id)">
          <X class="size-4" aria-hidden="true" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>
