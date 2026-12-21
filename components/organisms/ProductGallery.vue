<script setup lang="ts">
import type { ProductImage } from '~/types/catalog'

const { images, color } = defineProps<{
  images: ProductImage[]
  /** Seçili rengin slug'ı */
  color: string
}>()

const index = ref(0)
const photos = computed(() => images.map((image) => colorImage(image, color)))
const current = computed(() => photos.value[index.value])

watch(
  () => images,
  () => (index.value = 0),
)

/** Sondan ilke, ilkten sona döner. */
function move(step: number) {
  index.value = (index.value + step + images.length) % images.length
}
</script>

<template>
  <section
    v-if="current"
    aria-label="Ürün görselleri"
    class="flex flex-col gap-3 md:flex-row-reverse"
  >
    <div class="relative grow border-2 border-primary bg-panel">
      <BaseProductImage :src="current.src" :alt="current.alt" :zoom="current.zoom" eager />
      <template v-if="images.length > 1">
        <button
          type="button"
          class="absolute top-1/2 left-2 -translate-y-1/2 bg-surface p-2"
          aria-label="Önceki görsel"
          @click="move(-1)"
        >
          <BaseIcon name="chevron-left" />
        </button>
        <button
          type="button"
          class="absolute top-1/2 right-2 -translate-y-1/2 bg-surface p-2"
          aria-label="Sonraki görsel"
          @click="move(1)"
        >
          <BaseIcon name="chevron-right" />
        </button>
        <BaseBadge tone="primary" class="absolute right-3 bottom-3">
          {{ index + 1 }} / {{ images.length }}
        </BaseBadge>
      </template>
    </div>

    <ul v-if="images.length > 1" class="flex gap-2 md:flex-col">
      <li v-for="(image, imageIndex) in photos" :key="image.alt">
        <button
          type="button"
          class="block w-20 border-2 bg-panel"
          :class="imageIndex === index ? 'border-accent' : 'border-mist hover:border-primary'"
          :aria-label="`Görsel ${imageIndex + 1}`"
          :aria-pressed="imageIndex === index"
          @click="index = imageIndex"
        >
          <BaseProductImage :src="image.src" :zoom="image.zoom" />
        </button>
      </li>
    </ul>
  </section>
</template>
