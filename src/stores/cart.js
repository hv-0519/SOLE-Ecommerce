import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { productById } from '../data/catalog'
import { loadJSON, saveJSON } from '../lib/format'

const KEY = 'sole.cart.v1'
export const MAX_QTY = 10
export const FREE_SHIPPING_FROM = 999 // demo threshold
export const SHIPPING_FEE = 49 // demo fee

export const useCartStore = defineStore('cart', () => {
  // Persisted shape: [{ id, size, qty }]. Drop anything that no longer exists.
  const lines = ref(
    loadJSON(KEY, []).filter(
      (l) => productById[l.id] && Number.isInteger(l.size) && Number.isInteger(l.qty) && l.qty > 0,
    ),
  )
  const drawerOpen = ref(false)
  const lastAdded = ref(null)

  watch(lines, (v) => saveJSON(KEY, v), { deep: true })

  const items = computed(() =>
    lines.value.map((l) => {
      const product = productById[l.id]
      return { ...l, key: `${l.id}:${l.size}`, product, lineTotal: product.price * l.qty }
    }),
  )
  const count = computed(() => lines.value.reduce((n, l) => n + l.qty, 0))
  const subtotal = computed(() => items.value.reduce((n, i) => n + i.lineTotal, 0))
  const shipping = computed(() => (subtotal.value === 0 || subtotal.value >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE))
  const total = computed(() => subtotal.value + shipping.value)
  const toFreeShipping = computed(() => Math.max(0, FREE_SHIPPING_FROM - subtotal.value))

  function find(id, size) {
    return lines.value.find((l) => l.id === id && l.size === size)
  }

  function add(id, size, qty = 1, { open = true } = {}) {
    const existing = find(id, size)
    if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + qty)
    else lines.value.unshift({ id, size, qty: Math.min(MAX_QTY, qty) })
    lastAdded.value = { id, size, at: Date.now() }
    if (open) drawerOpen.value = true
  }

  function setQty(id, size, qty) {
    const line = find(id, size)
    if (!line) return
    if (qty <= 0) remove(id, size)
    else line.qty = Math.min(MAX_QTY, qty)
  }

  function remove(id, size) {
    lines.value = lines.value.filter((l) => !(l.id === id && l.size === size))
  }

  function clear() {
    lines.value = []
  }

  return {
    lines, items, count, subtotal, shipping, total, toFreeShipping, drawerOpen, lastAdded,
    add, setQty, remove, clear,
  }
})
