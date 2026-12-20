<script setup lang="ts">
const slug = String(useRoute().params.slug)
const api = useApi()

const { data, error } = await useAsyncData(`brand:${slug}`, () => api.getBrand(slug))
if (!data.value) throw toPageError(error.value)
const brand = data.value.data

const title = `${brand.name} Ürünleri`
useSeoMeta({
  title,
  description: brand.description,
  ogTitle: title,
  ogDescription: brand.description,
})

await useProductListing({ brand: slug })
</script>

<template>
  <ProductListing
    :title="brand.name"
    :description="brand.description"
    :breadcrumb="[{ label: 'Ana Sayfa', to: '/' }, { label: brand.name }]"
  />
</template>
