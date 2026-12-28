import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// aparece no menu, para saber qual versão está em cada aparelho
const VERSAO = new Date().toLocaleString('pt-BR', { timeZone: 'America/Campo_Grande', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', '');

export default defineConfig({
  define: { __VERSAO__: JSON.stringify(process.env.VERSAO || VERSAO) },
  base: './',
  build: { target: 'es2022', chunkSizeWarningLimit: 1200 },
  plugins: [VitePWA({
    registerType: 'prompt', // quem decide a hora de trocar é src/aparelho.js, para não recarregar no meio da partida
    manifest: {
      name: 'Xadrezim', short_name: 'Xadrezim', lang: 'pt-BR',
      description: 'Xadrez 3D com peças de barro brasileiro.',
      display: 'standalone', orientation: 'any', categories: ['games'], background_color: '#FF5470', theme_color: '#FF5470', start_url: './', scope: './',
      icons: [
        { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: 'icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    },
    // o motor da análise (6 MB) só é baixado por quem analisa, e fica guardado para funcionar sem internet
    workbox: { runtimeCaching: [{ urlPattern: /\.wasm$/, handler: 'CacheFirst', options: { cacheName: 'motor', expiration: { maxEntries: 2 } } }], clientsClaim: true, importScripts: ['troca.js'], globPatterns: ['**/*.{js,css,html,png,webp,glb,json,woff2}'], maximumFileSizeToCacheInBytes: 6e6, ignoreURLParametersMatching: [/^sala$/], navigateFallbackDenylist: [/\/android\//, /versao\.json/] }
  })]
});
