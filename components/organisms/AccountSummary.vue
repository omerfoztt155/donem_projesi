<script setup lang="ts">
const emit = defineEmits<{ loggedOut: [] }>()

const auth = useAuthStore()
const cart = useCartStore()
const favorites = useFavoritesStore()

async function logout() {
  if (await auth.logout()) emit('loggedOut')
}
</script>

<template>
  <div v-if="auth.user" class="space-y-6">
    <FormAlert v-if="auth.syncError">{{ auth.syncError }}</FormAlert>
    <FormAlert v-if="auth.error">{{ auth.error }}</FormAlert>

    <dl class="grid gap-4 border-2 border-mist p-5 sm:grid-cols-2">
      <div>
        <dt class="text-sm text-muted">Ad soyad</dt>
        <dd class="font-bold">{{ auth.user.displayName || '—' }}</dd>
      </div>
      <div>
        <dt class="text-sm text-muted">E-posta</dt>
        <dd class="font-bold break-all">{{ auth.user.email }}</dd>
      </div>
    </dl>

    <ul class="grid gap-4 sm:grid-cols-2">
      <li>
        <NuxtLink to="/sepet" class="flex items-center gap-3 bg-panel p-5 hover:bg-mist">
          <BaseIcon name="bag" class="text-primary" />
          <span
            >Sepetim <span class="text-muted">({{ cart.count }} ürün)</span></span
          >
        </NuxtLink>
      </li>
      <li>
        <NuxtLink to="/favoriler" class="flex items-center gap-3 bg-panel p-5 hover:bg-mist">
          <BaseIcon name="heart" class="text-primary" />
          <span
            >Favorilerim <span class="text-muted">({{ favorites.count }} ürün)</span></span
          >
        </NuxtLink>
      </li>
    </ul>

    <p class="text-sm text-muted">
      Sepetin ve favorilerin hesabına kaydedilir; başka bir cihazdan girdiğinde de görürsün.
    </p>
    <BaseButton variant="secondary" :loading="auth.loading" @click="logout">Çıkış yap</BaseButton>
  </div>
</template>
