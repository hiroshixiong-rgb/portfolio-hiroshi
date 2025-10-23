import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/portfolio-hiroshi/',
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: [
      '.manusvm.computer',
      '.manus.space'
    ]
  }
})
