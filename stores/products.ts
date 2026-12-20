import type { PaginationMeta } from '~/types/api'
import type {
  ListingCriteria,
  Product,
  ProductFilters,
  ProductFilterSelection,
  ProductScope,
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

  // Liste ölçütleri; kaynağı adres çubuğudur, burada son yüklenen hâli durur.
  const scope = ref<ProductScope>({})
  const search = ref('')
  const selection = ref<ProductFilterSelection>(emptyFilterSelection())
  const sort = ref<ProductSort>('recommended')
  const page = ref(1)
  const filters = ref<ProductFilters | null>(null)

  // Ürün detayı
  const selected = ref<Product | null>(null)
  const selectedLoading = ref(false)
  const selectedError = ref<{ message: string; status: number | null } | null>(null)

  // Hızlı art arda seçimlerde geç gelen eski yanıt yenisinin üzerine yazmasın diye istekler sayılır.
  let lastListRequest = 0
  let lastFilterRequest = 0
  let lastProductRequest = 0
  let filtersKey = ''

  const scopeQuery = () => ({ ...scope.value, search: search.value || undefined })

  /** Listeyi verilen kapsam (ör. kategori) ve ölçütlerle yükler. */
  async function load(newScope: ProductScope, criteria: ListingCriteria) {
    scope.value = newScope
    search.value = criteria.search
    selection.value = criteria.selection
    sort.value = criteria.sort
    page.value = criteria.page
    await Promise.all([fetchList(), fetchFilters()])
  }

  async function fetchList() {
    const request = ++lastListRequest
    loading.value = true
    error.value = null
    try {
      const response = await api.getProducts({
        ...toFilterQuery(selection.value),
        ...scopeQuery(),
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

  /** Seçenekler kapsama bağlıdır; yalnızca filtre veya sayfa değiştiğinde yeniden istenmez. */
  async function fetchFilters() {
    const key = JSON.stringify(scopeQuery())
    if (filters.value && key === filtersKey) return

    const request = ++lastFilterRequest
    try {
      const { data } = await api.getProductFilters(scopeQuery())
      if (request !== lastFilterRequest) return
      filters.value = data
      filtersKey = key
    } catch {
      // Filtresiz de ürün listelenebilir; bağlantı hatasını liste isteği zaten gösterir.
      if (request === lastFilterRequest) filters.value = null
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
      if (request !== lastProductRequest) return
      selectedError.value = {
        message: errorMessage(cause),
        status: cause instanceof ApiRequestError ? cause.status : null,
      }
    } finally {
      if (request === lastProductRequest) selectedLoading.value = false
    }
  }

  return {
    items,
    meta,
    loading,
    error,
    scope,
    search,
    selection,
    sort,
    page,
    filters,
    selected,
    selectedLoading,
    selectedError,
    load,
    fetchList,
    fetchProduct,
  }
})
