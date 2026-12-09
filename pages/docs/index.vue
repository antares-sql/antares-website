<template>
  <main>
    <BasePageContent>
      <div class="pb-20 text-gray-50">
        <div class="max-w-3xl space-y-5 px-1 py-12 lg:py-16">
          <h1 class="text-4xl font-bold sm:text-5xl">
            Docs
          </h1>
          <p class="text-xl text-gray-200">
            Guides to set up and use the features of Antares SQL.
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
            </h2>
            <p v-if="section.description" class="text-lg text-gray-300">
              {{ section.description }}
            </p>
            <ul class="divide-y divide-white/5 border-t border-white/5">
              <li v-for="page in [{ title: 'Overview', path: section.path }, ...section.pages]" :key="page.path">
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

const { sections } = await useDocsNavigation()

useSeoMeta({
  title: 'Docs | Antares SQL',
  ogTitle: 'Antares SQL docs',
  description: 'Guides to set up and use the features of Antares SQL, the free and open source SQL client.',
  ogDescription: 'Guides to set up and use the features of Antares SQL, the free and open source SQL client.'
})
</script>
