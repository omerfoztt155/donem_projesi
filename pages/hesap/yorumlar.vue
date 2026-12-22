<script setup lang="ts">
import type { Review } from '~/types/review'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Yorumlarım', description: 'Ürünlere yazdığın yorumlar.', robots: 'noindex' })

const reviews = useReviews()
const toast = useToast()
const { data, status, refresh } = await useAsyncData('my-reviews', () => reviews.mine(), {
  lazy: true,
})
const list = ref<Review[]>([])
watch(data, (value) => (list.value = value?.data ?? []), { immediate: true })
const loadError = computed(() => data.value?.error ?? null)

async function remove(review: Review) {
  const result = await reviews.remove(review.id)
  if (result.error !== null) return toast.show(result.error, 'danger')
  list.value = list.value.filter((item) => item.id !== review.id)
  toast.show('Yorumun silindi.')
}
</script>

<template>
  <div>
    <PageBreadcrumb
      :items="[
        { label: 'Ana Sayfa', to: '/' },
        { label: 'Hesabım', to: '/hesap' },
        { label: 'Yorumlarım' },
      ]"
    />
    <h1 class="mt-3 mb-6 text-3xl md:text-4xl">Yorumlarım</h1>

    <div
      v-if="status === 'pending' || status === 'idle'"
      class="space-y-4"
      aria-label="Yorumlar yükleniyor"
    >
      <BaseSkeleton v-for="n in 3" :key="n" class="h-24 w-full" />
    </div>
    <LoadError v-else-if="loadError" :message="loadError" @action="refresh()" />
    <EmptyState
      v-else-if="list.length === 0"
      icon="heart"
      title="Henüz yorum yazmadın"
      text="Aldığın ürünlerin sayfasından yorum yazabilirsin."
    >
      <BaseButton to="/arama">Ürünleri keşfet</BaseButton>
    </EmptyState>
    <div v-else>
      <ReviewItem
        v-for="review in list"
        :key="review.id"
        :review="review"
        :title="review.productName"
      >
        <template #actions>
          <NuxtLink
            :to="`/urun/${review.productSlug}`"
            class="underline"
            :aria-label="`Ürüne git: ${review.productName}`"
          >
            Ürüne git
          </NuxtLink>
          <button
            type="button"
            class="text-danger underline"
            :aria-label="`Sil: ${review.productName}`"
            @click="remove(review)"
          >
            Sil
          </button>
        </template>
      </ReviewItem>
    </div>
  </div>
</template>
