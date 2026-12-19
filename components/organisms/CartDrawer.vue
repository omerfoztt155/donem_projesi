<script setup lang="ts">
import type { CartItem } from '~/types/cart'

const { open, items } = defineProps<{ open: boolean; items: CartItem[] }>()

const emit = defineEmits<{
  close: []
  'update-quantity': [id: string, quantity: number]
  remove: [id: string]
}>()

const subtotal = computed(() =>
  items.reduce((sum, item) => sum + (item.salePrice ?? item.price) * item.quantity, 0),
)
</script>

<template>
  <DrawerPanel :open="open" title="Sepetim" @close="emit('close')">
    <div v-if="items.length === 0" class="py-16 text-center">
      <BaseIcon name="bag" class="mx-auto size-14 text-primary" />
      <p class="mt-4 font-display text-xl font-bold">Sepetin boş</p>
      <p class="mt-1 mb-6 text-muted">Beğendiğin ürünleri buraya ekleyebilirsin.</p>
      <BaseButton @click="emit('close')">Alışverişe dön</BaseButton>
    </div>

    <CartLine
      v-for="item in items"
      :key="item.id"
      :item="item"
      @update-quantity="emit('update-quantity', item.id, $event)"
      @remove="emit('remove', item.id)"
    />

    <template v-if="items.length > 0" #footer>
      <p class="mb-3 flex justify-between font-display text-lg font-bold">
        <span>Ara toplam</span>
        <span aria-live="polite">{{ formatPrice(subtotal) }}</span>
      </p>
      <div class="grid gap-2">
        <BaseButton to="/odeme" variant="accent" block>Ödemeye geç</BaseButton>
        <BaseButton to="/sepet" variant="secondary" block>Sepete git</BaseButton>
      </div>
    </template>
  </DrawerPanel>
</template>
