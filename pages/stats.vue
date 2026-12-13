<template>
  <div>
    <Head>
      <Title>Download stats | Antares SQL</Title>
      <Meta name="robots" content="noindex, nofollow" />
    </Head>
    <main>
      <BasePageContent>
        <div class="flex flex-col gap-4 px-1 py-12 text-gray-50 sm:flex-row sm:items-end sm:justify-between lg:py-16">
          <div class="space-y-3">
            <h1 class="text-4xl font-bold leading-tight sm:text-5xl">
              Download stats
            </h1>
            <p class="text-gray-400">
              Installer downloads of the latest {{ RELEASES_PER_CHANNEL }} releases of each channel, from the GitHub API.
              "All time" sums every release of the channel (the nightly repo keeps only its latest builds).
              The +/- changes compare each release with the previous one: the latest is still collecting downloads.
              <span v-if="loadedAt">Loaded at {{ loadedAt.toLocaleTimeString('en-GB') }}.</span>
            </p>
          </div>
          <BaseButton variant="secondary" size="sm" :is-loading="loading" class="self-start sm:self-auto" @click="refresh">
            <RefreshIcon size="18" /> Reload
          </BaseButton>
        </div>

        <p v-if="error" class="mb-8 rounded-2xl bg-red-500/10 p-4 text-red-300 ring-1 ring-red-400/30">
          {{ error }}
        </p>

        <div class="space-y-12 pb-20">
          <section v-for="channel in channels" :key="channel.label" class="space-y-4 text-gray-50">
            <h2 class="flex flex-wrap items-baseline gap-x-3 text-3xl font-bold">
              {{ channel.label }}
              <span class="text-sm font-normal text-gray-400">{{ channel.repo }}</span>
            </h2>

            <p v-if="loading && !channel.releases.length" class="text-gray-400">
              Loading…
            </p>
            <p v-else-if="!channel.releases.length" class="text-gray-400">
              No releases.
            </p>

            <div v-else class="overflow-x-auto rounded-3xl bg-surface ring-1 ring-white/5">
              <table class="w-full whitespace-nowrap text-left">
                <thead>
                  <tr class="border-b border-line align-bottom text-sm text-gray-400">
                    <th class="px-4 py-3 font-bold uppercase tracking-widest sm:px-6">
                      Package
                    </th>
                    <th v-for="release in channel.releases" :key="release.id" class="px-4 py-3 text-right font-normal">
                      <a :href="release.html_url" target="_blank" class="font-mono font-medium text-accent-500 hover:underline">{{ release.tag_name }}</a>
                      <span class="block text-xs">{{ formatDate(release.published_at) }}</span>
                    </th>
                    <th class="px-4 py-3 text-right font-normal sm:px-6">
                      <span class="font-bold uppercase tracking-widest">All time</span>
                      <span class="block text-xs">{{ channel.releaseCount }} releases</span>
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-white/5">
                  <tr v-for="row in channel.rows" :key="row.key" class="hover:bg-white/5">
                    <td class="px-4 py-2 sm:px-6">
                      <span class="inline-block w-20 text-gray-400">{{ row.os }}</span>
                      {{ row.format }}
                      <span class="ml-1 text-sm text-gray-400">{{ row.arch }}</span>
                    </td>
                    <td
                      v-for="(release, i) in channel.releases"
                      :key="release.id"
                      class="px-4 py-2 text-right tabular-nums"
                      :title="row.files[i]"
                    >
                      <template v-if="row.counts[i] !== undefined">
                        {{ formatNumber(row.counts[i]) }}
                        <TrendLabel :trend="i + 1 < channel.totals.length ? trend(row.counts[i], row.counts[i + 1]) : undefined" />
                        <span class="inline-block w-10 text-xs text-gray-400">{{ share(row.counts[i], channel.totals[i]) }}</span>
                      </template>
                      <span v-else class="text-gray-500">–</span>
                    </td>
                    <td class="px-4 py-2 text-right font-medium tabular-nums sm:px-6">
                      {{ formatNumber(row.total) }}
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr class="border-t border-line font-bold">
                    <td class="px-4 py-3 sm:px-6">
                      Total
                    </td>
                    <td v-for="(release, i) in channel.releases" :key="release.id" class="px-4 py-3 text-right tabular-nums">
                      {{ formatNumber(channel.totals[i]) }}
                      <TrendLabel :trend="i + 1 < channel.totals.length ? trend(channel.totals[i], channel.totals[i + 1]) : undefined" />
                      <span class="inline-block w-10" />
                    </td>
                    <td class="px-4 py-3 text-right tabular-nums text-accent-500 sm:px-6">
                      {{ formatNumber(channel.total) }}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>
        </div>
      </BasePageContent>
    </main>
  </div>
