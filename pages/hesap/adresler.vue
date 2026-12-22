<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({
  title: 'Adreslerim',
  description: 'Kayıtlı teslimat adreslerin.',
  robots: 'noindex',
})
</script>

<template>
  <div>
    <PageBreadcrumb
      :items="[
        { label: 'Ana Sayfa', to: '/' },
        { label: 'Hesabım', to: '/hesap' },
        { label: 'Adreslerim' },
      ]"
    />
    <h1 class="mt-3 mb-6 text-3xl md:text-4xl">Adreslerim</h1>
    <AddressBook />
  </div>
</template>
