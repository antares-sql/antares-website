<template>
  <div class="overflow-hidden">
    <Head>
      <Title>{{ t('notFound.short') }} | Antares SQL</Title>
      <Meta name="robots" content="noindex" />
    </Head>
    <BasePageContent>
      <div class="-mt-24 flex h-screen items-center justify-center">
        <div class="space-y-10 pt-44 text-center">
          <Error404Icon class="mx-auto text-accent-500" size="128" stroke-width="1.5" />
          <h1 class="text-5xl font-bold text-gray-50 sm:text-7xl">
            {{ t('notFound.title') }}
          </h1>
          <BaseButton :to="localePath('/')" size="lg">
            <Home2Icon /> {{ t('notFound.home') }}
          </BaseButton>
        </div>
      </div>
    </BasePageContent>
  </div>
</template>
<script setup>
import { Home2Icon, Error404Icon } from 'vue-tabler-icons'
import BaseButton from './BaseButton.vue'

const { t } = useI18n()
const localePath = useLocalePath()
</script>
