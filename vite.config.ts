import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Multi-page build so / and /showcase/ work natively on GitHub Pages (linhtv.io.vn)
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        showcase: 'showcase/index.html',
      },
    },
  },
})
