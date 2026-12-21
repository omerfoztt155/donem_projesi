<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({
  title: 'Kayıt ol',
  description: 'Koyverse hesabı oluştur; sepetini ve favorilerini kaydet.',
  robots: 'noindex',
})

const route = useRoute()
const loginLink = computed(() => ({ path: '/giris', query: route.query }))

function done() {
  return navigateTo(safeRedirect(route.query.redirect), { replace: true })
}
</script>

<template>
  <div>
    <h1 class="mb-2 text-3xl">Kayıt ol</h1>
    <p class="mb-6 text-sm text-muted">Sepetin ve favorilerin hesabına kaydedilir.</p>
    <RegisterForm @success="done" />
    <p class="mt-6 text-center text-sm">
      Zaten hesabın var mı?
      <NuxtLink :to="loginLink" class="font-bold underline">Giriş yap</NuxtLink>
    </p>
  </div>
</template>
