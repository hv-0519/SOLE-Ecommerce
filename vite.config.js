import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// BASE_PATH is set by the GitHub Pages workflow to "/<repo-name>/".
// Locally it is unset, so dev and local builds serve from "/".
const base = process.env.BASE_PATH || '/'

export default defineConfig({
  base,
  plugins: [vue(), tailwindcss()],
  server: { port: 5173 },
})
