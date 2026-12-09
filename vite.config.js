import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// SITE_URL (e.g. https://www.example.com) is read at build time for canonical / Open Graph URLs.
export default defineConfig({
  plugins: [react()],
  define: { __SITE_URL__: JSON.stringify((process.env.SITE_URL || '').replace(/\/$/, '')) },
  server: { port: 5173, open: true },
  preview: { port: 4173 },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 450,
    rollupOptions: {
      output: {
        // Stable vendor chunks cache well across deploys and keep the app chunk small
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (/framer-motion|motion-dom|motion-utils/.test(id)) return 'motion'
          if (/react-router|@remix-run/.test(id)) return 'router'
          if (/lucide-react/.test(id)) return 'icons'
          if (/react-dom|\/react\/|scheduler/.test(id)) return 'react'
          return undefined
        },
      },
    },
  },
})
