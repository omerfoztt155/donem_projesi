<script setup lang="ts">
import type { ProductSummary } from '~/types/catalog'

// ProductGrid'in store'lara bağlı hâli. ProductGrid yalın kalır ve /dev/components'te denenir.
const { products, loading = false } = defineProps<{
  products: ProductSummary[]
  loading?: boolean
}>()

const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()

function quickAdd(product: ProductSummary, colorSlug: string) {
  const [first, ...others] = product.sizes
  if (first && others.length === 0 && cart.add(product, colorSlug, first.label)) ui.open('cart')
  else ui.openQuickAdd(product, colorSlug)
}
</script>

<template>
  <ProductGrid
    :products="products"
    :loading="loading"
    :favorites="favorites.slugs"
    @toggle-favorite="favorites.toggle($event.slug)"
    @quick-add="quickAdd"
  >
    <template v-if="$slots.empty" #empty><slot name="empty" /></template>
  </ProductGrid>
</template>
