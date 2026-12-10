<template>
  <!-- Links to the current page in every language: real <a> elements, always in the page, so crawlers find the translations -->
  <div v-if="variant === 'list'" class="flex flex-wrap items-center gap-x-3 gap-y-1">
    <LanguageIcon size="18" class="text-gray-400" aria-hidden="true" />
    <span class="sr-only">{{ t('nav.language') }}</span>
    <NuxtLink
      v-for="lang in languages"
      :key="lang.code"
      :to="lang.to"
      :hreflang="lang.language"
      :lang="lang.language"
      class="transition hover:text-accent-500"
      :class="{ 'font-bold text-gray-50': lang.code === locale }"
      :aria-current="lang.code === locale ? 'true' : undefined"
    >
      {{ lang.name }}
    </NuxtLink>
  </div>

  <div v-else ref="root" class="relative">
    <button
      type="button"
      class="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium uppercase text-gray-300 transition hover:bg-surface-raised hover:text-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      aria-controls="language-menu"
      :aria-expanded="isOpen"
      :title="t('nav.language')"
      @click="isOpen = !isOpen"
    >
      <LanguageIcon size="20" aria-hidden="true" />
      {{ locale }}
      <span class="sr-only">{{ t('nav.language') }}</span>
      <ChevronDownIcon size="16" class="transition" :class="{ 'rotate-180': isOpen }" aria-hidden="true" />
    </button>
    <ul
      v-show="isOpen"
      id="language-menu"
      class="absolute right-0 z-50 mt-2 min-w-40 rounded-xl bg-surface-raised py-1.5 shadow-xl shadow-black/40 ring-1 ring-white/10"
    >
      <li v-for="lang in languages" :key="lang.code">
        <NuxtLink
          :to="lang.to"
          :hreflang="lang.language"
          :lang="lang.language"
          class="block px-4 py-1.5 text-sm transition hover:bg-white/5 hover:text-gray-50"
          :class="lang.code === locale ? 'text-accent-500' : 'text-gray-300'"
          :aria-current="lang.code === locale ? 'true' : undefined"
          @click="isOpen = false"
        >
          {{ lang.name }}
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { ChevronDownIcon, LanguageIcon } from 'vue-tabler-icons'

defineProps({
  /** dropdown: compact menu (header); list: inline links (footer) */
  variant: { type: String as PropType<'dropdown' | 'list'>, default: 'dropdown' }
})

const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const languages = computed(() => locales.value.map(lang => ({
  code: lang.code,
  name: lang.name,
  language: lang.language,
  to: switchLocalePath(lang.code) || '/'
})))

const isOpen = ref(false)
const root = ref<HTMLElement | null>(null)
onClickOutside(root, () => {
  isOpen.value = false
})
</script>
