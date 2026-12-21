<script setup lang="ts">
useSeoMeta({
  title: 'Store Denemesi',
  description: "Pinia store'larını ve API'yi deneme sayfası.",
  robots: 'noindex',
})

const products = useProductsStore()
const cart = useCartStore()
const favorites = useFavoritesStore()

await useProductListing()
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
        {{ products.selectedError.message }}
      </p>
      <p v-else-if="products.selected">{{ products.selected.description }}</p>
    </section>

    <ProductListing title="Bütün ürünler" :breadcrumb="[{ label: 'Store denemesi' }]" />
  </div>
</template>
