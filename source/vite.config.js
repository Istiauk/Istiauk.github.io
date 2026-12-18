import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' lets the built site run from any folder, including GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: { modulePreload: false, assetsInlineLimit: 0, rollupOptions: { output: { entryFileNames: 'assets/site.js', assetFileNames: 'assets/[name][extname]' } } },
})
