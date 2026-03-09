import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  base: '/TentoTrucoPWA/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['fonts/**', 'images/**', 'assets/**'],
      manifest: {
        name: 'Marcador de Truco',
        short_name: 'Truco',
        description: 'Marcador de pontos para o jogo de Truco',
        theme_color: '#4C6AF0',
        background_color: '#ecf0f1',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/TentoTrucoPWA/',
        icons: [
          {
            src: 'assets/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: 'assets/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,otf,ttf,woff,woff2}'],
        globIgnores: ['**/adaptive-icon.png'],
      }
    })
  ],
});
