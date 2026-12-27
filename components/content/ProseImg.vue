<template>
  <!-- Markdown images (replaces the default of Nuxt Content). The app screenshots of the guides open enlarged on click;
       only inline elements here: Markdown wraps images in a <p> -->
  <button
    v-if="isZoomable"
    type="button"
    class="not-prose group relative my-4 block w-full cursor-zoom-in overflow-hidden rounded-xl bg-[#1e1e1e] shadow-xl shadow-black/40 ring-1 ring-white/10 transition hover:ring-accent-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
    aria-haspopup="dialog"
    :title="t('lightbox.open')"
    @click="open"
  >
    <img
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      class="block h-auto w-full"
      loading="lazy"
    >
    <span class="absolute bottom-3 right-3 rounded-lg bg-black/70 p-2 text-gray-50 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
      <ZoomInIcon size="20" />
    </span>
  </button>
  <img
    v-else
    v-bind="$attrs"
    :src="src"
    :alt="alt"
    :width="width"
    :height="height"
  >
  <!-- Rendered on the first click only, outside of the paragraph -->
  <Teleport v-if="isOpen" to="body">
    <dialog
      ref="dialog"
      class="m-0 size-full max-h-none max-w-none cursor-zoom-out bg-transparent p-0 text-gray-200 backdrop:bg-black/85"
      :aria-label="alt"
      @click="close"
      @close="isOpen = false"
    >
      <div class="flex h-full flex-col justify-center gap-4 p-4 lg:p-8">
        <!-- In portrait the image is wider than the screen, to be read by scrolling it sideways -->
        <div class="flex min-h-0 overflow-auto lg:justify-center">
          <img
            :src="src"
            :alt="alt"
            :width="width"
            :height="height"
            class="m-auto block size-auto max-h-full max-w-full rounded-lg object-contain portrait:max-h-none portrait:w-[56rem] portrait:max-w-none"
          >
        </div>
        <p v-if="alt" class="shrink-0 text-center text-base" aria-hidden="true">
          {{ alt }}
        </p>
      </div>
      <button
        type="button"
        class="fixed right-4 top-4 rounded-lg bg-surface-raised p-2 text-gray-50 transition hover:bg-surface-highlight focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        :title="t('lightbox.close')"
      >
        <XIcon aria-hidden="true" />
        <span class="sr-only">{{ t('lightbox.close') }}</span>
      </button>
    </dialog>
  </Teleport>
</template>

<script setup lang="ts">
import { XIcon, ZoomInIcon } from 'vue-tabler-icons'

// The classes set in the Markdown go to the plain image
defineOptions({ inheritAttrs: false })

const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  width: { type: [String, Number], default: undefined },
  height: { type: [String, Number], default: undefined }
})

const { t } = useI18n()
const isZoomable = computed(() => props.src.startsWith('/images/docs/'))

const dialog = ref<HTMLDialogElement | null>(null)
const isOpen = ref(false)

const open = async () => {
  isOpen.value = true
  await nextTick()
  dialog.value?.showModal()
}
// The close event of the dialog (also fired by Esc) removes it; the focus goes back to the image
const close = () => dialog.value?.close()
</script>
