<script setup lang="ts">
import type { ProductColor, ProductSize } from '~/types/catalog'

/** Seçili rengin slug'ı */
const color = defineModel<string>('color', { required: true })
/** Seçili bedenin etiketi */
const size = defineModel<string | null>('size', { required: true })

const { colors, error = '' } = defineProps<{
  colors: ProductColor[]
  sizes: ProductSize[]
  error?: string
}>()

const colorName = computed(() => colors.find((item) => item.slug === color.value)?.name)
</script>

<template>
  <div class="space-y-5">
    <fieldset>
      <legend class="mb-2"><strong>Renk:</strong> {{ colorName }}</legend>
      <div class="flex flex-wrap gap-1">
        <BaseColorSwatch
          v-for="option in colors"
          :key="option.slug"
          :name="option.name"
          :hex="option.hex"
          :selected="option.slug === color"
          @click="color = option.slug"
        />
      </div>
    </fieldset>

    <fieldset>
      <legend class="mb-2"><strong>Beden:</strong> {{ size ?? 'Seçilmedi' }}</legend>
      <div class="flex flex-wrap gap-1.5">
        <BaseSizeChip
          v-for="option in sizes"
          :key="option.label"
          :label="option.label"
          :selected="option.label === size"
          :disabled="!option.inStock"
          @click="size = option.label"
        />
      </div>
      <p v-if="error" role="alert" class="mt-2 font-semibold text-danger">{{ error }}</p>
    </fieldset>
  </div>
</template>
