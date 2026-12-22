<script setup lang="ts" generic="T extends string">
const model = defineModel<T>({ required: true })

const { disabled = false } = defineProps<{
  value: T
  name: string
  disabled?: boolean
}>()
</script>

<template>
  <!-- Seçenek kartı: bütün kutu tıklanır, seçili olan ana renkle çerçevelenir. -->
  <label
    class="flex items-start gap-3 border-2 p-4"
    :class="[
      model === value ? 'border-primary bg-panel' : 'border-mist',
      disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:border-primary',
    ]"
  >
    <input
      v-model="model"
      type="radio"
      :name="name"
      :value="value"
      :disabled="disabled"
      class="mt-0.5 size-5 shrink-0 accent-primary"
    />
    <span class="grow"><slot /></span>
  </label>
</template>
