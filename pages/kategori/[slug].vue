<script setup lang="ts">
const slug = String(useRoute().params.slug)
const api = useApi()

const { data, error } = await useAsyncData(`category:${slug}`, () => api.getCategory(slug))
if (!data.value) throw toPageError(error.value)
const category = data.value.data

useSeoMeta({
  title: category.name,
  description: category.description,
  ogTitle: category.name,
  ogDescription: category.description,
})

await useProductListing({ category: slug })
</script>

<template>
  <ProductListing
    :title="category.name"
    :description="category.description"
    :breadcrumb="[{ label: 'Ana Sayfa', to: '/' }, { label: category.name }]"
  />
</template>
