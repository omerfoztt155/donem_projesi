<script setup lang="ts">
const {
  alt = '',
  zoom = undefined,
  eager = false,
} = defineProps<{
  src: string
  /** Yanında ürün adı yazıyorsa boş bırakılır; ekran okuyucu iki kez okumaz */
  alt?: string
  /** Fotoğrafın burun veya topuk tarafını büyütür */
  zoom?: 'toe' | 'heel'
  /** Sayfanın ana görseli: ekran açılır açılmaz görüneceği için ertelenmez */
  eager?: boolean
}>()

const zoomClasses = { toe: 'origin-[95%_62%] scale-190', heel: 'origin-[5%_45%] scale-190' }
</script>

<template>
  <!-- multiply: fotoğrafın beyaz zemini, arkasındaki kutunun rengini alır. -->
  <span class="block overflow-hidden mix-blend-multiply">
    <img
      :src="src"
      :alt="alt"
      width="900"
      height="900"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      class="aspect-square w-full object-contain"
      :class="zoom && zoomClasses[zoom]"
    />
  </span>
</template>
