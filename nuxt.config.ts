// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/tailwindcss',
    '@nuxt/content',
    '@vueuse/nuxt',
    '~/modules/sitemap'
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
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
  nitro: {
    prerender: {
      // Not linked from the site yet (the AI agents are in beta): the app links them; subpages follow from here
      routes: ['/docs/ai-agents/']
    }
  },
  sitemap: {
    hostname: 'https://antares-sql.app'
  }
})
