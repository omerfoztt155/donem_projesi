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

  // Katalog sayfaları arama motorları ve hızlı ilk açılış için sunucuda çizilir (SSR).
  // Sepet ve favoriler kişiye özeldir; yalnızca tarayıcıda çizilir (CSR).
  routeRules: {
    '/': { ssr: true },
    '/kadin': { ssr: true },
    '/erkek': { ssr: true },
    '/cocuk': { ssr: true },
    '/kategori/**': { ssr: true },
    '/kampanya/**': { ssr: true },
    '/marka/**': { ssr: true },
    '/arama': { ssr: true },
    '/urun/**': { ssr: true },
    '/sepet': { ssr: false },
    '/favoriler': { ssr: false },
  },

  css: ['@fontsource/stix-two-text/500-italic.css', '~/assets/css/main.css'],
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
      title: 'Koyverse',
      link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    },
  },
})
