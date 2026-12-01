/**
 * v-reveal — adds `.is-visible` when the element scrolls into view.
 *   v-reveal              → fade/rise (uses .reveal)
 *   v-reveal:image        → curtain image reveal (uses .img-reveal)
 *   v-reveal="120"        → delay in ms (for staggering)
 * Under prefers-reduced-motion the CSS shows content immediately.
 */
let observer

function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return observer
}

export const vReveal = {
  mounted(el, binding) {
    el.classList.add(binding.arg === 'image' ? 'img-reveal' : 'reveal')
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    const io = getObserver()
    if (io) io.observe(el)
    else el.classList.add('is-visible')
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
