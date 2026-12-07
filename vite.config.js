import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

// BASE_PATH vem do workflow do GitHub Pages (ex.: "/portfolio/").
// Localmente fica "/".
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [
    react(),
    {
      // GitHub Pages não conhece as rotas do React Router:
      // cada rota ganha seu próprio index.html (responde 200, não 404),
      // e o 404.html igual ao index.html cobre qualquer outro endereço.
      name: 'spa-rotas-estaticas',
      closeBundle() {
        const dist = resolve(__dirname, 'dist')
        const index = resolve(dist, 'index.html')
        for (const rota of ['projetos/milky-moo', 'projetos/jmeter']) {
          mkdirSync(resolve(dist, rota), { recursive: true })
          copyFileSync(index, resolve(dist, rota, 'index.html'))
        }
        copyFileSync(index, resolve(dist, '404.html'))
      },
    },
  ],
})
