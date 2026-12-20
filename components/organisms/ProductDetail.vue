<script setup lang="ts">
import type { Brand, Product } from '~/types/catalog'

const { product, brand = null } = defineProps<{ product: Product; brand?: Brand | null }>()

const route = useRoute()
const favorites = useFavoritesStore()

// Renk adreste durur; böylece seçili rengin bağlantısı paylaşılabilir.
const color = computed(
  () => product.colors.find((item) => item.slug === route.query.renk) ?? product.colors[0],
)
const colorSlug = computed({
  get: () => color.value?.slug ?? '',
  set: (slug) => void navigateTo({ path: route.path, query: { renk: slug } }, { replace: true }),
})

const { size, error, addToCart } = useProductPurchase(() => product, colorSlug)

const soldOut = computed(() => product.sizes.every((item) => !item.inStock))
const isFavorite = computed(() => favorites.slugs.includes(product.slug))
</script>

<template>
  <article class="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
    <ProductGallery :images="product.images" :color="colorSlug" />

    <div class="space-y-6">
      <div>
        <NuxtLink
          v-if="brand"
          :to="`/marka/${brand.slug}`"
          class="font-semibold text-primary underline"
        >
          {{ brand.name }}
        </NuxtLink>
        <h1 class="mt-1 text-3xl md:text-4xl">{{ product.name }}</h1>
        <div class="mt-3 flex flex-wrap items-center gap-3">
          <BasePrice class="text-2xl" :price="product.price" :sale-price="product.salePrice" />
          <BaseBadge v-if="product.tag" tone="primary">{{ product.tag }}</BaseBadge>
          <BaseBadge v-if="product.salePrice !== null">
            %{{ discountRate(product.price, product.salePrice) }}
          </BaseBadge>
        </div>
      </div>

      <ProductOptions
        v-model:color="colorSlug"
        v-model:size="size"
        :colors="product.colors"
        :sizes="product.sizes"
        :error="error"
      />

      <div class="flex items-center gap-3">
        <div class="grow">
          <BaseButton variant="accent" block :disabled="soldOut" @click="addToCart">
            {{ soldOut ? 'Tükendi' : 'Sepete ekle' }}
          </BaseButton>
        </div>
        <button
          type="button"
          class="border-2 border-primary p-2 text-primary hover:bg-mist"
          aria-label="Favorilere ekle"
          :aria-pressed="isFavorite"
          @click="favorites.toggle(product.slug)"
        >
          <BaseIcon name="heart" :filled="isFavorite" />
        </button>
      </div>

      <p>{{ product.description }}</p>

      <div class="border-t-2 border-primary">
        <details open class="border-b-2 border-mist py-3">
          <summary class="title text-xl">Özellikler</summary>
          <ul class="mt-2 list-inside list-disc space-y-1">
            <li v-for="feature in product.features" :key="feature">{{ feature }}</li>
          </ul>
        </details>
        <details class="border-b-2 border-mist py-3">
          <summary class="title text-xl">Malzeme</summary>
          <p class="mt-2">{{ product.material }}</p>
        </details>
        <details class="border-b-2 border-mist py-3">
          <summary class="title text-xl">Kargo ve iade</summary>
          <p class="mt-2">
            {{ formatPrice(FREE_SHIPPING_LIMIT) }} ve üzeri siparişlerde kargo ücretsizdir. Ürünü 30
            gün içinde iade edebilirsin.
          </p>
        </details>
      </div>
    </div>
  </article>
</template>
