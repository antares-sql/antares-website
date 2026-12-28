<template>
  <main>
    <BasePageContent>
      <!-- Hero -->
      <section class="pb-10 pt-6 lg:pt-16" data-aos="fade-in" data-aos-duration="1500">
        <div
          class="gradient-animate overflow-hidden rounded-3xl bg-gradient-to-tl from-rose-400 via-orange-500 to-purple-500 text-gray-50 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-16 lg:pl-16"
        >
          <div class="space-y-8 p-6 py-12 text-center lg:p-0 lg:text-left">
            <!-- eslint-disable vue/no-v-html -- trusted markup from the locale files -->
            <h1 class="text-4xl font-bold leading-tight sm:text-5xl" v-html="t('home.hero.title')" />
            <p class="text-xl sm:text-2xl" v-html="t('home.hero.lead')" />
            <!-- eslint-enable vue/no-v-html -->
            <div class="flex flex-wrap justify-center gap-3 lg:justify-start">
              <BaseButton :to="localePath('/downloads')" variant="light" size="lg">
                <DownloadIcon /> {{ t('home.hero.download') }}
              </BaseButton>
              <BaseButton to="https://github.com/antares-sql/antares" variant="ghost" size="lg">
                <BrandGithubIcon /> GitHub
              </BaseButton>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-start">
              <span class="text-sm font-medium uppercase tracking-widest text-white/80">{{ t('home.hero.worksWith') }}</span>
              <span v-for="engine in engines" :key="engine.icon" :title="engine.name" class="text-white">
                <AntaresIcon :name="`brand:${engine.icon}`" size="30" />
                <span class="sr-only">{{ engine.name }}</span>
              </span>
            </div>
          </div>
          <div class="px-6 lg:px-0">
            <AppFrame
              video="/videos/main.webm"
              poster="/images/posters/main.webp"
              preload="metadata"
              rounded="rounded-t-xl lg:rounded-none lg:rounded-l-xl"
            />
          </div>
        </div>
      </section>

      <!-- About -->
      <section class="grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-32" data-aos="fade-in" data-aos-duration="1500">
        <SectionHeader :eyebrow="t('home.about.eyebrow')" :title="t('home.about.title')">
          <i18n-t keypath="home.about.p1" tag="p" class="text-lg text-gray-300" scope="global">
            <template #antares>
              <a class="font-bold text-accent-500 hover:underline" :href="t('home.about.wikipedia')" target="_blank" rel="nofollow">Antares</a>
            </template>
            <template #engines>
              <b class="text-gray-50">MySQL/MariaDB</b>, <b class="text-gray-50">PostgreSQL</b>, <b class="text-gray-50">SQLite</b>,
              <b class="text-gray-50">Firebird SQL</b>, <b class="text-gray-50">SQL Server</b>,
              <b class="text-gray-50">DuckDB</b>
            </template>
          </i18n-t>
          <i18n-t keypath="home.about.p2" tag="p" class="text-lg text-gray-300" scope="global">
            <template #feedback>
              <a class="font-bold text-accent-500 hover:underline" href="https://github.com/antares-sql/antares/discussions" target="_blank">{{ t('home.about.feedback') }}</a>
            </template>
          </i18n-t>
        </SectionHeader>
        <dl class="grid grid-cols-2 gap-x-8 gap-y-10 border-line text-gray-50 lg:border-l lg:pl-16">
          <div v-for="fact in facts" :key="fact.label" class="flex flex-col-reverse gap-1 text-center sm:text-left">
            <dt class="text-sm text-gray-400">
              {{ fact.label }}
            </dt>
            <dd class="bg-gradient-to-r from-accent-400 to-rose-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
              {{ fact.value }}
            </dd>
          </div>
        </dl>
      </section>

      <!-- Features -->
      <div class="space-y-24 lg:space-y-36">
        <SectionHeader
          :eyebrow="t('home.features.eyebrow')"
          :title="t('home.features.title')"
          :lead="t('home.features.lead')"
          align="center"
          data-aos="fade-in"
          data-aos-duration="1500"
        />
        <BaseCard
          v-for="card in cards"
          :key="card.title"
          :card="card"
          data-aos="fade-in"
          data-aos-duration="1500"
        />
      </div>

      <!-- More features -->
      <section class="space-y-14 pt-24 lg:pt-36">
        <SectionHeader
          :title="t('home.more.title')"
          :lead="t('home.more.lead')"
          align="center"
          data-aos="fade-in"
          data-aos-duration="1500"
        />
        <BaseGrid :blocks="moreFeatures" :columns="3" />
      </section>

      <!-- AI agents -->
      <section class="pt-24 lg:pt-36" data-aos="fade-in" data-aos-duration="1500">
        <AiAgentsBlock />
      </section>

      <!-- Themes -->
      <section class="py-24 lg:py-36" data-aos="fade-in" data-aos-duration="1500">
        <div class="grid items-center gap-12 text-gray-50 lg:grid-cols-2">
          <SectionHeader :eyebrow="t('home.themes.eyebrow')" :title="t('home.themes.title')" :lead="t('home.themes.lead')">
            <p class="text-lg text-gray-300">
              {{ t('home.themes.text') }}
            </p>
            <div class="flex flex-wrap justify-center gap-3 lg:justify-start">
              <BaseButton to="/theme-editor">
                <AntaresIcon name="palette" size="20" /> {{ t('home.themes.editor') }}
              </BaseButton>
              <BaseButton to="https://github.com/antares-sql/themes" variant="secondary">
                {{ t('home.themes.gallery') }} <ExternalLinkIcon size="18" />
              </BaseButton>
            </div>
          </SectionHeader>
          <div class="relative mx-auto aspect-[1024/800] w-full max-w-xl" aria-hidden="true">
            <img
              v-for="(theme, i) in themes"
              :key="theme"
              :src="`/images/themes/${theme}.webp`"
              alt=""
              loading="lazy"
              class="absolute w-[78%] rounded-xl shadow-2xl shadow-black/60 ring-1 ring-white/10"
              :class="themeLayout[i]"
            >
          </div>
        </div>
      </section>

      <!-- Values -->
      <section class="space-y-14 border-t border-line py-20 lg:py-28">
        <SectionHeader
          :eyebrow="t('home.values.eyebrow')"
          :title="t('home.values.title')"
          align="center"
          data-aos="fade-in"
          data-aos-duration="1500"
        />
        <BaseGrid :blocks="blocks" />
      </section>

      <!-- Databases -->
      <section class="space-y-16 border-t border-line py-20 lg:py-28">
        <SectionHeader
          :eyebrow="t('home.databases.eyebrow')"
          :title="t('home.databases.title')"
          :lead="t('home.databases.lead')"
          align="center"
          data-aos="fade-in"
          data-aos-duration="1500"
        />
        <BaseStepper :steps="steps" />
      </section>

      <!-- Closing call to action -->
      <section class="mb-20 lg:mb-28" data-aos="fade-in" data-aos-duration="1500">
        <div class="gradient-animate rounded-3xl bg-gradient-to-tl from-rose-400 via-orange-500 to-purple-500 p-px">
          <div class="flex flex-col items-center gap-6 rounded-[calc(1.5rem-1px)] bg-surface px-6 py-12 text-center text-gray-50 lg:flex-row lg:justify-between lg:px-12 lg:text-left">
            <div class="space-y-2">
              <h2 class="text-3xl font-bold">
                {{ t('home.cta.title') }}
              </h2>
              <p class="text-lg text-gray-300">
                {{ t('home.cta.text') }}
              </p>
            </div>
            <div class="flex flex-wrap justify-center gap-3">
              <BaseButton :to="localePath('/downloads')" size="lg">
                <DownloadIcon /> {{ t('home.cta.download') }}
              </BaseButton>
              <BaseButton to="https://github.com/antares-sql/antares" variant="ghost" size="lg">
                <StarIcon /> {{ t('home.cta.star') }}
              </BaseButton>
            </div>
          </div>
        </div>
      </section>
    </BasePageContent>
  </main>
