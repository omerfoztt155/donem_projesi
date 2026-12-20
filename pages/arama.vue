<script setup lang="ts">
const { criteria } = useListingQuery()

const title = computed(() =>
  criteria.value.search ? `"${criteria.value.search}" için sonuçlar` : 'Tüm Ürünler',
)

useSeoMeta({
  title,
  description: 'Koyverse ürünleri içinde ara, filtrele ve sırala.',
  ogTitle: title,
  ogDescription: 'Koyverse ürünleri içinde ara, filtrele ve sırala.',
})

await useProductListing()
</script>

<template>
  <ProductListing
    :title="title"
    :breadcrumb="[{ label: 'Ana Sayfa', to: '/' }, { label: criteria.search ? 'Arama' : title }]"
  />
</template>
