<template>
  <!-- Links to the current page in every language: real <a> elements, always in the page, so crawlers find the translations -->
  <div ref="root" class="relative">
    <button
      type="button"
      class="flex items-center gap-1.5 rounded-lg py-1.5 text-sm font-medium text-gray-300 transition hover:bg-surface-raised hover:text-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      :class="isFooter ? 'px-3 ring-1 ring-white/10' : 'px-2 uppercase'"
      :aria-controls="menuId"
      :aria-expanded="isOpen"
      :title="t('nav.language')"
      @click="isOpen = !isOpen"
    >
      <img :src="currentLanguage?.flag" alt="" width="20" height="15" class="h-[15px] w-5 shrink-0 rounded-sm">
      <!-- The narrowest phones only have room for the flag in the header -->
      <span :class="{ 'max-[359px]:hidden': !isFooter }">{{ isFooter ? currentLanguage?.name : locale }}</span>
      <span class="sr-only">{{ t('nav.language') }}</span>
      <ChevronDownIcon size="16" class="transition" :class="isFooter ? (isOpen ? 'rotate-180 sm:rotate-0' : 'sm:rotate-180') : { 'rotate-180': isOpen }" aria-hidden="true" />
    </button>
    <ul
      v-show="isOpen"
      :id="menuId"
      class="absolute min-w-40 rounded-xl bg-surface-raised py-1.5 shadow-xl shadow-black/40 ring-1 ring-white/10"
      :class="isFooter ? 'left-0 z-40 mt-2 sm:bottom-full sm:mb-2 sm:mt-0' : 'right-0 z-50 mt-2'"
    >
      <li v-for="lang in languages" :key="lang.code">
        <NuxtLink
          :to="lang.to"
          :hreflang="lang.language"
          :lang="lang.language"
          class="flex items-center gap-2 px-4 py-1.5 text-sm transition hover:bg-white/5 hover:text-gray-50"
          :class="lang.code === locale ? 'text-accent-500' : 'text-gray-300'"
          :aria-current="lang.code === locale ? 'true' : undefined"
          @click="isOpen = false"
        >
          <img :src="lang.flag" alt="" width="20" height="15" class="h-[15px] w-5 shrink-0 rounded-sm">
          {{ lang.name }}
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { ChevronDownIcon } from 'vue-tabler-icons'
// SVG flags: Chrome and Edge on Windows show the flag emojis as letters
import br from 'flag-icons/flags/4x3/br.svg'
import cn from 'flag-icons/flags/4x3/cn.svg'
import de from 'flag-icons/flags/4x3/de.svg'
import es from 'flag-icons/flags/4x3/es.svg'
import fr from 'flag-icons/flags/4x3/fr.svg'
import gb from 'flag-icons/flags/4x3/gb.svg'
import it from 'flag-icons/flags/4x3/it.svg'
import jp from 'flag-icons/flags/4x3/jp.svg'
import pl from 'flag-icons/flags/4x3/pl.svg'

const flags: Record<string, string> = { br, cn, de, es, fr, gb, it, jp, pl }

const props = defineProps({
  /** header: language code, opens downwards; footer: language name, opens upwards, except on phones where it has the links below */
  variant: { type: String as PropType<'header' | 'footer'>, default: 'header' }
})

const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const languages = computed(() => locales.value.map(lang => ({
  code: lang.code,
  name: lang.name,
  language: lang.language,
  flag: flags[lang.flag as string],
  to: switchLocalePath(lang.code) || '/'
})))
const currentLanguage = computed(() => languages.value.find(lang => lang.code === locale.value))

const isFooter = computed(() => props.variant === 'footer')
const menuId = computed(() => `language-menu-${props.variant}`)
const isOpen = ref(false)
const root = ref<HTMLElement | null>(null)
onClickOutside(root, () => {
  isOpen.value = false
})
</script>
