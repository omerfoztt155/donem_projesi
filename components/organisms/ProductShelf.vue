<script setup lang="ts">
import type { ProductSummary } from '~/types/catalog'

const { description = '', link = '' } = defineProps<{
  title: string
  products: ProductSummary[]
  description?: string
  link?: string
}>()
</script>

<template>
  <section>
    <div class="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 class="text-2xl md:text-3xl">{{ title }}</h2>
        <p v-if="description" class="text-muted">{{ description }}</p>
      </div>
      <NuxtLink
        v-if="link"
        :to="link"
        :aria-label="`${title}: tümünü gör`"
        class="shrink-0 font-semibold underline hover:text-primary"
      >
        Tümünü gör
      </NuxtLink>
    </div>
    <ShopProductGrid :products="products" />
  </section>
</template>
