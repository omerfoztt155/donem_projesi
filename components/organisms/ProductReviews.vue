<script setup lang="ts">
import type { Review, ReviewInput } from '~/types/review'

const { product } = defineProps<{ product: { slug: string; name: string } }>()

const auth = useAuthStore()
const ui = useUiStore()
const route = useRoute()
const toast = useToast()
const reviews = useReviews()

const list = ref<Review[]>([])
const loading = ref(true)
const loadError = ref('')
const saving = ref(false)
const editing = ref(false)

const own = computed(() => list.value.find((review) => review.userId === auth.user?.id) ?? null)
const others = computed(() => list.value.filter((review) => review !== own.value))
const average = computed(() => averageRating(list.value))

async function load() {
  loading.value = true
  loadError.value = ''
  const result = await reviews.forProduct(product.slug)
  loading.value = false
  if (result.error !== null) loadError.value = result.error
  else list.value = result.data
}

async function submit(input: ReviewInput) {
  saving.value = true
  const result = await reviews.save(product, input)
  saving.value = false
  if (result.error !== null) return toast.show(result.error, 'danger')
  list.value = [result.data, ...list.value.filter((review) => review.id !== result.data.id)]
  editing.value = false
  toast.show('Yorumun yayınlandı. Teşekkürler!')
}

async function removeOwn() {
  if (!own.value) return
  const result = await reviews.remove(own.value.id)
  if (result.error !== null) return toast.show(result.error, 'danger')
  list.value = list.value.filter((review) => review !== own.value)
  toast.show('Yorumun silindi.')
}

// Yorumlar Firestore'dan gelir ve yalnızca tarayıcıda okunur; ürün sayfası SSR kalır.
onMounted(load)
watch(() => product.slug, load)
</script>

<template>
  <section aria-labelledby="reviews-heading" class="space-y-6">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 id="reviews-heading" class="text-2xl md:text-3xl">Yorumlar</h2>
        <p v-if="!loading && list.length" class="mt-2 flex items-center gap-2">
          <BaseRating :value="average" />
          <span class="font-bold">{{ average.toLocaleString('tr-TR') }}</span>
          <span class="text-muted">({{ list.length }} yorum)</span>
        </p>
      </div>
    </div>

    <div class="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
      <div>
        <div v-if="loading" class="space-y-4" aria-label="Yorumlar yükleniyor">
          <BaseSkeleton v-for="n in 3" :key="n" class="h-20 w-full" />
        </div>
        <LoadError v-else-if="loadError" :message="loadError" @action="load" />
        <p v-else-if="list.length === 0" class="bg-panel p-5 text-muted">
          Bu ürüne henüz yorum yazılmamış. İlk yorumu sen yaz.
        </p>
        <template v-else>
          <ReviewItem v-if="own" :review="own" :title="`${own.displayName} (senin yorumun)`" />
          <ReviewItem v-for="review in others" :key="review.id" :review="review" />
        </template>
      </div>

      <div class="border-2 border-mist p-5">
        <template v-if="!auth.isLoggedIn">
          <h3 class="mb-2 text-xl">Yorum yaz</h3>
          <p class="mb-4 text-muted">Yorum yazmak için giriş yapmalısın.</p>
          <BaseButton variant="secondary" @click="ui.openLogin(route.fullPath)"
            >Giriş yap</BaseButton
          >
        </template>
        <template v-else-if="own && !editing">
          <h3 class="mb-2 text-xl">Yorumun yayında</h3>
          <p class="mb-4 text-muted">
            Her ürüne bir yorum yazabilirsin; dilersen düzenleyebilirsin.
          </p>
          <div class="flex flex-wrap gap-3">
            <BaseButton variant="secondary" @click="editing = true">Düzenle</BaseButton>
            <BaseButton variant="secondary" @click="removeOwn">Sil</BaseButton>
          </div>
        </template>
        <template v-else>
          <h3 class="mb-4 text-xl">{{ own ? 'Yorumunu düzenle' : 'Yorum yaz' }}</h3>
          <ReviewForm
            :initial="own ? { rating: own.rating, text: own.text } : null"
            :loading="saving"
            @submit="submit"
            @cancel="editing = false"
          />
        </template>
      </div>
    </div>
  </section>
</template>
