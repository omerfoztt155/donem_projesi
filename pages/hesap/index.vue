<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({
  title: 'Hesabım',
  description: 'Hesap bilgilerin, sepetin ve favorilerin.',
  robots: 'noindex',
})

const auth = useAuthStore()
</script>

<template>
  <div class="page-container max-w-3xl py-6">
    <PageBreadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Hesabım' }]" />
    <h1 class="mt-3 mb-6 text-3xl md:text-4xl">
      Merhaba{{ auth.user?.displayName ? `, ${auth.user.displayName}` : '' }}
    </h1>
    <AccountSummary @logged-out="navigateTo('/')" />
  </div>
</template>
