<script setup lang="ts">
import type { CartItem } from '~/types/cart'
import type { OrderTotals } from '~/types/order'

const { title = 'Sipariş özeti' } = defineProps<{
  items: CartItem[]
  totals: OrderTotals
  title?: string
}>()
</script>

<template>
  <section :aria-label="title" class="border-2 border-primary bg-panel p-5">
    <h2 class="mb-4 text-xl">{{ title }}</h2>
    <ul class="mb-4 divide-y-2 divide-mist border-y-2 border-mist">
      <li v-for="item in items" :key="item.id" class="flex gap-3 py-3">
        <div class="w-16 shrink-0 border-2 border-mist bg-surface">
          <BaseProductImage :src="item.image.src" />
        </div>
        <div class="min-w-0 grow text-sm">
          <p class="title text-base leading-snug">{{ item.name }}</p>
          <p class="text-muted">
            {{ item.color.name }} / {{ item.size }} · {{ item.quantity }} adet
          </p>
        </div>
        <p class="shrink-0 text-sm font-bold">
          {{ formatPrice((item.salePrice ?? item.price) * item.quantity) }}
        </p>
      </li>
    </ul>
    <dl class="space-y-2">
      <div class="flex justify-between">
        <dt>Ürünler</dt>
        <dd>{{ formatPrice(totals.subtotal) }}</dd>
      </div>
      <div v-if="totals.discount > 0" class="flex justify-between">
        <dt>İndirim</dt>
        <dd>-{{ formatPrice(totals.discount) }}</dd>
      </div>
      <div class="flex justify-between">
        <dt>Kargo</dt>
        <dd>{{ totals.shipping === 0 ? 'Ücretsiz' : formatPrice(totals.shipping) }}</dd>
      </div>
      <div class="flex justify-between border-t-2 border-primary pt-3 text-lg font-bold">
        <dt>Toplam</dt>
        <dd aria-live="polite">{{ formatPrice(totals.total) }}</dd>
      </div>
    </dl>
    <slot />
  </section>
</template>
