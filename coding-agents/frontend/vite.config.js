import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 4000,
    // Proxy API calls so CORS is never an issue in dev
    proxy: {
      '/products': {
        target: process.env.VITE_API_BASE_URL || 'http://localhost:9001',
        changeOrigin: true,
      },
    },
  },
})
