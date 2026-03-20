import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Allow importing `animation.css` from the parent repo folder.
    fs: {
      allow: ['..'],
    },
  },
})
