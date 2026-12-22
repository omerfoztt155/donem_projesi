<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({
  title: 'Hesabım',
  description: 'Profil bilgilerin, sepetin ve favorilerin.',
  robots: 'noindex',
})

const auth = useAuthStore()
</script>

<template>
  <div class="space-y-10">
    <div>
      <PageBreadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Hesabım' }]" />
      <h1 class="mt-3 text-3xl md:text-4xl">
        Merhaba{{ auth.user?.displayName ? `, ${auth.user.displayName}` : '' }}
      </h1>
    </div>
    <section aria-labelledby="profile-heading">
      <h2 id="profile-heading" class="mb-4 text-2xl">Profil bilgileri</h2>
      <ProfileForm />
    </section>
    <section aria-labelledby="shortcuts-heading">
      <h2 id="shortcuts-heading" class="mb-4 text-2xl">Alışverişin</h2>
      <AccountSummary @logged-out="navigateTo('/')" />
    </section>
  </div>
</template>
