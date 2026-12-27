<template>
  <footer id="app-footer" class="border-t border-white/5 bg-surface text-gray-300">
    <div class="mx-auto grid max-w-screen-xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:px-8">
      <div class="space-y-3">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-3 text-gray-50">
          <img src="~/assets/images/logo.png" class="h-8" alt="">
          <span class="text-lg font-semibold">Antares SQL</span>
        </NuxtLink>
        <p class="max-w-xs text-sm">
          {{ t('footer.tagline') }}
        </p>
        <nav :aria-label="t('nav.language')" class="flex pt-2">
          <LanguageSwitcher variant="footer" />
        </nav>
        <!-- Fixed height: the button loads in the browser -->
        <div class="h-9 pt-2 leading-none">
          <GithubButton :href="GITHUB_URL" data-show-count="true" data-size="large">
            Star
          </GithubButton>
        </div>
      </div>
      <nav v-for="column in columns" :key="column.title" :aria-label="column.title" class="space-y-3">
        <h2 class="text-sm font-bold uppercase tracking-widest text-gray-50">
          {{ column.title }}
        </h2>
        <ul class="space-y-2 text-sm">
          <li v-for="link in column.links" :key="link.title">
            <NuxtLink v-if="link.to.startsWith('/')" :to="link.to" class="transition hover:text-accent-500">
              {{ link.title }}
            </NuxtLink>
            <a v-else :href="link.to" target="_blank" rel="noopener" class="transition hover:text-accent-500">{{ link.title }}</a>
          </li>
        </ul>
      </nav>
    </div>
    <div class="border-t border-white/5">
      <div class="mx-auto flex max-w-screen-xl flex-wrap justify-between gap-2 p-4 text-sm lg:px-8">
        <i18n-t keypath="footer.by" tag="span" scope="global">
          <template #app>
            <span class="font-bold text-gray-50">Antares</span>
          </template>
          <template #author>
            <a href="https://fabiodistasio.it" rel="author" class="font-bold text-accent-500 hover:underline" target="_blank">Fabio Di Stasio</a>
          </template>
        </i18n-t>
        <i18n-t keypath="footer.license" tag="span" scope="global">
          <template #license>
            <a href="https://github.com/antares-sql/antares/blob/master/LICENSE" target="_blank" class="hover:text-accent-500">{{ t('footer.licenseName') }}</a>
          </template>
        </i18n-t>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import GithubButton from 'vue-github-button'
import { DONATE_URL, GITHUB_URL } from '~/libs/links'

const { t } = useI18n()
const localePath = useLocalePath()

// Internal links are localized, except the theme editor (English only)
const columns = computed(() => [
  {
    title: t('footer.product'),
    links: [
      { title: t('footer.downloads'), to: localePath('/downloads') },
      { title: t('footer.docs'), to: localePath('/docs') },
      { title: t('footer.nightly'), to: 'https://github.com/antares-sql/antares-nightly/releases' },
      { title: t('footer.themeEditor'), to: '/theme-editor' },
      { title: t('footer.themeGallery'), to: 'https://github.com/antares-sql/themes' }
    ]
  },
  {
    title: t('footer.community'),
    links: [
      { title: 'GitHub', to: GITHUB_URL },
      { title: t('footer.discussions'), to: 'https://github.com/antares-sql/antares/discussions' },
      { title: t('footer.reportBug'), to: 'https://github.com/antares-sql/antares/issues' },
      { title: 'Mastodon', to: 'https://fosstodon.org/@AntaresSQL' }
    ]
  },
  {
    title: t('footer.project'),
    links: [
      { title: t('footer.about'), to: localePath('/about') },
      { title: t('footer.donate'), to: DONATE_URL },
      { title: t('footer.privacy'), to: localePath('/_privacy') },
      // Same English wording in every language: SignPath requires it on the home and on the downloads page
      { title: 'Code signing policy', to: localePath('/code-signing-policy') }
    ]
  }
])
</script>
