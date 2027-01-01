<template>
  <div>
    <main>
      <BasePageContent>
        <div class="space-y-6 px-1 py-12 text-gray-50 lg:py-16">
          <!-- eslint-disable-next-line vue/no-v-html -- trusted markup from the locale files -->
          <h1 class="text-4xl font-bold leading-tight sm:text-5xl" v-html="t('downloads.heading')" />
          <p class="text-xl text-gray-200 sm:text-2xl">
            {{ t('downloads.lead') }}
          </p>
          <p v-if="latestStable" class="flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-400">
            <span>{{ t('downloads.latestStable') }} <b class="text-gray-50">{{ latestStable.tag_name }}</b></span>
            <span aria-hidden="true">·</span>
            <span>{{ formatDate(latestStable.published_at) }}</span>
            <span aria-hidden="true">·</span>
            <a :href="latestStable.html_url" target="_blank" class="inline-flex items-center gap-1 font-medium text-accent-500 hover:underline">
              {{ t('downloads.releaseNotes') }} <ExternalLinkIcon size="16" />
            </a>
          </p>
        </div>

        <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          <DownloadPlatform
            name="Windows"
            icon="windows"
            :current="os === 'Windows'"
            :class="{ 'order-first lg:order-none': os === 'Windows' }"
            :groups="groups('windows')"
          >
            <a href="https://apps.microsoft.com/detail/9nhtb9sq51r1?mode=direct" rel="nofollow" target="_blank">
              <img class="h-12" src="https://get.microsoft.com/images/en-us%20dark.svg" :alt="t('downloads.msStore')">
            </a>
          </DownloadPlatform>

          <DownloadPlatform
            name="Linux"
            icon="linux"
            :current="os === 'Linux'"
            :class="{ 'order-first lg:order-none': os === 'Linux' }"
            :groups="groups('linux')"
          >
            <a href="https://flathub.org/apps/it.fabiodistasio.AntaresSQL" target="_blank" rel="nofollow">
              <img class="h-12" :alt="t('downloads.flathub')" src="https://dl.flathub.org/assets/badges/flathub-badge-en.svg">
            </a>
            <a href="https://snapcraft.io/antares" target="_blank" rel="nofollow">
              <img class="h-12" :alt="t('downloads.snap')" src="~/assets/images/snap-store-black.svg">
            </a>
            <a href="https://aur.archlinux.org/packages/antares-sql-bin" target="_blank" rel="nofollow">
              <img class="h-12" :alt="t('downloads.aur')" src="https://raw.githubusercontent.com/antares-sql/antares/master/docs/aur-badge.svg">
            </a>
          </DownloadPlatform>

          <DownloadPlatform
            name="macOS"
            icon="apple"
            :current="os === 'macOS'"
            :class="{ 'order-first lg:order-none': os === 'macOS' }"
            :groups="groups('mac')"
          >
            <BaseButton :to="t('downloads.macInstallUrl')" variant="light" size="sm">
              {{ t('downloads.macInstall') }} <ExternalLinkIcon size="16" />
            </BaseButton>
          </DownloadPlatform>
        </div>

        <section class="my-16 flex flex-col gap-5 rounded-3xl bg-surface p-8 text-gray-50 ring-1 ring-purple-400/20 lg:flex-row lg:items-start lg:p-10">
          <AlertTriangleIcon size="40" class="shrink-0 text-purple-300" />
          <div class="space-y-3">
            <h2 class="text-2xl font-bold">
              {{ t('downloads.preTitle') }}
            </h2>
            <!-- eslint-disable-next-line vue/no-v-html -- trusted markup from the locale files -->
            <p class="text-gray-300" v-html="t('downloads.preP1')" />
            <p class="text-gray-300">
              {{ t('downloads.preP2') }}
              <i18n-t v-if="latestNightly?.name" keypath="downloads.latestNightly" scope="global">
                <template #name>
                  <b class="text-gray-50">{{ latestNightly.name }}</b>
                </template>
              </i18n-t>
            </p>
            <a
              href="https://github.com/antares-sql/antares-nightly/releases"
              target="_blank"
              class="inline-flex items-center gap-1 font-semibold text-accent-500 hover:underline"
            >
              {{ t('downloads.allNightly') }} <ExternalLinkIcon size="16" />
            </a>
          </div>
        </section>
      </BasePageContent>
    </main>
  </div>
</template>

<script setup lang="ts">
import { AlertTriangleIcon, ExternalLinkIcon } from 'vue-tabler-icons'
import BaseButton from '~/components/BaseButton.vue'
import type { DownloadGroup, DownloadRow } from '~/components/DownloadPlatform.vue'
import DownloadPlatform from '~/components/DownloadPlatform.vue'
import getOS from '~/libs/getOS'

