<script setup lang="ts">
import type { IconName } from '~/types/ui'

const { name, filled = false } = defineProps<{ name: IconName; filled?: boolean }>()

// Kişi ve kalp yuvarlak, diğer ikonlar köşeli çizilir.
const rounded: IconName[] = ['user', 'heart']

const paths: Record<IconName, string> = {
  search: 'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 21v-1a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1',
  heart:
    'M12 20.5s-8.5-5.2-8.5-11.2A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.5 2.7c0 6-8.5 11.2-8.5 11.2z',
  bag: 'M4 8h16l1 13H3zM8 10V6l2-3h4l2 3v4',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5L5 19',
  'chevron-down': 'M5 9l7 7 7-7',
  'chevron-left': 'M15 5l-7 7 7 7',
  'chevron-right': 'M9 5l7 7-7 7',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
  check: 'M4 12l5 5L20 6',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
}
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    class="size-6 shrink-0"
    :fill="filled ? 'currentColor' : 'none'"
    stroke="currentColor"
    stroke-width="2"
    :stroke-linejoin="rounded.includes(name) ? 'round' : 'miter'"
    aria-hidden="true"
  >
    <path :d="paths[name]" />
  </svg>
</template>
