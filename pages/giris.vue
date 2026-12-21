<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({
  title: 'Giriş yap',
  description: 'Koyverse hesabına giriş yap; sepetin ve favorilerin her cihazda seninle olsun.',
  robots: 'noindex',
})

const route = useRoute()
const registerLink = computed(() => ({ path: '/kayit', query: route.query }))

function done() {
  return navigateTo(safeRedirect(route.query.redirect), { replace: true })
}
</script>

<template>
  <div>
    <h1 class="mb-6 text-3xl">Giriş yap</h1>
    <LoginForm @success="done" />
    <p class="mt-6 text-center text-sm">
      Hesabın yok mu? <NuxtLink :to="registerLink" class="font-bold underline">Kayıt ol</NuxtLink>
    </p>
  </div>
</template>
