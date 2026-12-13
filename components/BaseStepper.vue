<template>
  <!-- Timeline of steps (supported databases): a winding path on desktop (rows of `perRow`, every other row right to left,
       joined by U-turns), vertical on phones. The DOM keeps the path order; the desktop grid places each step. -->
  <ol class="relative grid gap-6 lg:grid-cols-[repeat(var(--per-row),minmax(0,1fr))] lg:gap-x-0 lg:gap-y-12" :style="{ '--per-row': perRow }">
    <li
      v-for="(step, i) in steps"
      :key="step.title"
      class="relative flex items-center gap-5 lg:flex-col lg:gap-4 lg:text-center lg:[grid-column:var(--col)] lg:[grid-row:var(--row)]"
      :style="{ '--col': placement(i).col, '--row': placement(i).row }"
      data-aos="fade-in"
      data-aos-duration="1200"
      :data-aos-delay="100 * i"
    >
      <!-- connector towards the next step, colored by nextStatus, from circle edge to circle edge. It is drawn by this
           step so that the next one (later in the DOM, its own stacking context because of AOS) paints over its end. -->
      <template v-if="step.nextStatus">
        <!-- phones: down to the next step -->
        <span
          aria-hidden="true"
          class="absolute left-8 top-full h-6 w-0.5 lg:hidden"
          :class="step.nextStatus === 'complete' ? 'bg-accent-600' : 'bg-white/10'"
        />
        <!-- desktop, U-turn: from the circle to the edge of the cell, down to the circle of the next row -->
        <span
          v-if="placement(i).turn"
          aria-hidden="true"
          class="absolute top-8 hidden h-[calc(100%+3rem)] border-2 lg:block"
          :class="[
            placement(i).reversed
              ? 'left-0 right-[calc(50%+2rem)] rounded-l-[3rem] border-r-0'
              : 'left-[calc(50%+2rem)] right-0 rounded-r-[3rem] border-l-0',
            step.nextStatus === 'complete' ? 'border-accent-600' : 'border-white/10'
          ]"
        />
        <!-- desktop, same row: sideways, in the direction of the row -->
        <span
          v-else
          aria-hidden="true"
          class="absolute top-8 hidden h-0.5 lg:block"
          :class="[
            placement(i).reversed ? 'left-[calc(-50%+2rem)] right-[calc(50%+2rem)]' : 'left-[calc(50%+2rem)] right-[calc(-50%+2rem)]',
            step.nextStatus === 'complete' ? 'bg-accent-600' : 'bg-white/10'
          ]"
        />
      </template>
      <div
        class="relative flex size-16 shrink-0 items-center justify-center rounded-full ring-4 ring-page"
        :class="step.status === 'complete' ? 'bg-accent-600 text-white shadow-lg shadow-accent-600/30' : 'bg-surface text-gray-400 outline-dashed outline-1 outline-offset-[-1px] outline-white/20'"
      >
        <div v-if="step.icons.length > 1" class="relative size-11">
          <AntaresIcon :name="step.icons[0]" size="26" class="absolute left-0 top-0" />
          <AntaresIcon :name="step.icons[1]" size="26" class="absolute bottom-0 right-0" />
        </div>
        <AntaresIcon v-else :name="step.icons[0]" size="34" />
      </div>
      <div class="space-y-1">
        <p class="text-lg font-bold" :class="step.status === 'complete' ? 'text-gray-50' : 'text-gray-300'">
          {{ step.title }}
        </p>
        <p class="text-sm font-medium" :class="step.status === 'complete' ? 'text-accent-500' : 'text-gray-400'">
          {{ step.subtitle }}
        </p>
      </div>
    </li>
  </ol>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import AntaresIcon from '~/components/theme-editor/AntaresIcon.vue'

export interface Step {
  title: string
  subtitle: string
  status: 'incomplete' | 'complete'
  /** Status of the segment towards the next step (false on the last one) */
  nextStatus: 'incomplete' | 'complete' | false
  /** Antares icon names (`brand:mysql`, `database`...): one, or two drawn overlapped */
  icons: string[]
}

const props = defineProps({
  steps: {
    type: Object as PropType<Step[]>,
    required: true
  },
  /** Steps in each desktop row */
  perRow: {
    type: Number,
    default: 4
  }
})

/** Desktop cell of a step, and whether the path turns down to the next row after it */
const placement = (i: number) => {
  const row = Math.floor(i / props.perRow)
  const pos = i % props.perRow
  const reversed = row % 2 === 1
  return {
    row: row + 1,
    col: reversed ? props.perRow - pos : pos + 1,
    reversed,
    turn: pos === props.perRow - 1
  }
}
</script>
