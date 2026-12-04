import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

// BASE_PATH vem do workflow do GitHub Pages (ex.: "/portfolio/").
// Localmente fica "/".
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [
    react(),
    {
      // GitHub Pages não conhece as rotas do React Router:
      // o 404.html igual ao index.html faz /projetos/... funcionar ao recarregar.
      name: 'spa-404-fallback',
      closeBundle() {
        const dist = resolve(__dirname, 'dist')
        copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
      },
    },
  ],
})