</template>

<script setup lang="ts">
// Personal page of the maintainer: not linked anywhere, not indexed (noindex here, excluded from the sitemap)
import { RefreshIcon } from 'vue-tabler-icons'
import BaseButton from '~/components/BaseButton.vue'

definePageMeta({ i18n: false })

const RELEASES_PER_CHANNEL = 3

type Asset = { name: string, download_count: number }
type Release = { id: number, tag_name: string, html_url: string, published_at: string, prerelease: boolean, draft: boolean, assets: Asset[] }
type Row = { key: string, os: string, format: string, arch: string, order: number, counts: (number | undefined)[], files: (string | undefined)[], total: number }

/** Every release of a repo (100 per API call), for the all-time totals */
async function fetchAllReleases (repo: string) {
  const releases: Release[] = []
  for (let page = 1; ; page++) {
    const batch = await $fetch<Release[]>(`https://api.github.com/repos/${repo}/releases`, { query: { per_page: 100, page } })
    releases.push(...batch)
    if (batch.length < 100) return releases
  }
}

// Fetched in the browser, as the downloads page: the counts must be fresh
const { data: appReleases, status: appStatus, error: appError, refresh: refreshApp } = await useAsyncData(
  'stats-antares', () => fetchAllReleases('antares-sql/antares'), { server: false }
)
// The nightly repo keeps only its latest builds: its totals cover those
const { data: nightlyReleases, status: nightlyStatus, error: nightlyError, refresh: refreshNightly } = await useAsyncData(
  'stats-antares-nightly', () => fetchAllReleases('antares-sql/antares-nightly'), { server: false }
)

const loading = computed(() => [appStatus.value, nightlyStatus.value].some(s => s === 'pending' || s === 'idle'))
const error = computed(() => {
  const err = appError.value || nightlyError.value
  // Unauthenticated calls are limited to 60/hour per IP
  return err ? `GitHub API error: ${err.statusCode === 403 ? 'rate limit exceeded, retry later' : err.message}` : undefined
})

const loadedAt = ref<Date>()
watch(loading, (isLoading) => {
  if (!isLoading) loadedAt.value = new Date()
})

function refresh () {
  refreshApp()
  refreshNightly()
}

/** Installers and app packages only: no update manifests (.yml), blockmaps or debug files */
const PACKAGE_PATTERN = /\.(exe|msi|dmg|pkg|zip|AppImage|deb|rpm|snap|tar\.gz)$/i

const OS_ORDER = ['Windows', 'Linux', 'macOS', 'Other']
const FORMAT_ORDER = ['Installer (.exe)', 'Portable (.exe)', 'AppImage', '.deb', '.rpm', '.dmg', '.zip']
const ARCH_ORDER = ['x64', 'ARM64', 'ARMv7']

/** Package of a file, from its name (it follows the artifactName of the app build) */
function classify (name: string) {
  const lower = name.toLowerCase()
  const ext = (name.match(PACKAGE_PATTERN)?.[1] ?? '').toLowerCase()

  let os = 'Other'
  if (ext === 'exe' || ext === 'msi' || /win/.test(lower)) os = 'Windows'
  else if (ext === 'dmg' || ext === 'pkg' || /mac/.test(lower)) os = 'macOS'
  else if (/linux|appimage|\.deb$|\.rpm$|\.snap$/.test(lower)) os = 'Linux'

  let arch = 'x64'
  if (/arm64|aarch64/.test(lower)) arch = 'ARM64'
  else if (/armv7l/.test(lower)) arch = 'ARMv7'

  let format = ext === 'appimage' ? 'AppImage' : `.${ext}`
  if (ext === 'exe') format = /portable/.test(lower) ? 'Portable (.exe)' : 'Installer (.exe)'

  const rank = (list: string[], value: string) => (list.includes(value) ? list.indexOf(value) : list.length)
  const order = rank(OS_ORDER, os) * 10000 + rank(FORMAT_ORDER, format) * 100 + rank(ARCH_ORDER, arch)
  return { key: `${os}|${format}|${arch}`, os, format, arch, order }
}

