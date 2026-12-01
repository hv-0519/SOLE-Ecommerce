// GitHub Pages has no server-side rewrites: refreshing /SOLE-Ecommerce/shop would
// return Pages' own 404. Pages serves 404.html for unknown paths, so a copy of the
// app shell there lets Vue Router take over and render the right page.
import { copyFileSync, existsSync } from 'node:fs'

if (!existsSync('dist/index.html')) {
  console.error('spa-fallback: dist/index.html not found — run vite build first')
  process.exit(1)
}
copyFileSync('dist/index.html', 'dist/404.html')
console.log('spa-fallback: dist/404.html written')
