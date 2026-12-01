import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { productById } from '../data/catalog'
import { loadJSON, saveJSON } from '../lib/format'

const KEY = 'sole.wishlist.v1'

export const useWishlistStore = defineStore('wishlist', () => {
  const ids = ref(loadJSON(KEY, []).filter((id) => productById[id]))
  watch(ids, (v) => saveJSON(KEY, v), { deep: true })

  const products = computed(() => ids.value.map((id) => productById[id]))
  const count = computed(() => ids.value.length)
  const has = (id) => ids.value.includes(id)

  /** Returns true when the product is now saved. */
  function toggle(id) {
    if (has(id)) {
      ids.value = ids.value.filter((x) => x !== id)
      return false
    }
    ids.value = [id, ...ids.value]
    return true
  }

  function remove(id) {
    ids.value = ids.value.filter((x) => x !== id)
  }

  return { ids, products, count, has, toggle, remove }
})
