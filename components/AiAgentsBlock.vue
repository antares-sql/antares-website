<template>
  <!-- AI agents (home): a boxed block in its own indigo/cyan palette, to break the open orange sections (DESIGN.md → Color) -->
  <div class="gradient-animate relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-violet-950 to-purple-950 px-6 py-12 text-gray-50 ring-1 ring-indigo-300/15 [animation-duration:12s] lg:p-16">
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(rgb(165_180_252/0.16)_1px,transparent_1px)] bg-[length:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
    <div class="absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden="true" />
    <div class="absolute -bottom-40 -left-24 -z-10 size-96 rounded-full bg-fuchsia-500/20 blur-3xl" aria-hidden="true" />

    <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div class="space-y-5 text-center lg:text-left">
        <p class="flex items-center justify-center gap-3 lg:justify-start">
          <span class="text-sm font-bold uppercase tracking-widest text-cyan-300">{{ t('ai.eyebrow') }}</span>
          <span class="rounded-full border border-cyan-300/40 px-2 py-0.5 font-mono text-xs text-cyan-200">beta</span>
        </p>
        <h2 class="text-4xl font-bold leading-tight">
          {{ t('ai.title') }}
        </h2>
        <!-- eslint-disable-next-line vue/no-v-html -- trusted markup from the locale files -->
        <p class="text-xl text-indigo-100" v-html="t('ai.lead')" />
        <p class="text-lg text-indigo-200">
          {{ t('ai.p1') }}
        </p>
        <p class="text-lg text-indigo-200">
          {{ t('ai.p2') }}
        </p>
        <div class="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
          <BaseButton :to="localePath('/docs/ai-agents')" variant="light">
            {{ t('ai.start') }}
          </BaseButton>
          <BaseButton :to="localePath('/docs/ai-agents/ollama')" variant="ghost">
            <AntaresIcon name="brand:ollama" size="20" /> {{ t('ai.ollama') }}
          </BaseButton>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-md">
        <!-- The "cable" the agents are plugged into -->
        <div class="absolute inset-y-8 left-11 w-px bg-gradient-to-b from-cyan-300/60 via-indigo-300/30 to-transparent" aria-hidden="true" />
        <ul class="relative space-y-3" :aria-label="t('ai.listLabel')">
        <li
          v-for="agent in agents"
          :key="agent.name"
          class="relative flex items-center gap-4 rounded-2xl px-4 py-3"
          :class="agent.custom
            ? 'border border-dashed border-indigo-300/40'
            : agent.local
              ? 'bg-white/10 ring-1 ring-cyan-300/40 backdrop-blur'
              : 'bg-white/5 ring-1 ring-white/10 backdrop-blur'"
        >
          <span class="grid size-14 shrink-0 place-items-center rounded-xl bg-violet-900 ring-1 ring-white/10">
            <AntaresIcon :name="agent.icon" size="30" />
          </span>
          <span class="min-w-0 text-left">
            <span class="block text-lg font-bold">{{ agent.name }}</span>
            <span class="block font-mono text-sm text-indigo-200">{{ agent.note }}</span>
          </span>
          <span
            v-if="agent.local"
            class="ml-auto hidden shrink-0 rounded-full bg-cyan-300/15 px-2.5 py-1 font-mono text-xs text-cyan-200 sm:inline"
          >{{ t('ai.local') }}</span>
        </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import AntaresIcon from '~/components/theme-editor/AntaresIcon.vue'
import BaseButton from '~/components/BaseButton.vue'

// Agents of the guides (content/docs/ai-agents), local first; the last row stands for any ACP agent
const { t } = useI18n()
const localePath = useLocalePath()

const agents = computed(() => [
  { name: 'Ollama', icon: 'brand:ollama', note: t('ai.notes.ollama'), local: true },
  { name: 'Claude', icon: 'brand:claude', note: t('ai.notes.claude') },
  { name: 'GitHub Copilot', icon: 'brand:copilot', note: t('ai.notes.copilot') },
  { name: t('ai.yourAgent'), icon: 'plug', note: t('ai.notes.custom'), custom: true }
])
</script>

