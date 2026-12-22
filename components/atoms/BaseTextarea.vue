<script setup lang="ts">
const model = defineModel<string>({ default: '' })

const {
  rows = 5,
  invalid = false,
  disabled = false,
} = defineProps<{
  rows?: number
  invalid?: boolean
  disabled?: boolean
}>()
</script>

<template>
  <textarea
    v-model="model"
    :rows="rows"
    :disabled="disabled"
    :aria-invalid="invalid || undefined"
    class="block w-full min-w-0 resize-y border-2 bg-panel px-3 py-2 placeholder:text-muted disabled:cursor-not-allowed disabled:bg-mist disabled:text-muted"
    :class="invalid ? 'border-danger' : 'border-ink'"
  />
</template>
