<script setup lang="ts">
import type { ProductFilters, ProductFilterSelection, ProductScope } from '~/types/catalog'

const model = defineModel<ProductFilterSelection>({ required: true })

const { hidden = [] } = defineProps<{
  filters: ProductFilters
  /** Sayfanın kapsamında zaten sabit olan filtreler */
  hidden?: (keyof ProductScope)[]
}>()

// Fiyat, her tuşta değil "Uygula" ile gönderilir; bu yüzden ayrı bir taslakta tutulur.
const minPrice = ref('')
const maxPrice = ref('')
const priceError = ref('')

watch(
  () => [model.value.minPrice, model.value.maxPrice],
  ([min, max]) => {
    minPrice.value = min?.toString() ?? ''
    maxPrice.value = max?.toString() ?? ''
    priceError.value = ''
  },
  { immediate: true },
)

const hasSelection = computed(() =>
  Object.values(model.value).some((value) =>
    Array.isArray(value) ? value.length > 0 : value !== null,
  ),
)

function update(change: Partial<ProductFilterSelection>) {
  model.value = { ...model.value, ...change }
}

function applyPrice() {
  const inputs = [minPrice.value, maxPrice.value]
  if (inputs.some((value) => value !== '' && !/^\d+$/.test(value))) {
    priceError.value = 'Fiyatı tam sayı olarak yaz.'
    return
  }
  const [min = null, max = null] = inputs.map((value) => (value === '' ? null : Number(value)))
  if (min !== null && max !== null && min > max) {
    priceError.value = 'En az fiyat, en çok fiyattan büyük olamaz.'
    return
  }
  priceError.value = ''
  update({ minPrice: min, maxPrice: max })
}

function clear() {
  model.value = emptyFilterSelection()
}
</script>

<template>
  <section aria-label="Ürün filtreleri">
    <div class="flex min-h-9 items-center justify-between border-b-2 border-primary pb-2">
      <h2 class="text-xl">Filtrele</h2>
      <button v-if="hasSelection" type="button" class="font-semibold underline" @click="clear">
        Temizle
      </button>
    </div>

    <FilterGroup
      v-if="!hidden.includes('category')"
      title="Kategori"
      :options="filters.categories"
      :model-value="model.category"
      @update:model-value="update({ category: $event })"
    />
    <FilterGroup
      v-if="!hidden.includes('gender')"
      title="Cinsiyet"
      :options="filters.genders"
      :model-value="model.gender"
      @update:model-value="update({ gender: $event })"
    />
    <FilterGroup
      title="Renk"
      variant="color"
      :options="filters.colors"
      :model-value="model.color"
      @update:model-value="update({ color: $event })"
    />
    <FilterGroup
      title="Beden"
      variant="size"
      :options="filters.sizes"
      :model-value="model.size"
      @update:model-value="update({ size: $event })"
    />
    <FilterGroup
      v-if="!hidden.includes('brand')"
      title="Marka"
      :options="filters.brands"
      :model-value="model.brand"
      @update:model-value="update({ brand: $event })"
    />

    <form class="space-y-3 py-4" novalidate @submit.prevent="applyPrice">
      <h3 class="text-lg">Fiyat (TL)</h3>
      <div class="flex items-center gap-2">
        <BaseInput
          v-model="minPrice"
          inputmode="numeric"
          aria-label="En az fiyat"
          :placeholder="String(filters.price.min)"
          :invalid="priceError !== ''"
        />
        <span aria-hidden="true">-</span>
        <BaseInput
          v-model="maxPrice"
          inputmode="numeric"
          aria-label="En çok fiyat"
          :placeholder="String(filters.price.max)"
          :invalid="priceError !== ''"
        />
      </div>
      <p v-if="priceError" role="alert" class="text-sm text-danger">{{ priceError }}</p>
      <BaseButton type="submit" variant="secondary" block>Uygula</BaseButton>
    </form>
  </section>
</template>
