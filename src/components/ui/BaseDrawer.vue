<script setup>
/**
 * Side drawer. Pattern from 21st.dev "Drawer" by ddoemonn (id 23558):
 * slides from left/right over a scrim, locks scroll, traps focus — re-built
 * natively in Vue (no Vaul/Radix) on top of useFocusTrap.
 */
import { ref, toRef, useId } from 'vue'
import { X } from 'lucide-vue-next'
import { useFocusTrap } from '../../composables/useFocusTrap'

const props = defineProps({
  open: { type: Boolean, required: true },
  side: { type: String, default: 'right' },
  title: { type: String, required: true },
  widthClass: { type: String, default: 'w-full sm:max-w-md' },
})
const emit = defineEmits(['close'])
const panel = ref(null)
const titleId = useId()

useFocusTrap(panel, toRef(props, 'open'), () => emit('close'))
</script>

<template>
  <Teleport to="body">
    <Transition name="scrim">
      <div v-if="open" class="fixed inset-0 z-[60] bg-primary/50" aria-hidden="true" @click="emit('close')" />
    </Transition>
    <Transition :name="side === 'right' ? 'slide-right' : 'slide-left'">
      <div
        v-if="open"
        ref="panel"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        class="fixed inset-y-0 z-[70] flex flex-col bg-bg"
        :class="[side === 'right' ? 'right-0' : 'left-0', widthClass]"
      >
        <header class="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
          <h2 :id="titleId" class="text-lg font-bold">
            <slot name="title">{{ title }}</slot>
          </h2>
          <button type="button" class="icon-btn -mr-2" aria-label="Close" @click="emit('close')">
            <X class="size-5" aria-hidden="true" />
          </button>
        </header>
        <div class="flex-1 overflow-y-auto overscroll-contain">
          <slot />
        </div>
        <footer v-if="$slots.footer" class="border-t border-line bg-surface px-5 py-5 sm:px-6">
          <slot name="footer" />
        </footer>
      </div>
    </Transition>
  </Teleport>
</template>
