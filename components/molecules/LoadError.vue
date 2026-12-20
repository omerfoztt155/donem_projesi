<script setup lang="ts">
const { actionLabel = 'Yeniden dene' } = defineProps<{ message: string; actionLabel?: string }>()

const emit = defineEmits<{ action: [] }>()
</script>

<template>
  <div role="alert" class="space-y-4 border-2 border-danger px-6 py-12 text-center">
    <p>{{ message }}</p>
    <BaseButton @click="emit('action')">{{ actionLabel }}</BaseButton>
  </div>
</template>
