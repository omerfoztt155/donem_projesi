<script setup lang="ts">
const model = defineModel<boolean>({ default: false })

const { disabled = false } = defineProps<{ disabled?: boolean }>()
</script>

<template>
  <label
    class="flex min-h-9 items-center gap-3"
    :class="disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'"
  >
    <input v-model="model" type="checkbox" :disabled="disabled" class="size-5 accent-primary" />
    <slot />
  </label>
</template>
