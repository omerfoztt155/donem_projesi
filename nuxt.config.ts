import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/eslint', '@pinia/nuxt'],
  devtools: { enabled: true },
  telemetry: false,

  // .env içindeki NUXT_PUBLIC_API_BASE bu değerin yerine geçer.
  runtimeConfig: {
    public: { apiBase: 'http://localhost:3001/api' },
  },

  css: [
    '@fontsource-variable/inter/index.css',
    '@fontsource/chakra-petch/600.css',
    '@fontsource/chakra-petch/700.css',
    '~/assets/css/main.css',
  ],
  vite: { plugins: [tailwindcss()] },

  // Statik sayfalar routeRules ile tek tek seçilecek; menüdeki SSR sayfaları taranmasın.
  nitro: { prerender: { crawlLinks: false } },

  // Bileşenler klasör ön eki olmadan kullanılır: <BaseButton>, <AtomsBaseButton> değil.
  components: [{ path: '~/components', pathPrefix: false }],

  typescript: {
    strict: true,
    typeCheck: true,
    // API'nin kendi tsconfig dosyası var; Nuxt onu ayrıca denetlemesin.
    tsConfig: { exclude: ['../api'] },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | Koyverse',
    },
  },
})