</template>

<script setup lang="ts">
import { BrandGithubIcon, DownloadIcon, ExternalLinkIcon, StarIcon } from 'vue-tabler-icons'
import AntaresIcon from '~/components/theme-editor/AntaresIcon.vue'
import AiAgentsBlock from '~/components/AiAgentsBlock.vue'
import AppFrame from '~/components/AppFrame.vue'
import BaseButton from '~/components/BaseButton.vue'
import type { Card } from '~/components/BaseCard.vue'
import BaseCard from '~/components/BaseCard.vue'
import BaseGrid from '~/components/BaseGrid.vue'
import type { Step } from '~/components/BaseStepper.vue'
import BaseStepper from '~/components/BaseStepper.vue'
import SectionHeader from '~/components/SectionHeader.vue'

const { t } = useI18n()
const localePath = useLocalePath()

const title = computed(() => `Antares SQL | ${t('meta.tagline')}`)
useSeoMeta({
  title,
  ogTitle: title
})

const engines = [
  { name: 'MySQL', icon: 'mysql' },
  { name: 'MariaDB', icon: 'mariadb' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'SQLite', icon: 'sqlite' },
  { name: 'Firebird SQL', icon: 'firebird' },
  { name: 'SQL Server', icon: 'sqlserver' },
  { name: 'DuckDB', icon: 'duckdb' }
]

// Key figures of the About section (keep them in line with the app README)
const facts = computed(() => [
  { value: '100%', label: t('home.facts.free') },
  { value: '6', label: t('home.facts.engines') },
  { value: '3', label: t('home.facts.os') },
  { value: '0', label: t('home.facts.telemetry') }
])

