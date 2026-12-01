import { defineStore } from 'pinia'
import { ref } from 'vue'

let nextId = 1

export const useUiStore = defineStore('ui', () => {
  const menuOpen = ref(false)
  const searchOpen = ref(false)
  const toasts = ref([])

  function toast(message, { tone = 'default', action = null, timeout = 3200 } = {}) {
    const id = nextId++
    toasts.value.push({ id, message, tone, action })
    setTimeout(() => dismiss(id), timeout)
  }

  function dismiss(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return { menuOpen, searchOpen, toasts, toast, dismiss }
})
