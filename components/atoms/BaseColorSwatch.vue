<script setup lang="ts">
const { selected = false } = defineProps<{ name: string; hex: string; selected?: boolean }>()
</script>

<template>
  <button type="button" :aria-label="name" :title="name" :aria-pressed="selected" class="p-0.5">
    <span
      class="hex block h-7 w-8 transition-all"
      :class="selected ? 'bg-ink p-1' : 'bg-muted/60 p-0.5'"
    >
      <span class="hex block size-full" :style="{ backgroundColor: hex }" />
    </span>
  </button>
</template>