// A video with its poster, or a crop of a guide screenshot (public/images/docs/) on the area where the feature is
const cardMedia: Record<string, { video?: string, image: string, width: number, height: number, guide: string }> = {
  compare: { video: '/videos/schema-comparison.webm', image: '/images/posters/schema-comparison.webp', width: 930, height: 672, guide: '/docs/schema-comparison' },
  copy: { video: '/videos/copy.webm', image: '/images/posters/copy.webp', width: 798, height: 618, guide: '/docs/import-export/copy' },
  charts: { image: '/images/home/charts.webp', width: 1394, height: 1058, guide: '/docs/charts' },
  plans: { image: '/images/home/query-plan.webp', width: 1394, height: 863, guide: '/docs/query-plans' }
}
const cards = computed<Card[]>(() => Object.entries(cardMedia).map(([key, { video, image, width, height, guide }], i) => ({
  eyebrow: t(`home.cards.${key}.eyebrow`),
  title: t(`home.cards.${key}.title`),
  subtitle: t(`home.cards.${key}.subtitle`),
  content: t(`home.cards.${key}.content`),
  alt: t(`home.cards.${key}.alt`),
  mediaPath: video,
  isVideo: !!video,
  poster: image,
  width,
  height,
  mediaPosition: i % 2 ? 'left' : 'right',
  link: { to: localePath(guide), label: t('home.features.guide') }
})))

const moreFeatures = computed(() => [
  { key: 'diagram', appIcon: 'diagram' },
  { key: 'fakeData', appIcon: 'wand', guide: '/docs/insert-rows/fake-data' },
  { key: 'files', appIcon: 'table+arrow', guide: '/docs/import-export/files' },
  { key: 'review', appIcon: 'table+pencil', guide: '/docs/table-data' },
  { key: 'splitTabs', appIcon: 'tab' },
  { key: 'palette', appIcon: 'keyboard' }
].map(({ key, appIcon, guide }) => ({
  title: t(`home.more.${key}.title`),
  content: t(`home.more.${key}.content`),
  appIcon,
  link: guide ? { to: localePath(guide), label: t('home.features.guide') } : undefined
})))

// Previews of gallery themes (antares-sql/themes), fanned out
const themes = ['github', 'gruvbox', 'dracula']
const themeLayout = [
  'left-0 top-0 -rotate-3',
  'right-0 top-[8%] rotate-2',
  'bottom-0 left-[11%]'
]

const blocks = computed(() => [
  { key: 'free', icon: 'BrandOpenSourceIcon' },
  { key: 'evolving', icon: 'CometIcon' },
  { key: 'community', icon: 'SocialIcon' },
  { key: 'private', icon: 'WallIcon' }
].map(({ key, icon }) => ({
  title: t(`home.values.${key}.title`),
  content: t(`home.values.${key}.content`),
  icon
})))

const steps = computed<Step[]>(() => [
  { title: 'MySQL & MariaDB', subtitle: t('home.databases.supported'), status: 'complete', nextStatus: 'complete', icons: ['brand:mysql', 'brand:mariadb'] },
  { title: 'PostgreSQL', subtitle: t('home.databases.supported'), status: 'complete', nextStatus: 'complete', icons: ['brand:postgresql'] },
  { title: 'SQLite', subtitle: t('home.databases.supported'), status: 'complete', nextStatus: 'complete', icons: ['brand:sqlite'] },
  { title: 'Firebird SQL', subtitle: t('home.databases.supported'), status: 'complete', nextStatus: 'complete', icons: ['brand:firebird'] },
  { title: 'SQL Server', subtitle: t('home.databases.supported'), status: 'complete', nextStatus: 'complete', icons: ['brand:sqlserver'] },
  { title: 'DuckDB', subtitle: t('home.databases.preview'), status: 'complete', nextStatus: 'incomplete', icons: ['brand:duckdb'] },
  { title: 'YugabyteDB', subtitle: t('home.databases.coming'), status: 'incomplete', nextStatus: 'incomplete', icons: ['brand:yugabytedb'] },
  { title: 'TiDB', subtitle: t('home.databases.coming'), status: 'incomplete', nextStatus: 'incomplete', icons: ['brand:tidb'] },
  { title: 'libSQL', subtitle: t('home.databases.coming'), status: 'incomplete', nextStatus: 'incomplete', icons: ['brand:libsql'] },
  { title: 'ClickHouse', subtitle: t('home.databases.coming'), status: 'incomplete', nextStatus: 'incomplete', icons: ['brand:clickhouse'] },
  { title: 'CockroachDB', subtitle: t('home.databases.coming'), status: 'incomplete', nextStatus: 'incomplete', icons: ['brand:cockroachdb'] },
  { title: t('home.databases.more'), subtitle: t('home.databases.coming'), status: 'incomplete', nextStatus: false, icons: ['database'] }
])
</script>
