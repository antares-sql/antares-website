<template>
  <main>
    <BasePageContent v-if="page">
      <!-- Guides under /docs get the docs menu beside the page -->
      <div class="pb-20 text-gray-50" :class="{ 'grid grid-cols-[minmax(0,1fr)] gap-8 pt-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12 lg:pt-16': isDoc }">
        <DocsSidebar v-if="isDoc" />
        <div>
          <div class="px-1" :class="isDoc ? 'pb-10 lg:pb-12' : 'py-12 lg:py-16'">
            <p v-if="isDoc" class="mb-3 text-sm font-bold uppercase tracking-widest text-accent-500">
              {{ t('docs.title') }}
            </p>
            <h1 class="text-4xl font-bold sm:text-5xl">
              {{ page.fullTitle || page.title }}
            </h1>
          </div>
          <div v-if="nextRelease" class="mb-6 flex gap-4 rounded-2xl bg-accent-600/10 p-5 text-gray-200 ring-1 ring-accent-500/30">
            <InfoCircleIcon class="mt-0.5 shrink-0 text-accent-500" />
            <p class="text-lg">
              <b class="text-gray-50">{{ t('docs.nextRelease.title') }}</b>
              <i18n-t keypath="docs.nextRelease.text" scope="global">
                <template #downloads>
                  <NuxtLink :to="localePath('/downloads')" class="text-accent-500 hover:underline">{{ t('docs.nextRelease.downloads') }}</NuxtLink>
                </template>
              </i18n-t>
            </p>
          </div>
          <ContentRenderer
            class="prose prose-invert max-w-none rounded-3xl bg-surface p-8 ring-1 ring-white/5 lg:p-12"
            :value="page"
          />
        </div>
      </div>
    </BasePageContent>
    <NotFound v-else />
  </main>
</template>
<script setup lang="ts">
import { InfoCircleIcon } from 'vue-tabler-icons'
import NotFound from '~/components/NotFound.vue'

const route = useRoute()
const { t, locale, defaultLocale } = useI18n()
const localePath = useLocalePath()

// GitHub Pages serves the pages at /about/, the content paths have no trailing slash.
// Translations live under content/<locale>/, so the localized path (/it/about) is also the content path.
const path = route.path.replace(/(.)\/$/, '$1')
const prefix = locale.value === defaultLocale ? '' : `/${locale.value}`
const englishPath = path.slice(prefix.length) || '/'
const isDoc = englishPath.startsWith('/docs/')
const nextRelease = isNextRelease(englishPath)

// Redirect old pages
const redirects: Record<string, string> = {
  '/download.html': '/downloads/',
  '/privacy.html': '/_privacy/'
}
if (redirects[path]) {
  await navigateTo(redirects[path], { redirectCode: 301 })
}

// A page not translated yet shows the English text, kept out of the index in favor of the English URL
const { data: result } = await useAsyncData(`page-${path}`, async () => {
  const translated = await queryCollection('pages').path(path).first()
  if (translated || !prefix) {
    return { page: translated, fallback: false }
  }
  return { page: await queryCollection('pages').path(englishPath).first(), fallback: true }
})
const page = computed(() => result.value?.page)

if (result.value?.fallback && page.value) {
  useHead({
    meta: [{ name: 'robots', content: 'noindex' }]
  })
}

useSeoMeta({
  title: () => page.value?.head?.title || page.value?.title,
  ogTitle: () => page.value?.fullTitle || page.value?.title,
  description: () => page.value?.description || undefined,
  ogDescription: () => page.value?.description || undefined
})
</script>
<style lang="scss">
.prose {
  a {
    text-decoration: none!important;
  }

  :not(h2) a {
    color: theme('colors.accent.500');
  }

  p {
    font-size: 1.2rem;
  }

  // Inline code as a chip, without the backticks added by the typography plugin
  :not(pre) > code {
    padding: 0.1em 0.35em;
    border-radius: 0.3em;
    font-weight: 500;
    background: rgb(255 255 255 / 8%);

    &::before,
    &::after {
      content: none;
    }
  }
}
</style>
