export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/eslint'],
  devtools: { enabled: true },
  telemetry: false,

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
