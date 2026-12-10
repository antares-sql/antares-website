<template>
  <!-- AI agents (home): a boxed block in its own indigo/cyan palette, to break the open orange sections (DESIGN.md → Color) -->
  <div class="gradient-animate relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-violet-950 to-purple-950 px-6 py-12 text-gray-50 ring-1 ring-indigo-300/15 [animation-duration:12s] lg:p-16">
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(rgb(165_180_252/0.16)_1px,transparent_1px)] bg-[length:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
    <div class="absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden="true" />
    <div class="absolute -bottom-40 -left-24 -z-10 size-96 rounded-full bg-fuchsia-500/20 blur-3xl" aria-hidden="true" />

    <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div class="space-y-5 text-center lg:text-left">
        <p class="flex items-center justify-center gap-3 lg:justify-start">
          <span class="text-sm font-bold uppercase tracking-widest text-cyan-300">AI agents</span>
          <span class="rounded-full border border-cyan-300/40 px-2 py-0.5 font-mono text-xs text-cyan-200">beta</span>
        </p>
        <h2 class="text-4xl font-bold leading-tight">
          Bring your own AI
        </h2>
        <p class="text-xl text-indigo-100">
          Pair Antares with the agent you already use, <br class="hidden lg:inline">or keep everything on your computer with Ollama.
        </p>
        <p class="text-lg text-indigo-200">
          There is no Antares AI to subscribe to and no model picked for you: connect Claude or GitHub Copilot with your own account,
          any agent that speaks ACP, or a local model through the built-in Ollama agent.
        </p>
        <p class="text-lg text-indigo-200">
          The agent reads the structure of your databases, never the data, and writes queries in a tab.
          You choose the connections it can see, and you run the SQL.
        </p>
        <div class="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
          <BaseButton to="/docs/ai-agents/" variant="light">
            Get started
          </BaseButton>
          <BaseButton to="/docs/ai-agents/ollama/" variant="ghost">
            <AntaresIcon name="brand:ollama" size="20" /> Local models with Ollama
          </BaseButton>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-md">
        <!-- The "cable" the agents are plugged into -->
        <div class="absolute inset-y-8 left-11 w-px bg-gradient-to-b from-cyan-300/60 via-indigo-300/30 to-transparent" aria-hidden="true" />
        <ul class="relative space-y-3" aria-label="Agents you can use">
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
          >local</span>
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
const agents = [
  { name: 'Ollama', icon: 'brand:ollama', note: 'nothing leaves your computer', local: true },
  { name: 'Claude', icon: 'brand:claude', note: 'with your Claude plan' },
  { name: 'GitHub Copilot', icon: 'brand:copilot', note: 'with your Copilot plan' },
  { name: 'Your agent', icon: 'plug', note: 'any ACP agent', custom: true }
]
</script>

