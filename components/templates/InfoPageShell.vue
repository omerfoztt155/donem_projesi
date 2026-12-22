<script setup lang="ts">
import type { NavLink } from '~/types/ui'

defineProps<{
  title: string
  /** Başlığın altındaki kısa açıklama */
  intro?: string
  /** Yan menüdeki diğer bilgilendirme sayfaları */
  links: NavLink[]
}>()
</script>

<template>
  <!-- Template: yalnızca yerleşim. Metin sayfadan slot ile gelir. -->
  <div class="page-container py-6">
    <PageBreadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: title }]" />
    <div class="mt-4 grid items-start gap-8 lg:grid-cols-[15rem_1fr] lg:gap-12">
      <nav aria-label="Bilgilendirme sayfaları" class="order-last lg:order-none">
        <ul class="border-2 border-mist">
          <li v-for="link in links" :key="link.to" class="border-b-2 border-mist last:border-b-0">
            <NuxtLink
              :to="link.to"
              class="block px-4 py-3 hover:bg-panel"
              exact-active-class="bg-mist font-bold text-ink"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
      <article class="max-w-3xl min-w-0">
        <h1 class="text-3xl md:text-4xl">{{ title }}</h1>
        <p v-if="intro" class="mt-3 text-lg text-muted">{{ intro }}</p>
        <div class="info-prose mt-8">
          <slot />
        </div>
      </article>
    </div>
  </div>
</template>
