<script setup lang="ts">
const { label = 'Yükleniyor' } = defineProps<{ label?: string }>()
</script>

<template>
  <span role="status" class="inline-block text-primary">
    <svg
      viewBox="0 0 24 24"
      class="size-8 animate-spin"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      aria-hidden="true"
    >
      <path d="M7 3h10l5 9-5 9H7l-5-9z" opacity="0.25" />
      <path d="M7 3h10l5 9" />
    </svg>
    <span class="sr-only">{{ label }}</span>
  </span>
</template>
