<script setup lang="ts">
const slug = String(useRoute().params.slug)
const api = useApi()
const products = useProductsStore()

await useAsyncData(`product:${slug}`, async () => {
  await products.fetchProduct(slug)
  return true
})

// Sabit kopya alınır: başka ürüne geçerken store değişse de bu sayfa bozulmaz.
const product = products.selected
if (!product) {
  throw createError({
    statusCode: products.selectedError?.status ?? 503,
    message: products.selectedError?.message,
    fatal: true,
  })
}

// Yan bilgiler gelmezse ürün sayfası yine açılır.
const { data: extras } = await useAsyncData(`product-extras:${slug}`, async () => {
  const [related, category, brand] = await Promise.all([
    api.getRelatedProducts(slug).catch(() => null),
    api.getCategory(product.category).catch(() => null),
    api.getBrand(product.brand).catch(() => null),
  ])
  return {
    related: related?.data.slice(0, 4) ?? [],
    category: category?.data ?? null,
    brand: brand?.data ?? null,
  }
})

const breadcrumb = computed(() => {
  const category = extras.value?.category
  return [
    { label: 'Ana Sayfa', to: '/' },
    ...(category ? [{ label: category.name, to: `/kategori/${category.slug}` }] : []),
    { label: product.name },
  ]
})

useSeoMeta({
  title: productTitle(product),
  description: product.description,
  ogTitle: productTitle(product),
  ogDescription: product.description,
  ogImage: product.images[0] && colorImage(product.images[0], product.colors[0]?.slug).src,
})
</script>

<template>
  <div class="page-container space-y-16 py-6">
    <div class="space-y-5">
      <PageBreadcrumb :items="breadcrumb" />
      <ProductDetail :product="product" :brand="extras?.brand" />
    </div>
    <!-- Yorumlar Firestore'dan ve oturuma göre değişir; yalnızca tarayıcıda çizilir. -->
    <ClientOnly>
      <ProductReviews :product="{ slug: product.slug, name: productTitle(product) }" />
      <template #fallback>
        <section aria-label="Yorumlar yükleniyor" class="space-y-4">
          <h2 class="text-2xl md:text-3xl">Yorumlar</h2>
          <BaseSkeleton v-for="n in 2" :key="n" class="h-20 w-full" />
        </section>
      </template>
    </ClientOnly>
    <ProductShelf
      v-if="extras && extras.related.length > 0"
      title="Benzer ürünler"
      :products="extras.related"
    />
  </div>
</template>
