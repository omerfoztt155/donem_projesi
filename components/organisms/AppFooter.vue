<script setup lang="ts">
import type { NavGroup } from '~/types/ui'

defineProps<{ groups: NavGroup[] }>()
</script>

<template>
  <footer class="mt-16 bg-ink text-surface">
    <div class="page-container grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <BaseLogo />
        <p class="mt-3 max-w-xs">Rahat adımlar, sert çizgiler. Gerisini koyver gitsin.</p>
      </div>
      <nav v-for="group in groups" :key="group.title" :aria-label="group.title">
        <h2 class="mb-3 text-lg text-accent">{{ group.title }}</h2>
        <ul class="space-y-2">
          <li v-for="link in group.links" :key="link.to">
            <NuxtLink :to="link.to" class="hover:underline focus-visible:outline-surface">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
    <p class="page-container border-t border-surface/25 py-5 text-sm">
      Koyverse bir ders projesidir; gerçek satış yapılmaz.
    </p>
  </footer>
</template>
