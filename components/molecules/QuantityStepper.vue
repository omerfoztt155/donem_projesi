<script setup lang="ts">
const model = defineModel<number>({ required: true })

const {
  min = 1,
  max = 10,
  disabled = false,
} = defineProps<{ min?: number; max?: number; disabled?: boolean }>()

const buttonClass =
  'grid size-10 place-items-center disabled:cursor-not-allowed disabled:opacity-40'
</script>

<template>
  <div role="group" aria-label="Adet" class="inline-flex items-center border-2 border-primary">
    <button
      type="button"
      aria-label="Adedi azalt"
      :class="buttonClass"
      :disabled="disabled || model <= min"
      @click="model--"
    >
      <BaseIcon name="minus" class="size-4" />
    </button>
    <span class="min-w-8 text-center font-semibold" aria-live="polite">{{ model }}</span>
    <button
      type="button"
      aria-label="Adedi artır"
      :class="buttonClass"
      :disabled="disabled || model >= max"
      @click="model++"
    >
      <BaseIcon name="plus" class="size-4" />
    </button>
  </div>
</template>
