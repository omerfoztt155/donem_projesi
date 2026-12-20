<script setup lang="ts">
const cart = useCartStore()
const ui = useUiStore()
</script>

<template>
  <DrawerPanel :open="ui.cartOpen" title="Sepetim" @close="ui.close()">
    <EmptyState
      v-if="cart.items.length === 0"
      icon="bag"
      title="Sepetin boş"
      text="Beğendiğin ürünleri buraya ekleyebilirsin."
    >
      <BaseButton @click="ui.close()">Alışverişe dön</BaseButton>
    </EmptyState>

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
      <p class="mb-3 flex justify-between text-lg font-bold">
        <span>Ara toplam</span>
        <span aria-live="polite">{{ formatPrice(cart.total) }}</span>
      </p>
      <BaseButton to="/sepet" variant="accent" block>Sepete git</BaseButton>
    </template>
  </DrawerPanel>
</template>
