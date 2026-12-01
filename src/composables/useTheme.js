import { readonly, ref } from 'vue'

const KEY = 'sole.theme'
const COLORS = { light: '#FAFAF9', dark: '#0C0A09' }
const media = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null

function readSaved() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

// The inline script in index.html has already applied the class; start from it.
const theme = ref(document.documentElement.classList.contains('dark') ? 'dark' : 'light')
const saved = ref(readSaved())

function apply(next, { animate = false } = {}) {
  const root = document.documentElement
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (animate && !reduce) {
    root.classList.add('theme-switching')
    setTimeout(() => root.classList.remove('theme-switching'), 320)
  }
  root.classList.toggle('dark', next === 'dark')
  root.style.colorScheme = next
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[next])
  theme.value = next
}

// Until the visitor picks a theme, keep following the system setting live.
media?.addEventListener('change', (e) => {
  if (!saved.value) apply(e.matches ? 'dark' : 'light', { animate: true })
})

// Keep several open tabs in sync.
window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return
  saved.value = readSaved()
  apply(saved.value || (media?.matches ? 'dark' : 'light'))
})

export function useTheme() {
  function setTheme(next) {
    saved.value = next
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* private mode: still switches for this visit */
    }
    apply(next, { animate: true })
  }
  const toggle = () => setTheme(theme.value === 'dark' ? 'light' : 'dark')
  return { theme: readonly(theme), toggle, setTheme }
}
