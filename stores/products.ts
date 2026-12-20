import type { PaginationMeta } from '~/types/api'
import type {
  Product,
  ProductFilters,
  ProductFilterSelection,
  ProductSort,
  ProductSummary,
} from '~/types/catalog'

export const useProductsStore = defineStore('products', () => {
  const api = useApi()

  // Liste
  const items = ref<ProductSummary[]>([])
  const meta = ref<PaginationMeta | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Liste ölçütleri
  const filters = ref<ProductFilters | null>(null)
  const selection = ref<ProductFilterSelection>(emptyFilterSelection())
  const sort = ref<ProductSort>('recommended')
  const page = ref(1)

  // Ürün detayı
  const selected = ref<Product | null>(null)
  const selectedLoading = ref(false)
  const selectedError = ref<string | null>(null)

  // Hızlı art arda seçimlerde geç gelen eski yanıt yenisinin üzerine yazmasın diye istekler sayılır.
  let lastListRequest = 0
  let lastProductRequest = 0

  async function fetchList() {
    const request = ++lastListRequest
    loading.value = true
    error.value = null
    try {
      const response = await api.getProducts({
        ...toFilterQuery(selection.value),
        sort: sort.value,
        page: page.value,
      })
      if (request !== lastListRequest) return
      items.value = response.data
      meta.value = response.meta
    } catch (cause) {
      if (request !== lastListRequest) return
      items.value = []
      meta.value = null
      error.value = errorMessage(cause)
    } finally {
      if (request === lastListRequest) loading.value = false
    }
  }

  async function fetchFilters() {
    try {
      filters.value = (await api.getProductFilters()).data
    } catch {
      // Filtresiz de ürün listelenebilir; bağlantı hatasını liste isteği zaten gösterir.
      filters.value = null
    }
  }

  async function fetchProduct(slug: string) {
    const request = ++lastProductRequest
    selected.value = null
    selectedLoading.value = true
    selectedError.value = null
    try {
      const { data } = await api.getProduct(slug)
      if (request === lastProductRequest) selected.value = data
    } catch (cause) {
      if (request === lastProductRequest) selectedError.value = errorMessage(cause)
    } finally {
      if (request === lastProductRequest) selectedLoading.value = false
    }
  }

  // Ölçüt değişince ilk sayfaya dönülür; eski sayfa yeni sonuçlarda bulunmayabilir.
  function setSelection(value: ProductFilterSelection) {
    selection.value = value
    page.value = 1
    return fetchList()
  }

  function setSort(value: ProductSort) {
    sort.value = value
    page.value = 1
    return fetchList()
  }

  function goToPage(value: number) {
    page.value = value
    return fetchList()
  }

  return {
    items,
    meta,
    loading,
    error,
    filters,
    selection,
    sort,
    page,
    selected,
    selectedLoading,
    selectedError,
    fetchList,
    fetchFilters,
    fetchProduct,
    setSelection,
    setSort,
    goToPage,
  }
})
