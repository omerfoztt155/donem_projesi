<script setup lang="ts">
const { tone = 'danger' } = defineProps<{ tone?: 'danger' | 'success' }>()
</script>

<template>
  <!-- role="alert": mesaj görünür olduğunda ekran okuyucu hemen okur -->
  <div
    role="alert"
    class="border-l-4 px-4 py-3"
    :class="tone === 'danger' ? 'border-danger bg-panel text-danger' : 'border-primary bg-mist'"
  >
    <slot />
  </div>
</template>
