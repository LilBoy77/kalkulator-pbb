import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/kalkulator-pbb/', // <-- Sesuaikan dengan nama repository GitHub kamu!
  plugins: [
    react(),
    tailwindcss(),
  ],
})