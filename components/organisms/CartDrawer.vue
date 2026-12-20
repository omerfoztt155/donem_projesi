<script setup lang="ts">
const cart = useCartStore()
const ui = useUiStore()
</script>

<template>
  <DrawerPanel :open="ui.cartOpen" title="Sepetim" @close="ui.close()">
    <div v-if="cart.items.length === 0" class="py-16 text-center">
      <BaseIcon name="bag" class="mx-auto size-14 text-primary" />
      <p class="mt-4 font-display text-xl font-bold">Sepetin boş</p>
      <p class="mt-1 mb-6 text-muted">Beğendiğin ürünleri buraya ekleyebilirsin.</p>
      <BaseButton @click="ui.close()">Alışverişe dön</BaseButton>
    </div>

    <CartLine
      v-for="item in cart.items"
      :key="item.id"
      :item="item"
      @update-quantity="cart.setQuantity(item.id, $event)"
      @remove="cart.remove(item.id)"
    />

    <template v-if="cart.items.length > 0" #footer>
      <p v-if="cart.discount > 0" class="flex justify-between">
        <span>İndirim</span>
        <span>-{{ formatPrice(cart.discount) }}</span>
      </p>
      <p class="mb-3 flex justify-between font-display text-lg font-bold">
        <span>Toplam</span>
        <span aria-live="polite">{{ formatPrice(cart.total) }}</span>
      </p>
      <div class="grid gap-2">
        <BaseButton to="/odeme" variant="accent" block>Ödemeye geç</BaseButton>
        <BaseButton to="/sepet" variant="secondary" block>Sepete git</BaseButton>
      </div>
    </template>
  </DrawerPanel>
</template>
