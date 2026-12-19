<script setup lang="ts">
import type { ColorFilterOption, FilterOption } from '~/types/catalog'
import type { FilterGroupVariant } from '~/types/ui'

/** Seçili değerler */
const model = defineModel<string[]>({ default: () => [] })

const { variant = 'checkbox', open = true } = defineProps<{
  title: string
  options: (FilterOption | ColorFilterOption)[]
  variant?: FilterGroupVariant
  open?: boolean
}>()

function toggle(value: string) {
  model.value = model.value.includes(value)
    ? model.value.filter((item) => item !== value)
    : [...model.value, value]
}
</script>

<template>
  <details :open="open" class="group border-b-2 border-mist py-3">
    <summary class="flex list-none items-center justify-between py-1 font-display font-bold">
      <span>
        {{ title }}
        <span v-if="model.length" class="text-muted">({{ model.length }})</span>
      </span>
      <BaseIcon name="chevron-down" class="size-5 transition-transform group-open:rotate-180" />
    </summary>

    <div class="pt-2" :class="{ 'flex flex-wrap gap-1.5': variant !== 'checkbox' }">
      <template v-for="option in options" :key="option.value">
        <BaseColorSwatch
          v-if="variant === 'color' && 'hex' in option"
          :name="option.label"
          :hex="option.hex"
          :selected="model.includes(option.value)"
          @click="toggle(option.value)"
        />
        <BaseSizeChip
          v-else-if="variant === 'size'"
          :label="option.label"
          :selected="model.includes(option.value)"
          @click="toggle(option.value)"
        />
        <BaseCheckbox
          v-else
          :model-value="model.includes(option.value)"
          @update:model-value="toggle(option.value)"
        >
          {{ option.label }} <span class="text-sm text-muted">{{ option.count }}</span>
        </BaseCheckbox>
      </template>
    </div>
  </details>
</template>
