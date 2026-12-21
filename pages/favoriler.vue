<script setup lang="ts">
useSeoMeta({
  title: 'Favorilerim',
  description: 'Kalbe basarak kaydettiğin ürünler.',
  robots: 'noindex',
})

const api = useApi()
const favorites = useFavoritesStore()
const ui = useUiStore()

// Favoriler tarayıcıda durur; okunmadan istek atılmaz.
const { data, status, error, refresh } = useAsyncData(
  'favorites',
  () => (ui.userDataReady ? api.getProductsBySlugs(favorites.slugs) : Promise.resolve([])),
  { lazy: true, watch: [() => ui.userDataReady] },
)

const loading = computed(() => !ui.userDataReady || status.value === 'pending')
// Kalbe basınca ürün yeni istek beklemeden listeden çıkar.
const products = computed(() =>
  favorites.slugs.flatMap((slug) => data.value?.filter((product) => product.slug === slug) ?? []),
)
</script>

<template>
  <div class="page-container py-6">
    <PageBreadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Favorilerim' }]" />
    <h1 class="mt-3 mb-6 text-3xl md:text-4xl">Favorilerim</h1>

    <LoadError v-if="error" :message="error.message" @action="refresh()" />
    <EmptyState
      v-else-if="!loading && products.length === 0"
      icon="heart"
      title="Henüz favorin yok"
      text="Ürünlerdeki kalbe basınca burada toplanır."
    >
      <BaseButton to="/arama">Ürünleri keşfet</BaseButton>
    </EmptyState>
    <ShopProductGrid v-else :products="products" :loading="loading" />
  </div>
</template>
