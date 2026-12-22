<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Siparişlerim', description: 'Verdiğin bütün siparişler.', robots: 'noindex' })

const orders = useOrders()
const { data, status, refresh } = await useAsyncData('my-orders', () => orders.listMine(), {
  lazy: true,
})
const list = computed(() => data.value?.data ?? [])
const loadError = computed(() => data.value?.error ?? null)
</script>

<template>
  <div>
    <PageBreadcrumb
      :items="[
        { label: 'Ana Sayfa', to: '/' },
        { label: 'Hesabım', to: '/hesap' },
        { label: 'Siparişlerim' },
      ]"
    />
    <h1 class="mt-3 mb-6 text-3xl md:text-4xl">Siparişlerim</h1>

    <div
      v-if="status === 'pending' || status === 'idle'"
      class="space-y-4"
      aria-label="Siparişler yükleniyor"
    >
      <BaseSkeleton v-for="n in 3" :key="n" class="h-32 w-full" />
    </div>
    <LoadError v-else-if="loadError" :message="loadError" @action="refresh()" />
    <EmptyState
      v-else-if="list.length === 0"
      icon="bag"
      title="Henüz siparişin yok"
      text="Verdiğin siparişler burada listelenir."
    >
      <BaseButton to="/arama">Ürünleri keşfet</BaseButton>
    </EmptyState>
    <ul v-else class="space-y-4">
      <li v-for="order in list" :key="order.id" class="relative">
        <OrderListItem :order="order" />
      </li>
    </ul>
  </div>
</template>
