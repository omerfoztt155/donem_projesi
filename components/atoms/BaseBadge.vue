<script setup lang="ts">
import type { BadgeTone } from '~/types/ui'

const { tone = 'accent' } = defineProps<{ tone?: BadgeTone }>()

const toneClasses: Record<BadgeTone, string> = {
  accent: 'bg-accent text-on-accent',
  primary: 'bg-primary text-surface',
  neutral: 'bg-mist text-ink',
}
</script>

<template>
  <span
    class="hex-wide inline-block px-3.5 py-1 text-sm font-semibold [--cut:0.5rem]"
    :class="toneClasses[tone]"
  >
    <slot />
  </span>
</template>
