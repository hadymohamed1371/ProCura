import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    allowedHosts: ['travesti-manor-retention-eugene.trycloudflare.com'],
    proxy: {
      '/api': {
        target: 'https://vercelpro-production.up.railway.app',
        changeOrigin: true,
      },
    },
  },
})
