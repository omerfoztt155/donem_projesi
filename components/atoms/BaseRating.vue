<script setup lang="ts">
/**
 * Yıldız puanı. v-model verilmezse yalnızca gösterir; verilirse 5 seçenekli bir radyo
 * grubu olur ve ok tuşlarıyla seçilebilir.
 */
const model = defineModel<number>()

const {
  value = 0,
  label = 'Puan',
  size = 'md',
} = defineProps<{
  /** Gösterilecek puan (gösterim modunda) */
  value?: number
  /** Seçim modunda grubun adı */
  label?: string
  size?: 'sm' | 'md'
}>()

const name = useId()
const stars = [1, 2, 3, 4, 5]
const interactive = computed(() => model.value !== undefined)
const shown = computed(() => (interactive.value ? (model.value ?? 0) : value))
const starPath = 'M12 2.8l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 17l-5.8 3.3 1.4-6.4-4.9-4.4 6.5-.7z'
const sizeClass = computed(() => (size === 'sm' ? 'size-4' : 'size-7'))
</script>

<template>
  <fieldset v-if="interactive" class="flex">
    <legend class="sr-only">{{ label }}</legend>
    <label
      v-for="star in stars"
      :key="star"
      class="cursor-pointer p-0.5 has-focus-visible:outline-2 has-focus-visible:outline-ink"
    >
      <input v-model="model" type="radio" :name="name" :value="star" class="sr-only" />
      <span class="sr-only">{{ star }} yıldız</span>
      <svg viewBox="0 0 24 24" :class="sizeClass" class="text-ink" aria-hidden="true">
        <path
          :d="starPath"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linejoin="round"
          :fill="star <= shown ? 'currentColor' : 'none'"
        />
      </svg>
    </label>
  </fieldset>
  <span v-else role="img" :aria-label="`5 üzerinden ${value} puan`" class="inline-flex">
    <svg
      v-for="star in stars"
      :key="star"
      viewBox="0 0 24 24"
      :class="sizeClass"
      class="text-ink"
      aria-hidden="true"
    >
      <!-- Yarım yıldız: soldan dolgu, maske yerine iki katman -->
      <path
        :d="starPath"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linejoin="round"
        fill="none"
      />
      <path
        v-if="shown >= star - 0.5"
        :d="starPath"
        fill="currentColor"
        :style="shown < star ? 'clip-path: inset(0 50% 0 0)' : undefined"
      />
    </svg>
  </span>
</template>
