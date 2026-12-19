<script setup lang="ts">
const { selected = false, disabled = false } = defineProps<{
  label: string
  selected?: boolean
  /** Stokta olmayan beden */
  disabled?: boolean
}>()
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    :aria-pressed="selected"
    :aria-label="disabled ? `${label}, stokta yok` : label"
    class="group disabled:cursor-not-allowed"
  >
    <span
      class="hex-wide flex min-h-10 min-w-14 items-center justify-center px-4 text-sm font-semibold transition-colors [--cut:0.6rem]"
      :class="[
        selected ? 'bg-primary text-surface' : 'bg-mist',
        disabled ? 'text-muted line-through opacity-60' : !selected && 'group-hover:bg-accent',
      ]"
    >
      {{ label }}
    </span>
  </button>
</template>
