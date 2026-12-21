<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({
  title: 'Şifremi unuttum',
  description: 'Koyverse hesabının şifresini e-posta ile sıfırla.',
  robots: 'noindex',
})
</script>

<template>
  <div>
    <h1 class="mb-2 text-3xl">Şifremi unuttum</h1>
    <p class="mb-6 text-sm text-muted">
      Hesabının e-posta adresini yaz; şifreni yenilemen için bir bağlantı gönderelim.
    </p>
    <PasswordResetForm />
    <p class="mt-6 text-center text-sm">
      <NuxtLink to="/giris" class="font-bold underline">Giriş sayfasına dön</NuxtLink>
    </p>
  </div>
</template>
