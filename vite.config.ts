import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// The deploy workflow sets BASE_PATH from the GitHub Pages settings:
// empty on a custom domain, "/portfolio" on asiandallas.github.io.
const basePath = (process.env.BASE_PATH ?? '').replace(/\/+$/, '')

export default defineConfig({
  base: `${basePath}/`,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
