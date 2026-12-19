<script setup lang="ts">
const { price, salePrice = null } = defineProps<{ price: number; salePrice?: number | null }>()
</script>

<template>
  <span class="inline-flex flex-wrap items-baseline gap-x-2">
    <template v-if="salePrice !== null">
      <span class="sr-only">İndirimli fiyat</span>
      <strong class="font-semibold">{{ formatPrice(salePrice) }}</strong>
      <span class="sr-only">Eski fiyat</span>
      <s class="text-[0.85em] text-muted">{{ formatPrice(price) }}</s>
    </template>
    <strong v-else class="font-semibold">{{ formatPrice(price) }}</strong>
  </span>
</template>