/** The macOS .zip is built together with the .dmg and tied to it: not tracked as a package of its own */
const isTracked = (name: string) => PACKAGE_PATTERN.test(name) && !/mac.*\.zip$/i.test(name)

const packagesOf = (release: Release) => release.assets.filter(a => isTracked(a.name))

/** Table of a channel: one column per recent release, the totals over every release of the channel (newest first) */
function buildChannel (label: string, repo: string, allReleases: Release[]) {
  const releases = allReleases.slice(0, RELEASES_PER_CHANNEL)
  const rows = new Map<string, Row>()
  // One release more than the columns: the oldest column also gets its trend
  allReleases.slice(0, RELEASES_PER_CHANNEL + 1).forEach((release, i) => {
    for (const asset of packagesOf(release)) {
      const pkg = classify(asset.name)
      // The extra release adds no rows of its own
      if (i === RELEASES_PER_CHANNEL && !rows.has(pkg.key)) continue
      const row = rows.get(pkg.key) ?? { ...pkg, counts: [], files: [], total: 0 }
      row.counts[i] = (row.counts[i] ?? 0) + asset.download_count
      row.files[i] = asset.name
      rows.set(pkg.key, row)
    }
  })

  // All-time totals, also of packages no longer built
  let total = 0
  for (const asset of allReleases.flatMap(packagesOf)) {
    total += asset.download_count
    const row = rows.get(classify(asset.name).key)
    if (row) row.total += asset.download_count
  }

  const sorted = [...rows.values()].sort((a, b) => a.order - b.order)
  const totals = allReleases.slice(0, RELEASES_PER_CHANNEL + 1).map((_, i) => sum(sorted.map(row => row.counts[i])))
  return { label, repo, releases, rows: sorted, totals, total, releaseCount: allReleases.length }
}

const channels = computed(() => {
  const app = (appReleases.value ?? []).filter(r => !r.draft)
  const nightly = (nightlyReleases.value ?? []).filter(r => !r.draft)
  return [
    buildChannel('Stable', 'antares-sql/antares', app.filter(r => !r.prerelease)),
    buildChannel('Pre-release', 'antares-sql/antares', app.filter(r => r.prerelease)),
    buildChannel('Nightly', 'antares-sql/antares-nightly', nightly)
  ]
})

function sum (values: (number | undefined)[]) {
  return values.reduce<number>((total, value) => total + (value ?? 0), 0)
}

/** Change from the previous release: 'new' for a package it did not have */
function trend (count: number | undefined, previous: number | undefined) {
  if (count === undefined) return undefined
  if (previous === undefined) return { label: 'new', class: 'text-sky-300' }
  if (!previous) return undefined
  const change = Math.round((count - previous) / previous * 100)
  if (change > 0) return { label: `+${change}%`, class: 'text-green-400' }
  if (change < 0) return { label: `-${-change}%`, class: 'text-red-400' }
  return { label: '0%', class: 'text-gray-400' }
}

/** Trend next to a count, in a fixed width to keep the columns aligned */
const TrendLabel = (props: { trend?: ReturnType<typeof trend> }) =>
  h('span', { class: ['inline-block w-14 text-xs font-medium', props.trend?.class] }, props.trend?.label ?? '')
TrendLabel.props = ['trend']

const share = (count: number | undefined, total: number) => (total && count !== undefined ? `${Math.round(count / total * 100)}%` : '')
const formatNumber = (value: number) => value.toLocaleString('en-US')
const formatDate = (date: string) => new Date(date).toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' })
</script>
