<script setup lang="ts">
import type { Order } from '~/types/order'

defineProps<{ order: Order }>()

const dateFormat = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long' })
</script>

<template>
  <article class="border-2 border-mist p-4 hover:border-primary">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 class="title text-lg">
          <NuxtLink :to="`/hesap/siparisler/${order.id}`" class="after:absolute after:inset-0">
            Sipariş {{ orderNumber(order.id) }}
          </NuxtLink>
        </h2>
        <p class="text-sm text-muted">
          {{ order.createdAt ? dateFormat.format(order.createdAt) : 'Az önce' }} ·
          {{ order.items.reduce((sum, item) => sum + item.quantity, 0) }} ürün
        </p>
      </div>
      <div class="text-right">
        <p class="font-bold">{{ formatPrice(order.totals.total) }}</p>
        <BaseBadge tone="primary">Alındı</BaseBadge>
      </div>
    </div>
    <ul class="mt-3 flex gap-2" aria-label="Siparişteki ürünler">
      <li
        v-for="item in order.items.slice(0, 4)"
        :key="item.id"
        class="w-14 border-2 border-mist bg-panel"
      >
        <BaseProductImage :src="item.image.src" :alt="item.name" />
      </li>
      <li
        v-if="order.items.length > 4"
        class="grid w-14 place-items-center bg-mist text-sm font-bold"
      >
        +{{ order.items.length - 4 }}
      </li>
    </ul>
  </article>
</template>
