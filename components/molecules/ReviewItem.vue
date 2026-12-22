<script setup lang="ts">
import type { Review } from '~/types/review'

defineProps<{ review: Review; title?: string }>()

const dateFormat = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium' })
</script>

<template>
  <article class="border-b-2 border-mist py-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex flex-wrap items-center gap-3">
        <BaseRating :value="review.rating" size="sm" />
        <p class="font-bold">{{ title ?? review.displayName }}</p>
      </div>
      <div class="flex items-center gap-3 text-sm text-muted">
        <time v-if="review.createdAt" :datetime="review.createdAt.toISOString()">
          {{ dateFormat.format(review.createdAt) }}
        </time>
        <slot name="actions" />
      </div>
    </div>
    <p class="mt-2 leading-relaxed whitespace-pre-line">{{ review.text }}</p>
  </article>
</template>
