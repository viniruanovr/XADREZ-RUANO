import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 1200 },
  plugins: [VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'Xadrez Brazilian Core', short_name: 'Brazilian Core', lang: 'pt-BR',
      description: 'Xadrez 3D com peças de barro brasileiro.',
      display: 'standalone', background_color: '#f8e9cc', theme_color: '#f8e9cc', start_url: '.', scope: '.',
      icons: [
        { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    },
    workbox: { globPatterns: ['**/*.{js,css,html,png,webp,glb,json}'], maximumFileSizeToCacheInBytes: 6e6, ignoreURLParametersMatching: [/^sala$/] }
  })]
});
