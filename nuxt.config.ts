export default defineNuxtConfig({
  compatibilityDate: '2026-12-31',
  css: ['@fontsource/noto-nastaliq-urdu/400.css', '~/main.css'],
  runtimeConfig: {
    public: {
      // Nuxt reads NUXT_PUBLIC_TENSORPASS_SITE_KEY only because this key is declared here.
      tensorpassSiteKey: '',
    },
  },
  vue: {
    compilerOptions: { isCustomElement: tag => tag.startsWith('aiconnect-') },
  },
  typescript: { tsConfig: { compilerOptions: { allowImportingTsExtensions: true } } },
})
