<script setup lang="ts">
useSeoMeta({
  title: 'Sepetim',
  description: 'Sepetindeki ürünler, adetler ve sipariş özeti.',
  robots: 'noindex',
})

const cart = useCartStore()
const ui = useUiStore()
</script>

<template>
  <div class="page-container py-6">
    <PageBreadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sepetim' }]" />
    <h1 class="mt-3 text-3xl md:text-4xl">Sepetim</h1>

    <div v-if="!ui.userDataReady" class="py-16 text-center"><BaseSpinner /></div>

    <EmptyState
      v-else-if="cart.items.length === 0"
      icon="bag"
      title="Sepetin boş"
      text="Beğendiğin ürünleri ekleyince burada görürsün."
    >
      <BaseButton to="/arama">Ürünleri keşfet</BaseButton>
    </EmptyState>

    <div v-else class="mt-4 grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
      <section aria-label="Sepetteki ürünler">
        <CartLine
          v-for="item in cart.items"
          :key="item.id"
          :item="item"
          @update-quantity="cart.setQuantity(item.id, $event)"
          @remove="cart.remove(item.id)"
        />
      </section>
      <CartSummary />
    </div>
  </div>
</template>
