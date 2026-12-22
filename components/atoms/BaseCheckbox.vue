<script setup lang="ts">
const model = defineModel<boolean>({ default: false })

const { disabled = false } = defineProps<{ disabled?: boolean }>()

// aria-invalid, aria-describedby gibi öznitelikler etikete değil kutunun kendisine gider.
defineOptions({ inheritAttrs: false })
</script>

<template>
  <label
    class="flex min-h-9 items-center gap-3"
    :class="disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'"
  >
    <input
      v-model="model"
      v-bind="$attrs"
      type="checkbox"
      :disabled="disabled"
      class="size-5 shrink-0 accent-primary"
    />
    <slot />
  </label>
</template>
