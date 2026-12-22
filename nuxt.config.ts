import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/eslint', '@pinia/nuxt'],
  devtools: { enabled: true },
  telemetry: false,

  // .env içindeki NUXT_PUBLIC_API_BASE bu değerin yerine geçer.
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:3001/api',
      // Değerler .env'deki NUXT_PUBLIC_FIREBASE_* değişkenlerinden gelir; koda yazılmaz.
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseStorageBucket: '',
      firebaseMessagingSenderId: '',
      firebaseAppId: '',
      // true: yerel Firebase emülatörüne bağlanır (npm run emulators)
      firebaseEmulator: false,
    },
  },

  // Katalog sayfaları arama motorları ve hızlı ilk açılış için sunucuda çizilir (SSR).
  // Sepet, favoriler ve hesap sayfaları kişiye özeldir; yalnızca tarayıcıda çizilir (CSR).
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
    // Bilgilendirme sayfaları: içerik nadiren değişir, build sırasında HTML üretilir (SSG).
    '/hakkimizda': { prerender: true },
    '/yardim': { prerender: true },
    '/iletisim': { prerender: true },
    '/iade-kosullari': { prerender: true },
    '/gizlilik-politikasi': { prerender: true },
    '/kullanim-kosullari': { prerender: true },
    '/sepet': { ssr: false },
    '/favoriler': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifremi-unuttum': { ssr: false },
    '/hesap/**': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis/**': { ssr: false },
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
