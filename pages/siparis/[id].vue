<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: 'auth' })
useSeoMeta({
  title: 'Sipariş onayı',
  description: 'Siparişinin özeti ve teslimat bilgileri.',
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
  <div class="page-container py-8">
    <div v-if="status === 'pending' || status === 'idle'" class="py-16 text-center">
      <BaseSpinner />
    </div>

    <LoadError v-else-if="loadError" :message="loadError" @action="refresh()" />

    <div v-else-if="order" class="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
      <section class="space-y-6">
        <div>
          <p class="flex items-center gap-2 font-bold text-ink">
            <BaseIcon name="check" class="size-5" /> Siparişin alındı
          </p>
          <h1 class="mt-2 text-3xl md:text-4xl">Teşekkürler, siparişin hazırlanıyor</h1>
          <p class="mt-2 text-muted">
            Sipariş numarası <strong class="text-ink">{{ orderNumber(order.id) }}</strong>
            <template v-if="placedAt"> · {{ placedAt }}</template>
          </p>
        </div>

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
        </div>

        <div class="flex flex-wrap gap-3">
          <BaseButton to="/">Alışverişe devam et</BaseButton>
          <BaseButton to="/hesap/siparisler" variant="secondary">Siparişlerim</BaseButton>
        </div>
      </section>

      <OrderSummary :items="order.items" :totals="order.totals" title="Sipariş içeriği" />
    </div>
  </div>
</template>
