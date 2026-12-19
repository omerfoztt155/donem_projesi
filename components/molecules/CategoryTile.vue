<script setup lang="ts">
import type { ProductImage } from '~/types/catalog'

defineProps<{ title: string; to: string; image: ProductImage; color?: string }>()
</script>

<template>
  <NuxtLink :to="to" class="group block text-center font-display font-bold">
    <span
      class="hex mb-2 grid aspect-[1.12] place-items-center bg-mist px-[20%] transition-colors group-hover:bg-accent"
    >
      <BaseProductImage :src="image.src" :color="color" />
    </span>
    {{ title }}
  </NuxtLink>
</template>
