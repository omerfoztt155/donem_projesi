<script setup lang="ts" generic="T extends string">
const {
  steps,
  current,
  completed = [],
} = defineProps<{
  steps: { key: T; label: string }[]
  current: T | null
  /** Tamamlanan adımlar; bunlara geri dönülebilir */
  completed?: T[]
}>()

const emit = defineEmits<{ select: [step: T] }>()
</script>

<template>
  <nav aria-label="Ödeme adımları">
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-3 sm:gap-x-4">
      <li
        v-for="(step, index) in steps"
        :key="step.key"
        class="flex items-center gap-2 sm:gap-4"
        :aria-current="step.key === current ? 'step' : undefined"
      >
        <span v-if="index > 0" class="h-0.5 w-4 bg-mist sm:w-8" aria-hidden="true" />
        <component
          :is="completed.includes(step.key) ? 'button' : 'span'"
          :type="completed.includes(step.key) ? 'button' : undefined"
          class="group flex items-center gap-2"
          @click="completed.includes(step.key) && emit('select', step.key)"
        >
          <span
            class="hex grid size-8 shrink-0 place-items-center text-sm font-bold"
            :class="
              step.key === current
                ? 'bg-primary text-surface'
                : completed.includes(step.key)
                  ? 'bg-ink text-surface'
                  : 'bg-mist text-muted'
            "
          >
            <BaseIcon v-if="completed.includes(step.key)" name="check" class="size-4" />
            <template v-else>{{ index + 1 }}</template>
          </span>
          <span
            class="text-sm sm:text-base"
            :class="[
              step.key === current ? 'font-bold' : 'text-muted',
              completed.includes(step.key) && 'group-hover:underline',
            ]"
          >
            {{ step.label }}
            <span v-if="completed.includes(step.key)" class="sr-only">(tamamlandı, düzenle)</span>
          </span>
        </component>
      </li>
    </ol>
  </nav>
</template>
