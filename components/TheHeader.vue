<template>
  <header class="sticky top-0 z-40 w-full border-b border-white/5 bg-surface/85 backdrop-blur">
    <nav class="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between px-4 py-2.5 lg:px-8">
      <NuxtLink :to="localePath('/')" class="flex items-center" @click="isMenuOpen = false">
        <img src="~/assets/images/logo.png" class="mr-3 h-7 sm:h-9" alt="">
        <span class="self-center whitespace-nowrap text-xl font-semibold text-gray-50">Antares SQL</span>
      </NuxtLink>
      <div class="flex items-center gap-2 lg:order-2 lg:gap-4">
        <LanguageSwitcher />
        <div class="hidden leading-none lg:block">
          <GithubButton href="https://github.com/antares-sql/antares" data-show-count="true" data-size="large">
            Star
          </GithubButton>
        </div>
        <a rel="nofollow me" :title="t('nav.githubRepo')" target="_blank" class="hidden text-gray-300 transition hover:text-gray-50 lg:block" href="https://github.com/antares-sql/antares">
          <BrandGithubIcon />
        </a>
        <a rel="nofollow me" :title="t('nav.mastodon')" target="_blank" class="hidden text-gray-300 transition hover:text-gray-50 lg:block" href="https://fosstodon.org/@AntaresSQL">
          <BrandMastodonIcon />
        </a>
        <button
          type="button"
          class="inline-flex items-center rounded-lg p-2 text-gray-400 hover:bg-surface-raised focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 lg:hidden"
          aria-controls="main-menu"
          :aria-expanded="isMenuOpen"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span class="sr-only">{{ isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu') }}</span>
          <XIcon v-if="isMenuOpen" />
          <MenuIcon v-else />
        </button>
      </div>
      <div id="main-menu" class="w-full lg:order-1 lg:flex lg:w-auto" :class="[isMenuOpen ? 'block' : 'hidden']">
        <ul class="mt-3 flex flex-col font-medium lg:mt-0 lg:flex-row lg:gap-8">
          <li v-for="link in links" :key="link.title">
            <NuxtLink
              v-if="!link.external"
              :to="link.to"
              class="nav-link"
              :class="{ 'nav-link-section': link.section && route.path.startsWith(link.to.replace(/\/$/, '')) }"
              @click="isMenuOpen = false"
            >
              {{ link.title }}
            </NuxtLink>
            <a
              v-else
              :href="link.to"
              target="_blank"
              class="nav-link"
            >
              {{ link.title }}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import GithubButton from 'vue-github-button'
import { BrandMastodonIcon, BrandGithubIcon, MenuIcon, XIcon } from 'vue-tabler-icons'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const isMenuOpen = ref(false)

const links = computed(() => [
  { title: t('nav.home'), to: localePath('/') },
  { title: t('nav.about'), to: localePath('/about') },
  // Highlighted on every guide under /docs
  { title: t('nav.docs'), to: localePath('/docs'), section: true },
  { title: t('nav.community'), to: 'https://github.com/antares-sql/antares/discussions', external: true },
  { title: t('nav.news'), to: 'https://github.com/orgs/antares-sql/discussions?discussions_q=category%3A%22Development+updates%22+category%3AReleases+sort%3Adate_created+', external: true },
  { title: t('nav.downloads'), to: localePath('/downloads') }
])
</script>

<style lang="scss">
.nav-link {
  @apply block border-b border-line py-2 pl-3 pr-4 text-gray-400 transition-colors hover:text-gray-50 lg:border-0 lg:p-0;

  &.router-link-exact-active,
  &.nav-link-section {
    @apply text-gray-50 lg:underline lg:decoration-accent-500 lg:decoration-2 lg:underline-offset-[10px];
  }
}
</style>
