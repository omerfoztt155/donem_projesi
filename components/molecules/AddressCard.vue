<script setup lang="ts">
import type { Address } from '~/types/order'

defineProps<{ address: Address }>()

/** 05321234567 → 0532 123 45 67 */
function formatPhone(phone: string) {
  return phone.replace(/^(\d{4})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4')
}
</script>

<template>
  <div class="border-2 border-mist p-4">
    <div class="mb-1 flex items-start justify-between gap-3">
      <p class="font-bold">{{ address.title }}</p>
      <slot name="actions" />
    </div>
    <address class="not-italic leading-relaxed">
      {{ address.fullName }}<br />
      {{ address.line }}<br />
      {{ address.postalCode }} {{ address.district }} / {{ address.city }}<br />
      <span class="text-muted">{{ formatPhone(address.phone) }}</span>
    </address>
  </div>
</template>
