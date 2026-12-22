<script setup lang="ts">
const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
</script>

<template>
  <section aria-label="Sipariş özeti" class="border-2 border-primary bg-panel p-5">
    <h2 class="mb-4 text-xl">Sipariş özeti</h2>
    <dl class="space-y-2">
      <div class="flex justify-between">
        <dt>Ürünler</dt>
        <dd>{{ formatPrice(cart.subtotal) }}</dd>
      </div>
      <div v-if="cart.discount > 0" class="flex justify-between">
        <dt>İndirim</dt>
        <dd>-{{ formatPrice(cart.discount) }}</dd>
      </div>
      <div class="flex justify-between">
        <dt>Kargo</dt>
        <dd>{{ cart.shipping === 0 ? 'Ücretsiz' : formatPrice(cart.shipping) }}</dd>
      </div>
      <div class="flex justify-between border-t-2 border-primary pt-3 text-lg font-bold">
        <dt>Ödenecek tutar</dt>
        <dd aria-live="polite">{{ formatPrice(cart.payable) }}</dd>
      </div>
    </dl>
    <p v-if="cart.shipping > 0" class="mt-3 text-sm text-muted">
      {{ formatPrice(FREE_SHIPPING_LIMIT - cart.total) }} daha eklersen kargo ücretsiz.
    </p>
    <!-- Ödeme giriş ister: misafir sayfadan ayrılmadan giriş penceresini görür. -->
    <BaseButton v-if="auth.isLoggedIn" to="/odeme" class="mt-5" variant="accent" block>
      Ödemeye geç
    </BaseButton>
    <BaseButton v-else class="mt-5" variant="accent" block @click="ui.openLogin('/odeme')">
      Ödemeye geç
    </BaseButton>
  </section>
</template>
