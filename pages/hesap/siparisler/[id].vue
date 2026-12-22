<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({
  title: 'Sipariş detayı',
  description: 'Siparişinin içeriği ve teslimat bilgileri.',
  robots: 'noindex',
})

const id = String(useRoute().params.id)
const orders = useOrders()
const { data, status, refresh } = await useAsyncData(`order:${id}`, () => orders.get(id), {
  lazy: true,
})
const order = computed(() => data.value?.data ?? null)
const loadError = computed(() => data.value?.error ?? null)

// Bulunamayan ya da başkasına ait sipariş gerçek 404 olarak gösterilir.
watch(
  () => status.value === 'success' && !loadError.value && !order.value,
  (missing) => {
    if (missing) showError({ statusCode: 404, message: 'Sipariş bulunamadı' })
  },
  { immediate: true },
)

const placedAt = computed(() =>
  order.value?.createdAt
    ? new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeStyle: 'short' }).format(
        order.value.createdAt,
      )
    : '',
)
</script>

<template>
  <div>
    <PageBreadcrumb
      :items="[
        { label: 'Ana Sayfa', to: '/' },
        { label: 'Hesabım', to: '/hesap' },
        { label: 'Siparişlerim', to: '/hesap/siparisler' },
        { label: order ? `Sipariş ${orderNumber(order.id)}` : 'Sipariş' },
      ]"
    />

    <div v-if="status === 'pending' || status === 'idle'" class="py-16 text-center">
      <BaseSpinner />
    </div>
    <LoadError v-else-if="loadError" :message="loadError" @action="refresh()" />

    <template v-else-if="order">
      <div class="mt-3 mb-6 flex flex-wrap items-center gap-3">
        <h1 class="text-3xl md:text-4xl">Sipariş {{ orderNumber(order.id) }}</h1>
        <BaseBadge tone="primary">Alındı</BaseBadge>
      </div>
      <p v-if="placedAt" class="-mt-4 mb-6 text-muted">{{ placedAt }}</p>
      <div class="grid items-start gap-8 xl:grid-cols-[1fr_22rem]">
        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <h2 class="mb-2 text-xl">Teslimat adresi</h2>
            <AddressCard :address="order.address" />
          </div>
          <div>
            <h2 class="mb-2 text-xl">Kargo ve ödeme</h2>
            <dl class="space-y-2 border-2 border-mist p-4">
              <div>
                <dt class="text-sm text-muted">Kargo</dt>
                <dd class="font-bold">{{ order.shipping.label }}</dd>
              </div>
              <div>
                <dt class="text-sm text-muted">Ödeme</dt>
                <dd class="font-bold">Kart ile ödeme (canlandırma)</dd>
              </div>
            </dl>
          </div>
          <p class="text-sm text-muted sm:col-span-2">
            İade etmek istersen
            <NuxtLink to="/iade-kosullari" class="underline">iade koşullarına</NuxtLink>
            göz at.
          </p>
        </div>
        <OrderSummary :items="order.items" :totals="order.totals" title="Sipariş içeriği" />
      </div>
    </template>
  </div>
</template>
