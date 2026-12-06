import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages : le site est publié sur https://<utilisateur>.github.io/<nom-du-dépôt>/
// - Avec GitHub Actions, la base est calculée automatiquement (variable VITE_BASE).
// - Avec `npm run deploy`, remplace "aprende-espanol" ci-dessous par le NOM EXACT de ton dépôt.
export default defineConfig({
  base: process.env.VITE_BASE || '/aprende-espanol/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/tests/setup.js',
    testTimeout: 20000,
  },
})
