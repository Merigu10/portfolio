import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages sirve 404.html en las rutas que no son un fichero (/portfolio/about):
// con una copia de index.html, la app arranca y muestra la página correcta.
const spaFallback = {
  name: 'spa-fallback',
  apply: 'build',
  closeBundle: () => copyFileSync('dist/index.html', 'dist/404.html'),
}

export default defineConfig({
  plugins: [react(), spaFallback],
  base: '/portfolio/',
})