const { t, locale } = useI18n()

const description = computed(() => t('downloads.description'))
useSeoMeta({
  title: () => `${t('downloads.ogTitle')} | ${t('meta.tagline')}`,
  description,
  ogDescription: description,
  ogTitle: () => t('downloads.ogTitle')
})

type Asset = { name: string, browser_download_url: string }
type Release = { name: string, tag_name: string, html_url: string, published_at: string, prerelease: boolean, assets: Asset[] }
type Platform = 'windows' | 'linux' | 'mac'

// Fetched in the browser: the page is prerendered and the releases must be fresh
const { data: releases, status } = await useFetch<Release[]>('https://api.github.com/repos/antares-sql/antares/releases', { server: false })
// Nightly builds of the develop branch (Windows x64, Linux x64, macOS x64 and arm64), published by antares-sql/antares-nightly
const { data: latestNightly } = await useFetch<Release>('https://api.github.com/repos/antares-sql/antares-nightly/releases/latest', { server: false })

const os = ref<string | undefined>()
onMounted(() => {
  os.value = getOS()
})

const latestStable = computed(() => releases.value?.find(r => !r.prerelease))
// A beta older than the latest stable is not worth showing
const latestBeta = computed(() => {
  const beta = releases.value?.find(r => r.prerelease)
  return beta && latestStable.value && beta.published_at < latestStable.value.published_at ? undefined : beta
})

/** Files of each platform, matched by name (they follow the artifactName of the app build); nightly only for the main ones */
const files: Record<Platform, { arch: string, format: string, pattern: RegExp, nightly?: false }[]> = {
  windows: [
    { arch: '64-bit', format: 'installer', pattern: /(win|win_x64)\.exe$/ },
    { arch: 'ARMv8', format: 'installer', pattern: /win_arm64\.exe$/, nightly: false },
    { arch: '64-bit', format: 'portable', pattern: /portable\.exe$/, nightly: false }
  ],
  linux: [
    { arch: '64-bit', format: 'AppImage', pattern: /x86_64\.AppImage$/ },
    { arch: '64-bit', format: '.deb', pattern: /linux_amd64\.deb$/, nightly: false },
    { arch: 'ARMv8', format: 'AppImage', pattern: /arm64\.AppImage$/ },
    { arch: 'ARMv8', format: '.deb', pattern: /linux_arm64\.deb$/, nightly: false },
    { arch: 'ARMv7', format: 'AppImage', pattern: /armv7l\.AppImage$/ },
    { arch: 'ARMv7', format: '.deb', pattern: /linux_armv7l\.deb$/, nightly: false }
  ],
  mac: [
    { arch: '64-bit', format: 'Intel (.dmg)', pattern: /(mac|mac_x64)\.dmg$/ },
    { arch: 'ARMv8', format: 'Apple Silicon (.dmg)', pattern: /mac_arm64\.dmg$/ }
  ]
}

function rowsOf (release: Release | null | undefined, platform: Platform, channel?: DownloadRow['channel']): DownloadRow[] {
  if (!release?.assets) return []
  return files[platform]
    .filter(file => channel !== 'nightly' || file.nightly !== false)
    .flatMap(({ arch, format, pattern }) => {
      const asset = release.assets.find(a => pattern.test(a.name))
      // Installer and portable formats are labels to translate, the others are file types
      const label = format === 'installer' || format === 'portable' ? t(`downloads.${format}`) : format
      return asset ? [{ arch, format: label, url: asset.browser_download_url, fileName: asset.name, channel, version: release.tag_name }] : []
    })
}

function groups (platform: Platform): DownloadGroup[] {
  const loading = status.value === 'pending' || status.value === 'idle'
  const stable: DownloadRow[] = rowsOf(latestStable.value, platform)
  if (platform === 'linux') {
    stable.push({ arch: t('downloads.all'), format: t('downloads.apt'), url: 'https://github.com/antares-sql/antares-ppa', external: true, title: t('downloads.aptTitle') })
  }
  const prerelease = [
    ...rowsOf(latestBeta.value, platform, 'beta'),
    ...rowsOf(latestNightly.value, platform, 'nightly')
  ]
  return [
    { label: t('downloads.stable'), version: latestStable.value?.tag_name, loading, rows: stable },
    ...(prerelease.length ? [{ label: t('downloads.prerelease'), rows: prerelease }] : [])
  ]
}

const formatDate = (date: string) => new Date(date).toLocaleDateString(locale.value, { year: 'numeric', month: 'long', day: 'numeric' })
</script>
