<script setup lang="ts">
const slug = String(useRoute().params.slug)
const api = useApi()

const { data, error } = await useAsyncData(`campaign:${slug}`, () => api.getCampaign(slug))
if (!data.value) throw toPageError(error.value)
const campaign = data.value.data

// timeZone sabit: sunucu ve tarayıcı farklı saat dilimindeyse tarih değişmesin.
const endDate = new Date(campaign.endsAt).toLocaleDateString('tr-TR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
const description = `${campaign.description} Son gün: ${endDate}.`

useSeoMeta({
  title: campaign.title,
  description,
  ogTitle: campaign.title,
  ogDescription: description,
})

await useProductListing({ campaign: slug })
</script>

<template>
  <ProductListing
    :title="campaign.title"
    :description="description"
    :breadcrumb="[{ label: 'Ana Sayfa', to: '/' }, { label: campaign.title }]"
  />
</template>
