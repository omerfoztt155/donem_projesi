<script setup lang="ts">
import type { BreadcrumbItem } from '~/types/ui'

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav aria-label="Sayfa yolu">
    <ol class="flex flex-wrap items-center gap-x-2 text-sm">
      <li v-for="(item, index) in items" :key="item.label" class="flex items-center gap-2">
        <BaseIcon v-if="index > 0" name="chevron-right" class="size-3.5 text-muted" />
        <NuxtLink v-if="item.to" :to="item.to" class="text-muted hover:text-ink hover:underline">
          {{ item.label }}
        </NuxtLink>
        <span v-else aria-current="page" class="font-semibold">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
