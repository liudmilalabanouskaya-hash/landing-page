import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // The site lives at https://<user>.github.io/landing-page/, so files are served from this sub-folder
  base: '/landing-page/',
})
