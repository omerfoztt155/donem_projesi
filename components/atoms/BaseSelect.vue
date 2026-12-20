<script setup lang="ts" generic="T extends string">
const model = defineModel<T>({ required: true })

const { disabled = false } = defineProps<{
  options: readonly { value: T; label: string }[]
  disabled?: boolean
}>()
</script>

<template>
  <select
    v-model="model"
    :disabled="disabled"
    class="min-h-11 border-2 border-primary bg-panel px-3 disabled:cursor-not-allowed disabled:bg-mist disabled:text-muted"
  >
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.label }}
    </option>
  </select>
</template>
