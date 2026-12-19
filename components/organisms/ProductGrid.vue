<script setup lang="ts">
import type { ProductSummary } from '~/types/catalog'

const {
  products,
  favorites = [],
  loading = false,
  skeletonCount = 8,
} = defineProps<{
  products: ProductSummary[]
  /** Favorideki ürünlerin slug'ları */
  favorites?: string[]
  loading?: boolean
  skeletonCount?: number
}>()

const emit = defineEmits<{
  'toggle-favorite': [product: ProductSummary]
  'quick-add': [product: ProductSummary, colorSlug: string]
}>()

const gridClass = 'grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4'
</script>

<template>
  <div v-if="loading" role="status" :class="gridClass">
    <span class="sr-only">Ürünler yükleniyor</span>
    <div v-for="index in skeletonCount" :key="index" class="space-y-3 border-2 border-mist p-4">
      <BaseSkeleton class="aspect-square" />
      <BaseSkeleton class="h-4" />
      <BaseSkeleton class="h-4 w-1/2" />
      <BaseSkeleton class="h-11" />
    </div>
  </div>

  <div v-else-if="products.length === 0" class="border-2 border-primary px-6 py-14 text-center">
    <slot name="empty">
      <h2 class="text-xl">Ürün bulunamadı</h2>
      <p class="mt-1 text-muted">Filtreleri azaltıp yeniden deneyebilirsin.</p>
    </slot>
  </div>

  <ul v-else :class="gridClass">
    <li v-for="product in products" :key="product.id">
      <ProductCard
        :product="product"
        :favorite="favorites.includes(product.slug)"
        @toggle-favorite="emit('toggle-favorite', product)"
        @quick-add="emit('quick-add', product, $event)"
      />
    </li>
  </ul>
</template>
