<script setup lang="ts">
const model = defineModel<string>({ default: '' })

const {
  type = 'text',
  invalid = false,
  disabled = false,
} = defineProps<{
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'number'
  invalid?: boolean
  disabled?: boolean
}>()

// v-model, type="number" alanında sayı döndürür; bileşen dışarıya hep metin verir.
function onInput(event: Event) {
  model.value = (event.target as HTMLInputElement).value
}
</script>

<template>
  <input
    :type="type"
    :value="model"
    :disabled="disabled"
    :aria-invalid="invalid || undefined"
    class="min-h-11 w-full min-w-0 border-2 bg-panel px-3 placeholder:text-muted disabled:cursor-not-allowed disabled:bg-mist disabled:text-muted"
    :class="invalid ? 'border-danger' : 'border-primary'"
    @input="onInput"
  />
</template>
