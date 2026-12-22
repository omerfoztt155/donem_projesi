<script setup lang="ts">
import type { CartItem } from '~/types/cart'
import type { ProductFilterSelection, ProductSummary } from '~/types/catalog'
import type { Address, CheckoutStep, Order } from '~/types/order'
import type { Review } from '~/types/review'
import type { IconName } from '~/types/ui'

useSeoMeta({
  title: 'Bileşen Kütüphanesi',
  description: 'Koyverse bileşenlerinin bütün durumları.',
  robots: 'noindex',
})

const icons: IconName[] = [
  'search',
  'user',
  'heart',
  'bag',
  'menu',
  'close',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'plus',
  'minus',
  'trash',
  'check',
  'lock',
]
const tokens = [
  ['Zemin', 'bg-surface'],
  ['Ana', 'bg-primary'],
  ['Yazı', 'bg-ink'],
  ['Vurgu', 'bg-accent'],
  ['Kart', 'bg-panel'],
  ['Açık ton', 'bg-mist'],
] as const

const text = ref('')
const fieldValue = ref('')
const longText = ref('')
const radio = ref<'a' | 'b'>('a')
const modalOpen = ref(false)
const toast = useToast()
const sampleAddress: Address = {
  title: 'Ev',
  fullName: 'Ayşe Yılmaz',
  phone: '05321234567',
  city: 'İstanbul',
  district: 'Kadıköy',
  line: 'Örnek Mahallesi, Deneme Sokak No: 1 D: 2',
  postalCode: '34710',
}
const lastForm = ref('')
const rating = ref(0)
const sampleReview: Review = {
  id: 'ornek_u1',
  productSlug: 'ornek',
  productName: 'Örnek Ürün',
  userId: 'u1',
  displayName: 'Ayşe Y.',
  rating: 4,
  text: 'Kalıbı tam oturdu, gün boyu rahat ettim.',
  createdAt: new Date('2026-11-02'),
}
const sampleOrder: Order = {
  id: 'ornekSiparis1',
  userId: 'u1',
  items: [],
  address: sampleAddress,
  shipping: { method: 'standard', label: 'Standart kargo', fee: 0 },
  payment: { method: 'card' },
  totals: { subtotal: 2400, discount: 300, shipping: 0, total: 2100 },
  status: 'received',
  createdAt: new Date('2026-11-20'),
}
const stepDemo = ref<CheckoutStep>('shipping')
const checked = ref(true)
const color = ref('mavi')
const size = ref('38')
const optionSize = ref<string | null>(null)
const searchTerm = ref('')
const lastSearch = ref('')
const quantity = ref(2)
const groupSelection = ref<string[]>(['bot'])
const favorites = ref<string[]>(['ornek-normal'])
const selection = ref<ProductFilterSelection>({ ...emptyFilterSelection(), category: ['bot'] })

const firstProduct = sampleProducts[0]
const galleryColor = computed(
  () => firstProduct?.colors.find((c) => c.slug === color.value)?.slug ?? 'mavi',
)

const ui = useUiStore()
const lastAdded = ref('')
const sortValue = ref<'a' | 'b'>('a')
const sortOptions = [
  { value: 'a', label: 'Birinci seçenek' },
  { value: 'b', label: 'İkinci seçenek' },
] as const

const cartLine = ref<CartItem>({
  id: 'ornek-satir',
  productSlug: 'ornek-indirimli',
  name: 'Sepet satırı örneği',
  image: { src: '/images/products/kosu-1-mavi.webp', alt: '' },
  color: { slug: 'mavi', name: 'Mavi', hex: '#3f7cc4' },
  size: '40',
  price: 3499,
  salePrice: 2799,
  quantity: 2,
})

function toggleFavorite({ slug }: ProductSummary) {
  favorites.value = favorites.value.includes(slug)
    ? favorites.value.filter((item) => item !== slug)
    : [...favorites.value, slug]
}
</script>

