<script setup lang="ts">
import type { ProductSort, ProductSummary } from '~/types/catalog'

useSeoMeta({ title: 'Store Denemesi', robots: 'noindex' })

const products = useProductsStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()

const sortOptions: { value: ProductSort; label: string }[] = [
  { value: 'recommended', label: 'Önerilen' },
  { value: 'price-asc', label: 'Artan fiyat' },
  { value: 'price-desc', label: 'Azalan fiyat' },
  { value: 'newest', label: 'En yeni' },
  { value: 'best-selling', label: 'Çok satan' },
]

// Sunucuda bir kez çalışır; veri store üzerinden tarayıcıya taşınır ve yeniden istenmez.
await useAsyncData('dev-stores', async () => {
  await Promise.all([products.fetchList(), products.fetchFilters()])
  return true
})

// Beden seçimi ürün sayfasıyla gelecek; burada stoktaki ilk beden eklenir.
function quickAdd(product: ProductSummary, colorSlug: string) {
  const size = product.sizes.find((item) => item.inStock)
  if (size && cart.add(product, colorSlug, size.label)) ui.open('cart')
}
</script>

<template>
  <div class="page-container space-y-8 py-8">
    <div>
      <h1 class="text-3xl">Store denemesi</h1>
      <p class="text-muted">
        Ürünler Express API'den products store'u üzerinden gelir. Sepette {{ cart.count }},
        favorilerde {{ favorites.count }} ürün var; sayfayı yenileyince kaybolmazlar.
      </p>
    </div>

    <section aria-label="Ürün detayı" class="space-y-3 border-2 border-primary bg-panel p-4">
      <div class="flex flex-wrap gap-2">
        <BaseButton
          :disabled="products.items.length === 0"
          :loading="products.selectedLoading"
          @click="products.fetchProduct(products.items[0]?.slug ?? '')"
        >
          İlk ürünün detayı
        </BaseButton>
        <BaseButton variant="secondary" @click="products.fetchProduct('olmayan-urun')">
          Olmayan ürün (404)
        </BaseButton>
      </div>
      <p v-if="products.selectedError" role="alert" class="text-danger">
        {{ products.selectedError }}
      </p>
      <p v-else-if="products.selected">{{ products.selected.description }}</p>
    </section>

    <div class="grid items-start gap-8 lg:grid-cols-[16rem_1fr]">
      <FilterSidebar
        v-if="products.filters"
        :model-value="products.selection"
        :filters="products.filters"
        @update:model-value="products.setSelection"
      />

      <section aria-label="Ürün listesi" class="space-y-5 lg:col-start-2">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite">{{ products.meta?.totalItems ?? 0 }} ürün</p>
          <BaseSelect
            :model-value="products.sort"
            :options="sortOptions"
            aria-label="Sıralama"
            @update:model-value="products.setSort"
          />
        </div>

        <div
          v-if="products.error"
          role="alert"
          class="space-y-4 border-2 border-danger p-8 text-center"
        >
          <p>{{ products.error }}</p>
          <BaseButton @click="products.fetchList()">Yeniden dene</BaseButton>
        </div>
        <ProductGrid
          v-else
          :products="products.items"
          :favorites="favorites.slugs"
          :loading="products.loading"
          @toggle-favorite="favorites.toggle($event.slug)"
          @quick-add="quickAdd"
        />

        <div
          v-if="products.meta && products.meta.totalPages > 1"
          class="flex items-center justify-center gap-4"
        >
          <BaseButton
            variant="secondary"
            :disabled="products.page <= 1"
            @click="products.goToPage(products.page - 1)"
          >
            Önceki
          </BaseButton>
          <span>{{ products.page }} / {{ products.meta.totalPages }}</span>
          <BaseButton
            variant="secondary"
            :disabled="products.page >= products.meta.totalPages"
            @click="products.goToPage(products.page + 1)"
          >
            Sonraki
          </BaseButton>
        </div>
      </section>
    </div>
  </div>
</template>
