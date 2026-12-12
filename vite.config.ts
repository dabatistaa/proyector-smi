import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Himnario SMI',
        short_name: 'Himnario',
        description: 'Proyección de himnos SMI',
        theme_color: '#0E1014',
        background_color: '#0E1014',
        display: 'standalone',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'google-fonts-cache', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'gstatic-fonts-cache', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
          {
            // Letras de la app (himnario.impartela.org/letras/v1/): abre con la copia guardada
            // y la actualiza en segundo plano; una corrección se ve la siguiente vez que se abre.
            // Para otro dominio Workbox exige que la expresión empiece en el inicio de la URL.
            urlPattern: /^https:\/\/himnario\.impartela\.org\/letras\/v1\/[^/]+\.json$/i,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'letras-cache' },
          },
        ],
      },
    }),
  ],
  server: {
    proxy: {
      '/letras': { target: 'https://himnario.impartela.org', changeOrigin: true },
    },
  },
})
