<template>
  <header class="sticky top-0 z-40 w-full border-b border-white/5 bg-surface/85 backdrop-blur">
    <nav class="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between px-4 py-2.5 lg:px-8">
      <NuxtLink :to="localePath('/')" class="flex items-center" @click="isMenuOpen = false">
        <img src="~/assets/images/logo.png" class="mr-2 h-7 sm:mr-3 sm:h-9" alt="">
        <span class="self-center whitespace-nowrap text-lg font-semibold text-gray-50 sm:text-xl">Antares SQL</span>
      </NuxtLink>
      <div class="flex items-center sm:gap-2 lg:order-2 xl:gap-4">
        <SiteSearch />
        <LanguageSwitcher />
        <a rel="nofollow me" :title="t('nav.githubRepo')" target="_blank" class="hidden text-gray-300 transition hover:text-gray-50 xl:block" href="https://github.com/antares-sql/antares">
          <BrandGithubIcon />
        </a>
        <a rel="nofollow me" :title="t('nav.mastodon')" target="_blank" class="hidden text-gray-300 transition hover:text-gray-50 xl:block" href="https://fosstodon.org/@AntaresSQL">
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
        <ul class="mt-3 flex flex-col font-medium lg:mt-0 lg:flex-row lg:gap-4 xl:gap-8">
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
              rel="noopener"
              class="nav-link"
            >
              <AntaresIcon v-if="link.icon" :name="link.icon" size="20" class="mr-1.5 inline-block align-[-0.25em] text-accent-500" />{{ link.title }}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { BrandMastodonIcon, BrandGithubIcon, MenuIcon, XIcon } from 'vue-tabler-icons'
import AntaresIcon from '~/components/theme-editor/AntaresIcon.vue'
import { DONATE_URL } from '~/libs/links'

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
  { title: t('nav.downloads'), to: localePath('/downloads') },
  // Same icon as the Donate link of the app
  { title: t('nav.donate'), to: DONATE_URL, external: true, icon: 'coffee' }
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
