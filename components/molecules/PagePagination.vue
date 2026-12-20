<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

const { page, totalPages } = defineProps<{
  page: number
  totalPages: number
  linkFor: (page: number) => RouteLocationRaw
}>()

// Yönlendirici, aynı yoldaki bağlantıları sorguya bakmadan "bulunulan sayfa" sayar;
// oklardaki aria-current-value="false" bunu engeller.

/** İlk, son ve bulunulan sayfanın komşuları; aradaki boşluk null ile gösterilir. */
const entries = computed(() => {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1).filter(
    (number) => number === 1 || number === totalPages || Math.abs(number - page) <= 1,
  )
  return pages.flatMap((number, index) =>
    index > 0 && number - (pages[index - 1] ?? 0) > 1 ? [null, number] : [number],
  )
})

const itemClass = 'grid size-9 place-items-center sm:size-11 font-bold'
</script>

<template>
  <nav aria-label="Sayfalar">
    <ul class="flex flex-wrap items-center justify-center sm:gap-1">
      <li v-if="page > 1">
        <NuxtLink
          :to="linkFor(page - 1)"
          :class="itemClass"
          class="hover:bg-mist"
          aria-label="Önceki sayfa"
          aria-current-value="false"
        >
          <BaseIcon name="chevron-left" />
        </NuxtLink>
      </li>
      <li v-for="(entry, index) in entries" :key="entry ?? `gap-${index}`">
        <span v-if="entry === null" :class="itemClass">…</span>
        <NuxtLink
          v-else
          :to="linkFor(entry)"
          :class="[itemClass, entry === page ? 'bg-primary text-surface' : 'hover:bg-mist']"
          :aria-label="`Sayfa ${entry}`"
          :aria-current="entry === page ? 'page' : undefined"
        >
          {{ entry }}
        </NuxtLink>
      </li>
      <li v-if="page < totalPages">
        <NuxtLink
          :to="linkFor(page + 1)"
          :class="itemClass"
          class="hover:bg-mist"
          aria-label="Sonraki sayfa"
          aria-current-value="false"
        >
          <BaseIcon name="chevron-right" />
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
