<script setup lang="ts">
import type { Gender } from '~/types/catalog'

// Bu dosya tek parçalı her adresle eşleşir; tanımadıkları validate sayesinde 404 olur.
definePageMeta({
  validate: (route) => ['kadin', 'erkek', 'cocuk'].includes(String(route.params.audience)),
})

const audiences: Record<string, { gender: Gender; title: string; description: string }> = {
  kadin: { gender: 'women', title: 'Kadın', description: 'Kadın ve unisex ürünler.' },
  erkek: { gender: 'men', title: 'Erkek', description: 'Erkek ve unisex ürünler.' },
  cocuk: { gender: 'kids', title: 'Çocuk', description: 'Hareketli çocuklar için ürünler.' },
}

const audience = audiences[String(useRoute().params.audience)]
if (!audience) throw createError({ statusCode: 404, fatal: true })

const title = `${audience.title} Ayakkabı ve Çorap`
useSeoMeta({
  title,
  description: audience.description,
  ogTitle: title,
  ogDescription: audience.description,
})

await useProductListing({ gender: audience.gender })
</script>

<template>
  <ProductListing
    :title="audience.title"
    :description="audience.description"
    :breadcrumb="[{ label: 'Ana Sayfa', to: '/' }, { label: audience.title }]"
  />
</template>
