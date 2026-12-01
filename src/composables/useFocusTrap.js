import { nextTick, onBeforeUnmount, watch } from 'vue'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

let lockCount = 0

/**
 * Modal behaviour for drawers/dialogs: focus trap, Esc to close, body scroll
 * lock and focus restoration to the element that opened it.
 */
export function useFocusTrap(containerRef, openRef, onClose) {
  let previouslyFocused = null

  function onKeydown(e) {
    if (e.key === 'Escape') {
      e.stopPropagation()
      onClose()
      return
    }
    if (e.key !== 'Tab' || !containerRef.value) return
    const nodes = [...containerRef.value.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null)
    if (!nodes.length) return
    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  function lock() {
    if (lockCount++ === 0) {
      const gap = window.innerWidth - document.documentElement.clientWidth
      document.body.style.overflow = 'hidden'
      if (gap > 0) document.body.style.paddingRight = `${gap}px`
    }
  }
  function unlock() {
    if (--lockCount <= 0) {
      lockCount = 0
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
    }
  }

  watch(
    openRef,
    async (open, wasOpen) => {
      if (open) {
        previouslyFocused = document.activeElement
        lock()
        document.addEventListener('keydown', onKeydown)
        await nextTick()
        const target = containerRef.value?.querySelector('[data-autofocus]') || containerRef.value?.querySelector(FOCUSABLE)
        target?.focus({ preventScroll: true })
      } else if (wasOpen) {
        unlock()
        document.removeEventListener('keydown', onKeydown)
        if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus({ preventScroll: true })
      }
    },
    { immediate: true },
  )

  onBeforeUnmount(() => {
    if (openRef.value) unlock()
    document.removeEventListener('keydown', onKeydown)
  })
}
