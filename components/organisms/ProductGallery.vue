<script setup lang="ts">
import type { ProductImage } from '~/types/catalog'

const { images, color = undefined } = defineProps<{ images: ProductImage[]; color?: string }>()

const index = ref(0)
const current = computed(() => images[index.value])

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
      <BaseProductImage :src="current.src" :alt="current.alt" :color="color" />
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
      <li v-for="(image, imageIndex) in images" :key="image.src">
        <button
          type="button"
          class="block w-20 border-2 bg-panel"
          :class="imageIndex === index ? 'border-accent' : 'border-mist hover:border-primary'"
          :aria-label="`Görsel ${imageIndex + 1}`"
          :aria-pressed="imageIndex === index"
          @click="index = imageIndex"
        >
          <BaseProductImage :src="image.src" :color="color" />
        </button>
      </li>
    </ul>
  </section>
</template>
