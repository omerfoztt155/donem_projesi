<script setup lang="ts">
import type { IconName } from '~/types/ui'

const { name, filled = false } = defineProps<{ name: IconName; filled?: boolean }>()

const paths: Record<IconName, string> = {
  search: 'M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z',
  user: 'M8 7l4-4 4 4v3l-4 3-4-3zM4 21v-3l4-3h8l4 3v3',
  heart: 'M12 20l-9-9V7l3-3h3l3 3 3-3h3l3 3v4z',
  bag: 'M4 8h16l1 13H3zM8 10V6l2-3h4l2 3v4',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5L5 19',
  'chevron-down': 'M5 9l7 7 7-7',
  'chevron-left': 'M15 5l-7 7 7 7',
  'chevron-right': 'M9 5l7 7-7 7',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
}
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    class="size-6 shrink-0"
    :fill="filled ? 'currentColor' : 'none'"
    stroke="currentColor"
    stroke-width="2"
    stroke-linejoin="miter"
    aria-hidden="true"
  >
    <path :d="paths[name]" />
  </svg>
</template>
