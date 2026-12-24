<template>
  <div>
    <button
      type="button"
      class="flex items-center rounded-lg p-1.5 text-gray-300 transition hover:bg-surface-raised hover:text-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      :title="t('search.title')"
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+K Meta+K /"
      @click="open"
    >
      <SearchIcon aria-hidden="true" />
      <span class="sr-only">{{ t('search.title') }}</span>
    </button>

    <!-- Native modal: it keeps the focus inside, closes with Esc and gives the focus back -->
    <dialog
      ref="dialog"
      class="mx-auto mb-0 mt-4 w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl bg-surface p-0 text-gray-300 shadow-2xl shadow-black/60 ring-1 ring-white/10 backdrop:bg-black/60 lg:mt-24"
      :aria-label="t('search.title')"
      @click.self="close"
    >
      <div class="flex max-h-[calc(100dvh-2rem)] flex-col lg:max-h-[70vh]">
        <div class="flex items-center gap-3 border-b border-white/5 px-4">
          <SearchIcon class="shrink-0 text-gray-400" aria-hidden="true" />
          <input
            ref="input"
            v-model="query"
            type="text"
            role="combobox"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            enterkeyhint="go"
            class="min-w-0 flex-1 bg-transparent py-4 text-lg text-gray-50 placeholder:text-gray-400 focus:outline-none"
            :placeholder="t('search.placeholder')"
            :aria-label="t('search.placeholder')"
            aria-controls="search-results"
            aria-autocomplete="list"
            :aria-expanded="results.length > 0"
            :aria-activedescendant="results.length ? `search-result-${selected}` : undefined"
            @keydown="onKeydown"
          >
          <button
            type="button"
            class="shrink-0 rounded-lg p-1.5 text-gray-400 transition hover:bg-surface-raised hover:text-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            :title="t('search.close')"
            @click="close"
          >
            <XIcon aria-hidden="true" />
            <span class="sr-only">{{ t('search.close') }}</span>
          </button>
        </div>

        <div
          v-show="results.length"
          id="search-results"
          ref="list"
          role="listbox"
          class="min-h-0 overflow-y-auto overscroll-contain p-2"
          :aria-label="t('search.results')"
        >
          <NuxtLink
            v-for="(result, index) in results"
            :id="`search-result-${index}`"
            :key="result.to"
            :to="result.to"
            role="option"
            tabindex="-1"
            class="block scroll-my-2 rounded-xl px-4 py-3"
            :class="{ 'bg-surface-raised': index === selected }"
            :aria-selected="index === selected"
            @mousemove="selected = index"
            @click="close"
          >
            <span v-if="result.parents.length" class="block text-sm text-gray-400">{{ result.parents.join(' › ') }}</span>
            <span class="block font-medium text-gray-50">
              <component :is="part.hit ? 'mark' : 'span'" v-for="(part, i) in result.titleParts" :key="i" class="bg-transparent" :class="part.hit ? 'text-accent-500' : 'text-gray-50'">{{ part.text }}</component>
              <span v-if="result.nextRelease" class="ml-2 inline-block rounded-full bg-accent-600/15 px-2 py-0.5 text-xs font-bold text-accent-500 ring-1 ring-accent-500/30">{{ t('docs.nextRelease.badge') }}</span>
            </span>
            <span v-if="result.snippet.length" class="mt-0.5 line-clamp-2 break-words text-sm">
              <component :is="part.hit ? 'mark' : 'span'" v-for="(part, i) in result.snippet" :key="i" class="bg-transparent" :class="part.hit ? 'text-accent-500' : 'text-gray-300'">{{ part.text }}</component>
            </span>
          </NuxtLink>
        </div>

        <div role="status">
          <p v-if="failed" class="p-6 text-center">
            {{ t('search.error') }}
          </p>
          <p v-else-if="search && query.trim() && !results.length" class="break-words p-6 text-center">
            {{ t('search.empty', { query: query.trim() }) }}
          </p>
        </div>

        <p v-if="results.length" class="hidden gap-6 border-t border-white/5 px-6 py-3 text-sm text-gray-400 lg:flex" aria-hidden="true">
          <span><kbd>↑</kbd> <kbd>↓</kbd> {{ t('search.select') }}</span>
          <span><kbd>↵</kbd> {{ t('search.open') }}</span>
        </p>
      </div>
    </dialog>
  </div>
</template>

<script setup lang="ts">
import { useEventListener } from '@vueuse/core'
import { SearchIcon, XIcon } from 'vue-tabler-icons'
import { createSearch, type SearchEntry } from '~/libs/siteSearch'

const { t, locale } = useI18n()
const localePath = useLocalePath()

const dialog = ref<HTMLDialogElement | null>(null)
const input = ref<HTMLInputElement | null>(null)
const list = ref<HTMLElement | null>(null)
const query = ref('')
const selected = ref(0)
const failed = ref(false)
const search = shallowRef<ReturnType<typeof createSearch> | null>(null)

// Pages that are not Markdown: the index doesn't have them
const appPages = (): SearchEntry[] => [
  { path: '/downloads', title: t('nav.downloads'), parents: [], text: t('downloads.description') },
  { path: '/docs', title: t('docs.title'), parents: [], text: t('docs.description') },
  { path: '/theme-editor', title: t('footer.themeEditor'), parents: [], text: '' }
]

/** Downloads the index of the current language, the first time the search opens */
let loadedLocale = ''
const load = async () => {
  const code = locale.value
  if (loadedLocale === code) {
    return
  }
  loadedLocale = code
  search.value = null
  failed.value = false
  try {
    const entries = await $fetch<SearchEntry[]>(`/search/${code}.json`, { responseType: 'json' })
    if (loadedLocale === code) {
      search.value = createSearch([...appPages(), ...entries])
    }
  } catch {
    if (loadedLocale === code) {
      loadedLocale = '' // try again at the next opening
      failed.value = true
    }
  }
}

const results = computed(() => (search.value?.(query.value) ?? []).map(result => ({
  ...result,
  // The theme editor is English only
  to: (result.path === '/theme-editor' ? '/theme-editor/' : localePath(result.path).replace(/\/?$/, '/')) + (result.hash ? `#${result.hash}` : ''),
  nextRelease: isNextRelease(result.path)
})))

watch(results, () => {
  selected.value = 0
  list.value?.scrollTo({ top: 0 })
})

const open = () => {
  if (dialog.value?.open) {
    return
  }
  load()
  dialog.value?.showModal()
  input.value?.focus()
  input.value?.select()
}
const close = () => dialog.value?.close()

const move = async (step: number) => {
  const count = results.value.length
  if (!count) {
    return
  }
  selected.value = (selected.value + step + count) % count
  await nextTick()
  list.value?.children[selected.value]?.scrollIntoView({ block: 'nearest' })
}

const onKeydown = (event: KeyboardEvent) => {
  // Enter and the arrows belong to the input method while it composes (Chinese, Japanese)
  if (event.isComposing) {
    return
  }
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    move(event.key === 'ArrowDown' ? 1 : -1)
  } else if (event.key === 'Enter') {
    event.preventDefault()
    const link = list.value?.children[selected.value] as HTMLElement | undefined
    link?.click()
  }
}

useEventListener('keydown', (event: KeyboardEvent) => {
  const isTyping = (event.target as HTMLElement | null)?.closest?.('input, textarea, select, [contenteditable]')
  const isShortcut = (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === 'k'
  const isSlash = event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !isTyping
  if (isShortcut || isSlash) {
    event.preventDefault()
    open()
  }
})
</script>
