import { FetchError } from 'ofetch'
import type { ApiResponse, PaginatedResponse } from '~/types/api'
import type {
  Brand,
  Campaign,
  Category,
  Product,
  ProductFilters,
  ProductSummary,
} from '~/types/catalog'
import type { HomeData } from '~/types/home'

type QueryParams = Record<string, string | number | undefined>

function toApiRequestError(error: unknown): ApiRequestError {
  if (error instanceof FetchError && error.status) {
    const body: unknown = error.data
    return isApiErrorResponse(body)
      ? new ApiRequestError(body.error.message, error.status, body.error.details)
      : new ApiRequestError('Sunucu beklenmeyen bir yanıt verdi.', error.status)
  }
  return new ApiRequestError('Sunucuya ulaşılamadı. Biraz sonra yeniden dene.', null)
}

/** Express API'ye giden bütün istekler buradan geçer. */
export function useApi() {
  const baseURL = useRuntimeConfig().public.apiBase

  async function get<T>(path: string, query?: QueryParams): Promise<T> {
    try {
      return await $fetch<T>(path, { baseURL, query, timeout: 8000 })
    } catch (error) {
      throw toApiRequestError(error)
    }
  }

  const getProducts = (query?: QueryParams) =>
    get<PaginatedResponse<ProductSummary>>('/products', query)

  /** API bir istekte en fazla 60 ürün verir; uzun liste parçalara bölünür. */
  async function getProductsBySlugs(slugs: string[]): Promise<ProductSummary[]> {
    const pageSize = 60
    const requests: Promise<PaginatedResponse<ProductSummary>>[] = []
    for (let start = 0; start < slugs.length; start += pageSize) {
      const slug = slugs.slice(start, start + pageSize).join(',')
      requests.push(getProducts({ slug, pageSize }))
    }
    return (await Promise.all(requests)).flatMap((response) => response.data)
  }

  const path = (resource: string, slug: string) => `/${resource}/${encodeURIComponent(slug)}`

  return {
    getHome: () => get<ApiResponse<HomeData>>('/home'),
    getProducts,
    getProductsBySlugs,
    getProductFilters: (query?: QueryParams) =>
      get<ApiResponse<ProductFilters>>('/products/filters', query),
    getProduct: (slug: string) => get<ApiResponse<Product>>(path('products', slug)),
    getRelatedProducts: (slug: string) =>
      get<ApiResponse<ProductSummary[]>>(`${path('products', slug)}/related`),
    getCategory: (slug: string) => get<ApiResponse<Category>>(path('categories', slug)),
    getBrand: (slug: string) => get<ApiResponse<Brand>>(path('brands', slug)),
    getCampaign: (slug: string) => get<ApiResponse<Campaign>>(path('campaigns', slug)),
  }
}