<template>
  <div class="page-container space-y-14 py-8">
    <div>
      <PageBreadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Bileşenler' }]" />
      <h1 class="mt-3 text-3xl">Bileşen kütüphanesi</h1>
      <p class="text-muted">Header ve footer, bu sayfayı saran varsayılan layout'tan gelir.</p>
    </div>

    <section class="space-y-6">
      <h2 class="text-2xl">Token'lar</h2>
      <ul class="flex flex-wrap gap-4">
        <li v-for="[label, className] in tokens" :key="label" class="text-center text-sm">
          <span class="mb-1 block h-14 w-24 border-2 border-ink" :class="className" />{{ label }}
        </li>
      </ul>
    </section>

    <section class="space-y-6">
      <h2 class="text-2xl">Atomlar</h2>

      <div class="flex flex-wrap items-center gap-3">
        <BaseButton>Ana</BaseButton>
        <BaseButton variant="accent">Vurgu</BaseButton>
        <BaseButton variant="secondary">İkincil</BaseButton>
        <BaseButton disabled>Pasif</BaseButton>
        <BaseButton loading>Yükleniyor</BaseButton>
        <BaseButton to="/">Bağlantı</BaseButton>
      </div>

      <div class="flex flex-wrap gap-3">
        <BaseIcon v-for="icon in icons" :key="icon" :name="icon" />
        <BaseIcon name="heart" filled class="text-accent" />
      </div>

      <div class="grid gap-3 md:grid-cols-3">
        <BaseInput v-model="text" placeholder="Boş alan" aria-label="Normal alan" />
        <BaseInput model-value="hatalı değer" invalid aria-label="Hatalı alan" />
        <BaseInput model-value="pasif" disabled aria-label="Pasif alan" />
      </div>

      <div class="flex flex-wrap items-center gap-6">
        <BaseCheckbox v-model="checked">Seçilebilir</BaseCheckbox>
        <BaseCheckbox disabled>Pasif</BaseCheckbox>
        <BaseBadge>%30</BaseBadge>
        <BaseBadge tone="primary">Yeni</BaseBadge>
        <BaseBadge tone="neutral">Tükendi</BaseBadge>
        <BasePrice :price="2499" />
        <BasePrice :price="2899" :sale-price="2029" />
        <BaseSpinner />
        <BaseLogo class="text-primary" />
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <BaseColorSwatch
          v-for="option in firstProduct?.colors"
          :key="option.slug"
          :name="option.name"
          :hex="option.hex"
          :selected="option.slug === color"
          @click="color = option.slug"
        />
        <BaseSizeChip
          v-for="option in firstProduct?.sizes"
          :key="option.label"
          :label="option.label"
          :selected="option.label === size"
          :disabled="!option.inStock"
          @click="size = option.label"
        />
      </div>
      <div class="flex gap-3">
        <BaseSelect v-model="sortValue" :options="sortOptions" aria-label="Seçim kutusu" />
        <BaseSelect v-model="sortValue" :options="sortOptions" disabled aria-label="Pasif seçim" />
      </div>
      <div class="grid gap-3 md:grid-cols-3">
        <BaseTextarea v-model="longText" placeholder="Çok satırlı alan" aria-label="Metin alanı" />
        <BaseTextarea model-value="hatalı metin" invalid aria-label="Hatalı metin alanı" />
        <BaseTextarea model-value="pasif" disabled aria-label="Pasif metin alanı" />
      </div>
      <fieldset class="grid max-w-xl gap-3 sm:grid-cols-2">
        <legend class="mb-2 font-bold">Seçenek kartları</legend>
        <BaseRadio v-model="radio" name="demo" value="a">Birinci seçenek</BaseRadio>
        <BaseRadio v-model="radio" name="demo" value="b">İkinci seçenek</BaseRadio>
      </fieldset>
      <div class="flex flex-wrap items-center gap-6">
        <BaseRating :value="4.5" />
        <BaseRating :value="3" size="sm" />
        <BaseRating v-model="rating" label="Örnek puan" />
        <span class="text-sm text-muted">Seçilen: {{ rating }}</span>
      </div>
      <BaseSkeleton class="h-6 w-60" />
    </section>

    <section class="space-y-6">
      <h2 class="text-2xl">Moleküller</h2>
      <div class="grid items-start gap-6 md:grid-cols-2">
        <div>
          <SearchBar v-model="searchTerm" @search="lastSearch = $event" />
          <p class="mt-1 text-sm text-muted">Son arama: {{ lastSearch || 'yok' }}</p>
        </div>
        <div class="flex gap-4">
          <QuantityStepper v-model="quantity" :max="5" />
          <QuantityStepper :model-value="1" disabled />
        </div>
        <CartLine :item="cartLine" @update-quantity="cartLine.quantity = $event" />
        <ProductOptions
          v-if="firstProduct"
          v-model:color="color"
          v-model:size="optionSize"
          :colors="firstProduct.colors"
          :sizes="firstProduct.sizes"
          error="Örnek hata mesajı"
        />
        <PagePagination :page="5" :total-pages="10" :link-for="() => '/dev/components'" />
        <LoadError message="Örnek yükleme hatası" @action="lastAdded = 'yeniden dene'" />
        <EmptyState icon="heart" title="Boş durum" text="Örnek açıklama">
          <BaseButton>Eylem</BaseButton>
        </EmptyState>
        <FilterGroup
          v-model="groupSelection"
          title="Açık filtre grubu"
          :options="sampleFilters.categories"
        />
        <FormField v-model="fieldValue" label="Form alanı" hint="Yardımcı açıklama" />
        <FormField
          model-value="yanlis@"
          label="Hatalı form alanı"
          error="Geçerli bir e-posta yaz."
        />
        <FormField model-value="pasif" label="Pasif form alanı" disabled />
        <FormField
          v-model="longText"
          label="Çok satırlı form alanı"
          type="textarea"
          hint="En az 20 karakter."
        />
        <div>
          <AccordionItem title="Kapalı akordeon">Açılınca görünen metin.</AccordionItem>
          <AccordionItem title="Açık akordeon" open>Varsayılan olarak açık.</AccordionItem>
        </div>
        <div class="space-y-4">
          <CheckoutSteps
            :steps="CHECKOUT_STEPS"
            :current="stepDemo"
            :completed="stepDemo === 'payment' ? ['address', 'shipping'] : ['address']"
            @select="stepDemo = $event"
          />
          <CheckoutSteps :steps="CHECKOUT_STEPS" current="address" />
        </div>
        <AddressCard :address="sampleAddress">
          <template #actions
            ><button type="button" class="text-sm underline">Düzenle</button></template
          >
        </AddressCard>
        <OrderSummary
          :items="[cartLine]"
          :totals="{ subtotal: 6998, discount: 1400, shipping: 0, total: 5598 }"
        />
        <div class="flex flex-wrap gap-3">
          <BaseButton variant="secondary" @click="modalOpen = true">Pencereyi aç</BaseButton>
          <BaseButton variant="secondary" @click="toast.show('Örnek başarı bildirimi')">
            Bildirim
          </BaseButton>
          <BaseButton variant="secondary" @click="toast.show('Örnek hata bildirimi', 'danger')">
            Hata bildirimi
          </BaseButton>
          <ModalDialog :open="modalOpen" title="Örnek pencere" @close="modalOpen = false">
            <p>Esc veya dışarı tıklama ile kapanır.</p>
          </ModalDialog>
        </div>
        <div class="space-y-3">
          <FormAlert>Örnek hata uyarısı</FormAlert>
          <FormAlert tone="success">Örnek başarı mesajı</FormAlert>
        </div>
        <FilterGroup title="Kapalı filtre grubu" :open="false" :options="sampleFilters.brands" />
      </div>
      <div class="grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
        <CategoryTile
          v-for="product in sampleProducts"
          :key="product.id"
          :title="product.category"
          :to="`/kategori/${product.category}`"
          :image="colorImage(product.images[0]!, product.colors[0]?.slug)"
        />
      </div>
      <div class="grid max-w-4xl items-start gap-6 md:grid-cols-2">
        <ReviewItem :review="sampleReview" />
        <ReviewItem :review="sampleReview" title="Ürün adıyla">
          <template #actions><BaseButton variant="secondary">Sil</BaseButton></template>
        </ReviewItem>
        <div class="relative"><OrderListItem :order="sampleOrder" /></div>
      </div>
    </section>

    <section class="space-y-6">
      <h2 class="text-2xl">Organizmalar</h2>
      <BaseButton variant="accent" @click="ui.open('cart')">Sepet çekmecesini aç</BaseButton>
      <p class="text-sm text-muted">
        Buradaki örnekler gerçek sepete eklenmez. Son tıklanan: {{ lastAdded || 'yok' }}. Çalışan
        sepet için <NuxtLink to="/dev/stores" class="underline">store denemesine</NuxtLink> bak.
      </p>
      <ProductGrid
        :products="sampleProducts"
        :favorites="favorites"
        @toggle-favorite="toggleFavorite"
        @quick-add="(product, colorSlug) => (lastAdded = `${product.name}, ${colorSlug}`)"
      />
      <h3>Yükleniyor</h3>
      <ProductGrid :products="[]" loading :skeleton-count="4" />
      <h3>Boş sonuç</h3>
      <ProductGrid :products="[]" />
      <div class="grid items-start gap-8 lg:grid-cols-[18rem_1fr]">
        <FilterSidebar v-model="selection" :filters="sampleFilters" />
        <div class="max-w-xl">
          <ProductGallery v-if="firstProduct" :images="firstProduct.images" :color="galleryColor" />
          <p class="mt-2 text-sm text-muted">Rengi, atomlar bölümündeki seçimle değişir.</p>
        </div>
      </div>
      <h3>Hesap formları</h3>
      <p class="text-sm text-muted">
        Formlar gerçek auth store'u kullanır; boş gönderince doğrulama hataları görünür. Hesap özeti
        yalnızca giriş yapılmışken çizilir.
      </p>
      <div class="grid items-start gap-8 md:grid-cols-3">
        <LoginForm />
        <RegisterForm />
        <PasswordResetForm />
      </div>
      <AccountSummary />
      <h3>Ödeme formları</h3>
      <p class="text-sm text-muted">Son gönderilen: {{ lastForm || 'yok' }}</p>
      <div class="grid items-start gap-8 lg:grid-cols-2">
        <AddressForm submit-label="Adresi kaydet" @submit="lastForm = `adres: ${$event.city}`" />
        <PaymentForm :amount="1999" @submit="lastForm = 'ödeme formu geçerli'" />
      </div>
      <BaseButton variant="secondary" @click="ui.openLogin('/dev/components')">
        Giriş penceresini aç
      </BaseButton>
      <h3>Hesap alanı</h3>
      <p class="text-sm text-muted">
        Profil ve adres defteri giriş yapılmışken Firestore'a yazar; giriş yoksa uyarı gösterir.
      </p>
      <ReviewForm class="max-w-xl" @submit="lastForm = `yorum: ${$event.rating} yıldız`" />
      <!-- Oturuma bağlı bölümler hidrasyon uyuşmazlığı olmasın diye yalnızca tarayıcıda çizilir. -->
      <ClientOnly>
        <ProfileForm class="max-w-xl" />
        <AddressBook />
        <ProductReviews :product="{ slug: 'ornek', name: 'Örnek Ürün' }" />
      </ClientOnly>
      <h3>İletişim formu</h3>
      <ContactForm class="max-w-2xl" />
    </section>

    <section class="space-y-6">
      <h2 class="text-2xl">Template'ler</h2>
      <p class="text-sm text-muted">
        Layout'lar (default, auth, checkout, account) sayfaları sarar. Bilgilendirme sayfa iskeleti
        aşağıda; gerçek örneği
        <NuxtLink to="/hakkimizda" class="underline">Hakkımızda</NuxtLink> sayfası.
      </p>
      <div class="border-2 border-dashed border-mist">
        <InfoPageShell title="İskelet başlığı" intro="Kısa açıklama" :links="infoNavigation">
          <h2>Ara başlık</h2>
          <p>Sayfa metni slot ile gelir.</p>
        </InfoPageShell>
      </div>
    </section>
  </div>
</template>
