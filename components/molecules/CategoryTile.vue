<script setup lang="ts">
import type { ProductImage } from '~/types/catalog'

defineProps<{ title: string; to: string; image: ProductImage }>()
</script>

<template>
  <NuxtLink :to="to" class="group block text-center title text-lg">
    <span
      class="hex mb-2 grid aspect-[1.12] place-items-center bg-mist px-[16%] transition-colors group-hover:bg-primary/25"
    >
      <BaseProductImage :src="image.src" />
    </span>
    {{ title }}
  </NuxtLink>
</template>
