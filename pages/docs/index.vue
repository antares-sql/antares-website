<template>
  <main>
    <BasePageContent>
      <div class="pb-20 text-gray-50">
        <div class="max-w-3xl space-y-5 px-1 py-12 lg:py-16">
          <h1 class="text-4xl font-bold sm:text-5xl">
            {{ t('docs.title') }}
          </h1>
          <p class="text-xl text-gray-200">
            {{ t('docs.lead') }}
          </p>
        </div>
        <div class="grid gap-6 lg:grid-cols-2">
          <section
            v-for="section in sections"
            :key="section.path"
            class="space-y-5 rounded-3xl bg-surface p-8 ring-1 ring-white/5"
          >
            <h2 class="text-3xl font-bold">
              <NuxtLink :to="section.path" class="transition hover:text-accent-500">
                {{ section.title }}
              </NuxtLink>
              <span v-if="section.nextRelease" class="ml-2 inline-block rounded-full bg-accent-600/15 px-3 py-1 align-middle text-sm font-bold text-accent-500 ring-1 ring-accent-500/30">
                {{ t('docs.nextRelease.badge') }}
              </span>
            </h2>
            <p v-if="section.description" class="text-lg text-gray-300">
              {{ section.description }}
            </p>
            <ul class="divide-y divide-white/5 border-t border-white/5">
              <li v-for="page in [{ title: t('docs.overview'), path: section.path }, ...section.pages]" :key="page.path">
                <NuxtLink :to="page.path" class="group flex items-center justify-between gap-4 py-3 text-gray-300 transition hover:text-gray-50">
                  {{ page.title }}
                  <ArrowRightIcon class="shrink-0 text-gray-400 transition group-hover:translate-x-1 group-hover:text-accent-500" />
                </NuxtLink>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </BasePageContent>
  </main>
</template>

<script setup lang="ts">
import { ArrowRightIcon } from 'vue-tabler-icons'

const { t } = useI18n()
const { sections } = await useDocsNavigation()

useSeoMeta({
  title: () => `${t('docs.title')} | Antares SQL`,
  ogTitle: () => t('docs.ogTitle'),
  description: () => t('docs.description'),
  ogDescription: () => t('docs.description')
})
</script>
