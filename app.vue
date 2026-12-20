<script setup lang="ts">
useHead({ titleTemplate: (title) => (title ? `${title} | Koyverse` : 'Koyverse') })
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
