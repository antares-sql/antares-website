<template>
  <!-- Blocks with an accent icon tile, title, short text and an optional link, open layout (no boxes) -->
  <div class="grid gap-x-10 gap-y-12 sm:grid-cols-2" :class="columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'">
    <div
      v-for="(block, i) in blocks"
      :key="block.title"
      data-aos="fade-in"
      data-aos-duration="1500"
      :data-aos-delay="200 * (i % columns)"
      class="group space-y-4 text-center text-gray-50 sm:text-left"
    >
      <div class="mx-auto flex size-14 items-center justify-center rounded-2xl bg-accent-500/10 text-accent-500 ring-1 ring-accent-500/20 transition group-hover:bg-accent-500/20 sm:mx-0">
        <AntaresIcon v-if="block.appIcon" :name="block.appIcon" size="30" />
        <component :is="icons[block.icon]" v-else-if="block.icon" size="30" stroke-width="1.6" />
      </div>
      <h3 class="text-xl font-bold">
        {{ block.title }}
      </h3>
      <p class="text-gray-300">
        {{ block.content }}
      </p>
      <NuxtLink
        v-if="block.link"
        :to="block.link.to"
        :aria-label="`${block.link.label}: ${block.title}`"
        class="inline-block rounded font-bold text-accent-500 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        {{ block.link.label }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { BrandOpenSourceIcon, CometIcon, SocialIcon, WallIcon } from 'vue-tabler-icons'
import AntaresIcon from './theme-editor/AntaresIcon.vue'

const icons: Record<string, unknown> = { BrandOpenSourceIcon, CometIcon, SocialIcon, WallIcon }

defineProps({
  blocks: {
    type: Object as PropType<{
      title: string
      content: string
      /** Name of a Tabler icon registered in `icons` */
      icon?: string
      /** Name of an Antares icon, for what is part of the app */
      appIcon?: string
      link?: { to: string, label: string }
    }[]>,
    required: true
  },
  /** Columns on desktop */
  columns: { type: Number as PropType<3 | 4>, default: 4 }
})
</script>
