<script setup lang="ts">
import type { IconName } from '~/types/ui'

defineProps<{ icon: IconName; title: string; text: string }>()
</script>

<template>
  <div class="py-16 text-center">
    <BaseIcon :name="icon" class="mx-auto size-14 text-primary" />
    <h2 class="mt-4 text-xl">{{ title }}</h2>
    <p class="mt-1 mb-6 text-muted">{{ text }}</p>
    <slot />
  </div>
</template>
