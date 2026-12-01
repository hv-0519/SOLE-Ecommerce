<script setup>
/**
 * Light/dark toggle. Interaction from the 21st.dev "Animated Theme Toggle"
 * (johuniq, id 10448) and "Sliding Icon Theme Switch" (bundui, id 25201):
 * the icon for the *current* theme rotates out as the next one rotates in.
 * Rebuilt natively in Vue from the search descriptions (code retrieval failed,
 * see docs/integrations.md). No framer-motion, no next-themes.
 */
import { computed } from 'vue'
import { Moon, Sun } from 'lucide-vue-next'
import { useTheme } from '../../composables/useTheme'

const { theme, toggle } = useTheme()
const isDark = computed(() => theme.value === 'dark')
const label = computed(() => (isDark.value ? 'Switch to light theme' : 'Switch to dark theme'))
</script>

<template>
  <button type="button" class="icon-btn overflow-hidden" :aria-label="label" :title="label" @click="toggle">
    <Transition name="theme-icon" mode="out-in">
      <Moon v-if="isDark" key="moon" class="size-5" aria-hidden="true" />
      <Sun v-else key="sun" class="size-5" aria-hidden="true" />
    </Transition>
  </button>
</template>
