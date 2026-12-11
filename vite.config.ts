import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // works on any sub-path (GitHub Pages, Modal static mount)
  plugins: [react(), tailwindcss()],
})
