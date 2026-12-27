<template>
  <nav ref="menu" :aria-label="t('docs.title')" class="rounded-2xl bg-surface ring-1 ring-white/5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-10rem)] lg:self-start lg:overflow-y-auto lg:rounded-none lg:bg-transparent lg:ring-0" @scroll.passive="saveScroll">
    <!-- Phones: a collapsed menu above the page; desktop: always open -->
    <button
      type="button"
      class="flex w-full items-center justify-between rounded-2xl px-5 py-3 font-medium text-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 lg:hidden"
      aria-controls="docs-menu"
      :aria-expanded="isOpen"
      @click="isOpen = !isOpen"
    >
      {{ t('docs.menu') }}
      <ChevronDownIcon class="transition" :class="{ 'rotate-180': isOpen }" />
    </button>
    <div id="docs-menu" class="space-y-8 px-5 pb-5 lg:block lg:p-0" :class="[isOpen ? 'block' : 'hidden']">
      <NuxtLink :to="localePath('/docs')" class="block text-gray-400 transition hover:text-gray-50">
        {{ t('docs.all') }}
      </NuxtLink>
      <div v-for="section in sections" :key="section.path" class="space-y-3">
        <h2 class="text-sm font-bold uppercase tracking-widest text-gray-400">
          {{ section.title }}
        </h2>
        <ul class="border-l border-line">
          <li v-for="link in [{ title: t('docs.overview'), path: section.path }, ...section.pages]" :key="link.path">
            <NuxtLink
              :to="link.path"
              class="-ml-px block border-l py-1.5 pl-4 transition"
              :class="isCurrent(link.path) ? 'border-accent-500 text-accent-500' : 'border-transparent text-gray-300 hover:border-gray-400 hover:text-gray-50'"
              :aria-current="isCurrent(link.path) ? 'page' : undefined"
            >
              {{ link.title }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ChevronDownIcon } from 'vue-tabler-icons'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const { sections } = await useDocsNavigation()
const isOpen = ref(false)
const menu = ref<HTMLElement>()
// The page, and this menu with it, is mounted again at every navigation: the scroll position lives outside the component
const savedScroll = useState('docs-menu-scroll', () => 0)

// GitHub Pages serves the pages at /docs/x/: compare without the trailing slash
const withoutSlash = (path: string) => path.replace(/(.)\/$/, '$1')
const isCurrent = (path: string) => withoutSlash(route.path) === withoutSlash(path)

watch(() => route.path, () => {
  isOpen.value = false
})

const saveScroll = () => {
  savedScroll.value = menu.value?.scrollTop ?? 0
}

// Restore the scroll of the previous page, then center the current page if it is out of sight.
// Only the menu scrolls: scrollIntoView() would move the page too.
onMounted(() => {
  const nav = menu.value
  if (!nav) {
    return
  }
  nav.scrollTop = savedScroll.value
  const link = nav.querySelector('[aria-current="page"]')
  if (!link) {
    return
  }
  const navRect = nav.getBoundingClientRect()
  const linkRect = link.getBoundingClientRect()
  if (linkRect.top < navRect.top || linkRect.bottom > navRect.bottom) {
    nav.scrollTop += linkRect.top - navRect.top - (nav.clientHeight - linkRect.height) / 2
  }
})
</script>
