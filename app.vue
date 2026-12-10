<template>
  <div class="dark min-h-screen dark:bg-gray-900">
    <!-- Full-screen tools (e.g. the theme editor) opt out of the header and footer with definePageMeta({ bare: true }) -->
    <NuxtPage v-if="route.meta.bare" />
    <BasePageContainer v-else>
      <NuxtPage />
    </BasePageContainer>
  </div>
</template>

<script setup lang="ts">
import AOS from 'aos'
import 'aos/dist/aos.css'
import '@/assets/scss/main.scss'
import BasePageContainer from './components/BasePageContainer.vue'

const route = useRoute()
const { t, locale } = useI18n()

const siteUrl = 'https://antares-sql.app'
const description = computed(() => t('meta.description'))

// <html lang>, canonical, hreflang alternates (x-default is English), og:url and og:locale of the current language
const localeHead = useLocaleHead()

const structuredData = computed(() => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Antares SQL',
  description: description.value,
  inLanguage: locale.value,
  url: `${siteUrl}/`,
  image: `${siteUrl}/images/og.png`,
  downloadUrl: `${siteUrl}/downloads/`,
  operatingSystem: 'Windows, Linux, macOS',
  applicationCategory: 'DeveloperApplication',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  },
  sameAs: [
    'https://antares-sql.app',
    'https://github.com/antares-sql/antares'
  ],
  license: 'https://github.com/antares-sql/antares/blob/master/LICENSE',
  author: {
    '@type': 'Person',
    givenName: 'Fabio',
    familyName: 'Di Stasio',
    birthDate: '1986-02-28',
    sameAs: [
      'https://github.com/Fabio286',
      'https://fabiodistasio.it',
      'https://www.linkedin.com/in/distasiofabio/'
    ]
  }
}))

// The English home comes without its trailing slash: link the URL GitHub Pages serves
const withRootSlash = (url: unknown) => url === siteUrl ? `${siteUrl}/` : url

useHead({
  htmlAttrs: () => localeHead.value.htmlAttrs,
  link: () => localeHead.value.link.map(link => ({ ...link, href: withRootSlash(link.href) })),
  meta: () => localeHead.value.meta.map(meta => ({ ...meta, content: withRootSlash(meta.content) })),
  script: [
    {
      type: 'application/ld+json',
      children: structuredData
    },
    {
      async: true,
      defer: true,
      src: 'https://buttons.github.io/buttons.js'
    }
  ]
})

// Defaults for link previews; pages override the description and the titles
useSeoMeta({
  description,
  ogDescription: description,
  ogSiteName: 'Antares SQL',
  ogType: 'website',
  ogImage: 'https://antares-sql.app/images/og.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => t('meta.ogImageAlt'),
  twitterCard: 'summary_large_image'
})

onMounted(() => {
  AOS.init({
    once: true,
    disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
})
</script>
