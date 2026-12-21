<script setup lang="ts">
import type { ProductScope } from '~/types/catalog'
import type { BreadcrumbItem } from '~/types/ui'

const { description = '' } = defineProps<{
  title: string
  breadcrumb: BreadcrumbItem[]
  description?: string
}>()

const products = useProductsStore()
const ui = useUiStore()
const { criteria, linkFor, update } = useListingQuery()

// Kategori sayfasında kategori, kadın sayfasında cinsiyet filtresi gösterilmez.
const hiddenFilters = computed(() => Object.keys(products.scope) as (keyof ProductScope)[])
const total = computed(() => products.meta?.totalItems ?? 0)
/** Adrese var olandan büyük bir sayfa numarası yazılmış */
const pageMissing = computed(() => total.value > 0 && products.items.length === 0)

function clearFilters() {
  return update({ selection: emptyFilterSelection() })
}

watch(
  () => criteria.value.page,
  () => window.scrollTo({ top: 0 }),
)
</script>

<template>
  <div class="page-container py-6">
    <PageBreadcrumb :items="breadcrumb" />
    <h1 class="mt-3 text-3xl md:text-4xl">{{ title }}</h1>
    <p v-if="description" class="mt-1 text-muted">{{ description }}</p>

    <div class="mt-6 grid items-start gap-8 lg:grid-cols-[15rem_1fr]">
      <aside class="hidden lg:block">
        <FilterSidebar
          v-if="products.filters"
          :model-value="products.selection"
          :filters="products.filters"
          :hidden="hiddenFilters"
          @update:model-value="update({ selection: $event })"
        />
      </aside>

      <section aria-labelledby="product-list-heading" class="min-w-0 space-y-5">
        <!-- Mobilde filtre başlığı gizli olduğundan başlık sırası h1 → h2 → h3 kalsın diye -->
        <h2 id="product-list-heading" class="sr-only">Ürün listesi</h2>
        <div class="flex flex-wrap items-center gap-3">
          <BaseButton
            variant="secondary"
            class="lg:hidden"
            :disabled="!products.filters"
            @click="ui.open('filters')"
          >
            Filtrele
          </BaseButton>
          <p aria-live="polite" class="max-lg:order-last max-lg:w-full">
            {{
              products.loading
                ? 'Ürünler yükleniyor'
                : products.error
                  ? ''
                  : `${total} ürün listeleniyor`
            }}
          </p>
          <BaseSelect
            class="ml-auto"
            :model-value="criteria.sort"
            :options="SORT_OPTIONS"
            aria-label="Sıralama"
            @update:model-value="update({ sort: $event })"
          />
        </div>

        <LoadError v-if="products.error" :message="products.error" @action="products.fetchList()" />
        <ShopProductGrid v-else :products="products.items" :loading="products.loading">
          <template #empty>
            <h2 class="text-xl">{{ pageMissing ? 'Bu sayfa boş' : 'Ürün bulunamadı' }}</h2>
            <p class="mt-1 mb-5 text-muted">
              {{
                pageMissing
                  ? 'Liste bu kadar uzun değil.'
                  : 'Filtreleri azaltabilir veya başka bir arama yapabilirsin.'
              }}
            </p>
            <BaseButton v-if="pageMissing" @click="update({ page: 1 })">İlk sayfaya dön</BaseButton>
            <BaseButton v-else @click="clearFilters">Filtreleri temizle</BaseButton>
          </template>
        </ShopProductGrid>

        <PagePagination
          v-if="products.meta && products.meta.totalPages > 1 && !pageMissing"
          class="pt-4"
          :page="products.meta.page"
          :total-pages="products.meta.totalPages"
          :link-for="(page) => linkFor({ page })"
        />
      </section>
    </div>

    <DrawerPanel :open="ui.filtersOpen" title="Filtreler" side="left" @close="ui.close()">
      <FilterSidebar
        v-if="products.filters"
        class="pt-4"
        :model-value="products.selection"
        :filters="products.filters"
        :hidden="hiddenFilters"
        @update:model-value="update({ selection: $event })"
      />
      <template #footer>
        <BaseButton block :loading="products.loading" @click="ui.close()">
          {{ total }} ürünü göster
        </BaseButton>
      </template>
    </DrawerPanel>
  </div>
</template>
