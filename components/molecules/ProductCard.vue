<script setup lang="ts">
import type { ProductSummary } from '~/types/catalog'

const { product, favorite = false } = defineProps<{
  product: ProductSummary
  favorite?: boolean
}>()

const emit = defineEmits<{ 'toggle-favorite': []; 'quick-add': [colorSlug: string] }>()

const colorIndex = ref(0)
const color = computed(() => product.colors[colorIndex.value])
const soldOut = computed(() => product.sizes.every((size) => !size.inStock))
const productLink = computed(() => ({
  path: `/urun/${product.slug}`,
  // İlk renk varsayılandır; adrese yalnızca farklı seçim yazılır.
  query: colorIndex.value > 0 ? { renk: color.value?.slug } : {},
}))
</script>

<template>
  <article class="relative flex h-full flex-col border-2 border-primary bg-panel">
    <div class="absolute top-3 left-3 z-10 flex flex-col items-start gap-1">
      <BaseBadge v-if="soldOut" tone="neutral">Tükendi</BaseBadge>
      <BaseBadge v-else-if="product.salePrice !== null">
        %{{ discountRate(product.price, product.salePrice) }}
      </BaseBadge>
      <BaseBadge v-if="product.tag" tone="primary">{{ product.tag }}</BaseBadge>
    </div>

    <button
      type="button"
      class="absolute top-1.5 right-1.5 z-10 p-2.5 text-primary hover:text-accent-dark"
      :aria-label="`${productTitle(product)}: favorilere ekle`"
      :aria-pressed="favorite"
      @click="emit('toggle-favorite')"
    >
      <BaseIcon name="heart" :filled="favorite" />
    </button>

    <!-- Aynı adrese giden ikinci bağlantı; klavyede tekrar durulmasın diye atlanır. -->
    <NuxtLink
      :to="productLink"
      tabindex="-1"
      aria-hidden="true"
      class="bg-panel p-4 pt-12"
      :class="{ 'opacity-50': soldOut }"
    >
      <BaseProductImage
        v-if="product.images[0]"
        :src="colorImage(product.images[0], color?.slug).src"
      />
    </NuxtLink>

    <div class="flex grow flex-col gap-2 border-t-2 border-primary p-3 md:p-4">
      <div class="flex flex-wrap gap-0.5">
        <BaseColorSwatch
          v-for="(option, index) in product.colors"
          :key="option.slug"
          :name="option.name"
          :hex="option.hex"
          :selected="index === colorIndex"
          @click="colorIndex = index"
        />
      </div>
      <h3 class="text-base leading-snug md:text-lg">
        <NuxtLink :to="productLink" class="hover:underline">{{ product.name }}</NuxtLink>
      </h3>
      <BasePrice class="mt-auto" :price="product.price" :sale-price="product.salePrice" />
      <BaseButton block :disabled="soldOut" @click="emit('quick-add', color?.slug ?? '')">
        {{ soldOut ? 'Tükendi' : 'Sepete ekle' }}
      </BaseButton>
    </div>
  </article>
</template>
