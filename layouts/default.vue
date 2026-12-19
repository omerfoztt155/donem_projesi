<script setup lang="ts">
const cartOpen = ref(false)
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <AppHeader :navigation="mainNavigation" @open-cart="cartOpen = true" />
    <main class="grow">
      <slot />
    </main>
    <AppFooter :groups="footerNavigation" />
    <!-- Sepet verisi Pinia store'u eklenince bağlanacak. -->
    <CartDrawer :open="cartOpen" :items="[]" @close="cartOpen = false" />
  </div>
</template>
