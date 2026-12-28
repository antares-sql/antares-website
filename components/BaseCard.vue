<template>
  <!-- Feature: text on one side, the framed app video on the other over a slab of the signature gradient -->
  <article class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
    <SectionHeader
      :eyebrow="card.eyebrow"
      :title="card.title"
      :lead="card.subtitle"
      :class="{ 'lg:order-2': card.mediaPosition === 'left' }"
    >
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div class="space-y-3 text-lg text-gray-300" v-html="card.content" />
      <BaseButton v-if="card.link" :to="card.link.to" variant="secondary">
        {{ card.link.label }}
      </BaseButton>
    </SectionHeader>
    <div class="relative mx-auto w-full max-w-xl lg:w-auto" :class="card.mediaPosition === 'left' ? 'lg:ml-6 lg:mr-0' : 'lg:ml-0 lg:mr-6'">
      <div
        class="gradient-animate absolute inset-0 rounded-3xl bg-gradient-to-tl from-rose-400 via-orange-500 to-purple-500"
        :class="card.mediaPosition === 'left' ? '-translate-x-2 translate-y-3 -rotate-1 sm:-translate-x-4 sm:translate-y-4 sm:-rotate-2' : 'translate-x-2 translate-y-3 rotate-1 sm:translate-x-4 sm:translate-y-4 sm:rotate-2'"
        aria-hidden="true"
      />
      <AppFrame
        class="relative shadow-black/60"
        :video="card.isVideo ? card.mediaPath : undefined"
        :poster="card.poster"
        :alt="card.alt"
        :width="card.width"
        :height="card.height"
      />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import AppFrame from './AppFrame.vue'
import BaseButton from './BaseButton.vue'
import SectionHeader from './SectionHeader.vue'

export interface Card {
  eyebrow?: string
  title: string
  subtitle: string
  content: string
  /** Video (webm) shown in the frame when isVideo */
  mediaPath?: string
  /** Still image: video poster, or the image shown when there is no video */
  poster: string
  alt?: string
  /** Size in pixels of the video or image */
  width?: number
  height?: number
  /** Guide of the feature */
  link?: { to: string, label: string }
  mediaPosition: 'left' | 'right'
  isVideo?: boolean
}

defineProps({
  card: {
    type: Object as PropType<Card>,
    required: true
  }
})
</script>
