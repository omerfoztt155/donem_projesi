<script setup lang="ts">
import type { ReviewInput } from '~/types/review'

const { initial = null, loading = false } = defineProps<{
  initial?: ReviewInput | null
  loading?: boolean
}>()
const emit = defineEmits<{ submit: [review: ReviewInput]; cancel: [] }>()

const rating = ref(initial?.rating ?? 0)
const text = ref(initial?.text ?? '')
const submitted = ref(false)
const ratingMessageId = useId()

const errors = computed(() => ({
  rating: ratingError(rating.value),
  text: reviewTextError(text.value),
}))
const visible = computed(() => (submitted.value ? errors.value : { rating: '', text: '' }))

function submit() {
  submitted.value = true
  if (errors.value.rating || errors.value.text) return
  emit('submit', { rating: rating.value, text: text.value.trim() })
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
    <div>
      <p class="mb-1 font-bold">Puanın</p>
      <BaseRating
        v-model="rating"
        label="Puanın"
        :aria-describedby="visible.rating ? ratingMessageId : undefined"
      />
      <p v-if="visible.rating" :id="ratingMessageId" class="mt-1 text-sm text-danger">
        {{ visible.rating }}
      </p>
    </div>
    <FormField
      v-model="text"
      label="Yorumun"
      type="textarea"
      :rows="4"
      :maxlength="REVIEW_MAX_LENGTH"
      :hint="`${REVIEW_MIN_LENGTH}-${REVIEW_MAX_LENGTH} karakter. Yorumun adınla birlikte herkese görünür.`"
      :error="visible.text"
    />
    <div class="flex flex-wrap gap-3">
      <BaseButton type="submit" :loading="loading">Yorumu gönder</BaseButton>
      <BaseButton v-if="initial" variant="secondary" @click="emit('cancel')">Vazgeç</BaseButton>
    </div>
  </form>
</template>
