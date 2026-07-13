import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 4200,
    proxy: {
      '/api/services/form-builder': {
        target: 'http://3.6.68.94',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      '^/api/.*': {
        target: 'https://gwd.amigotechno.in',
        changeOrigin: true,
      }
    }
  }
})
