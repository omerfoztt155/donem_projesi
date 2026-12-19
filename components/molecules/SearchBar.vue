<script setup lang="ts">
const model = defineModel<string>({ default: '' })

const { placeholder = 'Ürün, kategori veya marka ara' } = defineProps<{ placeholder?: string }>()

const emit = defineEmits<{ search: [term: string] }>()

function submit() {
  const term = model.value.trim()
  if (term) emit('search', term)
}
</script>

<template>
  <form role="search" class="relative" @submit.prevent="submit">
    <BaseInput
      v-model="model"
      type="search"
      class="pr-12"
      :placeholder="placeholder"
      :aria-label="placeholder"
      maxlength="100"
    />
    <button type="submit" aria-label="Ara" class="absolute inset-y-0 right-0 px-3 text-primary">
      <BaseIcon name="search" />
    </button>
  </form>
</template>
