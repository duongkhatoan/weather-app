import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // `@` is src, so a module's import path does not change when the file moves.
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
