<script setup lang="ts">
const ui = useUiStore()

const product = computed(() => ui.quickAdd?.product ?? null)
const colorSlug = ref('')
watch(
  () => ui.quickAdd,
  (value) => (colorSlug.value = value?.colorSlug ?? ''),
  { immediate: true },
)

const { size, error, addToCart } = useProductPurchase(product, colorSlug)
</script>

<template>
  <DrawerPanel :open="ui.quickAddOpen" title="Hızlı bakış" @close="ui.close()">
    <div v-if="product" class="space-y-4 py-5">
      <div class="border-2 border-primary bg-panel px-12 py-2">
        <BaseProductImage
          v-if="product.images[0] && colorSlug"
          :src="colorImage(product.images[0], colorSlug).src"
        />
      </div>
      <h3 class="text-xl">{{ productTitle(product) }}</h3>
      <BasePrice class="text-lg" :price="product.price" :sale-price="product.salePrice" />
      <ProductOptions
        v-model:color="colorSlug"
        v-model:size="size"
        :colors="product.colors"
        :sizes="product.sizes"
        :error="error"
      />
    </div>
    <template v-if="product" #footer>
      <div class="grid gap-2">
        <BaseButton variant="accent" block @click="addToCart">Sepete ekle</BaseButton>
        <BaseButton variant="secondary" block :to="`/urun/${product.slug}?renk=${colorSlug}`">
          Ürün sayfasına git
        </BaseButton>
      </div>
    </template>
  </DrawerPanel>
</template>
