// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/tailwindcss',
    '@nuxt/content',
    '@vueuse/nuxt',
    '@nuxtjs/i18n',
    '~/modules/sitemap'
  ],
  app: {
    head: {
      // lang, canonical and hreflang links come from useLocaleHead() in app.vue
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  compatibilityDate: '2026-11-22',
  experimental: {
    defaults: {
      // GitHub Pages answers /downloads with a 301 to /downloads/: link the final URL directly
      nuxtLink: { trailingSlash: 'append' }
    }
  },
  postcss: {
    plugins: {
      // Not used (nesting is handled by Sass) and not loadable as ESM from Tailwind v3
      'tailwindcss/nesting': false
    }
  },
  eslint: {
    config: {
      stylistic: false
    }
  },
  tailwindcss: {
    // Tailwind directives live in assets/scss/main.scss
    cssPath: false
  },
  i18n: {
    // English at the root (/downloads/), the other languages under their prefix (/it/downloads/)
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    baseUrl: 'https://antares-sql.app',
    // GitHub Pages serves every page at its trailing-slash URL: canonical and hreflang links point there
    trailingSlash: true,
    locales: [
      { code: 'en', language: 'en', name: 'English', file: 'en.json' },
      { code: 'de', language: 'de', name: 'Deutsch', file: 'de.json' },
      { code: 'es', language: 'es', name: 'Español', file: 'es.json' },
      { code: 'fr', language: 'fr', name: 'Français', file: 'fr.json' },
      { code: 'it', language: 'it', name: 'Italiano', file: 'it.json' },
      { code: 'pt', language: 'pt-BR', name: 'Português', file: 'pt.json' }
    ],
    // No automatic redirect: it needs a cookie (the privacy policy promises none) and every URL stays one language for crawlers
    detectBrowserLanguage: false,
    // Some messages hold trusted markup (line breaks, bold), rendered with v-html
    compilation: { strictMessage: false }
  },
  sitemap: {
    hostname: 'https://antares-sql.app'
  }
})
