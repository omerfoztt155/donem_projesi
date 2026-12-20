<script setup lang="ts">
import type { NuxtError } from '#app'

const { error } = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => error.statusCode === 404)
const title = computed(() =>
  isNotFound.value ? 'Bu yol bir yere çıkmıyor' : 'Bir şeyler ters gitti',
)

// Hata sayfası app.vue'nun dışında çizilir; başlık eki burada ayrıca yazılır.
useSeoMeta({ title: () => `${title.value} | Koyverse`, robots: 'noindex' })
</script>

<template>
  <NuxtLayout name="default">
    <div class="page-container py-16 text-center md:py-24">
      <p class="mx-auto w-56">
        <span
          class="hex grid aspect-[1.12] place-items-center bg-primary title text-7xl text-surface"
        >
          {{ error.statusCode }}
        </span>
      </p>
      <h1 class="mt-8 text-3xl md:text-4xl">{{ title }}</h1>
      <p class="mx-auto mt-2 mb-8 max-w-md text-muted">
        {{
          isNotFound
            ? 'Aradığın sayfa taşınmış, kaldırılmış veya henüz hazırlanmamış olabilir.'
            : 'Sorun bizden kaynaklanıyor. Biraz sonra yeniden dene.'
        }}
      </p>
      <div class="flex flex-wrap justify-center gap-3">
        <BaseButton @click="clearError({ redirect: '/' })">Ana sayfaya dön</BaseButton>
        <BaseButton variant="secondary" @click="clearError({ redirect: '/arama' })">
          Ürünlere bak
        </BaseButton>
      </div>
    </div>
  </NuxtLayout>
</template>
