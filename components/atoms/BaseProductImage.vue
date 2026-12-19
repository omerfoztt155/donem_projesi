<script setup lang="ts">
const {
  src,
  alt = '',
  color = 'var(--color-primary)',
} = defineProps<{
  src: string
  /** Yanında ürün adı yazıyorsa boş bırakılır; ekran okuyucu iki kez okumaz */
  alt?: string
  /** SVG çizimlerde ürünün rengi; fotoğraflarda etkisizdir */
  color?: string
}>()

const isDrawing = computed(() => src.endsWith('.svg'))
</script>

<template>
  <!-- <use>, dosyadaki "art" çizimini alır; currentColor buradaki renge dönüşür. -->
  <svg
    v-if="isDrawing"
    viewBox="0 0 512 512"
    class="block aspect-square w-full"
    :style="{ color }"
    :role="alt ? 'img' : undefined"
    :aria-label="alt || undefined"
    :aria-hidden="alt ? undefined : true"
  >
    <use :href="`${src}#art`" />
  </svg>
  <img v-else :src="src" :alt="alt" loading="lazy" class="aspect-square w-full object-cover" />
</template>
